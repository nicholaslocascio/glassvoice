//! Zero-dependency SIMD Rust-WASM neural inference engine for Chimera.
//! Supports:
//!   - Model 1: AmericanDurationNet (59 -> 1, 272k params)
//!   - Model 2: AmericanMotorV14    (150 -> 66, 3.21M params)
//!   - Model 3: FastInverseConformer (48 kHz PCM -> 82-D acoustics -> 66 ctrl + 6 spk, 2.71M params)

use std::cell::RefCell;
use std::f32::consts::PI;

// ---------------------------------------------------------------------------
// Binary Weight Deserializer (CHNN v1)
// ---------------------------------------------------------------------------
struct Reader<'a> {
    buf: &'a [u8],
    pos: usize,
}

impl<'a> Reader<'a> {
    fn new(buf: &'a [u8]) -> Self {
        Self { buf, pos: 0 }
    }
    fn u32(&mut self) -> Result<u32, &'static str> {
        if self.pos + 4 > self.buf.len() {
            return Err("unexpected EOF reading u32");
        }
        let v = u32::from_le_bytes(self.buf[self.pos..self.pos + 4].try_into().unwrap());
        self.pos += 4;
        Ok(v)
    }
    fn f32_vec(&mut self) -> Result<Vec<f32>, &'static str> {
        let len = self.u32()? as usize;
        let bytes = len.checked_mul(4).ok_or("overflow")?;
        if self.pos + bytes > self.buf.len() {
            return Err("unexpected EOF reading f32_vec");
        }
        let mut out = Vec::with_capacity(len);
        for chunk in self.buf[self.pos..self.pos + bytes].chunks_exact(4) {
            out.push(f32::from_le_bytes(chunk.try_into().unwrap()));
        }
        self.pos += bytes;
        Ok(out)
    }
    fn q8_mat(&mut self) -> Result<Q8Mat, &'static str> {
        let rows = self.u32()? as usize;
        let cols = self.u32()? as usize;
        let sbytes = rows.checked_mul(4).ok_or("overflow")?;
        let dbytes = rows.checked_mul(cols).ok_or("overflow")?;
        if self.pos + sbytes + dbytes > self.buf.len() {
            return Err("unexpected EOF reading q8_mat");
        }
        let mut scales = Vec::with_capacity(rows);
        for chunk in self.buf[self.pos..self.pos + sbytes].chunks_exact(4) {
            scales.push(f32::from_le_bytes(chunk.try_into().unwrap()));
        }
        self.pos += sbytes;
        let mut data = Vec::with_capacity(dbytes);
        for &b in &self.buf[self.pos..self.pos + dbytes] {
            data.push(b as i8);
        }
        self.pos += dbytes;
        Ok(Q8Mat { rows, cols, scales, data })
    }
}

#[derive(Clone)]
pub struct Q8Mat {
    pub rows: usize,
    pub cols: usize,
    pub scales: Vec<f32>,
    pub data: Vec<i8>,
}

impl Q8Mat {
    fn dequant_into(&self, dst: &mut Vec<f32>) {
        let n = self.rows * self.cols;
        dst.clear();
        dst.resize(n, 0.0);
        for r in 0..self.rows {
            let s = self.scales[r];
            let base = r * self.cols;
            let src_row = &self.data[base..base + self.cols];
            let dst_row = &mut dst[base..base + self.cols];
            for c in 0..self.cols {
                dst_row[c] = (src_row[c] as f32) * s;
            }
        }
    }
}

struct LayerNormW {
    w: Vec<f32>,
    b: Vec<f32>,
}

impl LayerNormW {
    fn read(rd: &mut Reader) -> Result<Self, &'static str> {
        Ok(Self { w: rd.f32_vec()?, b: rd.f32_vec()? })
    }
}

struct LinearW {
    w: Q8Mat,
    b: Vec<f32>,
}

impl LinearW {
    fn read(rd: &mut Reader) -> Result<Self, &'static str> {
        Ok(Self { w: rd.q8_mat()?, b: rd.f32_vec()? })
    }
}

struct Conv3W {
    w0: Q8Mat, // tap k=0 (t - d)
    w1: Q8Mat, // tap k=1 (t)
    w2: Q8Mat, // tap k=2 (t + d)
    b: Vec<f32>,
    dilation: usize,
}

impl Conv3W {
    fn read(rd: &mut Reader, dilation: usize) -> Result<Self, &'static str> {
        Ok(Self {
            w0: rd.q8_mat()?,
            w1: rd.q8_mat()?,
            w2: rd.q8_mat()?,
            b: rd.f32_vec()?,
            dilation,
        })
    }
}

struct DurBlockW {
    norm: LayerNormW,
    conv3: Conv3W,
    conv1: LinearW,
}

struct ResBlockW {
    norm: LayerNormW,
    conv3: Conv3W,
}

struct AttnBlockW {
    norm1: LayerNormW,
    qkv: LinearW,
    out_proj: LinearW,
    norm2: LayerNormW,
    ffn1: LinearW,
    ffn2: LinearW,
}

// ---------------------------------------------------------------------------
// 3 Model Structs
// ---------------------------------------------------------------------------
pub struct DurationModel {
    pub in_dim: usize,
    pub ch: usize,
    in_proj: LinearW,
    blocks: Vec<DurBlockW>,
    out_norm: LayerNormW,
    head: LinearW,
}

pub struct MotorModel {
    pub in_dim: usize,
    pub ch: usize,
    pub out_dim: usize,
    pub n_heads: usize,
    in_proj: LinearW,
    pre: Vec<ResBlockW>,
    attn: Vec<AttnBlockW>,
    post: Vec<ResBlockW>,
    out_norm: LayerNormW,
    out_proj: LinearW,
}

pub struct InverseModel {
    pub in_dim: usize,
    pub ch: usize,
    pub out_dim: usize,
    pub n_heads: usize,
    in_proj: LinearW,
    pre: Vec<ResBlockW>,
    attn: Vec<AttnBlockW>,
    post: Vec<ResBlockW>,
    out_norm: LayerNormW,
    spk_attn: LinearW,
    spk_fc1: LinearW,
    spk_fc2: LinearW,
    ctrl_head: LinearW,
    pub a_mean: Vec<f32>,
    pub a_std: Vec<f32>,
}

// ---------------------------------------------------------------------------
// Fast SIMD Math Kernels (WASM simd128 + auto-vectorized scalar fallback)
// ---------------------------------------------------------------------------
#[inline(always)]
fn silu(x: f32) -> f32 {
    x / (1.0 + (-x).exp())
}

#[inline(always)]
fn sigmoid(x: f32) -> f32 {
    1.0 / (1.0 + (-x).exp())
}

#[cfg(all(target_arch = "wasm32", target_feature = "simd128"))]
#[inline(always)]
fn dot_f32(a: &[f32], b: &[f32]) -> f32 {
    use core::arch::wasm32::*;
    let n = a.len();
    let mut i = 0usize;
    let mut acc0 = f32x4_splat(0.0);
    let mut acc1 = f32x4_splat(0.0);
    unsafe {
        let pa = a.as_ptr();
        let pb = b.as_ptr();
        while i + 8 <= n {
            let va0 = v128_load(pa.add(i) as *const v128);
            let vb0 = v128_load(pb.add(i) as *const v128);
            acc0 = f32x4_add(acc0, f32x4_mul(va0, vb0));
            let va1 = v128_load(pa.add(i + 4) as *const v128);
            let vb1 = v128_load(pb.add(i + 4) as *const v128);
            acc1 = f32x4_add(acc1, f32x4_mul(va1, vb1));
            i += 8;
        }
        while i + 4 <= n {
            let va = v128_load(pa.add(i) as *const v128);
            let vb = v128_load(pb.add(i) as *const v128);
            acc0 = f32x4_add(acc0, f32x4_mul(va, vb));
            i += 4;
        }
    }
    let acc = f32x4_add(acc0, acc1);
    let mut s = f32x4_extract_lane::<0>(acc)
        + f32x4_extract_lane::<1>(acc)
        + f32x4_extract_lane::<2>(acc)
        + f32x4_extract_lane::<3>(acc);
    while i < n {
        s += a[i] * b[i];
        i += 1;
    }
    s
}

#[cfg(all(target_arch = "wasm32", target_feature = "simd128"))]
#[inline(always)]
fn dot4_t(x0: &[f32], x1: &[f32], x2: &[f32], x3: &[f32], w: &[f32]) -> (f32, f32, f32, f32) {
    use core::arch::wasm32::*;
    let n = w.len();
    let mut i = 0usize;
    let mut a0 = f32x4_splat(0.0);
    let mut a1 = f32x4_splat(0.0);
    let mut a2 = f32x4_splat(0.0);
    let mut a3 = f32x4_splat(0.0);
    unsafe {
        let pw = w.as_ptr();
        let p0 = x0.as_ptr();
        let p1 = x1.as_ptr();
        let p2 = x2.as_ptr();
        let p3 = x3.as_ptr();
        while i + 4 <= n {
            let vw = v128_load(pw.add(i) as *const v128);
            a0 = f32x4_add(a0, f32x4_mul(v128_load(p0.add(i) as *const v128), vw));
            a1 = f32x4_add(a1, f32x4_mul(v128_load(p1.add(i) as *const v128), vw));
            a2 = f32x4_add(a2, f32x4_mul(v128_load(p2.add(i) as *const v128), vw));
            a3 = f32x4_add(a3, f32x4_mul(v128_load(p3.add(i) as *const v128), vw));
            i += 4;
        }
    }
    let mut s0 = f32x4_extract_lane::<0>(a0) + f32x4_extract_lane::<1>(a0) + f32x4_extract_lane::<2>(a0) + f32x4_extract_lane::<3>(a0);
    let mut s1 = f32x4_extract_lane::<0>(a1) + f32x4_extract_lane::<1>(a1) + f32x4_extract_lane::<2>(a1) + f32x4_extract_lane::<3>(a1);
    let mut s2 = f32x4_extract_lane::<0>(a2) + f32x4_extract_lane::<1>(a2) + f32x4_extract_lane::<2>(a2) + f32x4_extract_lane::<3>(a2);
    let mut s3 = f32x4_extract_lane::<0>(a3) + f32x4_extract_lane::<1>(a3) + f32x4_extract_lane::<2>(a3) + f32x4_extract_lane::<3>(a3);
    while i < n {
        let wi = w[i];
        s0 += x0[i] * wi;
        s1 += x1[i] * wi;
        s2 += x2[i] * wi;
        s3 += x3[i] * wi;
        i += 1;
    }
    (s0, s1, s2, s3)
}

#[cfg(not(all(target_arch = "wasm32", target_feature = "simd128")))]
#[inline(always)]
fn dot_f32(a: &[f32], b: &[f32]) -> f32 {
    let mut s = 0.0f32;
    for i in 0..a.len() {
        s += a[i] * b[i];
    }
    s
}

#[cfg(not(all(target_arch = "wasm32", target_feature = "simd128")))]
#[inline(always)]
fn dot4_t(x0: &[f32], x1: &[f32], x2: &[f32], x3: &[f32], w: &[f32]) -> (f32, f32, f32, f32) {
    let (mut s0, mut s1, mut s2, mut s3) = (0.0f32, 0.0f32, 0.0f32, 0.0f32);
    for i in 0..w.len() {
        let wi = w[i];
        s0 += x0[i] * wi;
        s1 += x1[i] * wi;
        s2 += x2[i] * wi;
        s3 += x3[i] * wi;
    }
    (s0, s1, s2, s3)
}

fn layer_norm(x: &[f32], t_len: usize, c: usize, ln: &LayerNormW, out: &mut [f32]) {
    let inv_c = 1.0 / (c as f32);
    for t in 0..t_len {
        let off = t * c;
        let xr = &x[off..off + c];
        let yr = &mut out[off..off + c];
        let mut mean = 0.0f32;
        for &v in xr {
            mean += v;
        }
        mean *= inv_c;
        let mut var = 0.0f32;
        for &v in xr {
            let d = v - mean;
            var += d * d;
        }
        let inv_std = 1.0 / (var * inv_c + 1e-5).sqrt();
        for i in 0..c {
            yr[i] = (xr[i] - mean) * inv_std * ln.w[i] + ln.b[i];
        }
    }
}

/// Linear: out[t, r] = bias[r] + dot(x[t], w[r])  (with optional SiLU)
fn linear_forward(
    x: &[f32],
    t_len: usize,
    lin: &LinearW,
    w_scratch: &mut Vec<f32>,
    out: &mut [f32],
    apply_silu: bool,
) {
    let rows = lin.w.rows;
    let cols = lin.w.cols;
    lin.w.dequant_into(w_scratch);

    let mut t = 0usize;
    while t + 4 <= t_len {
        let x0 = &x[t * cols..(t + 1) * cols];
        let x1 = &x[(t + 1) * cols..(t + 2) * cols];
        let x2 = &x[(t + 2) * cols..(t + 3) * cols];
        let x3 = &x[(t + 3) * cols..(t + 4) * cols];
        let o0 = t * rows;
        let o1 = (t + 1) * rows;
        let o2 = (t + 2) * rows;
        let o3 = (t + 3) * rows;
        for r in 0..rows {
            let wr = &w_scratch[r * cols..(r + 1) * cols];
            let b = lin.b[r];
            let (d0, d1, d2, d3) = dot4_t(x0, x1, x2, x3, wr);
            if apply_silu {
                out[o0 + r] = silu(d0 + b);
                out[o1 + r] = silu(d1 + b);
                out[o2 + r] = silu(d2 + b);
                out[o3 + r] = silu(d3 + b);
            } else {
                out[o0 + r] = d0 + b;
                out[o1 + r] = d1 + b;
                out[o2 + r] = d2 + b;
                out[o3 + r] = d3 + b;
            }
        }
        t += 4;
    }
    while t < t_len {
        let xt = &x[t * cols..(t + 1) * cols];
        let ot = t * rows;
        for r in 0..rows {
            let wr = &w_scratch[r * cols..(r + 1) * cols];
            let v = dot_f32(xt, wr) + lin.b[r];
            out[ot + r] = if apply_silu { silu(v) } else { v };
        }
        t += 1;
    }
}

/// Add linear tap: out[t + t_shift, r] += dot(x[t], w[r]) for valid range of t
fn accum_mat_shifted(
    x: &[f32],
    t_len: usize,
    mat: &Q8Mat,
    t_src_start: usize,
    t_dst_start: usize,
    count: usize,
    w_scratch: &mut Vec<f32>,
    out: &mut [f32],
) {
    if count == 0 {
        return;
    }
    let rows = mat.rows;
    let cols = mat.cols;
    mat.dequant_into(w_scratch);
    let _ = t_len;

    let mut i = 0usize;
    while i + 4 <= count {
        let s = t_src_start + i;
        let d = t_dst_start + i;
        let x0 = &x[s * cols..(s + 1) * cols];
        let x1 = &x[(s + 1) * cols..(s + 2) * cols];
        let x2 = &x[(s + 2) * cols..(s + 3) * cols];
        let x3 = &x[(s + 3) * cols..(s + 4) * cols];
        let o0 = d * rows;
        let o1 = (d + 1) * rows;
        let o2 = (d + 2) * rows;
        let o3 = (d + 3) * rows;
        for r in 0..rows {
            let wr = &w_scratch[r * cols..(r + 1) * cols];
            let (d0, d1, d2, d3) = dot4_t(x0, x1, x2, x3, wr);
            out[o0 + r] += d0;
            out[o1 + r] += d1;
            out[o2 + r] += d2;
            out[o3 + r] += d3;
        }
        i += 4;
    }
    while i < count {
        let s = t_src_start + i;
        let d = t_dst_start + i;
        let xt = &x[s * cols..(s + 1) * cols];
        let ot = d * rows;
        for r in 0..rows {
            let wr = &w_scratch[r * cols..(r + 1) * cols];
            out[ot + r] += dot_f32(xt, wr);
        }
        i += 1;
    }
}

/// Dilated Conv1D k=3, padding=d, dilation=d
fn conv3_forward(
    x: &[f32],
    t_len: usize,
    conv: &Conv3W,
    w_scratch: &mut Vec<f32>,
    out: &mut [f32],
    apply_silu: bool,
) {
    let rows = conv.w1.rows;
    let d = conv.dilation;
    // Initialize with bias
    for t in 0..t_len {
        out[t * rows..(t + 1) * rows].copy_from_slice(&conv.b);
    }
    // Center tap (k=1): src t -> dst t
    accum_mat_shifted(x, t_len, &conv.w1, 0, 0, t_len, w_scratch, out);
    // Left tap (k=0): src (t - d) -> dst t  => src 0..t_len-d -> dst d..t_len
    if d < t_len {
        accum_mat_shifted(x, t_len, &conv.w0, 0, d, t_len - d, w_scratch, out);
        // Right tap (k=2): src (t + d) -> dst t => src d..t_len -> dst 0..t_len-d
        accum_mat_shifted(x, t_len, &conv.w2, d, 0, t_len - d, w_scratch, out);
    }
    if apply_silu {
        for v in out[..t_len * rows].iter_mut() {
            *v = silu(*v);
        }
    }
}

fn resblock_inplace(
    h: &mut [f32],
    t_len: usize,
    c: usize,
    blk: &ResBlockW,
    tmp_ln: &mut [f32],
    tmp_conv: &mut [f32],
    w_scratch: &mut Vec<f32>,
) {
    layer_norm(h, t_len, c, &blk.norm, tmp_ln);
    conv3_forward(tmp_ln, t_len, &blk.conv3, w_scratch, tmp_conv, true);
    for i in 0..t_len * c {
        h[i] += tmp_conv[i];
    }
}

fn attnblock_inplace(
    h: &mut [f32],
    t_len: usize,
    c: usize,
    n_heads: usize,
    blk: &AttnBlockW,
    tmp_ln: &mut [f32],
    qkv: &mut Vec<f32>,
    attn_out: &mut [f32],
    ffn_mid: &mut Vec<f32>,
    tmp_out: &mut [f32],
    scores: &mut Vec<f32>,
    w_scratch: &mut Vec<f32>,
) {
    let hd = c / n_heads;
    let scale = 1.0 / (hd as f32).sqrt();

    // 1. Pre-LN + QKV projection
    layer_norm(h, t_len, c, &blk.norm1, tmp_ln);
    qkv.resize(t_len * 3 * c, 0.0);
    linear_forward(tmp_ln, t_len, &blk.qkv, w_scratch, qkv, false);

    // 2. Scaled dot-product attention per head
    scores.resize(t_len, 0.0);
    for v in attn_out[..t_len * c].iter_mut() {
        *v = 0.0;
    }
    for head in 0..n_heads {
        let h_off = head * hd;
        for t1 in 0..t_len {
            let q_base = t1 * 3 * c + h_off;
            let q_slice = &qkv[q_base..q_base + hd];
            let mut max_s = f32::NEG_INFINITY;
            for t2 in 0..t_len {
                let k_base = t2 * 3 * c + c + h_off;
                let k_slice = &qkv[k_base..k_base + hd];
                let s = dot_f32(q_slice, k_slice) * scale;
                scores[t2] = s;
                if s > max_s {
                    max_s = s;
                }
            }
            let mut sum_e = 0.0f32;
            for t2 in 0..t_len {
                let e = (scores[t2] - max_s).exp();
                scores[t2] = e;
                sum_e += e;
            }
            let inv_sum = 1.0 / sum_e;
            let out_base = t1 * c + h_off;
            let out_slice = &mut attn_out[out_base..out_base + hd];
            for t2 in 0..t_len {
                let w = scores[t2] * inv_sum;
                let v_base = t2 * 3 * c + 2 * c + h_off;
                let v_slice = &qkv[v_base..v_base + hd];
                for d in 0..hd {
                    out_slice[d] += w * v_slice[d];
                }
            }
        }
    }

    // 3. Output projection + residual
    linear_forward(attn_out, t_len, &blk.out_proj, w_scratch, tmp_out, false);
    for i in 0..t_len * c {
        h[i] += tmp_out[i];
    }

    // 4. Pre-LN + FFN (C -> 2C -> SiLU -> C) + residual
    layer_norm(h, t_len, c, &blk.norm2, tmp_ln);
    let ffn_dim = blk.ffn1.w.rows;
    ffn_mid.resize(t_len * ffn_dim, 0.0);
    linear_forward(tmp_ln, t_len, &blk.ffn1, w_scratch, ffn_mid, true);
    linear_forward(ffn_mid, t_len, &blk.ffn2, w_scratch, tmp_out, false);
    for i in 0..t_len * c {
        h[i] += tmp_out[i];
    }
}

// ---------------------------------------------------------------------------
// Loaders & Forward Passes
// ---------------------------------------------------------------------------
impl DurationModel {
    pub fn load(bytes: &[u8]) -> Result<Self, &'static str> {
        if bytes.len() < 32 || &bytes[0..4] != b"CHNN" {
            return Err("invalid CHNN header");
        }
        let mut rd = Reader::new(&bytes[4..]);
        let kind = rd.u32()?;
        if kind != 1 {
            return Err("expected duration model (kind=1)");
        }
        let in_dim = rd.u32()? as usize;
        let ch = rd.u32()? as usize;
        let _out_dim = rd.u32()?;
        let n_blocks = rd.u32()? as usize;
        let _n_attn = rd.u32()?;
        let _n_post = rd.u32()?;
        let _n_heads = rd.u32()?;

        let in_proj = LinearW::read(&mut rd)?;
        let dilations = [1usize, 2, 4, 1];
        let mut blocks = Vec::with_capacity(n_blocks);
        for i in 0..n_blocks {
            let norm = LayerNormW::read(&mut rd)?;
            let conv3 = Conv3W::read(&mut rd, dilations[i % dilations.len()])?;
            let conv1 = LinearW::read(&mut rd)?;
            blocks.push(DurBlockW { norm, conv3, conv1 });
        }
        let out_norm = LayerNormW::read(&mut rd)?;
        let head = LinearW::read(&mut rd)?;
        Ok(Self { in_dim, ch, in_proj, blocks, out_norm, head })
    }

    pub fn forward(&self, x: &[f32], p_len: usize) -> Vec<f32> {
        let c = self.ch;
        let mut w_scratch = Vec::with_capacity(c * c);
        let mut h = vec![0.0f32; p_len * c];
        let mut tmp_ln = vec![0.0f32; p_len * c];
        let mut tmp_c3 = vec![0.0f32; p_len * c];
        let mut tmp_c1 = vec![0.0f32; p_len * c];

        linear_forward(x, p_len, &self.in_proj, &mut w_scratch, &mut h, true);
        for blk in &self.blocks {
            layer_norm(&h, p_len, c, &blk.norm, &mut tmp_ln);
            conv3_forward(&tmp_ln, p_len, &blk.conv3, &mut w_scratch, &mut tmp_c3, true);
            linear_forward(&tmp_c3, p_len, &blk.conv1, &mut w_scratch, &mut tmp_c1, false);
            for i in 0..p_len * c {
                h[i] += tmp_c1[i];
            }
        }
        layer_norm(&h, p_len, c, &self.out_norm, &mut tmp_ln);
        let mut out = vec![0.0f32; p_len];
        linear_forward(&tmp_ln, p_len, &self.head, &mut w_scratch, &mut out, false);
        out
    }
}

impl MotorModel {
    pub fn load(bytes: &[u8]) -> Result<Self, &'static str> {
        if bytes.len() < 32 || &bytes[0..4] != b"CHNN" {
            return Err("invalid CHNN header");
        }
        let mut rd = Reader::new(&bytes[4..]);
        let kind = rd.u32()?;
        if kind != 2 {
            return Err("expected motor model (kind=2)");
        }
        let in_dim = rd.u32()? as usize;
        let ch = rd.u32()? as usize;
        let out_dim = rd.u32()? as usize;
        let n_pre = rd.u32()? as usize;
        let n_attn = rd.u32()? as usize;
        let n_post = rd.u32()? as usize;
        let n_heads = rd.u32()? as usize;

        let in_proj = LinearW::read(&mut rd)?;
        let pre_dils = [1usize, 2, 4, 8, 16];
        let mut pre = Vec::with_capacity(n_pre);
        for i in 0..n_pre {
            pre.push(ResBlockW {
                norm: LayerNormW::read(&mut rd)?,
                conv3: Conv3W::read(&mut rd, pre_dils[i])?,
            });
        }
        let mut attn = Vec::with_capacity(n_attn);
        for _ in 0..n_attn {
            attn.push(AttnBlockW {
                norm1: LayerNormW::read(&mut rd)?,
                qkv: LinearW::read(&mut rd)?,
                out_proj: LinearW::read(&mut rd)?,
                norm2: LayerNormW::read(&mut rd)?,
                ffn1: LinearW::read(&mut rd)?,
                ffn2: LinearW::read(&mut rd)?,
            });
        }
        let post_dils = [1usize, 2, 4];
        let mut post = Vec::with_capacity(n_post);
        for i in 0..n_post {
            post.push(ResBlockW {
                norm: LayerNormW::read(&mut rd)?,
                conv3: Conv3W::read(&mut rd, post_dils[i])?,
            });
        }
        let out_norm = LayerNormW::read(&mut rd)?;
        let out_proj = LinearW::read(&mut rd)?;
        Ok(Self { in_dim, ch, out_dim, n_heads, in_proj, pre, attn, post, out_norm, out_proj })
    }

    pub fn forward(&self, x: &[f32], t_len: usize) -> Vec<f32> {
        let c = self.ch;
        let mut w_scratch = Vec::with_capacity(3 * c * c);
        let mut h = vec![0.0f32; t_len * c];
        let mut tmp_ln = vec![0.0f32; t_len * c];
        let mut tmp_conv = vec![0.0f32; t_len * c];
        let mut attn_out = vec![0.0f32; t_len * c];
        let mut qkv = Vec::new();
        let mut ffn_mid = Vec::new();
        let mut scores = Vec::new();

        linear_forward(x, t_len, &self.in_proj, &mut w_scratch, &mut h, true);
        for blk in &self.pre {
            resblock_inplace(&mut h, t_len, c, blk, &mut tmp_ln, &mut tmp_conv, &mut w_scratch);
        }
        for blk in &self.attn {
            attnblock_inplace(
                &mut h, t_len, c, self.n_heads, blk,
                &mut tmp_ln, &mut qkv, &mut attn_out, &mut ffn_mid, &mut tmp_conv, &mut scores, &mut w_scratch,
            );
        }
        for blk in &self.post {
            resblock_inplace(&mut h, t_len, c, blk, &mut tmp_ln, &mut tmp_conv, &mut w_scratch);
        }
        layer_norm(&h, t_len, c, &self.out_norm, &mut tmp_ln);
        let mut out = vec![0.0f32; t_len * self.out_dim];
        linear_forward(&tmp_ln, t_len, &self.out_proj, &mut w_scratch, &mut out, false);
        out
    }
}

impl InverseModel {
    pub fn load(bytes: &[u8]) -> Result<Self, &'static str> {
        if bytes.len() < 32 || &bytes[0..4] != b"CHNN" {
            return Err("invalid CHNN header");
        }
        let mut rd = Reader::new(&bytes[4..]);
        let kind = rd.u32()?;
        if kind != 3 {
            return Err("expected inverse model (kind=3)");
        }
        let in_dim = rd.u32()? as usize;
        let ch = rd.u32()? as usize;
        let out_dim = rd.u32()? as usize;
        let n_pre = rd.u32()? as usize;
        let n_attn = rd.u32()? as usize;
        let n_post = rd.u32()? as usize;
        let n_heads = rd.u32()? as usize;

        let in_proj = LinearW::read(&mut rd)?;
        let pre_dils = [1usize, 2, 4, 8, 16];
        let mut pre = Vec::with_capacity(n_pre);
        for i in 0..n_pre {
            pre.push(ResBlockW {
                norm: LayerNormW::read(&mut rd)?,
                conv3: Conv3W::read(&mut rd, pre_dils[i])?,
            });
        }
        let mut attn = Vec::with_capacity(n_attn);
        for _ in 0..n_attn {
            attn.push(AttnBlockW {
                norm1: LayerNormW::read(&mut rd)?,
                qkv: LinearW::read(&mut rd)?,
                out_proj: LinearW::read(&mut rd)?,
                norm2: LayerNormW::read(&mut rd)?,
                ffn1: LinearW::read(&mut rd)?,
                ffn2: LinearW::read(&mut rd)?,
            });
        }
        let post_dils = [1usize, 2, 4];
        let mut post = Vec::with_capacity(n_post);
        for i in 0..n_post {
            post.push(ResBlockW {
                norm: LayerNormW::read(&mut rd)?,
                conv3: Conv3W::read(&mut rd, post_dils[i])?,
            });
        }
        let out_norm = LayerNormW::read(&mut rd)?;
        let spk_attn = LinearW::read(&mut rd)?;
        let spk_fc1 = LinearW::read(&mut rd)?;
        let spk_fc2 = LinearW::read(&mut rd)?;
        let ctrl_head = LinearW::read(&mut rd)?;
        let a_mean = rd.f32_vec()?;
        let a_std = rd.f32_vec()?;
        Ok(Self {
            in_dim, ch, out_dim, n_heads, in_proj, pre, attn, post, out_norm,
            spk_attn, spk_fc1, spk_fc2, ctrl_head, a_mean, a_std,
        })
    }

    pub fn forward(&self, ac_norm: &[f32], t_len: usize) -> (Vec<f32>, [f32; 6]) {
        let c = self.ch;
        let mut w_scratch = Vec::with_capacity(3 * c * c);
        let mut h = vec![0.0f32; t_len * c];
        let mut tmp_ln = vec![0.0f32; t_len * c];
        let mut tmp_conv = vec![0.0f32; t_len * c];
        let mut attn_out = vec![0.0f32; t_len * c];
        let mut qkv = Vec::new();
        let mut ffn_mid = Vec::new();
        let mut scores = Vec::new();

        linear_forward(ac_norm, t_len, &self.in_proj, &mut w_scratch, &mut h, true);
        for blk in &self.pre {
            resblock_inplace(&mut h, t_len, c, blk, &mut tmp_ln, &mut tmp_conv, &mut w_scratch);
        }
        for blk in &self.attn {
            attnblock_inplace(
                &mut h, t_len, c, self.n_heads, blk,
                &mut tmp_ln, &mut qkv, &mut attn_out, &mut ffn_mid, &mut tmp_conv, &mut scores, &mut w_scratch,
            );
        }
        for blk in &self.post {
            resblock_inplace(&mut h, t_len, c, blk, &mut tmp_ln, &mut tmp_conv, &mut w_scratch);
        }
        layer_norm(&h, t_len, c, &self.out_norm, &mut tmp_ln);

        // Control head: [T, 66]
        let mut ctrl = vec![0.0f32; t_len * self.out_dim];
        linear_forward(&tmp_ln, t_len, &self.ctrl_head, &mut w_scratch, &mut ctrl, false);

        // Attentive pooling for global 6-D physical speaker anatomy
        let mut spk_w = vec![0.0f32; t_len];
        linear_forward(&tmp_ln, t_len, &self.spk_attn, &mut w_scratch, &mut spk_w, false);
        let mut max_w = f32::NEG_INFINITY;
        for &v in &spk_w {
            if v > max_w {
                max_w = v;
            }
        }
        let mut sum_w = 0.0f32;
        for v in spk_w.iter_mut() {
            *v = (*v - max_w).exp();
            sum_w += *v;
        }
        let inv_w = 1.0 / sum_w;
        let mut pooled = vec![0.0f32; c];
        for t in 0..t_len {
            let wt = spk_w[t] * inv_w;
            let row = &tmp_ln[t * c..(t + 1) * c];
            for i in 0..c {
                pooled[i] += wt * row[i];
            }
        }
        let mut mid = vec![0.0f32; self.spk_fc1.w.rows];
        linear_forward(&pooled, 1, &self.spk_fc1, &mut w_scratch, &mut mid, true);
        let mut spk_logits = vec![0.0f32; 6];
        linear_forward(&mid, 1, &self.spk_fc2, &mut w_scratch, &mut spk_logits, false);
        let mut spk_01 = [0.0f32; 6];
        for i in 0..6 {
            spk_01[i] = sigmoid(spk_logits[i]);
        }
        (ctrl, spk_01)
    }
}

// ---------------------------------------------------------------------------
// Exact 48 kHz Full-Band 100 Hz Acoustic Extractor (matches train_fast_solver.py)
// ---------------------------------------------------------------------------
fn fft_1024(re: &mut [f32; 1024], im: &mut [f32; 1024]) {
    let n = 1024usize;
    let mut j = 0usize;
    for i in 1..n {
        let mut bit = n >> 1;
        while (j & bit) != 0 {
            j ^= bit;
            bit >>= 1;
        }
        j ^= bit;
        if i < j {
            re.swap(i, j);
            im.swap(i, j);
        }
    }
    let mut len = 2usize;
    while len <= n {
        let ang = -2.0 * PI / (len as f32);
        let wr0 = ang.cos();
        let wi0 = ang.sin();
        let half = len >> 1;
        let mut i = 0usize;
        while i < n {
            let (mut wr, mut wi) = (1.0f32, 0.0f32);
            for k in 0..half {
                let u = i + k;
                let v = u + half;
                let ur = re[u];
                let ui = im[u];
                let vr = re[v] * wr - im[v] * wi;
                let vi = re[v] * wi + im[v] * wr;
                re[u] = ur + vr;
                im[u] = ui + vi;
                re[v] = ur - vr;
                im[v] = ui - vi;
                let nwr = wr * wr0 - wi * wi0;
                wi = wr * wi0 + wi * wr0;
                wr = nwr;
            }
            i += len;
        }
        len <<= 1;
    }
}

/// Returns (raw_acoustics [T * 82], T)
pub fn extract_fullband_100hz(pcm: &[f32]) -> (Vec<f32>, usize) {
    const RATE: f64 = 48000.0;
    const HOP: usize = 480;
    const NFFT: usize = 1024;
    const NMEL: usize = 64;
    const NSTOI: usize = 15;
    const ACOUSTIC_DIM: usize = 82;

    let n = pcm.len();
    let t_len = n / HOP;
    if t_len == 0 {
        return (Vec::new(), 0);
    }

    // RMS normalize
    let mut ss = 0.0f64;
    for &v in pcm {
        let d = v as f64;
        ss += d * d;
    }
    let rms = ((ss / (n as f64)) + 1e-12).sqrt();
    let inv_rms = 1.0 / rms.max(1e-6) as f32;

    let mut padded = vec![0.0f32; 272 + n + NFFT];
    for i in 0..n {
        padded[272 + i] = pcm[i] * inv_rms;
    }

    // Build exact Hann, mel, STOI bin spans
    let mut hann = [0.0f32; NFFT];
    for i in 0..NFFT {
        hann[i] = 0.5 * (1.0 - (2.0 * PI * (i as f32) / (NFFT as f32)).cos());
    }
    let mel = |f: f64| 2595.0 * (1.0 + f / 700.0).log10();
    let imel = |m: f64| 700.0 * (10.0f64.powf(m / 2595.0) - 1.0);
    let m0 = mel(70.0);
    let m1 = mel(11500.0);
    let mut edges = [0usize; NMEL + 1];
    for k in 0..=NMEL {
        let fk = imel(m0 + (m1 - m0) * (k as f64) / (NMEL as f64));
        edges[k] = ((fk * (NFFT as f64) / RATE).round() as isize).clamp(1, (NFFT / 2) as isize) as usize;
    }
    let mut mel_spans = [(0usize, 0usize); NMEL];
    for k in 0..NMEL {
        let a = edges[k];
        let b = (NFFT / 2 + 1).min((a + 1).max(edges[k + 1]));
        mel_spans[k] = (a, b);
    }
    let mut stoi_spans = [(0usize, 0usize); NSTOI];
    for k in 0..NSTOI {
        let fc = 150.0 * 2.0f64.powf((k as f64) / 3.0);
        let a = ((fc * 2.0f64.powf(-1.0 / 6.0) * (NFFT as f64) / RATE).round() as isize)
            .clamp(1, (NFFT / 2 - 1) as isize) as usize;
        let b_raw = (fc * 2.0f64.powf(1.0 / 6.0) * (NFFT as f64) / RATE).round() as isize;
        let b = (b_raw.max((a + 1) as isize)).clamp((a + 1) as isize, (NFFT / 2 + 1) as isize) as usize;
        stoi_spans[k] = (a, b);
    }

    let mut out = vec![0.0f32; t_len * ACOUSTIC_DIM];
    let mut re = [0.0f32; NFFT];
    let mut im = [0.0f32; NFFT];
    let mut pow = [0.0f32; NFFT / 2 + 1];
    let mut dec = [0.0f32; 120];
    let inv_n2 = 1.0 / ((NFFT * NFFT) as f32);

    for t in 0..t_len {
        let fr = &padded[t * HOP..t * HOP + NFFT];
        let mut fe = 0.0f32;
        for i in 0..NFFT {
            let v = fr[i];
            fe += v * v;
            re[i] = v * hann[i];
            im[i] = 0.0;
        }
        let rms_db = (10.0 * ((fe / (NFFT as f32)) + 1e-11).log10()).max(-65.0);
        fft_1024(&mut re, &mut im);
        for b in 0..=NFFT / 2 {
            pow[b] = (re[b] * re[b] + im[b] * im[b]) * inv_n2;
        }
        let row = &mut out[t * ACOUSTIC_DIM..(t + 1) * ACOUSTIC_DIM];
        for k in 0..NMEL {
            let (a, b) = mel_spans[k];
            let mut s = 0.0f32;
            for bin in a..b {
                s += pow[bin];
            }
            s /= (b - a) as f32;
            row[k] = (10.0 * (s + 1e-11).log10()).max(-80.0);
        }
        for k in 0..NSTOI {
            let (a, b) = stoi_spans[k];
            let mut s = 0.0f32;
            for bin in a..b {
                s += pow[bin];
            }
            row[NMEL + k] = (10.0 * (s + 1e-11).log10()).max(-70.0);
        }

        // Decimated 6 kHz autocorrelation (120 samples, lags 13..=94)
        let mut mean = 0.0f32;
        for i in 0..120 {
            let mut s = 0.0f32;
            for k in 0..8 {
                s += fr[i * 8 + k];
            }
            dec[i] = s * 0.125;
            mean += dec[i];
        }
        mean /= 120.0;
        for i in 0..120 {
            dec[i] -= mean;
        }
        let mut best_r = 0.0f32;
        let mut best_lag = 50usize;
        for lag in 13..95 {
            let m = 120 - lag;
            let (mut num, mut aa, mut bb) = (0.0f32, 0.0f32, 0.0f32);
            for i in 0..m {
                let x = dec[i];
                let y = dec[i + lag];
                num += x * y;
                aa += x * x;
                bb += y * y;
            }
            let r = num / (aa * bb + 1e-12).sqrt();
            if r > best_r {
                best_r = r;
                best_lag = lag;
            }
        }
        let active = rms_db > -34.0;
        let voic = if active { ((best_r - 0.32) / 0.58).clamp(0.0, 1.0) } else { 0.0 };
        let f0_hz = 6000.0 / (best_lag as f32);
        let log_f0 = if active && best_r > 0.40 {
            (12.0 * (f0_hz / 110.0).log2()).clamp(-12.0, 24.0)
        } else {
            0.0
        };
        row[NMEL + NSTOI] = rms_db;
        row[NMEL + NSTOI + 1] = voic;
        row[NMEL + NSTOI + 2] = log_f0;
    }

    (out, t_len)
}

// ---------------------------------------------------------------------------
// Exact 48 kHz <-> 24 kHz Kaiser-Sinc Resampler + 512-pt STFT/iSTFT
// for PhysRefineNetV2 (matches scipy.signal.resample_poly + torch.stft/istft!)
// ---------------------------------------------------------------------------
fn bessel_i0(x: f64) -> f64 {
    let mut sum = 1.0f64;
    let mut term = 1.0f64;
    let hx = 0.5 * x;
    for k in 1..22 {
        term *= (hx / (k as f64)) * (hx / (k as f64));
        sum += term;
    }
    sum
}

fn kaiser_sinc_halfband_41() -> [f32; 41] {
    // Matches scipy.signal.resample_poly(x, 1, 2) / (x, 2, 1): half_len=20, beta=5.0, fc=0.25
    let mut h = [0.0f64; 41];
    let beta = 5.0f64;
    let inv_i0 = 1.0 / bessel_i0(beta);
    let mut sum = 0.0f64;
    for i in 0..41 {
        let n = (i as f64) - 20.0;
        let sinc = if n == 0.0 {
            0.5
        } else {
            let arg = std::f64::consts::PI * 0.5 * n;
            0.5 * arg.sin() / arg
        };
        let r = n / 20.0;
        let win = bessel_i0(beta * (1.0 - r * r).max(0.0).sqrt()) * inv_i0;
        h[i] = sinc * win;
        sum += h[i];
    }
    let mut out = [0.0f32; 41];
    for i in 0..41 {
        out[i] = (h[i] / sum) as f32;
    }
    out
}

fn resample_48k_to_24k(pcm48: &[f32], scale: f32) -> Vec<f32> {
    let h = kaiser_sinc_halfband_41();
    let n48 = pcm48.len();
    let n24 = (n48 + 1) / 2;
    let mut out = vec![0.0f32; n24];
    for i in 0..n24 {
        let center = (i * 2) as isize;
        let mut acc = 0.0f32;
        for k in 0..41 {
            let idx = center + (k as isize) - 20;
            if idx >= 0 && (idx as usize) < n48 {
                acc += pcm48[idx as usize] * scale * h[k];
            }
        }
        out[i] = acc;
    }
    out
}

fn resample_24k_to_48k(pcm24: &[f32], target_len: usize) -> Vec<f32> {
    let h = kaiser_sinc_halfband_41();
    let n24 = pcm24.len();
    let mut out = vec![0.0f32; target_len];
    for i in 0..target_len {
        let mut acc = 0.0f32;
        // Zero-inserted signal has non-zero samples only at even indices 2*m
        // idx = i + k - 20 must be even => k has same parity as i
        let k_start = i & 1;
        let mut k = k_start;
        while k < 41 {
            let idx = (i as isize) + (k as isize) - 20;
            if idx >= 0 {
                let m = (idx as usize) >> 1;
                if m < n24 {
                    acc += pcm24[m] * h[k];
                }
            }
            k += 2;
        }
        out[i] = acc * 2.0;
    }
    out
}

fn fft_512(re: &mut [f32; 512], im: &mut [f32; 512]) {
    let n = 512usize;
    let mut j = 0usize;
    for i in 1..n {
        let mut bit = n >> 1;
        while (j & bit) != 0 {
            j ^= bit;
            bit >>= 1;
        }
        j ^= bit;
        if i < j {
            re.swap(i, j);
            im.swap(i, j);
        }
    }
    let mut len = 2usize;
    while len <= n {
        let ang = -2.0 * PI / (len as f32);
        let wr0 = ang.cos();
        let wi0 = ang.sin();
        let half = len >> 1;
        let mut i = 0usize;
        while i < n {
            let (mut wr, mut wi) = (1.0f32, 0.0f32);
            for k in 0..half {
                let u = i + k;
                let v = u + half;
                let ur = re[u];
                let ui = im[u];
                let vr = re[v] * wr - im[v] * wi;
                let vi = re[v] * wi + im[v] * wr;
                re[u] = ur + vr;
                im[u] = ui + vi;
                re[v] = ur - vr;
                im[v] = ui - vi;
                let nwr = wr * wr0 - wi * wi0;
                wi = wr * wi0 + wi * wr0;
                wr = nwr;
            }
            i += len;
        }
        len <<= 1;
    }
}

/// Runs PhysRefineNetV2 on 48 kHz 3D physical PCM + optional 150-D X_ling [t_ling * 150].
pub fn refine_pcm48(
    model: &MotorModel,
    pcm48: &[f32],
    x_ling: &[f32],
    t_ling: usize,
    d_lm_clamp: f32,
) -> Vec<f32> {
    const N_FFT: usize = 512;
    const WIN_LEN: usize = 480;
    const HOP: usize = 240;
    const N_BINS: usize = 257;
    const IN_LING: usize = 150;
    const IN_DIM: usize = 3 * N_BINS + IN_LING; // 921

    let n48 = pcm48.len();
    if n48 < 480 {
        return pcm48.to_vec();
    }
    let mut ss = 0.0f64;
    for &v in pcm48 {
        let d = v as f64;
        ss += d * d;
    }
    let rms = ((ss / (n48 as f64)) + 1e-10).sqrt() as f32;
    let sc = 0.085 / rms.max(1e-4);

    let y24 = resample_48k_to_24k(pcm48, sc);
    let n24 = y24.len();
    let lmax = ((n24 + HOP - 1) / HOP) * HOP;
    let mut w_t = vec![0.0f32; lmax];
    w_t[..n24].copy_from_slice(&y24);

    // Center reflect padding by N_FFT / 2 = 256 (exact match to torch.stft center=True, pad_mode="reflect")
    let pad = N_FFT / 2;
    let mut padded = vec![0.0f32; lmax + N_FFT];
    padded[pad..pad + lmax].copy_from_slice(&w_t);
    for k in 0..pad {
        let src_l = (k + 1).min(lmax.saturating_sub(1));
        padded[pad - 1 - k] = w_t[src_l];
        let src_r = lmax.saturating_sub(2 + k);
        padded[pad + lmax + k] = w_t[src_r];
    }

    // Periodic 480-pt Hann window zero-padded symmetrically by 16 on each side to 512
    let mut win = [0.0f32; N_FFT];
    for i in 0..WIN_LEN {
        win[16 + i] = 0.5 * (1.0 - (2.0 * PI * (i as f32) / (WIN_LEN as f32)).cos());
    }

    let t_s = lmax / HOP + 1;
    let mut log_mag_all = vec![0.0f32; t_s * N_BINS];
    let mut cos_all = vec![0.0f32; t_s * N_BINS];
    let mut sin_all = vec![0.0f32; t_s * N_BINS];
    let mut u = vec![0.0f32; t_s * IN_DIM];

    let mut re = [0.0f32; N_FFT];
    let mut im = [0.0f32; N_FFT];
    for t in 0..t_s {
        let fr = &padded[t * HOP..t * HOP + N_FFT];
        for i in 0..N_FFT {
            re[i] = fr[i] * win[i];
            im[i] = 0.0;
        }
        fft_512(&mut re, &mut im);
        let u_row = &mut u[t * IN_DIM..(t + 1) * IN_DIM];
        let lm_row = &mut log_mag_all[t * N_BINS..(t + 1) * N_BINS];
        let c_row = &mut cos_all[t * N_BINS..(t + 1) * N_BINS];
        let s_row = &mut sin_all[t * N_BINS..(t + 1) * N_BINS];
        for k in 0..N_BINS {
            let mag = (re[k] * re[k] + im[k] * im[k]).sqrt().max(1e-6);
            let lm = mag.ln();
            let c = re[k] / mag;
            let s = im[k] / mag;
            lm_row[k] = lm;
            c_row[k] = c;
            s_row[k] = s;
            u_row[k] = (lm + 5.0) * 0.25;
            u_row[N_BINS + k] = c;
            u_row[2 * N_BINS + k] = s;
        }
        if t < t_ling && (t + 1) * IN_LING <= x_ling.len() {
            u_row[3 * N_BINS..IN_DIM].copy_from_slice(&x_ling[t * IN_LING..(t + 1) * IN_LING]);
        }
    }

    let delta = model.forward(&u, t_s);

    // Overlap-add iSTFT (exact match to torch.istft center=True, length=lmax)
    let total_len = (t_s - 1) * HOP + N_FFT;
    let mut ola = vec![0.0f32; total_len];
    let mut wsum = vec![0.0f32; total_len];
    let inv_n = 1.0 / (N_FFT as f32);

    for t in 0..t_s {
        let d_row = &delta[t * (3 * N_BINS)..(t + 1) * (3 * N_BINS)];
        let lm_row = &log_mag_all[t * N_BINS..(t + 1) * N_BINS];
        let c_row = &cos_all[t * N_BINS..(t + 1) * N_BINS];
        let s_row = &sin_all[t * N_BINS..(t + 1) * N_BINS];
        for k in 0..N_BINS {
            let d_lm = d_row[k].clamp(-d_lm_clamp, d_lm_clamp);
            let mag_out = (lm_row[k] + d_lm).clamp(-15.0, 5.0).exp();
            let ru = c_row[k] + d_row[N_BINS + k];
            let iu = s_row[k] + d_row[2 * N_BINS + k];
            let inv_nu = 1.0 / (ru * ru + iu * iu + 1e-8).sqrt();
            let rk = mag_out * ru * inv_nu;
            let ik = mag_out * iu * inv_nu;
            // Conjugate input for inverse FFT via forward fft_512
            re[k] = rk;
            im[k] = -ik;
            if k > 0 && k < N_BINS - 1 {
                re[N_FFT - k] = rk;
                im[N_FFT - k] = ik;
            }
        }
        fft_512(&mut re, &mut im);
        let base = t * HOP;
        for i in 0..N_FFT {
            let wi = win[i];
            ola[base + i] += re[i] * inv_n * wi;
            wsum[base + i] += wi * wi;
        }
    }

    let inv_sc = 1.0 / sc;
    let mut y24_out = vec![0.0f32; n24];
    for i in 0..n24 {
        let ws = wsum[pad + i];
        y24_out[i] = if ws > 1e-8 { (ola[pad + i] / ws) * inv_sc } else { 0.0 };
    }
    resample_24k_to_48k(&y24_out, n48)
}

// ---------------------------------------------------------------------------
// WASM C ABI Exports
// ---------------------------------------------------------------------------
struct State {
    dur: Option<DurationModel>,
    motor: Option<MotorModel>,
    diva: Option<MotorModel>,
    diva_inv: Option<InverseModel>,
    inv: Option<InverseModel>,
    refine: Option<MotorModel>,
    bytes_buf: Vec<u8>,
    in_buf: Vec<f32>,
    out_buf: Vec<f32>,
    spk_out: [f32; 6],
    rms_out: Vec<f32>,
}

thread_local! {
    static STATE: RefCell<State> = RefCell::new(State {
        dur: None,
        motor: None,
        diva: None,
        diva_inv: None,
        inv: None,
        refine: None,
        bytes_buf: Vec::new(),
        in_buf: Vec::new(),
        out_buf: Vec::new(),
        spk_out: [0.0; 6],
        rms_out: Vec::new(),
    });
}

#[no_mangle]
pub extern "C" fn alloc_bytes(len: usize) -> *mut u8 {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        st.bytes_buf.resize(len, 0);
        st.bytes_buf.as_mut_ptr()
    })
}

#[no_mangle]
pub extern "C" fn alloc_input(len: usize) -> *mut f32 {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        st.in_buf.resize(len, 0.0);
        st.in_buf.as_mut_ptr()
    })
}

#[no_mangle]
pub extern "C" fn load_duration(len: usize) -> i32 {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        match DurationModel::load(&st.bytes_buf[..len]) {
            Ok(m) => { st.dur = Some(m); 1 }
            Err(_) => 0,
        }
    })
}

#[no_mangle]
pub extern "C" fn load_motor(len: usize) -> i32 {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        match MotorModel::load(&st.bytes_buf[..len]) {
            Ok(m) => { st.motor = Some(m); 1 }
            Err(_) => 0,
        }
    })
}

#[no_mangle]
pub extern "C" fn load_diva(len: usize) -> i32 {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        match MotorModel::load(&st.bytes_buf[..len]) {
            Ok(m) => { st.diva = Some(m); 1 }
            Err(_) => 0,
        }
    })
}

#[no_mangle]
pub extern "C" fn load_diva_inv(len: usize) -> i32 {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        match InverseModel::load(&st.bytes_buf[..len]) {
            Ok(m) => { st.diva_inv = Some(m); 1 }
            Err(_) => 0,
        }
    })
}

#[no_mangle]
pub extern "C" fn load_inverse(len: usize) -> i32 {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        match InverseModel::load(&st.bytes_buf[..len]) {
            Ok(m) => { st.inv = Some(m); 1 }
            Err(_) => 0,
        }
    })
}

#[no_mangle]
pub extern "C" fn load_refine(len: usize) -> i32 {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        match MotorModel::load(&st.bytes_buf[..len]) {
            Ok(m) => { st.refine = Some(m); 1 }
            Err(_) => 0,
        }
    })
}

/// Runs PhysRefineNetV2 on 48 kHz PCM + optional X_ling packed sequentially in in_buf:
///   in_buf[0..n_samples] = pcm48
///   in_buf[n_samples..n_samples + t_ling * 150] = X_ling (if t_ling > 0)
#[no_mangle]
pub extern "C" fn run_refine_pcm48(n_samples: usize, t_ling: usize, d_lm_clamp: f32) -> usize {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        let out = {
            let Some(m) = st.refine.as_ref() else { return 0; };
            let pcm = &st.in_buf[..n_samples];
            let x_end = (n_samples + t_ling * 150).min(st.in_buf.len());
            let x_ling = if t_ling > 0 && x_end > n_samples {
                &st.in_buf[n_samples..x_end]
            } else {
                &[]
            };
            refine_pcm48(m, pcm, x_ling, t_ling, d_lm_clamp)
        };
        let n = out.len();
        st.out_buf = out;
        n
    })
}

#[no_mangle]
pub extern "C" fn run_duration(p_len: usize) -> usize {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        let out = {
            let Some(m) = st.dur.as_ref() else { return 0; };
            m.forward(&st.in_buf[..p_len * m.in_dim], p_len)
        };
        let n = out.len();
        st.out_buf = out;
        n
    })
}

#[no_mangle]
pub extern "C" fn run_motor(t_len: usize) -> usize {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        let out = {
            let Some(m) = st.motor.as_ref() else { return 0; };
            m.forward(&st.in_buf[..t_len * m.in_dim], t_len)
        };
        let n = out.len();
        st.out_buf = out;
        n
    })
}

/// Runs HD Pure 3D model: supports both direct single-stage 66-D MotorV27-384 (zero bottleneck)
/// and legacy 2-stage 82-D DIVA -> FastInverse cascade.
#[no_mangle]
pub extern "C" fn run_diva(t_len: usize) -> usize {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        let (ctrl, spk) = {
            let Some(d) = st.diva.as_ref() else { return 0; };
            let out = d.forward(&st.in_buf[..t_len * d.in_dim], t_len);
            if d.out_dim == 66 {
                (out, [0.0f32; 6])
            } else {
                let Some(inv) = st.diva_inv.as_ref().or(st.inv.as_ref()) else { return 0; };
                inv.forward(&out, t_len)
            }
        };
        let n = ctrl.len();
        st.out_buf = ctrl;
        st.spk_out = spk;
        n
    })
}

/// Runs FastInverseV3 directly from normalized 82-D acoustic frames in in_buf
#[no_mangle]
pub extern "C" fn run_inverse_ac(t_len: usize) -> usize {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        let (ctrl, spk) = {
            let Some(inv) = st.inv.as_ref() else { return 0; };
            inv.forward(&st.in_buf[..t_len * inv.in_dim], t_len)
        };
        let n = ctrl.len();
        st.out_buf = ctrl;
        st.spk_out = spk;
        n
    })
}

/// Runs 48 kHz PCM -> 82-D full-band extractor -> FastInverseConformer -> returns T (frames)
#[no_mangle]
pub extern "C" fn run_inverse_pcm(n_samples: usize) -> usize {
    STATE.with(|s| {
        let mut st = s.borrow_mut();
        let (raw_ac, t_len) = extract_fullband_100hz(&st.in_buf[..n_samples]);
        if t_len == 0 {
            return 0;
        }
        let mut rms = Vec::with_capacity(t_len);
        for t in 0..t_len {
            rms.push(raw_ac[t * 82 + 79]);
        }
        let (ctrl, spk) = {
            let Some(m) = st.inv.as_ref() else { return 0; };
            let mut ac_norm = vec![0.0f32; t_len * 82];
            for t in 0..t_len {
                for d in 0..82 {
                    ac_norm[t * 82 + d] = (raw_ac[t * 82 + d] - m.a_mean[d]) / m.a_std[d];
                }
            }
            m.forward(&ac_norm, t_len)
        };
        st.out_buf = ctrl;
        st.spk_out = spk;
        st.rms_out = rms;
        t_len
    })
}

#[no_mangle]
pub extern "C" fn out_ptr() -> *const f32 {
    STATE.with(|s| s.borrow().out_buf.as_ptr())
}

#[no_mangle]
pub extern "C" fn spk_ptr() -> *const f32 {
    STATE.with(|s| s.borrow().spk_out.as_ptr())
}

#[no_mangle]
pub extern "C" fn rms_ptr() -> *const f32 {
    STATE.with(|s| s.borrow().rms_out.as_ptr())
}

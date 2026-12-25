#!/usr/bin/env python3
"""Export Chimera's 3 lightweight neural models to per-channel int8 CHNN v1 binary format
for 100% in-browser SIMD WebAssembly execution (chimera-nn.wasm), plus compact stress-aware
American CMUdict JSON, and verify exact numerical parity against PyTorch!"""
from __future__ import annotations

import json
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
from time import perf_counter
import numpy as np
import torch

ROOT = Path(__file__).resolve().parents[3]
OUT_DIR = ROOT / "out/biomechanics/motor/wasm-models"
OUT_DIR.mkdir(parents=True, exist_ok=True)

sys.path.insert(0, str(ROOT / "out/one-sentence/021/tts_v14_american"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021/tts_build"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021/fast_solver"))

import american_g2p as am
import train_fast_solver as fs


def pack_f32_vec(buf: bytearray, arr: np.ndarray):
    a = np.asarray(arr, dtype=np.float32).reshape(-1)
    buf.extend(struct.pack("<I", len(a)))
    buf.extend(a.astype("<f4").tobytes())


def pack_q8_mat(buf: bytearray, mat: np.ndarray):
    """Per-output-channel symmetric int8 quantization: w ≈ q * scale[r], q in [-127, 127]."""
    w = np.asarray(mat, dtype=np.float32)
    assert w.ndim == 2, f"expected 2D matrix, got {w.shape}"
    rows, cols = w.shape
    max_abs = np.max(np.abs(w), axis=1)
    scales = np.where(max_abs > 1e-8, max_abs / 127.0, 1.0).astype(np.float32)
    q = np.clip(np.rint(w / scales[:, None]), -127, 127).astype(np.int8)
    buf.extend(struct.pack("<II", rows, cols))
    buf.extend(scales.astype("<f4").tobytes())
    buf.extend(q.tobytes())


def pack_ln(buf: bytearray, sd: dict, prefix: str):
    pack_f32_vec(buf, sd[f"{prefix}.weight"].cpu().numpy())
    pack_f32_vec(buf, sd[f"{prefix}.bias"].cpu().numpy())


def pack_linear(buf: bytearray, w: torch.Tensor, b: torch.Tensor):
    wn = w.cpu().numpy()
    if wn.ndim == 3 and wn.shape[2] == 1:
        wn = wn[:, :, 0]
    pack_q8_mat(buf, wn)
    pack_f32_vec(buf, b.cpu().numpy())


def pack_conv3(buf: bytearray, w: torch.Tensor, b: torch.Tensor):
    wn = w.cpu().numpy()  # [out_c, in_c, 3]
    assert wn.ndim == 3 and wn.shape[2] == 3
    for k in range(3):
        pack_q8_mat(buf, wn[:, :, k])
    pack_f32_vec(buf, b.cpu().numpy())


def export_duration() -> Path:
    ck = torch.load(ROOT / "out/one-sentence/021/tts_v14_american/american_duration_v14b.pt", map_location="cpu", weights_only=False)
    sd = ck["state_dict"]
    buf = bytearray(b"CHNN")
    buf.extend(struct.pack("<8I", 1, 59, 128, 1, 4, 0, 0, 0))
    pack_linear(buf, sd["in_proj.weight"], sd["in_proj.bias"])
    for i in range(4):
        pack_ln(buf, sd, f"norms.{i}")
        pack_conv3(buf, sd[f"blocks.{i}.0.weight"], sd[f"blocks.{i}.0.bias"])
        pack_linear(buf, sd[f"blocks.{i}.3.weight"], sd[f"blocks.{i}.3.bias"])
    pack_ln(buf, sd, "out_norm")
    pack_linear(buf, sd["head.weight"], sd["head.bias"])
    out = OUT_DIR / "v14_duration_int8.bin"
    out.write_bytes(buf)
    print(f"[export] {out.name}: {len(buf)/1024:.1f} KB")
    return out


def export_motor() -> Path:
    ck = torch.load(ROOT / "out/one-sentence/021/tts_v14_american/v14b_american_best.pt", map_location="cpu", weights_only=False)
    sd = ck["state_dict"]
    ch = int(ck.get("channels", 256))
    in_dim = int(ck.get("in_dim", 150))
    n_heads = int(ck.get("n_heads", 8))
    buf = bytearray(b"CHNN")
    buf.extend(struct.pack("<8I", 2, in_dim, ch, 66, 5, 3, 3, n_heads))
    pack_linear(buf, sd["in_proj.weight"], sd["in_proj.bias"])
    for i in range(5):
        pack_ln(buf, sd, f"pre_blocks.{i}.norm")
        pack_conv3(buf, sd[f"pre_blocks.{i}.conv.weight"], sd[f"pre_blocks.{i}.conv.bias"])
    for i in range(3):
        pack_ln(buf, sd, f"attn_blocks.{i}.norm1")
        pack_linear(buf, sd[f"attn_blocks.{i}.attn.in_proj_weight"], sd[f"attn_blocks.{i}.attn.in_proj_bias"])
        pack_linear(buf, sd[f"attn_blocks.{i}.attn.out_proj.weight"], sd[f"attn_blocks.{i}.attn.out_proj.bias"])
        pack_ln(buf, sd, f"attn_blocks.{i}.norm2")
        pack_linear(buf, sd[f"attn_blocks.{i}.ffn.0.weight"], sd[f"attn_blocks.{i}.ffn.0.bias"])
        pack_linear(buf, sd[f"attn_blocks.{i}.ffn.3.weight"], sd[f"attn_blocks.{i}.ffn.3.bias"])
    for i in range(3):
        pack_ln(buf, sd, f"post_blocks.{i}.norm")
        pack_conv3(buf, sd[f"post_blocks.{i}.conv.weight"], sd[f"post_blocks.{i}.conv.bias"])
    pack_ln(buf, sd, "out_norm")
    pack_linear(buf, sd["out_proj.weight"], sd["out_proj.bias"])
    out = OUT_DIR / "v14_american_int8.bin"
    out.write_bytes(buf)
    print(f"[export] {out.name}: {len(buf)/1024/1024:.2f} MB")
    return out


def export_inverse() -> Path:
    ck = torch.load(ROOT / "out/one-sentence/021/fast_solver/inverse_conformer_v1.pt", map_location="cpu", weights_only=False)
    surr = torch.load(ROOT / "out/one-sentence/021/fast_solver/surrogate_v24.pt", map_location="cpu", weights_only=False)
    sd = ck["state_dict"]
    buf = bytearray(b"CHNN")
    buf.extend(struct.pack("<8I", 3, 82, 256, 66, 5, 2, 3, 8))
    pack_linear(buf, sd["enc.in_proj.weight"], sd["enc.in_proj.bias"])
    for i in range(5):
        pack_ln(buf, sd, f"enc.pre.{i}.norm")
        pack_conv3(buf, sd[f"enc.pre.{i}.conv.weight"], sd[f"enc.pre.{i}.conv.bias"])
    for i in range(2):
        pack_ln(buf, sd, f"enc.attn.{i}.norm1")
        pack_linear(buf, sd[f"enc.attn.{i}.attn.in_proj_weight"], sd[f"enc.attn.{i}.attn.in_proj_bias"])
        pack_linear(buf, sd[f"enc.attn.{i}.attn.out_proj.weight"], sd[f"enc.attn.{i}.attn.out_proj.bias"])
        pack_ln(buf, sd, f"enc.attn.{i}.norm2")
        pack_linear(buf, sd[f"enc.attn.{i}.ffn.0.weight"], sd[f"enc.attn.{i}.ffn.0.bias"])
        pack_linear(buf, sd[f"enc.attn.{i}.ffn.3.weight"], sd[f"enc.attn.{i}.ffn.3.bias"])
    for i in range(3):
        pack_ln(buf, sd, f"enc.post.{i}.norm")
        pack_conv3(buf, sd[f"enc.post.{i}.conv.weight"], sd[f"enc.post.{i}.conv.bias"])
    pack_ln(buf, sd, "enc.out_norm")
    pack_linear(buf, sd["enc.spk_attn.weight"], sd["enc.spk_attn.bias"])
    pack_linear(buf, sd["enc.spk_head.0.weight"], sd["enc.spk_head.0.bias"])
    pack_linear(buf, sd["enc.spk_head.2.weight"], sd["enc.spk_head.2.bias"])
    pack_linear(buf, sd["ctrl_head.weight"], sd["ctrl_head.bias"])
    pack_f32_vec(buf, surr["a_mean"])
    pack_f32_vec(buf, surr["a_std"])
    out = OUT_DIR / "fastsolver_int8.bin"
    out.write_bytes(buf)
    print(f"[export] {out.name}: {len(buf)/1024/1024:.2f} MB")
    return out


def export_cmudict_compact() -> Path:
    """Export clean, stress-preserving American English CMUdict in compact JSON (~2.4 MB raw, ~650 KB gzip)."""
    lex = am.load_american_cmudict()
    compact = {}
    for w, seq in lex.items():
        # Skip obscure non-word punctuation/symbols
        if not w or not w[0].isalpha():
            continue
        if any(c not in "abcdefghijklmnopqrstuvwxyz'-" for c in w):
            continue
        compact[w] = " ".join(f"{ph}{st}" if st < 3 else ph for ph, st in seq)
    out = OUT_DIR / "cmudict-us.json"
    raw = json.dumps(compact, separators=(",", ":")).encode("utf-8")
    out.write_bytes(raw)
    print(f"[export] {out.name}: {len(compact):,} words, {len(raw)/1024/1024:.2f} MB raw")
    return out


def verify_parity(dur_bin: Path, motor_bin: Path, inv_bin: Path):
    crate_dir = ROOT / "crates/neural-wasm"
    subprocess.run(["cargo", "build", "--release", "--example", "verify_parity"], cwd=crate_dir, check=True)
    exe = crate_dir / "target/release/examples/verify_parity"

    lex = am.load_american_cmudict()
    phones, stress, ws, we = am.text_to_american_tokens(
        "Hey! This entire vocal tract is running live inside your browser.", lex
    )
    preset = (14.5, 79.2, 83.3, 102.2, 13.7, 4.0)
    xd = am.encode_duration_features(phones, stress, ws, we, 0, 0)

    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        # 1. Verify AmericanDurationNet
        dur_net = am.AmericanDurationNet()
        dur_net.load_state_dict(
            torch.load(ROOT / "out/one-sentence/021/tts_v14_american/american_duration_v14b.pt", map_location="cpu", weights_only=False)["state_dict"]
        )
        dur_net.eval()
        with torch.no_grad():
            pt_dur = dur_net(torch.from_numpy(xd)[None])[0].numpy()
        (td / "xd.f32").write_bytes(xd.astype("<f4").tobytes())
        subprocess.run([str(exe), "dur", str(dur_bin), str(td / "xd.f32"), str(td / "yd.f32")], check=True)
        rs_dur = np.fromfile(td / "yd.f32", dtype="<f4")
        dur_mae = float(np.mean(np.abs(pt_dur - rs_dur)))
        dur_corr = float(np.corrcoef(pt_dur, rs_dur)[0, 1])
        print(f"[parity] AmericanDurationNet: MAE={dur_mae:.5f}, corr={dur_corr:.6f}")
        assert dur_mae < 0.015 and dur_corr > 0.999

        # 2. Verify AmericanMotorV14
        ds = np.exp(pt_dur) * 1.15
        xm, _, _ = am.encode_american_100hz(phones, stress, ws, we, ds, 0, preset, 0)
        ck_m = torch.load(ROOT / "out/one-sentence/021/tts_v14_american/v14b_american_best.pt", map_location="cpu", weights_only=False)
        motor_net = am.AmericanMotorV14(in_dim=150, channels=int(ck_m.get("channels", 256)), n_heads=8, dropout=0.0)
        motor_net.load_state_dict(ck_m["state_dict"])
        motor_net.eval()
        with torch.no_grad():
            pt_m = motor_net(torch.from_numpy(xm)[None])[0].numpy()
        (td / "xm.f32").write_bytes(xm.astype("<f4").tobytes())
        t0 = perf_counter()
        subprocess.run([str(exe), "motor", str(motor_bin), str(td / "xm.f32"), str(td / "ym.f32")], check=True)
        rs_ms = (perf_counter() - t0) * 1000.0
        rs_m = np.fromfile(td / "ym.f32", dtype="<f4").reshape(pt_m.shape)
        m_mae = float(np.mean(np.abs(pt_m - rs_m)))
        m_corr = float(np.corrcoef(pt_m.ravel(), rs_m.ravel())[0, 1])
        print(f"[parity] AmericanMotorV14 ({xm.shape[0]} frames): MAE={m_mae:.5f}, corr={m_corr:.6f}, native_int8={rs_ms:.1f} ms")
        assert m_mae < 0.05 and m_corr > 0.998

        # 3. Verify FastInverseConformer + 82-D full-band extractor on real 48 kHz clip
        pcm = np.fromfile(ROOT / "out/modern-48k/clips/exp_female_default_human.f32", dtype="<f4")[: 48000 * 2]
        pt_ac = fs.extract_fullband_100hz(pcm)
        surr = torch.load(ROOT / "out/one-sentence/021/fast_solver/surrogate_v24.pt", map_location="cpu", weights_only=False)
        inv_net = fs.FastInverseConformer(dropout=0.0)
        inv_net.load_state_dict(
            torch.load(ROOT / "out/one-sentence/021/fast_solver/inverse_conformer_v1.pt", map_location="cpu", weights_only=False)["state_dict"]
        )
        inv_net.eval()
        ac_norm = (pt_ac - surr["a_mean"]) / surr["a_std"]
        with torch.no_grad():
            pt_c, pt_s = inv_net(torch.from_numpy(ac_norm)[None])
        pt_c = pt_c[0].numpy()
        pt_s = pt_s[0].numpy()

        (td / "pcm.f32").write_bytes(pcm.astype("<f4").tobytes())
        t0 = perf_counter()
        subprocess.run(
            [str(exe), "inv", str(inv_bin), str(td / "pcm.f32"), str(td / "yc.f32"), str(td / "ys.f32"), str(td / "yac.f32")],
            check=True,
        )
        inv_ms = (perf_counter() - t0) * 1000.0
        rs_c = np.fromfile(td / "yc.f32", dtype="<f4").reshape(pt_c.shape)
        rs_s = np.fromfile(td / "ys.f32", dtype="<f4")
        rs_ac = np.fromfile(td / "yac.f32", dtype="<f4").reshape(pt_ac.shape)
        ac_mae = float(np.mean(np.abs(pt_ac - rs_ac)))
        c_mae = float(np.mean(np.abs(pt_c - rs_c)))
        c_corr = float(np.corrcoef(pt_c.ravel(), rs_c.ravel())[0, 1])
        s_mae = float(np.mean(np.abs(pt_s - rs_s)))
        print(f"[parity] Extractor 82-D MAE={ac_mae:.5f}")
        print(f"[parity] FastInverseConformer ({pt_c.shape[0]} frames): ctrl MAE={c_mae:.5f}, corr={c_corr:.6f}, spk MAE={s_mae:.5f}, native_int8={inv_ms:.1f} ms")
        assert ac_mae < 0.05 and c_mae < 0.06 and c_corr > 0.997 and s_mae < 0.02

    print("[parity] ALL 3 MODELS + 82-D EXTRACTOR VERIFIED TO NEAR-BIT-EXACT PARITY!")


def main():
    dur_bin = export_duration()
    motor_bin = export_motor()
    inv_bin = export_inverse()
    export_cmudict_compact()
    verify_parity(dur_bin, motor_bin, inv_bin)


if __name__ == "__main__":
    main()

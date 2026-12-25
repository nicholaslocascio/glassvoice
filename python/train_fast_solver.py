#!/usr/bin/env python3
"""FastSolver v1 Training Pipeline:
  1. Generate 2,400 diverse 100 Hz v24 Moving 3D trajectories across the full human voice range
     (male baritone 90 Hz -> female soprano 320 Hz + expressive glides + whispers with GlottalChink)
     seeded from Live TTS v12 + continuous speaker anatomy randomization + AR(1) exploration.
  2. Train UniversalSurrogateV24 (3.2M params, full-band 70-11,500 Hz 64-mel + 15 STOI + RMS +
     voicing + log-F0) for fast ~15 ms/step differentiable test-time optimization on MPS GPU.
  3. Train Model 1A: FastInverseConformer (2.8M params, non-causal Conformer-Conv1D) with
     microphone EQ/noise/bandwidth augmentation + Real-Human Unsupervised Surrogate Cycle Adaptation
     on 600 real SPIRE recordings (zero test overlap!).
  4. Train Model 1B: FastInverseFlowMatch (2.9M params, Conditional Rectified Flow / 8-step ODE)
     on the exact same dataset for a clean apples-to-apples A/B benchmark against regression.

Zero neural vocoder — every inference renders 100% genuine Moving 3D v24 physics."""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
import json
import math
import os
from pathlib import Path
import subprocess
import sys
from time import perf_counter
import numpy as np
import torch
from torch import nn
import torch.nn.functional as F

sys.path.insert(0, str(Path("tools/voice/motor").resolve()))
sys.path.insert(0, str(Path("tools/inverse").resolve()))
sys.path.insert(0, str(Path("out/one-sentence/021/tts_build").resolve()))

import train_v12_multispeaker as v12
from recordings import records as spire_records, audio as spire_audio, ENGLISH
from sp_labels import phonemes as spire_phonemes

ROOT = Path("out/checks/motor")
OUT_DIR = Path("out/one-sentence/021/fast_solver")
OUT_DIR.mkdir(parents=True, exist_ok=True)
SCRATCH = Path(os.environ.get("GLASSVOICE_SCRATCH", Path(__file__).resolve().parent.parent / "out/scratch"))
CACHE_DIR = SCRATCH / "fast_solver_cache"
CACHE_DIR.mkdir(parents=True, exist_ok=True)

RATE = 48000
HOP = 480     # 10 ms (100 Hz)
NFFT = 1024
NMEL = 64     # 70..11,500 Hz (full-band 48 kHz + 16 kHz maskable!)
NSTOI = 15
ACOUSTIC_DIM = NMEL + NSTOI + 3  # 82
NCTRL = v12.NCTRL   # 26 (incl. GlottalChink)
NMODES = v12.NMODES # 6
NDCT = v12.NDCT     # 12
CTRL_DIM = v12.CTRL_DIM  # 66
SPK_DIM = v12.SPK_DIM    # 6
CONT_DIM = NCTRL + NMODES + NDCT  # 44 continuous frame controls

# Continuous speaker anatomy ranges for universal voice coverage (baritone -> soprano -> whisper)
SPK_LO = np.array([9.0,  55.0, 80.0,  88.0,  2.0,  0.0], dtype=np.float32)
SPK_HI = np.array([20.5, 140.0, 102.0, 118.0, 42.0, 16.0], dtype=np.float32)
SPK_SPAN = (SPK_HI - SPK_LO).astype(np.float32)


def norm_spk(preset) -> np.ndarray:
    arr = np.asarray(preset, dtype=np.float32)
    return np.clip((arr - SPK_LO) / SPK_SPAN, 0.0, 1.0)


def denorm_spk(u: np.ndarray) -> tuple[float, ...]:
    arr = np.clip(u, 0.0, 1.0) * SPK_SPAN + SPK_LO
    return tuple(float(x) for x in arr)


def build_fullband_filterbanks():
    mel = lambda f: 2595.0 * np.log10(1.0 + f / 700.0)
    imel = lambda m: 700.0 * (10.0 ** (m / 2595.0) - 1.0)
    f_edges = [imel(mel(70.0) + (mel(11500.0) - mel(70.0)) * k / NMEL) for k in range(NMEL + 1)]
    edges = [int(np.clip(round(f * NFFT / RATE), 1, NFFT // 2)) for f in f_edges]
    mel_mat = np.zeros((NMEL, NFFT // 2 + 1), dtype=np.float32)
    mel_centers_hz = np.zeros(NMEL, dtype=np.float32)
    for k in range(NMEL):
        a = edges[k]
        b = min(NFFT // 2 + 1, max(a + 1, edges[k + 1]))
        mel_mat[k, a:b] = 1.0 / float(b - a)
        mel_centers_hz[k] = 0.5 * (f_edges[k] + f_edges[k + 1])

    stoi_mat = np.zeros((NSTOI, NFFT // 2 + 1), dtype=np.float32)
    for k in range(NSTOI):
        fc = 150.0 * (2.0 ** (k / 3.0))
        a = int(np.clip(round(fc * 2.0 ** (-1.0 / 6.0) * NFFT / RATE), 1, NFFT // 2 - 1))
        b = int(np.clip(max(a + 1, round(fc * 2.0 ** (1.0 / 6.0) * NFFT / RATE)), a + 1, NFFT // 2 + 1))
        stoi_mat[k, a:b] = 1.0

    hann = (0.5 * (1.0 - np.cos(2.0 * np.pi * np.arange(NFFT) / NFFT))).astype(np.float32)
    return mel_mat, stoi_mat, hann, mel_centers_hz


MEL_MAT, STOI_MAT, HANN, MEL_CENTERS_HZ = build_fullband_filterbanks()
MEL_16K_MASK = (MEL_CENTERS_HZ <= 6800.0).astype(np.float32)


def extract_fullband_100hz(pcm: np.ndarray) -> np.ndarray:
    """Fast vectorized full-band 100 Hz extractor: [64 log-mel (70..11.5kHz), 15 STOI, rms_db, voic, log_f0_st]."""
    x = pcm.astype(np.float32)
    rms = float(np.sqrt(np.mean(x * x) + 1e-12))
    x = x / max(rms, 1e-6)
    T = len(x) // HOP
    if T == 0:
        return np.zeros((0, ACOUSTIC_DIM), dtype=np.float32)

    padded = np.pad(x, (272, NFFT))
    frames = np.lib.stride_tricks.sliding_window_view(padded, NFFT)[::HOP][:T]
    rms_db = np.maximum(-65.0, 10.0 * np.log10(np.mean(frames * frames, axis=1) + 1e-11))

    X = np.fft.rfft(frames * HANN[None, :], axis=1)
    P = ((X.real * X.real + X.imag * X.imag) / float(NFFT * NFFT)).astype(np.float32)
    mel_e = np.maximum(-80.0, 10.0 * np.log10(P @ MEL_MAT.T + 1e-11))
    stoi_e = np.maximum(-70.0, 10.0 * np.log10(P @ STOI_MAT.T + 1e-11))

    # Decimated 6 kHz autocorrelation covering lag 13..94 => 63.8..461 Hz (bass -> soprano!)
    dec = frames[:, :960].reshape(T, 120, 8).mean(axis=2)
    dec = dec - dec.mean(axis=1, keepdims=True)
    best_r = np.zeros(T, dtype=np.float32)
    best_lag = np.full(T, 50, dtype=np.int32)
    for lag in range(13, 95):
        a = dec[:, :-lag]
        b = dec[:, lag:]
        num = np.sum(a * b, axis=1)
        den = np.sqrt(np.sum(a * a, axis=1) * np.sum(b * b, axis=1) + 1e-12)
        r = num / den
        upd = r > best_r
        best_r = np.where(upd, r, best_r)
        best_lag = np.where(upd, lag, best_lag)

    active = rms_db > -34.0
    voic = np.where(active, np.clip((best_r - 0.32) / 0.58, 0.0, 1.0), 0.0).astype(np.float32)
    f0_hz = 6000.0 / best_lag.astype(np.float32)
    log_f0 = np.where(
        active & (best_r > 0.40),
        np.clip(12.0 * np.log2(f0_hz / 110.0), -12.0, 24.0),
        0.0,
    ).astype(np.float32)

    out = np.empty((T, ACOUSTIC_DIM), dtype=np.float32)
    out[:, :NMEL] = mel_e
    out[:, NMEL : NMEL + NSTOI] = stoi_e
    out[:, NMEL + NSTOI] = rms_db
    out[:, NMEL + NSTOI + 1] = voic
    out[:, NMEL + NSTOI + 2] = log_f0
    return out


class ResBlock1D(nn.Module):
    def __init__(self, c: int, d: int, drop: float = 0.0):
        super().__init__()
        self.norm = nn.LayerNorm(c)
        self.conv = nn.Conv1d(c, c, kernel_size=3, padding=d, dilation=d)
        self.drop = nn.Dropout(drop) if drop > 0 else nn.Identity()

    def forward(self, x):
        h = self.norm(x.transpose(1, 2)).transpose(1, 2)
        return x + self.drop(F.silu(self.conv(h)))


class SelfAttnBlock(nn.Module):
    def __init__(self, c: int, n_heads: int = 8, drop: float = 0.06):
        super().__init__()
        self.norm1 = nn.LayerNorm(c)
        self.attn = nn.MultiheadAttention(c, n_heads, dropout=drop, batch_first=True)
        self.norm2 = nn.LayerNorm(c)
        self.ffn = nn.Sequential(
            nn.Linear(c, c * 2),
            nn.SiLU(),
            nn.Dropout(drop),
            nn.Linear(c * 2, c),
            nn.Dropout(drop),
        )

    def forward(self, x, pad_mask=None):
        h = self.norm1(x)
        a, _ = self.attn(h, h, h, key_padding_mask=pad_mask, need_weights=False)
        x = x + a
        return x + self.ffn(self.norm2(x))


class UniversalSurrogateV24(nn.Module):
    """Differentiable 100 Hz full-band v24 Moving 3D replica: [66 frame ctrl + 6 norm spk = 72] -> 82 acoustics."""
    def __init__(self, in_dim=CTRL_DIM + SPK_DIM, hidden=320, out_dim=ACOUSTIC_DIM):
        super().__init__()
        self.in_proj = nn.Conv1d(in_dim, hidden, 1)
        self.blocks = nn.ModuleList([ResBlock1D(hidden, d) for d in (1, 2, 4, 8, 16, 32, 1, 2, 4, 8)])
        self.out_norm = nn.LayerNorm(hidden)
        self.out_proj = nn.Conv1d(hidden, out_dim, 1)

    def forward(self, u):
        h = F.silu(self.in_proj(u.transpose(1, 2)))
        for b in self.blocks:
            h = b(h)
        h = self.out_norm(h.transpose(1, 2)).transpose(1, 2)
        return self.out_proj(h).transpose(1, 2)


class AudioEncoder(nn.Module):
    """Shared non-causal Conformer-Conv1D audio encoder: 82-D 100 Hz acoustics -> 256-D sequence + 6-D global spk."""
    def __init__(self, in_dim=ACOUSTIC_DIM, channels=256, n_heads=8, dropout=0.06):
        super().__init__()
        self.in_proj = nn.Conv1d(in_dim, channels, 1)
        self.pre = nn.ModuleList([ResBlock1D(channels, d, dropout) for d in (1, 2, 4, 8, 16)])
        self.attn = nn.ModuleList([SelfAttnBlock(channels, n_heads, dropout) for _ in range(2)])
        self.post = nn.ModuleList([ResBlock1D(channels, d, dropout) for d in (1, 2, 4)])
        self.out_norm = nn.LayerNorm(channels)
        self.spk_attn = nn.Linear(channels, 1)
        self.spk_head = nn.Sequential(
            nn.Linear(channels, 128),
            nn.SiLU(),
            nn.Linear(128, SPK_DIM),
        )

    def forward(self, ac_norm, valid_mask=None):
        h = F.silu(self.in_proj(ac_norm.transpose(1, 2)))
        for b in self.pre:
            h = b(h)
        ht = h.transpose(1, 2)
        pad_mask = (valid_mask < 0.5) if valid_mask is not None else None
        for ab in self.attn:
            ht = ab(ht, pad_mask=pad_mask)
        h = ht.transpose(1, 2)
        for b in self.post:
            h = b(h)
        feat = self.out_norm(h.transpose(1, 2))  # [B, T, C]
        # Attentive pooling over valid frames for utterance-level physical speaker anatomy
        logits = self.spk_attn(feat).squeeze(-1)
        if valid_mask is not None:
            logits = logits.masked_fill(valid_mask < 0.5, -1e9)
        w = F.softmax(logits, dim=-1).unsqueeze(-1)
        pooled = (feat * w).sum(dim=1)
        spk_logits = self.spk_head(pooled)  # sigmoid -> [0, 1] normalized SPK
        return feat, spk_logits


class FastInverseConformer(nn.Module):
    """Model 1A: Direct Non-Causal Conformer-Conv1D Inverse Solver (~10 ms inference)."""
    def __init__(self, channels=256, dropout=0.06):
        super().__init__()
        self.enc = AudioEncoder(ACOUSTIC_DIM, channels=channels, dropout=dropout)
        self.ctrl_head = nn.Linear(channels, CTRL_DIM)

    def forward(self, ac_norm, valid_mask=None):
        feat, spk_logits = self.enc(ac_norm, valid_mask=valid_mask)
        return self.ctrl_head(feat), torch.sigmoid(spk_logits)


class FastInverseFlowMatch(nn.Module):
    """Model 1B: Conditional Rectified Flow (Flow-Matching) Inverse Solver (8-step ODE, ~45 ms inference).
    Solves one-to-many articulatory mode-averaging by modeling p(controls | audio) via straight-line flow."""
    def __init__(self, channels=256, dropout=0.06):
        super().__init__()
        self.enc = AudioEncoder(ACOUSTIC_DIM, channels=channels, dropout=dropout)
        self.scan_head = nn.Linear(channels, 22)
        self.t_embed = nn.Sequential(
            nn.Linear(16, 64),
            nn.SiLU(),
            nn.Linear(64, channels),
        )
        self.vel_in = nn.Conv1d(channels + CONT_DIM, channels, 1)
        self.vel_blocks = nn.ModuleList([ResBlock1D(channels, d, dropout) for d in (1, 2, 4, 8, 1, 2)])
        self.vel_norm = nn.LayerNorm(channels)
        self.vel_out = nn.Conv1d(channels, CONT_DIM, 1)

    def _sinusoid_t(self, t_scalar: torch.Tensor) -> torch.Tensor:
        # t_scalar: [B] in [0, 1]
        freqs = torch.exp(torch.linspace(0.0, math.log(100.0), 8, device=t_scalar.device))
        ang = t_scalar[:, None] * freqs[None, :] * (2.0 * math.pi)
        return torch.cat([torch.sin(ang), torch.cos(ang)], dim=-1)

    def velocity(self, u_t, t_scalar, feat):
        # u_t: [B, T, 44], feat: [B, T, C]
        te = self.t_embed(self._sinusoid_t(t_scalar))[:, None, :]  # [B, 1, C]
        inp = torch.cat([feat + te, u_t], dim=-1).transpose(1, 2)
        h = F.silu(self.vel_in(inp))
        for b in self.vel_blocks:
            h = b(h)
        h = self.vel_norm(h.transpose(1, 2)).transpose(1, 2)
        return self.vel_out(h).transpose(1, 2)

    def forward_train(self, ac_norm, u1_cont, valid_mask=None):
        feat, spk_logits = self.enc(ac_norm, valid_mask=valid_mask)
        B = ac_norm.shape[0]
        t = torch.rand(B, device=ac_norm.device)
        u0 = torch.randn_like(u1_cont)
        u_t = (1.0 - t[:, None, None]) * u0 + t[:, None, None] * u1_cont
        v_pred = self.velocity(u_t, t, feat)
        v_target = u1_cont - u0
        return v_pred, v_target, self.scan_head(feat), torch.sigmoid(spk_logits)

    @torch.no_grad()
    def sample(self, ac_norm, valid_mask=None, steps: int = 8, deterministic: bool = True):
        feat, spk_logits = self.enc(ac_norm, valid_mask=valid_mask)
        scan_logits = self.scan_head(feat)
        B, T, _ = feat.shape
        if deterministic:
            u = torch.zeros((B, T, CONT_DIM), device=ac_norm.device, dtype=ac_norm.dtype)
        else:
            u = torch.randn((B, T, CONT_DIM), device=ac_norm.device, dtype=ac_norm.dtype)
        dt = 1.0 / float(steps)
        for s in range(steps):
            t = torch.full((B,), (s + 0.5) * dt, device=ac_norm.device, dtype=ac_norm.dtype)
            u = u + dt * self.velocity(u, t, feat)
        return u, scan_logits, torch.sigmoid(spk_logits)


def pack_cont_target(ctrl, modes, dct) -> np.ndarray:
    """Pack continuous controls into clean bounded [-1, 1] / [0, 1] target space [T, 44]:
    [26 norm_ctrl in [0,1], 6 modes/100 in [-0.8, 0.8], 12 dct in [-0.6, 0.6]]."""
    return np.concatenate([v12.norm_ctrl(ctrl), modes / 100.0, dct], axis=-1).astype(np.float32)


def make_surr_input_v24(ctrl, scans, modes, dct, preset) -> np.ndarray:
    T = len(ctrl)
    u = np.zeros((T, CTRL_DIM + SPK_DIM), dtype=np.float32)
    u[:, :NCTRL] = v12.norm_ctrl(ctrl)
    u[np.arange(T), NCTRL + np.clip(scans, 0, 21)] = 1.0
    u[:, NCTRL + 22 : NCTRL + 22 + NMODES] = modes / 100.0
    u[:, NCTRL + 22 + NMODES : CTRL_DIM] = dct
    u[:, CTRL_DIM:] = norm_spk(preset)[None, :]
    return u


def augment_acoustics_batch(A: torch.Tensor, rng_device) -> torch.Tensor:
    """Sim-to-real microphone augmentation on 82-D acoustics:
    random spectral tilt (+/- 4 dB across mel), random gain shift, random 7 kHz lowpass roll-off
    (simulating 16 kHz LibriSpeech!), and light mel noise floor."""
    B, T, _ = A.shape
    out = A.clone()
    # 1. Random linear spectral tilt across the 64 mel bands (-4..+4 dB)
    ramp = torch.linspace(-1.0, 1.0, NMEL, device=A.device)[None, None, :]
    tilt = (torch.rand(B, 1, 1, device=A.device) * 2.0 - 1.0) * 4.0
    out[:, :, :NMEL] = (out[:, :, :NMEL] + tilt * ramp).clamp(-80.0, 10.0)
    # 2. Random global level shift (+/- 3.5 dB)
    shift = (torch.rand(B, 1, 1, device=A.device) * 2.0 - 1.0) * 3.5
    out[:, :, :NMEL] = (out[:, :, :NMEL] + shift).clamp(-80.0, 10.0)
    out[:, :, NMEL : NMEL + NSTOI] = (out[:, :, NMEL : NMEL + NSTOI] + shift).clamp(-70.0, 10.0)
    out[:, :, NMEL + NSTOI] = (out[:, :, NMEL + NSTOI] + shift[:, :, 0]).clamp(-65.0, 10.0)
    # 3. 40% chance of 16 kHz brickwall simulation (>6.8 kHz mel attenuation)
    bw_drop = (torch.rand(B, 1, 1, device=A.device) < 0.40).float()
    hi_mask = torch.from_numpy((1.0 - MEL_16K_MASK)).to(A.device)[None, None, :]
    out[:, :, :NMEL] = (out[:, :, :NMEL] - bw_drop * hi_mask * 26.0).clamp(-80.0, 10.0)
    # 4. Light Gaussian jitter on mel/STOI (+/- 0.8 dB)
    out[:, :, : NMEL + NSTOI] = out[:, :, : NMEL + NSTOI] + torch.randn_like(out[:, :, : NMEL + NSTOI]) * 0.8
    return out


def acoustic_cycle_loss(pred_ac, ref_ac, active_mask, valid_mask, mel_band_mask=None):
    B, T, _ = pred_ac.shape
    pm, rm = pred_ac[:, :, :NMEL], ref_ac[:, :, :NMEL]
    ps, rs = pred_ac[:, :, NMEL : NMEL + NSTOI], ref_ac[:, :, NMEL : NMEL + NSTOI]
    prms, rrms = pred_ac[:, :, NMEL + NSTOI], ref_ac[:, :, NMEL + NSTOI]
    pv, rv = pred_ac[:, :, NMEL + NSTOI + 1], ref_ac[:, :, NMEL + NSTOI + 1]
    pf0, rf0 = pred_ac[:, :, NMEL + NSTOI + 2], ref_ac[:, :, NMEL + NSTOI + 2]

    act = (active_mask * valid_mask).unsqueeze(-1)
    act_sum = act.sum().clamp(min=1.0)
    val_sum = valid_mask.sum().clamp(min=1.0)

    w_mel = torch.ones(NMEL, device=pred_ac.device)
    w_mel[5:44] = 1.60
    w_mel[44:] = 1.25
    if mel_band_mask is not None:
        w_mel = w_mel * mel_band_mask
    w_sum = w_mel.sum().clamp(min=1e-6)

    d_mel = pm - rm
    mean_d = (d_mel * w_mel).sum(-1, keepdim=True) / w_sum
    l_mel_abs = (d_mel.abs() * w_mel * act).sum() / (act_sum * w_sum)
    l_mel_shp = ((d_mel - mean_d).abs() * w_mel * act).sum() / (act_sum * w_sum)

    if T > 2:
        act2 = (active_mask[:, 2:] * valid_mask[:, 2:] * valid_mask[:, :-2]).unsqueeze(-1)
        l_dmel = (((pm[:, 2:] - pm[:, :-2]) - (rm[:, 2:] - rm[:, :-2])).abs() * w_mel * act2).sum() / (act2.sum().clamp(min=1.0) * w_sum)
    else:
        l_dmel = torch.tensor(0.0, device=pred_ac.device)

    sil_m = (1.0 - active_mask) * valid_mask
    l_rms_act = ((prms - rrms).abs() * active_mask * valid_mask).sum() / act_sum
    l_rms_sil = (F.relu(prms - (-40.0)) * sil_m).sum() / sil_m.sum().clamp(min=1.0)
    l_voic = ((pv - rv).abs() * valid_mask).sum() / val_sum

    v_mask = (rv > 0.35).float() * valid_mask
    l_f0 = ((pf0 - rf0).abs() * v_mask).sum() / v_mask.sum().clamp(min=1.0)

    ps_lin = torch.pow(10.0, ps.clamp(-60.0, 10.0) / 20.0)
    rs_lin = torch.pow(10.0, rs.clamp(-60.0, 10.0) / 20.0)
    vm = valid_mask.unsqueeze(-1)
    mt_p = (ps_lin * vm).sum(1, keepdim=True) / vm.sum(1, keepdim=True).clamp(min=1.0)
    mt_r = (rs_lin * vm).sum(1, keepdim=True) / vm.sum(1, keepdim=True).clamp(min=1.0)
    dp_t, dr_t = (ps_lin - mt_p) * vm, (rs_lin - mt_r) * vm
    t_corr = (dp_t * dr_t).sum(1) / (torch.sqrt((dp_t ** 2).sum(1) * (dr_t ** 2).sum(1) + 1e-8))
    l_stoi_t = (1.0 - t_corr.clamp(-1.0, 1.0)).mean()

    ms_p = ps_lin.mean(-1, keepdim=True)
    ms_r = rs_lin.mean(-1, keepdim=True)
    dp_s, dr_s = ps_lin - ms_p, rs_lin - ms_r
    s_corr = (dp_s * dr_s).sum(-1) / (torch.sqrt((dp_s ** 2).sum(-1) * (dr_s ** 2).sum(-1) + 1e-8))
    l_stoi_s = ((1.0 - s_corr.clamp(-1.0, 1.0)) * active_mask * valid_mask).sum() / act_sum

    l_estoi = torch.tensor(0.0, device=pred_ac.device)
    if T >= 38:
        P_u = ps_lin.transpose(1, 2).unfold(2, 38, 6)
        R_u = rs_lin.transpose(1, 2).unfold(2, 38, 6)
        P_u = P_u - P_u.mean(dim=-1, keepdim=True)
        R_u = R_u - R_u.mean(dim=-1, keepdim=True)
        P_u = P_u / torch.sqrt((P_u ** 2).sum(dim=-1, keepdim=True) + 1e-8)
        R_u = R_u / torch.sqrt((R_u ** 2).sum(dim=-1, keepdim=True) + 1e-8)
        P_c = P_u - P_u.mean(dim=1, keepdim=True)
        R_c = R_u - R_u.mean(dim=1, keepdim=True)
        ec = (P_c * R_c).sum(dim=1) / torch.sqrt((P_c ** 2).sum(dim=1) * (R_c ** 2).sum(dim=1) + 1e-8)
        act_u = (active_mask * valid_mask).unfold(1, 38, 6).mean(dim=-1)
        blk_w = (act_u > 0.15).float()
        l_estoi = ((1.0 - ec.mean(dim=-1).clamp(-1.0, 1.0)) * blk_w).sum() / blk_w.sum().clamp(min=1.0)

    return (
        0.50 * l_mel_abs
        + 0.90 * l_mel_shp
        + 0.65 * l_dmel
        + 0.25 * l_rms_act
        + 0.45 * l_rms_sil
        + 2.20 * l_voic
        + 0.55 * l_f0
        + 4.50 * (0.55 * l_stoi_t + 0.45 * l_stoi_s)
        + 10.5 * l_estoi
    )


def sample_random_preset(rng: np.random.Generator) -> tuple[float, ...]:
    """Sample realistic coupled human vocal-fold + vocal-tract anatomy (baritone -> soprano)."""
    # Coupled gender/size axis u in [0, 1] (0 = deep baritone, 1 = high female) + individual scatter
    g = float(rng.uniform(0.0, 1.0))
    fs = float(np.clip(20.0 - 10.5 * g + rng.normal(0.0, 0.8), SPK_LO[0], SPK_HI[0]))
    st = float(np.clip(64.0 + 62.0 * g + rng.normal(0.0, 8.0), SPK_LO[1], SPK_HI[1]))
    ts = float(np.clip(95.0 - 11.5 * g + rng.normal(0.0, 2.5), SPK_LO[2], SPK_HI[2]))
    bk = float(np.clip(110.0 - 16.0 * g + rng.normal(0.0, 4.0), SPK_LO[3], SPK_HI[3]))
    rp = float(np.clip(rng.uniform(4.0, 38.0), SPK_LO[4], SPK_HI[4]))
    td = float(np.clip(rng.uniform(1.0, 14.0), SPK_LO[5], SPK_HI[5]))
    return (fs, st, ts, bk, rp, td)


def generate_or_load_dataset(device, spec_keys, spec_idx):
    cache_path = CACHE_DIR / "fast_solver_data_2400.pt"
    if cache_path.exists():
        print(f"Loading cached FastSolver dataset from {cache_path}...", flush=True)
        return torch.load(cache_path, map_location="cpu", weights_only=False)

    t0 = perf_counter()
    protos = v12.load_protos()
    train_items, _, _, _ = v12.load_all_datasets(protos)
    rng = np.random.default_rng(20261221)

    # Load Live TTS v12 checkpoint to produce realistic speech control trajectories as base manifold!
    ckpt = torch.load(Path("out/one-sentence/021/tts_build/v12_multispeaker/v12_r4.pt"), map_location=device, weights_only=False)
    net_v12 = v12.HumanControllerV12(in_dim=train_items[0]["x"].shape[1]).to(device)
    net_v12.load_state_dict(ckpt["state_dict"])
    net_v12.eval()

    # Sample 1,200 base utterances from the 2,189 multi-speaker pool -> generate 2,400 diverse v24 renders!
    # Plus 600 real human full-band acoustic targets for self-supervised sim-to-real cycle adaptation!
    n_base = 1200
    base_pick = rng.choice(len(train_items), size=n_base, replace=False).tolist()
    jobs = []
    meta_list = []

    print(f"Generating 2,400 diverse 100 Hz v24 trajectories (baritone -> soprano + whispers + expressive)...", flush=True)
    for idx_i, k in enumerate(base_pick):
        it = train_items[k]
        with torch.no_grad():
            out_np = net_v12(torch.from_numpy(it["x"])[None].to(device))[0].cpu().numpy()
        ctrl0, scans0, modes0, dct0 = v12.decode_controller_np(out_np, it["allow_vel"], it["is_sil"])
        T = len(ctrl0)
        sil_i = it["is_sil"] > 0.5

        # Variant A: Clean speech with continuous random speaker anatomy + mild pitch/chink variation
        preset_a = sample_random_preset(rng)
        ca = ctrl0.copy()
        if rng.random() < 0.5:
            ca[:, 15] = np.clip(ca[:, 15] + rng.uniform(-18.0, 18.0) + v12.smooth_ar1(T, 1, 10.0, rho=0.92, rng=rng)[:, 0], 0.0, 100.0)
        ca[:, 25] = np.clip(ca[:, 25] + rng.uniform(0.0, 6.0), 0.0, 35.0)
        ca[sil_i, 20] = 0.0; ca[sil_i, 21:24] = 0.0; ca[sil_i, 25] = 0.0
        jobs.append((f"a_{idx_i:04d}", preset_a, ca, scans0, modes0, dct0))
        meta_list.append((ca, scans0, modes0, dct0, preset_a))

        # Variant B: 20% whisper/breathy, 80% broad AR(1) articulatory + 12-DCT + Scan exploration!
        preset_b = sample_random_preset(rng)
        if rng.random() < 0.20:
            # Pure whisper / breathy mode (matches EARS whisper physics!)
            cb = ctrl0.copy()
            cb[:, 17] = np.clip(cb[:, 17] * rng.uniform(0.25, 0.55), 0.0, 100.0)  # open LCA
            cb[:, 18] = np.clip(cb[:, 18] * rng.uniform(0.25, 0.55), 0.0, 100.0)  # open IA
            cb[:, 19] = np.clip(rng.uniform(45.0, 82.0) + v12.smooth_ar1(T, 1, 8.0, rho=0.88, rng=rng)[:, 0], 0.0, 100.0)  # PCA open
            cb[:, 22] = np.clip(rng.uniform(60.0, 130.0) + v12.smooth_ar1(T, 1, 15.0, rho=0.86, rng=rng)[:, 0], 0.0, 160.0) # JetGlottis
            cb[:, 25] = np.clip(rng.uniform(18.0, 35.0) + v12.smooth_ar1(T, 1, 5.0, rho=0.88, rng=rng)[:, 0], 0.0, 35.0)  # GlottalChink
            cb[:, 20] = np.clip(cb[:, 20] * rng.uniform(0.8, 1.15), 0.0, 14.0)
            scb = scans0.copy()
            mb = np.clip(modes0 + v12.smooth_ar1(T, NMODES, 18.0, rho=0.86, rng=rng), -80.0, 80.0)
            db = np.clip(dct0 + v12.smooth_ar1(T, NDCT, 0.16, rho=0.88, rng=rng), -0.60, 0.60)
        else:
            cb = np.clip(ctrl0 + v12.smooth_ar1(T, NCTRL, v12.BIOMECH_SPAN * 0.18, rho=0.86, rng=rng), v12.BIOMECH_LO, v12.BIOMECH_HI)
            scb = scans0.copy()
            if rng.random() < 0.65:
                for _ in range(3):
                    p0 = int(rng.integers(0, max(1, T - 18)))
                    scb[p0 : min(T, p0 + int(rng.integers(10, 36)))] = int(rng.integers(0, 22))
            mb = np.clip(modes0 + v12.smooth_ar1(T, NMODES, 32.0, rho=0.86, rng=rng), -80.0, 80.0)
            db = np.clip(dct0 + v12.smooth_ar1(T, NDCT, 0.24, rho=0.88, rng=rng), -0.60, 0.60)
        cb[sil_i, 20] = 0.0; cb[sil_i, 21:24] = 0.0; cb[sil_i, 25] = 0.0; cb[sil_i, :15] = 0.0
        mb[sil_i] = 0.0; db[sil_i] = 0.0
        jobs.append((f"b_{idx_i:04d}", preset_b, cb, scb, mb, db))
        meta_list.append((cb, scb, mb, db, preset_b))

    # Render in batches of 600 so disk usage stays tiny & progress prints clearly
    A_list, U_surr, U_cont, SC_list, SPK_list = [], [], [], [], []
    for b0 in range(0, len(jobs), 600):
        t_b = perf_counter()
        sub_jobs = jobs[b0 : b0 + 600]
        pcms = v12.render_batch_v12(sub_jobs, spec_keys, spec_idx, tag_prefix=f"fs{b0}")
        for pcm, (c, sc, md, dc, pr) in zip(pcms, meta_list[b0 : b0 + 600]):
            A_list.append(extract_fullband_100hz(pcm))
            U_surr.append(make_surr_input_v24(c, sc, md, dc, pr))
            U_cont.append(pack_cont_target(c, md, dc))
            SC_list.append(sc.astype(np.int16))
            SPK_list.append(norm_spk(pr))
        print(f"  Rendered {b0 + len(sub_jobs)}/{len(jobs)} v24 clips ({perf_counter()-t_b:.1f}s)", flush=True)

    # Extract 600 REAL human SPIRE recordings (8 speakers, zero eval overlap!) for unsupervised cycle adaptation
    print("Extracting 600 real human SPIRE recordings for sim-to-real cycle adaptation...", flush=True)
    real_A = []
    split = v12.load_json(ROOT / "learning.json")
    train33_set = set(split["train"])
    val32_set = set(range(1, 289)) - train33_set
    forbidden = set()
    for p_dir, rng_u in [("train33", val32_set), ("held33", range(289, 361)), ("held8", range(401, 425)), ("held5", range(401, 425))]:
        for u in rng_u:
            jp = ROOT / f"{p_dir}/{u:03d}.json"
            if jp.exists():
                forbidden.add(tuple(ph for ph in v12.load_json(jp)["phones"] if ph != "sil"))
    for sp in ENGLISH["train"][0]:
        cnt = 0
        for wav_p, pt_p in spire_records(sp, 1, 288):
            utt = int(pt_p.stem[-4:])
            if sp == 33 and utt not in train33_set:
                continue
            try:
                ps, ds_cs, a, b = spire_phonemes(pt_p)
            except Exception:
                continue
            if tuple(ph for ph in ps if ph != "sil") in forbidden:
                continue
            wav = spire_audio(wav_p)
            seg = wav[a * 480 : b * 480]
            if len(seg) < (b - a) * 480:
                seg = np.pad(seg, (0, (b - a) * 480 - len(seg)))
            y = np.pad(seg, (20 * 480, (20 + (b - a) % 2) * 480)).astype(np.float32)
            real_A.append(extract_fullband_100hz(y))
            cnt += 1
            if cnt >= 75:
                break
    print(f"Extracted {len(real_A)} real human clips!", flush=True)

    all_A = np.concatenate(A_list, axis=0)
    a_mean = all_A.mean(axis=0).astype(np.float32)
    a_std = np.maximum(all_A.std(axis=0), 1e-3).astype(np.float32)
    payload = dict(
        U_surr=U_surr,
        U_cont=U_cont,
        SC=SC_list,
        SPK=SPK_list,
        A=A_list,
        real_A=real_A,
        a_mean=a_mean,
        a_std=a_std,
    )
    torch.save(payload, cache_path)
    print(f"Saved {len(A_list)} v24 pairs ({len(all_A):,} frames) + {len(real_A)} real clips in {perf_counter()-t0:.1f}s!", flush=True)
    return payload


def main():
    t_all = perf_counter()
    device = torch.device("mps" if torch.backends.mps.is_available() else "cpu")
    print(f"=== FastSolver v1 Training (Universal v24 Surrogate + Conformer vs FlowMatch) on {device} ===", flush=True)

    spec_keys = [
        (l.split("=")[0], float(l.split("=")[1]))
        for l in subprocess.check_output([v12.RREAL_V12, "--specs"], text=True).splitlines()
        if "=" in l
    ]
    _, spec_idx = v12.build_base_row(spec_keys, v12.SPK_PRESETS[33])

    data = generate_or_load_dataset(device, spec_keys, spec_idx)
    U_surr, U_cont, SC_list, SPK_list, A_list = data["U_surr"], data["U_cont"], data["SC"], data["SPK"], data["A"]
    real_A = data["real_A"]
    a_mean, a_std = data["a_mean"], data["a_std"]
    a_mean_t = torch.from_numpy(a_mean).to(device)
    a_std_t = torch.from_numpy(a_std).to(device)

    N = len(A_list)
    n_val = 120
    train_idx = np.arange(0, N - n_val)
    val_idx = np.arange(N - n_val, N)

    # ==================================================================
    # STAGE 1: Train UniversalSurrogateV24 (full-band 70-11,500 Hz)
    # ==================================================================
    surr_path = OUT_DIR / "surrogate_v24.pt"
    surr = UniversalSurrogateV24().to(device)
    print(f"\n[1/3] UniversalSurrogateV24 params = {sum(p.numel() for p in surr.parameters()):,}", flush=True)
    if surr_path.exists():
        ck = torch.load(surr_path, map_location=device, weights_only=False)
        surr.load_state_dict(ck["state_dict"])
        print(f"  Loaded existing {surr_path}", flush=True)
    else:
        opt = torch.optim.AdamW(surr.parameters(), lr=2.0e-3, weight_decay=1e-4)
        epochs = 26
        sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=epochs)
        for ep in range(1, epochs + 1):
            surr.train()
            np.random.shuffle(train_idx)
            tot, nb = 0.0, 0
            for b0 in range(0, len(train_idx), 16):
                bi = train_idx[b0 : b0 + 16]
                Tmax = max(len(U_surr[k]) for k in bi)
                U = torch.zeros(len(bi), Tmax, CTRL_DIM + SPK_DIM)
                A = torch.zeros(len(bi), Tmax, ACOUSTIC_DIM)
                M = torch.zeros(len(bi), Tmax)
                for j, k in enumerate(bi):
                    L = len(U_surr[k])
                    U[j, :L] = torch.from_numpy(U_surr[k])
                    A[j, :L] = torch.from_numpy(A_list[k])
                    M[j, :L] = 1.0
                U, A, M = U.to(device), A.to(device), M.to(device)
                An = (A - a_mean_t) / a_std_t
                pred = surr(U)
                l_f = ((pred - An).abs() * M.unsqueeze(-1)).sum() / (M.sum() * ACOUSTIC_DIM)
                dm = M[:, 1:] * M[:, :-1]
                l_d = (((pred[:, 1:, :NMEL] - pred[:, :-1, :NMEL]) - (An[:, 1:, :NMEL] - An[:, :-1, :NMEL])).abs() * dm.unsqueeze(-1)).sum() / (dm.sum() * NMEL).clamp(min=1.0)
                loss = l_f + 0.35 * l_d
                opt.zero_grad(); loss.backward()
                torch.nn.utils.clip_grad_norm_(surr.parameters(), 2.0)
                opt.step()
                tot += float(loss.item()); nb += 1
            sched.step()
            if ep in (1, 10, 18, epochs):
                surr.eval()
                v_mel_db, v_n = 0.0, 0
                with torch.no_grad():
                    for k in val_idx[:60]:
                        u_v = torch.from_numpy(U_surr[k])[None].to(device)
                        a_v = torch.from_numpy(A_list[k])[None].to(device)
                        p_v = surr(u_v) * a_std_t + a_mean_t
                        v_mel_db += float((p_v[:, :, :NMEL] - a_v[:, :, :NMEL]).abs().mean().item())
                        v_n += 1
                print(f"  [Surrogate ep {ep:2d}/{epochs}] train_loss={tot/nb:.4f} | val_mel_MAE={v_mel_db/v_n:.2f} dB", flush=True)
        torch.save({"state_dict": surr.state_dict(), "a_mean": a_mean, "a_std": a_std}, surr_path)
    for p in surr.parameters():
        p.requires_grad_(False)
    surr.eval()

    mel16_t = torch.from_numpy(MEL_16K_MASK).to(device)

    # ==================================================================
    # STAGE 2: Model 1A — FastInverseConformer (Supervised + Real-Human Cycle)
    # ==================================================================
    conf_path = OUT_DIR / "inverse_conformer_v1.pt"
    inv_conf = FastInverseConformer().to(device)
    print(f"\n[2/3] FastInverseConformer params = {sum(p.numel() for p in inv_conf.parameters()):,}", flush=True)
    if conf_path.exists():
        inv_conf.load_state_dict(torch.load(conf_path, map_location=device, weights_only=False)["state_dict"])
        print(f"  Loaded existing {conf_path}", flush=True)
    else:
        # Phase 2a: Supervised + Surrogate Cycle on 2,280 augmented v24 trajectories
        opt = torch.optim.AdamW(inv_conf.parameters(), lr=1.5e-3, weight_decay=2e-4)
        ep_a = 22
        sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=ep_a)
        for ep in range(1, ep_a + 1):
            inv_conf.train()
            np.random.shuffle(train_idx)
            tot_sup, tot_cyc, nb = 0.0, 0.0, 0
            for b0 in range(0, len(train_idx), 16):
                bi = train_idx[b0 : b0 + 16]
                Tmax = max(len(A_list[k]) for k in bi)
                A = torch.zeros(len(bi), Tmax, ACOUSTIC_DIM)
                UC = torch.zeros(len(bi), Tmax, CONT_DIM)
                SC = torch.zeros(len(bi), Tmax, dtype=torch.long)
                SPK = torch.zeros(len(bi), SPK_DIM)
                VM = torch.zeros(len(bi), Tmax)
                ACT = torch.zeros(len(bi), Tmax)
                for j, k in enumerate(bi):
                    L = len(A_list[k])
                    A[j, :L] = torch.from_numpy(A_list[k])
                    UC[j, :L] = torch.from_numpy(U_cont[k])
                    SC[j, :L] = torch.from_numpy(SC_list[k].astype(np.int64))
                    SPK[j] = torch.from_numpy(SPK_list[k])
                    VM[j, :L] = 1.0
                    ACT[j, :L] = (A[j, :L, NMEL + NSTOI] > (A[j, :L, NMEL + NSTOI].max() - 32.0)).float()
                A, UC, SC, SPK, VM, ACT = A.to(device), UC.to(device), SC.to(device), SPK.to(device), VM.to(device), ACT.to(device)
                A_aug = augment_acoustics_batch(A, device)
                An = (A_aug - a_mean_t) / a_std_t

                out, spk_p = inv_conf(An, valid_mask=VM)
                u_c = torch.sigmoid(out[:, :, :NCTRL])
                sc_l = out[:, :, NCTRL : NCTRL + 22]
                md_p = torch.tanh(out[:, :, NCTRL + 22 : NCTRL + 22 + NMODES]) * 0.80
                dc_p = torch.tanh(out[:, :, NCTRL + 22 + NMODES : CTRL_DIM]) * 0.60
                cont_p = torch.cat([u_c, md_p, dc_p], dim=-1)

                l_cont = ((cont_p - UC).abs() * VM.unsqueeze(-1)).sum() / (VM.sum() * CONT_DIM)
                l_sc = (F.cross_entropy(sc_l.reshape(-1, 22), SC.reshape(-1), reduction="none").reshape_as(VM) * VM).sum() / VM.sum()
                l_spk = (spk_p - SPK).abs().mean()
                l_sup = 6.0 * l_cont + 0.55 * l_sc + 3.0 * l_spk

                # Differentiable acoustic cycle loss through frozen v24 surrogate
                sc_probs = F.softmax(sc_l / 0.5, dim=-1)
                sc_hard = F.one_hot(sc_l.argmax(-1), 22).float()
                sc_st = sc_hard - sc_probs.detach() + sc_probs
                u_s = torch.cat([u_c, sc_st, md_p, dc_p, spk_p[:, None, :].expand(-1, Tmax, -1)], dim=-1)
                pred_ac = surr(u_s) * a_std_t + a_mean_t
                l_cyc = acoustic_cycle_loss(pred_ac, A, ACT, VM)

                loss = l_sup + (0.18 if ep >= 4 else 0.0) * l_cyc
                opt.zero_grad(); loss.backward()
                torch.nn.utils.clip_grad_norm_(inv_conf.parameters(), 2.0)
                opt.step()
                tot_sup += float(l_sup.item()); tot_cyc += float(l_cyc.item()); nb += 1
            sched.step()
            if ep in (1, 11, ep_a):
                print(f"  [Conformer PhaseA ep {ep:2d}/{ep_a}] sup={tot_sup/nb:.3f} | cyc={tot_cyc/nb:.3f}", flush=True)

        # Phase 2b: Real-Human Self-Supervised Cycle Adaptation (50% sim supervised + 50% real human cycle!)
        opt = torch.optim.AdamW(inv_conf.parameters(), lr=4.0e-4, weight_decay=2e-4)
        ep_b = 12
        sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=ep_b)
        real_idx = np.arange(len(real_A))
        for ep in range(1, ep_b + 1):
            inv_conf.train()
            np.random.shuffle(real_idx)
            np.random.shuffle(train_idx)
            tot_r, nb = 0.0, 0
            for b0 in range(0, len(real_idx), 16):
                rbi = real_idx[b0 : b0 + 16]
                sbi = train_idx[(b0) % (len(train_idx) - 16) : (b0) % (len(train_idx) - 16) + 16]
                # Real human unsupervised cycle step (masked <= 6.8 kHz since SPIRE is 16 kHz!)
                Tmax = max(len(real_A[k]) for k in rbi)
                Ar = torch.zeros(len(rbi), Tmax, ACOUSTIC_DIM)
                VMr = torch.zeros(len(rbi), Tmax)
                ACTr = torch.zeros(len(rbi), Tmax)
                for j, k in enumerate(rbi):
                    L = len(real_A[k])
                    Ar[j, :L] = torch.from_numpy(real_A[k])
                    VMr[j, :L] = 1.0
                    ACTr[j, :L] = (Ar[j, :L, NMEL + NSTOI] > (Ar[j, :L, NMEL + NSTOI].max() - 32.0)).float()
                Ar, VMr, ACTr = Ar.to(device), VMr.to(device), ACTr.to(device)
                out_r, spk_r = inv_conf((Ar - a_mean_t) / a_std_t, valid_mask=VMr)
                u_cr = torch.sigmoid(out_r[:, :, :NCTRL])
                sc_lr = out_r[:, :, NCTRL : NCTRL + 22]
                sc_pr = F.softmax(sc_lr / 0.45, dim=-1)
                sc_str = F.one_hot(sc_lr.argmax(-1), 22).float() - sc_pr.detach() + sc_pr
                md_r = torch.tanh(out_r[:, :, NCTRL + 22 : NCTRL + 22 + NMODES]) * 0.80
                dc_r = torch.tanh(out_r[:, :, NCTRL + 22 + NMODES : CTRL_DIM]) * 0.60
                u_sr = torch.cat([u_cr, sc_str, md_r, dc_r, spk_r[:, None, :].expand(-1, Tmax, -1)], dim=-1)
                pred_r = surr(u_sr) * a_std_t + a_mean_t
                l_real = acoustic_cycle_loss(pred_r, Ar, ACTr, VMr, mel_band_mask=mel16_t)
                l_sm = ((dc_r[:, 1:] - dc_r[:, :-1]) ** 2 * VMr[:, 1:].unsqueeze(-1)).mean() * 3.0 + ((u_cr[:, 1:, :15] - u_cr[:, :-1, :15]) ** 2 * VMr[:, 1:].unsqueeze(-1)).mean() * 1.5

                # Anchor batch on synthetic v24 pairs so anatomy stays physically grounded
                Ts = max(len(A_list[k]) for k in sbi)
                As = torch.zeros(len(sbi), Ts, ACOUSTIC_DIM)
                UCs = torch.zeros(len(sbi), Ts, CONT_DIM)
                SCs = torch.zeros(len(sbi), Ts, dtype=torch.long)
                SPKs = torch.zeros(len(sbi), SPK_DIM)
                VMs = torch.zeros(len(sbi), Ts)
                for j, k in enumerate(sbi):
                    L = len(A_list[k])
                    As[j, :L] = torch.from_numpy(A_list[k])
                    UCs[j, :L] = torch.from_numpy(U_cont[k])
                    SCs[j, :L] = torch.from_numpy(SC_list[k].astype(np.int64))
                    SPKs[j] = torch.from_numpy(SPK_list[k])
                    VMs[j, :L] = 1.0
                As, UCs, SCs, SPKs, VMs = As.to(device), UCs.to(device), SCs.to(device), SPKs.to(device), VMs.to(device)
                out_s, spk_s = inv_conf((augment_acoustics_batch(As, device) - a_mean_t) / a_std_t, valid_mask=VMs)
                cont_s = torch.cat([
                    torch.sigmoid(out_s[:, :, :NCTRL]),
                    torch.tanh(out_s[:, :, NCTRL + 22 : NCTRL + 22 + NMODES]) * 0.80,
                    torch.tanh(out_s[:, :, NCTRL + 22 + NMODES : CTRL_DIM]) * 0.60,
                ], dim=-1)
                l_sim = 5.0 * ((cont_s - UCs).abs() * VMs.unsqueeze(-1)).sum() / (VMs.sum() * CONT_DIM) \
                      + 0.4 * (F.cross_entropy(out_s[:, :, NCTRL : NCTRL + 22].reshape(-1, 22), SCs.reshape(-1), reduction="none").reshape_as(VMs) * VMs).sum() / VMs.sum() \
                      + 2.5 * (spk_s - SPKs).abs().mean()

                loss = 0.25 * l_real + l_sm + l_sim
                opt.zero_grad(); loss.backward()
                torch.nn.utils.clip_grad_norm_(inv_conf.parameters(), 2.0)
                opt.step()
                tot_r += float(l_real.item()); nb += 1
            sched.step()
            if ep in (1, 6, ep_b):
                print(f"  [Conformer Real-Adapt ep {ep:2d}/{ep_b}] real_human_ac_loss={tot_r/nb:.3f}", flush=True)
        torch.save({"state_dict": inv_conf.state_dict(), "a_mean": a_mean, "a_std": a_std}, conf_path)

    # ==================================================================
    # STAGE 3: Model 1B — FastInverseFlowMatch (Conditional Rectified Flow)
    # ==================================================================
    fm_path = OUT_DIR / "inverse_flowmatch_v1.pt"
    inv_fm = FastInverseFlowMatch().to(device)
    print(f"\n[3/3] FastInverseFlowMatch params = {sum(p.numel() for p in inv_fm.parameters()):,}", flush=True)
    if fm_path.exists():
        inv_fm.load_state_dict(torch.load(fm_path, map_location=device, weights_only=False)["state_dict"])
        print(f"  Loaded existing {fm_path}", flush=True)
    else:
        opt = torch.optim.AdamW(inv_fm.parameters(), lr=1.5e-3, weight_decay=2e-4)
        epochs_fm = 28
        sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=epochs_fm)
        for ep in range(1, epochs_fm + 1):
            inv_fm.train()
            np.random.shuffle(train_idx)
            tot_v, nb = 0.0, 0
            for b0 in range(0, len(train_idx), 16):
                bi = train_idx[b0 : b0 + 16]
                Tmax = max(len(A_list[k]) for k in bi)
                A = torch.zeros(len(bi), Tmax, ACOUSTIC_DIM)
                UC = torch.zeros(len(bi), Tmax, CONT_DIM)
                SC = torch.zeros(len(bi), Tmax, dtype=torch.long)
                SPK = torch.zeros(len(bi), SPK_DIM)
                VM = torch.zeros(len(bi), Tmax)
                for j, k in enumerate(bi):
                    L = len(A_list[k])
                    A[j, :L] = torch.from_numpy(A_list[k])
                    UC[j, :L] = torch.from_numpy(U_cont[k])
                    SC[j, :L] = torch.from_numpy(SC_list[k].astype(np.int64))
                    SPK[j] = torch.from_numpy(SPK_list[k])
                    VM[j, :L] = 1.0
                A, UC, SC, SPK, VM = A.to(device), UC.to(device), SC.to(device), SPK.to(device), VM.to(device)
                An = (augment_acoustics_batch(A, device) - a_mean_t) / a_std_t
                v_pred, v_tgt, sc_l, spk_p = inv_fm.forward_train(An, UC, valid_mask=VM)
                l_vel = ((v_pred - v_tgt) ** 2 * VM.unsqueeze(-1)).sum() / (VM.sum() * CONT_DIM)
                l_sc = (F.cross_entropy(sc_l.reshape(-1, 22), SC.reshape(-1), reduction="none").reshape_as(VM) * VM).sum() / VM.sum()
                l_spk = (spk_p - SPK).abs().mean()
                loss = l_vel + 0.30 * l_sc + 1.5 * l_spk
                opt.zero_grad(); loss.backward()
                torch.nn.utils.clip_grad_norm_(inv_fm.parameters(), 2.0)
                opt.step()
                tot_v += float(l_vel.item()); nb += 1
            sched.step()
            if ep in (1, 14, epochs_fm):
                print(f"  [FlowMatch ep {ep:2d}/{epochs_fm}] vel_mse={tot_v/nb:.4f}", flush=True)
        torch.save({"state_dict": inv_fm.state_dict(), "a_mean": a_mean, "a_std": a_std}, fm_path)

    print(f"\nALL 3 FASTSOLVER MODELS TRAINED & SAVED in {perf_counter()-t_all:.1f}s!", flush=True)


if __name__ == "__main__":
    main()

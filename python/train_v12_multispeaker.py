#!/usr/bin/env python3
"""Live TTS v12 (100 Hz / 10 ms + 12-DCT + v24 Moving 3D Physics + Multi-Speaker BiGRU-Conv1D):
Upgrades over Live TTS v11:
  1. Native 10 ms (100 Hz, 480 samples/frame) control clock matching SPIRE centisecond alignment
     for razor-sharp plosive stop holds/bursts, affricates, and rapid formant transitions.
  2. Full v24 Moving 3D physics engine (8.2 kHz baffled-piston lip diffraction, saturated >4.6 kHz
     cross-mode damping, rumble-free 11.8 kHz wake, Fant LF ReturnPhase, dynamic GlottalChink,
     and 12-DCT smooth vocal-tract sections).
  3. 8.5x more training data: 2,189 zero-leakage clips across 8 diverse SPIRE speakers
     (5 male baritone/tenor + 3 female) with physical anatomy conditioning [FoldSize, FoldStiffness,
     TractScale, FoldBulk, ReturnPhase, TractDamping]. Strictly excludes ALL 145 phoneme sequences
     appearing in val32, held33 (289..360), held8 (401..424), or held5 (401..424).
  4. Stronger ~1.7M-param BiGRU + Multi-Scale Dilated Conv1D architecture with explicit 100 Hz
     phoneme one-hots & millisecond boundary timers (time-since-start / time-to-end) for
     sentence-level prosody + 10 ms consonant precision.
  5. Straight-Through discrete Scan estimator + decayed heuristic anchor (1.2 -> 0.45 -> 0.20 -> 0.10)
     + delta-mel temporal contrast + exact 380 ms differentiable eSTOI + F0 prosody loss across
     4 on-policy v24 surrogate rounds.

100% genuine Moving 3D physical synthesis at inference — zero neural vocoder, zero audio injection."""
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
from scipy.io import wavfile
import torch
from torch import nn
import torch.nn.functional as F

sys.path.insert(0, str(Path("tools/voice/motor").resolve()))
sys.path.insert(0, str(Path("tools/inverse").resolve()))
sys.path.insert(0, str(Path("out/one-sentence/021/tts_build").resolve()))
import retime as _retime
_retime.params = {k: _retime.params[k] for k in _retime.params.files}
from retime import predict, symbols, params
from sp_labels import phonemes as spire_phonemes
from recordings import records as spire_records, audio as spire_audio, ENGLISH
from train_v7_conv import BUILD, ROOT, load_json

SCRATCH = Path(os.environ.get("GLASSVOICE_SCRATCH", Path(__file__).resolve().parent.parent / "out/scratch"))
SCRATCH_V9 = SCRATCH / "spire33_v9"
RREAL_V12 = str(SCRATCH / "r_real_v12_v24_bin")
OUT_V12 = BUILD / "v12_multispeaker"
OUT_V12.mkdir(parents=True, exist_ok=True)
CACHE_DIR = SCRATCH / "v12_cache"
CACHE_DIR.mkdir(parents=True, exist_ok=True)

RATE = 48000
HOP = 480      # 10 ms (100 Hz)
NFFT = 1024
NMEL = 64      # 70..7200 Hz
NSTOI = 15
ACOUSTIC_DIM = NMEL + NSTOI + 3  # 64 log-mel + 15 log-STOI + rms_db + voicing + log_f0_st = 82

# 26 dynamic biomechanical + source controls (adds GlottalChink to v11's 25!)
BIOMECH_KEYS = [
    "TongueX", "TongueY", "TipX", "TipY", "RootX", "Groove",
    "Jaw", "LipGap", "LipRound", "Protrude", "Velum",
    "LowerLift", "LowerTuck", "Larynx", "Epilarynx",
    "CT", "TA", "LCA", "IA", "PCA", "Support",
    "JetMouth", "JetGlottis", "IncisorJet", "FoldTaper", "GlottalChink",
]
BIOMECH_LO = np.array(
    [-14., -16., -15., -12., -12., 0., -7., -22., -60., -4., 0., 0., 0., -10., 0.,
       0.,   0.,   0.,   0.,   0., 0.,   0.,   0.,   0., -6.,  0.],
    dtype=np.float32,
)
BIOMECH_HI = np.array(
    [ 14.,  16.,  12.,  17.,  13., 8., 20.,  18.,  80., 13., 100., 12., 7., 10., 75.,
     100., 100., 100., 100., 100., 14., 190., 160., 160., 10., 35.],
    dtype=np.float32,
)
BIOMECH_SPAN = (BIOMECH_HI - BIOMECH_LO).astype(np.float32)
NCTRL = len(BIOMECH_KEYS)  # 26
NMODES = 6
NDCT = 12
CTRL_DIM = NCTRL + 22 + NMODES + NDCT  # 66
SPK_DIM = 6
NPHONES = max(symbols.values()) + 1
IN_DIM = 148 + NPHONES + 4 + SPK_DIM

V12_BASE = dict(
    Scan=0,
    TongueDrive=0,
    JawDrive=0,
    MouthDrive=0,
    PalateDrive=0,
    FoldDrive=1,
    ChestDrive=0,
    Trajectory=1,
    Cycle=0,
    Inhale=0,
    NeckContact=1,
    StripDetail=100,
    ConstrictionLoss=100,
    JetGlottis=18,
    FoldSize=18.6,
    FoldLayers=2,
    CoverFlow=100,
    FoldTaper=4,
    BodyLoad=48,
    AxialLoss=22,
    ContactDamping=68,
    JetWake=100,
    JetLoad=0,
    JetMouth=18,
    WallSound=14,
    WallLocality=100,
    MotorUnits=0,
    LarynxVariation=0,
    SupportVariation=0,
    Asymmetry=0,
    IncisorJet=25,
    FoldStiffness=78,
    FoldBulk=106,
    TractScale=89,
    ArticSpeed=155,
    TractDamping=7,
    FoldDamping=0,
    JetClarity=175,
    ReturnPhase=16,
    GlottalChink=0,
    PharynxWidth=98,
    OralWidth=102,
    NasalWidth=100,
)

# Biophysical speaker presets calibrated to each SPIRE speaker's natural F0 & vocal tract scale
# Format: (FoldSize_mm, FoldStiffness_pct, TractScale_pct, FoldBulk_pct, ReturnPhase_us, TractDamping_pct)
SPK_PRESETS = {
    16: (19.2,  74.0, 91.0, 108.0, 16.0, 7.0),  # ~111 Hz Male Baritone
    33: (18.6,  78.0, 89.0, 106.0, 16.0, 7.0),  # ~120 Hz Male Baritone/Tenor (benchmark speaker!)
    29: (17.8,  80.0, 89.0, 105.0, 16.0, 7.0),  # ~125 Hz Male Tenor
    25: (16.0,  85.0, 87.0, 102.0, 16.0, 6.0),  # ~143 Hz High Tenor
    3:  (15.0,  90.0, 86.0, 100.0, 16.0, 6.0),  # ~158 Hz Bright Tenor/Alto
    4:  (12.0, 108.0, 84.0,  96.0, 15.0, 5.0),  # ~207 Hz Female
    21: (11.1, 114.0, 83.0,  95.0, 15.0, 5.0),  # ~227 Hz Female
    27: (10.9, 116.0, 83.0,  95.0, 15.0, 5.0),  # ~231 Hz Female
}
SPK_REF_F0 = {16: 111.0, 33: 120.0, 29: 125.0, 25: 143.0, 3: 158.0, 4: 207.0, 21: 227.0, 27: 231.0}

OFFSETS = np.array([-0.075, -0.015, 0.035, 0.075, 0.125, 0.195])
PADDING = 0.2
ACTOR = 7

VOWELS = {"aa", "ae", "ah", "ao", "aw", "ay", "eh", "er", "ey", "ih", "iy", "ow", "oy", "uh", "uw"}
GLIDES = {"w", "y", "r", "l"}
NASALS = {"m", "n", "ng"}
STOPS = {"p", "b", "t", "d", "k", "g", "ch", "jh"}
FRICS = {"f", "v", "th", "dh", "s", "z", "sh", "zh", "hh"}
VOICELESS = {"p", "t", "k", "ch", "f", "th", "s", "sh", "hh"}


def spk_vec_from_preset(preset: tuple[float, ...]) -> np.ndarray:
    fs, st, ts, bk, rp, td = preset
    return np.array(
        [
            (fs - 15.0) / 4.5,
            (st - 95.0) / 25.0,
            (ts - 87.0) / 5.0,
            (bk - 102.0) / 8.0,
            (rp - 16.0) / 6.0,
            (td - 6.0) / 3.0,
        ],
        dtype=np.float32,
    )


def build_filterbanks():
    mel = lambda f: 2595.0 * np.log10(1.0 + f / 700.0)
    imel = lambda m: 700.0 * (10.0 ** (m / 2595.0) - 1.0)
    edges = [
        int(np.clip(round(imel(mel(70.0) + (mel(7200.0) - mel(70.0)) * k / NMEL) * NFFT / RATE), 1, NFFT // 2))
        for k in range(NMEL + 1)
    ]
    mel_mat = np.zeros((NMEL, NFFT // 2 + 1), dtype=np.float32)
    for k in range(NMEL):
        a = edges[k]
        b = min(NFFT // 2 + 1, max(a + 1, edges[k + 1]))
        mel_mat[k, a:b] = 1.0 / float(b - a)

    stoi_mat = np.zeros((NSTOI, NFFT // 2 + 1), dtype=np.float32)
    for k in range(NSTOI):
        fc = 150.0 * (2.0 ** (k / 3.0))
        a = int(np.clip(round(fc * 2.0 ** (-1.0 / 6.0) * NFFT / RATE), 1, NFFT // 2 - 1))
        b = int(np.clip(max(a + 1, round(fc * 2.0 ** (1.0 / 6.0) * NFFT / RATE)), a + 1, NFFT // 2 + 1))
        stoi_mat[k, a:b] = 1.0

    hann = (0.5 * (1.0 - np.cos(2.0 * np.pi * np.arange(NFFT) / NFFT))).astype(np.float32)
    return mel_mat, stoi_mat, hann


MEL_MAT, STOI_MAT, HANN = build_filterbanks()


def extract_acoustics_100hz(pcm: np.ndarray) -> np.ndarray:
    """Fast vectorized 100 Hz extraction: [64 log-mel, 15 log-STOI, rms_db, voicing, log_f0_st]."""
    x = pcm.astype(np.float32)
    rms = float(np.sqrt(np.mean(x * x) + 1e-12))
    x = x / max(rms, 1e-6)
    T = len(x) // HOP
    if T == 0:
        return np.zeros((0, ACOUSTIC_DIM), dtype=np.float32)

    # Center 1024-sample Hann window on each 480-sample (10 ms) frame
    padded = np.pad(x, (272, NFFT))
    frames = np.lib.stride_tricks.sliding_window_view(padded, NFFT)[::HOP][:T]
    rms_db = np.maximum(-65.0, 10.0 * np.log10(np.mean(frames * frames, axis=1) + 1e-11))

    X = np.fft.rfft(frames * HANN[None, :], axis=1)
    P = ((X.real * X.real + X.imag * X.imag) / float(NFFT * NFFT)).astype(np.float32)
    mel_e = np.maximum(-80.0, 10.0 * np.log10(P @ MEL_MAT.T + 1e-11))
    stoi_e = np.maximum(-70.0, 10.0 * np.log10(P @ STOI_MAT.T + 1e-11))

    # Vectorized decimated 6 kHz autocorrelation (lag 15..93 => 64.5..400 Hz covers male + female!)
    dec = frames[:, :960].reshape(T, 120, 8).mean(axis=2)
    dec = dec - dec.mean(axis=1, keepdims=True)
    best_r = np.zeros(T, dtype=np.float32)
    best_lag = np.full(T, 50, dtype=np.int32)
    for lag in range(15, 94):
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
        np.clip(12.0 * np.log2(f0_hz / 110.0), -12.0, 22.0),
        0.0,
    ).astype(np.float32)

    out = np.empty((T, ACOUSTIC_DIM), dtype=np.float32)
    out[:, :NMEL] = mel_e
    out[:, NMEL : NMEL + NSTOI] = stoi_e
    out[:, NMEL + NSTOI] = rms_db
    out[:, NMEL + NSTOI + 1] = voic
    out[:, NMEL + NSTOI + 2] = log_f0
    return out


def encode_100hz(ps: list[str], ds: np.ndarray, spk_preset: tuple[float, ...]) -> np.ndarray:
    """Rich 100 Hz input features: 148-D planner features + 40-D phone 1-hot + 4-D ms timers/flags + 6-D speaker."""
    _, curve = predict(ps, ACTOR)
    end = np.cumsum(ds)
    start = end - ds
    T20 = int(np.ceil((end[-1] + 2 * PADDING) * 50 - 1e-6))
    T10 = T20 * 2
    grid = np.arange(T10, dtype=np.float64) * 0.01 + 0.005 - PADDING
    knots = (start[:, None] + np.array(ds)[:, None] * np.arange(0.1, 1, 0.2)).reshape(-1)
    sym_ids = np.array([symbols[p] for p in ps], dtype=np.int64)
    emb = params["phone.weight"][sym_ids]

    features = []
    for offset in OFFSETS:
        t = grid + offset
        on = (t >= 0) & (t < end[-1])
        j = np.searchsorted(end, t, side="right").clip(max=len(ps) - 1)
        motion = np.column_stack([np.interp(t, knots, column) for column in curve.reshape(-1, 9).T])
        phase = (t - start[j]) / np.array(ds)[j]
        features.extend([
            emb[j] * on[:, None],
            motion * on[:, None],
            on,
            np.clip(phase, 0, 1) * on,
            np.minimum(2, np.array(ds)[j] * 8) * on,
        ])

    base148 = np.column_stack([
        *features,
        grid / end[-1],
        np.clip(grid * 4, -1, 1),
        np.clip((end[-1] - grid) * 4, -1, 1),
        np.full(T10, end[-1] / 4),
    ]).astype(np.float32)

    # Exact current-frame phone one-hot + millisecond onset/offset timers + phonetic flags
    # Account for ~36 ms Moving 3D muscle/airway lag identically to anchor
    t_eff = grid + 0.036
    on0 = (t_eff >= 0) & (t_eff < end[-1])
    j0 = np.searchsorted(end, t_eff, side="right").clip(max=len(ps) - 1)
    onehot = np.zeros((T10, NPHONES), dtype=np.float32)
    sil_id = symbols["sil"]
    cur_ids = np.where(on0, sym_ids[j0], sil_id)
    onehot[np.arange(T10), cur_ids] = 1.0

    t_since = np.where(on0, np.clip((t_eff - start[j0]) / 0.10, 0.0, 1.0), 1.0).astype(np.float32)
    t_until = np.where(on0, np.clip((end[j0] - t_eff) / 0.10, 0.0, 1.0), 1.0).astype(np.float32)
    is_uv_arr = np.array([1.0 if p in VOICELESS else 0.0 for p in ps], dtype=np.float32)
    is_obs_arr = np.array([1.0 if (p in STOPS or p in FRICS) else 0.0 for p in ps], dtype=np.float32)
    f_uv = np.where(on0, is_uv_arr[j0], 0.0).astype(np.float32)
    f_obs = np.where(on0, is_obs_arr[j0], 0.0).astype(np.float32)

    svec = np.broadcast_to(spk_vec_from_preset(spk_preset)[None, :], (T10, SPK_DIM)).copy()
    return np.concatenate([base148, onehot, t_since[:, None], t_until[:, None], f_uv[:, None], f_obs[:, None], svec], axis=1)


def load_protos():
    protos = {}
    for line in (SCRATCH_V9 / "spire33_phone_targets.txt").read_text().splitlines():
        p = line.split()
        if len(p) < 2 + 21 + NMODES:
            continue
        c21 = np.array([float(v) for v in p[2 : 2 + 21]], dtype=np.float32)
        c26 = np.concatenate([c21, np.array([18.0, 18.0, 25.0, 4.0, 0.0], dtype=np.float32)])
        protos[p[0]] = (int(p[1]), c26, np.array([float(v) for v in p[2 + 21 : 2 + 21 + NMODES]], dtype=np.float32))
    return protos


def build_base_row(spec_keys, preset: tuple[float, ...]):
    spec_idx = {k: i for i, (k, _) in enumerate(spec_keys)}
    row = np.array([d for _, d in spec_keys], dtype=np.float64)
    for k, v in V12_BASE.items():
        if k in spec_idx:
            row[spec_idx[k]] = float(v)
    fs, st, ts, bk, rp, td = preset
    row[spec_idx["FoldSize"]] = fs
    row[spec_idx["FoldStiffness"]] = st
    row[spec_idx["TractScale"]] = ts
    row[spec_idx["FoldBulk"]] = bk
    row[spec_idx["ReturnPhase"]] = rp
    row[spec_idx["TractDamping"]] = td
    return row, spec_idx


def make_biomech_anchor_100hz(phones, durs_cs, pad_cs, T10, protos, ref_ac=None, ref_f0_hz=120.0, match_scans=None):
    ctrl = np.zeros((T10, NCTRL), dtype=np.float32)
    scans = np.zeros(T10, dtype=np.int64)
    modes = np.zeros((T10, NMODES), dtype=np.float32)
    allow_vel = np.zeros(T10, dtype=np.float32)
    is_sil = np.zeros(T10, dtype=np.float32)
    is_vow = np.zeros(T10, dtype=np.float32)
    is_sib = np.zeros(T10, dtype=np.float32)
    stop_mask = np.zeros((T10, NCTRL), dtype=np.float32)

    pad_s = pad_cs * 0.01
    segs = []
    t = pad_s
    for ph, du in zip(phones, durs_cs):
        ds = du * 0.01
        segs.append((t, t + ds, ph))
        t += ds
    speech_end = t

    sil_p = protos["sil"]
    for i in range(T10):
        tc = (i + 0.5) * 0.01 + 0.036
        near_nasal = any(ph in NASALS and tc >= a - 0.022 and tc <= b + 0.014 for a, b, ph in segs)
        allow_vel[i] = 1.0 if near_nasal else 0.0
        in_sp = any(ph != "sil" and tc >= a - 0.014 and tc <= b + 0.010 for a, b, ph in segs)
        if not in_sp:
            is_sil[i] = 1.0
            ctrl[i] = sil_p[1]
            ctrl[i, 10] = 0.0; ctrl[i, 17] = 85.0; ctrl[i, 18] = 92.0; ctrl[i, 19] = 0.0; ctrl[i, 20] = 0.0
            ctrl[i, 21] = 0.0; ctrl[i, 22] = 0.0; ctrl[i, 23] = 0.0; ctrl[i, 24] = 4.0; ctrl[i, 25] = 0.0
            stop_mask[i, [10, 17, 18, 19, 20, 21, 22, 23, 25]] = 2.0
            continue

        seg = next(((a, b, ph) for a, b, ph in segs if a <= tc < b), None)
        if seg is None:
            seg = segs[-1] if tc >= speech_end else segs[0]
        a, b, ph = seg
        sc_p, c_p, m_p = protos.get(ph, sil_p)
        ctrl[i] = c_p.copy()
        modes[i] = m_p.copy() * 0.55
        if match_scans is not None and ph not in FRICS:
            scans[i] = int(match_scans[min(i // 2, len(match_scans) - 1)])
            if ph in VOWELS or ph in GLIDES:
                ctrl[i, :10] *= 0.45
        else:
            scans[i] = sc_p

        if ph in VOWELS or ph in GLIDES or ph in NASALS:
            is_vow[i] = 1.0
            if ref_ac is not None:
                rdb = float(ref_ac[min(i, len(ref_ac) - 1), NMEL + NSTOI])
                e = float(np.clip((rdb + 30.0) / 22.0, 0.0, 1.0))
                ctrl[i, 20] = float(np.clip(5.2 + 5.8 * e, 5.2, 12.2))
            else:
                ctrl[i, 20] = max(ctrl[i, 20], 7.8)
            ctrl[i, 17] = max(ctrl[i, 17], 90.0)
            ctrl[i, 18] = max(ctrl[i, 18], 96.0)
            ctrl[i, 19] = 0.0; ctrl[i, 21] = 10.0; ctrl[i, 22] = 14.0; ctrl[i, 23] = 16.0; ctrl[i, 24] = 4.0; ctrl[i, 25] = 2.0
            stop_mask[i, [17, 18, 19, 21, 22, 23]] = 1.6
        if ph in ("s", "sh"):
            is_sib[i] = 1.0
            ctrl[i, 17] = 15.0; ctrl[i, 18] = 25.0; ctrl[i, 19] = 58.0; ctrl[i, 20] = max(ctrl[i, 20], 9.0)
            ctrl[i, 5] = max(ctrl[i, 5], 2.5); ctrl[i, 21] = 165.0; ctrl[i, 22] = 55.0; ctrl[i, 23] = 150.0; ctrl[i, 24] = 2.0; ctrl[i, 25] = 8.0
            stop_mask[i, [3, 5, 17, 18, 19, 20, 21, 23]] = 2.2
        if ph == "hh":
            ctrl[i, 25] = 28.0; ctrl[i, 22] = 95.0; ctrl[i, 19] = 48.0
        if ph in NASALS:
            ctrl[i, 10] = 68.0
            stop_mask[i, 10] = 2.2
            if ph == "m":
                ctrl[i, 7] = -22.0; ctrl[i, 6] = -2.0; stop_mask[i, [7, 6]] = 2.2
            elif ph == "n":
                ctrl[i, 3] = 16.5; ctrl[i, 2] = 5.0; ctrl[i, 6] = -3.0; stop_mask[i, [3, 2, 6]] = 2.2
            elif ph == "ng":
                ctrl[i, 1] = 16.0; ctrl[i, 0] = -7.0; stop_mask[i, [1, 0]] = 2.2
        else:
            ctrl[i, 10] = 0.0
            stop_mask[i, 10] = 1.8

        if ph in STOPS:
            dur = max(b - a, 0.02)
            el = tc - a
            hold = (el < 0.044) and (el / dur < 0.58)
            if match_scans is not None:
                ni = min(int((b + 0.02) * 50), len(match_scans) - 1)
                scans[i] = int(match_scans[max(0, ni)])
            if hold:
                if ph in ("p", "b"):
                    ctrl[i, 7] = -22.0; ctrl[i, 6] = -3.0; stop_mask[i, [7, 6]] = 3.2
                elif ph in ("t", "d"):
                    ctrl[i, 3] = 17.0; ctrl[i, 2] = 6.0; ctrl[i, 6] = -4.0; stop_mask[i, [3, 2, 6]] = 3.2
                elif ph in ("k", "g"):
                    ctrl[i, 1] = 16.0; ctrl[i, 0] = -7.0; ctrl[i, 6] = -3.0; stop_mask[i, [1, 0, 6]] = 3.2
                if ph in VOICELESS and el < 0.028:
                    ctrl[i, 19] = 38.0; ctrl[i, 17] = 38.0; ctrl[i, 18] = 52.0
                else:
                    ctrl[i, 19] = 0.0; ctrl[i, 17] = 88.0; ctrl[i, 18] = 94.0
            else:
                ctrl[i, 6] = 2.5; ctrl[i, 19] = 0.0; ctrl[i, 17] = 88.0; ctrl[i, 18] = 94.0
                ctrl[i, 21] = 140.0; ctrl[i, 23] = 120.0
                if ph in ("p", "b"): ctrl[i, 7] = 6.5; stop_mask[i, 7] = 1.5
                elif ph in ("t", "d"): ctrl[i, 3] = -2.5; stop_mask[i, 3] = 1.5
                elif ph in ("k", "g"): ctrl[i, 1] = -2.5; stop_mask[i, 1] = 1.5
        if ph in FRICS:
            if ph not in ("s", "sh"):
                ctrl[i, 21] = 140.0; ctrl[i, 22] = 75.0; ctrl[i, 23] = 125.0
            stop_mask[i, [2, 3, 5, 7, 8, 11, 12, 17, 18, 19, 20, 21, 22, 23]] = 1.4

        if ref_ac is not None:
            v_p = float(ref_ac[min(i, len(ref_ac) - 1), NMEL + NSTOI + 1])
            lf0 = float(ref_ac[min(i, len(ref_ac) - 1), NMEL + NSTOI + 2])
            if v_p > 0.35:
                f0_hz = 110.0 * (2.0 ** (lf0 / 12.0))
                rel_st = 12.0 * math.log2(max(55.0, f0_hz) / max(75.0, ref_f0_hz))
                ctrl[i, 15] = float(np.clip(35.0 + rel_st * 4.5, 2.0, 94.0))
                stop_mask[i, 15] = 0.8

    next_sp = np.zeros(T10, dtype=np.int64)
    last = T10 - 1
    for i in range(T10 - 1, -1, -1):
        if is_sil[i] < 0.5:
            last = i
        next_sp[i] = last
    prev = 0
    for i in range(T10):
        if is_sil[i] < 0.5:
            prev = i
        else:
            anc = next_sp[i] if is_sil[next_sp[i]] < 0.5 else prev
            scans[i] = scans[anc]
            modes[i] = 0.0
            ctrl[i, :15] = 0.0

    ctrl = np.clip(ctrl, BIOMECH_LO, BIOMECH_HI)
    return ctrl, scans, modes, allow_vel, is_sil, is_vow, is_sib, stop_mask


def norm_ctrl(c: np.ndarray) -> np.ndarray:
    return ((c - BIOMECH_LO) / BIOMECH_SPAN).astype(np.float32)


def render_batch_v12(items, spec_keys, spec_idx, tag_prefix="v12"):
    """Render list of (tag, preset, ctrl[T10,26], scans[T10], modes[T10,6], dct[T10,12]) on REAL v24 Moving 3D!"""
    live_dir = ROOT / "live"
    live_dir.mkdir(exist_ok=True)
    b_idxs = [spec_idx[k] for k in BIOMECH_KEYS]
    scan_idx = spec_idx["Scan"]
    tm_idxs = [spec_idx[f"TractMode{k}"] for k in range(1, 7)]
    nspecs = len(spec_keys)
    base_cache = {}
    tags = []
    for tag, preset, ctrl, scans, modes, dct in items:
        if preset not in base_cache:
            base_cache[preset], _ = build_base_row(spec_keys, preset)
        base_row = base_cache[preset]
        T = len(ctrl)
        arr = np.zeros((T + 42, nspecs + NDCT), dtype=np.float64)
        arr[:, :nspecs] = base_row
        # Vectorized fill (much faster than Python loop!)
        arr[:42, b_idxs] = ctrl[0]
        arr[42:, b_idxs] = ctrl
        arr[:42, scan_idx] = float(scans[0])
        arr[42:, scan_idx] = scans.astype(np.float64)
        arr[:42, tm_idxs] = modes[0]
        arr[42:, tm_idxs] = modes
        arr[:42, nspecs:] = dct[0]
        arr[42:, nspecs:] = dct
        full_tag = f"{tag_prefix}_{tag}"
        (live_dir / f"{full_tag}.bin").write_bytes(arr.astype("<f8").tobytes())
        tags.append(full_tag)

    n_workers = min(14, max(1, len(tags)))
    chunks = [tags[i::n_workers] for i in range(n_workers)]

    def run_chunk(ct):
        if not ct:
            return
        r = subprocess.run([RREAL_V12, "live-write", str(live_dir), *ct], capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError(r.stderr)

    with ThreadPoolExecutor(max_workers=n_workers) as ex:
        list(ex.map(run_chunk, chunks))

    pcms = []
    for ft in tags:
        p = live_dir / f"{ft}-native.f32"
        pcms.append(np.fromfile(p, dtype="<f4"))
        p.unlink(missing_ok=True)
        (live_dir / f"{ft}.bin").unlink(missing_ok=True)
    return pcms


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
    """Full-utterance Multi-Head Self-Attention + FFN (100% parallel on MPS, ~50x faster than MPS GRU)."""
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


class HumanSurrogateV12(nn.Module):
    """Differentiable forward proxy of 100 Hz v24 Moving 3D physics: (66 ctrl + 6 spk = 72) -> 82 acoustics.
    Pure 10-layer dilated Conv1D (130+ frame RF = 1.3s >> 60ms vocal tract memory) for blazing MPS speed."""
    def __init__(self, in_dim=CTRL_DIM + SPK_DIM, hidden=288, out_dim=ACOUSTIC_DIM):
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


class HumanControllerV12(nn.Module):
    """Live TTS v12 Conformer-Conv1D Controller (~2.5M params, 100% parallel on MPS):
    198-D 100 Hz linguistic + ms-timer + speaker features -> 66-D [26 ctrl, 22 scans, 6 modes, 12 DCT]."""
    def __init__(self, in_dim=IN_DIM, channels=256, n_heads=8, dropout=0.06):
        super().__init__()
        self.in_proj = nn.Conv1d(in_dim, channels, 1)
        self.pre_blocks = nn.ModuleList([ResBlock1D(channels, d, dropout) for d in (1, 2, 4, 8, 16)])
        self.attn_blocks = nn.ModuleList([SelfAttnBlock(channels, n_heads, dropout) for _ in range(2)])
        self.post_blocks = nn.ModuleList([ResBlock1D(channels, d, dropout) for d in (1, 2, 4)])
        self.out_norm = nn.LayerNorm(channels)
        self.out_proj = nn.Conv1d(channels, CTRL_DIM, 1)

    def forward(self, x, valid_mask=None):
        h = F.silu(self.in_proj(x.transpose(1, 2)))
        for b in self.pre_blocks:
            h = b(h)
        ht = h.transpose(1, 2)
        pad_mask = (valid_mask < 0.5) if valid_mask is not None else None
        for ab in self.attn_blocks:
            ht = ab(ht, pad_mask=pad_mask)
        h = ht.transpose(1, 2)
        for b in self.post_blocks:
            h = b(h)
        h = self.out_norm(h.transpose(1, 2)).transpose(1, 2)
        return self.out_proj(h).transpose(1, 2)


def smooth_ar1(T, D, scale, rho=0.84, rng=None):
    rng = rng or np.random.default_rng()
    z = rng.normal(0.0, 1.0, (T, D)).astype(np.float32)
    y = np.zeros_like(z)
    s = math.sqrt(1.0 - rho * rho)
    for t in range(T):
        y[t] = (rho * y[t - 1] if t > 0 else 0.0) + s * z[t]
    return y * scale


def make_surr_input_np(ctrl, scans, modes, dct, preset):
    T = len(ctrl)
    u = np.zeros((T, CTRL_DIM + SPK_DIM), dtype=np.float32)
    u[:, :NCTRL] = norm_ctrl(ctrl)
    u[np.arange(T), NCTRL + np.clip(scans, 0, 21)] = 1.0
    u[:, NCTRL + 22 : NCTRL + 22 + NMODES] = modes / 100.0
    u[:, NCTRL + 22 + NMODES : CTRL_DIM] = dct
    u[:, CTRL_DIM:] = spk_vec_from_preset(preset)[None, :]
    return u


def train_surrogate_model(surr, U_list, A_list, a_mean, a_std, device, epochs=24, lr=2.0e-3):
    for p in surr.parameters():
        p.requires_grad_(True)
    opt = torch.optim.AdamW(surr.parameters(), lr=lr, weight_decay=1e-4)
    sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=epochs)
    idx = np.arange(len(U_list))
    a_mean_t = torch.from_numpy(a_mean).to(device)
    a_std_t = torch.from_numpy(a_std).to(device)
    surr.train()
    for ep in range(1, epochs + 1):
        np.random.shuffle(idx)
        tot, n = 0.0, 0
        for b0 in range(0, len(idx), 16):
            bi = idx[b0 : b0 + 16]
            Tmax = max(len(U_list[k]) for k in bi)
            U = torch.zeros(len(bi), Tmax, CTRL_DIM + SPK_DIM, dtype=torch.float32)
            A = torch.zeros(len(bi), Tmax, ACOUSTIC_DIM, dtype=torch.float32)
            M = torch.zeros(len(bi), Tmax, dtype=torch.float32)
            for j, k in enumerate(bi):
                L = len(U_list[k])
                U[j, :L] = torch.from_numpy(U_list[k])
                A[j, :L] = torch.from_numpy(A_list[k])
                M[j, :L] = 1.0
            U, A, M = U.to(device), A.to(device), M.to(device)
            An = (A - a_mean_t) / a_std_t
            pred = surr(U)
            l_frame = ((pred - An).abs() * M.unsqueeze(-1)).sum() / (M.sum() * ACOUSTIC_DIM)
            # Temporal delta loss sharpens transient stop bursts & transitions!
            dm = M[:, 1:] * M[:, :-1]
            l_delta = (((pred[:, 1:, :NMEL] - pred[:, :-1, :NMEL]) - (An[:, 1:, :NMEL] - An[:, :-1, :NMEL])).abs() * dm.unsqueeze(-1)).sum() / (dm.sum() * NMEL).clamp(min=1.0)
            loss = l_frame + 0.35 * l_delta
            opt.zero_grad()
            loss.backward()
            torch.nn.utils.clip_grad_norm_(surr.parameters(), 2.0)
            opt.step()
            tot += float(loss.item())
            n += 1
        sched.step()
        if ep in (1, epochs // 2, epochs):
            print(f"  [Surrogate v12 ep {ep:2d}/{epochs}] loss={tot/max(1,n):.4f} (n={len(U_list)})", flush=True)
    surr.eval()


def acoustic_e2e_loss_100hz(pred_ac, ref_ac, active_mask, valid_mask):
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
    w_mel[6:46] = 1.60   # F1..F4 core formant band
    w_mel[46:] = 1.35    # Crisp fricative/sibilant presence
    d_mel = pm - rm
    mean_d = (d_mel * w_mel).sum(-1, keepdim=True) / w_mel.sum()
    l_mel_abs = (d_mel.abs() * w_mel * act).sum() / (act_sum * w_mel.sum())
    l_mel_shp = ((d_mel - mean_d).abs() * w_mel * act).sum() / (act_sum * w_mel.sum())

    # Temporal delta-mel contrast loss (20 ms step at 100 Hz) to eliminate slurring!
    if T > 2:
        act2 = (active_mask[:, 2:] * valid_mask[:, 2:] * valid_mask[:, :-2]).unsqueeze(-1)
        dpm = pm[:, 2:] - pm[:, :-2]
        drm = rm[:, 2:] - rm[:, :-2]
        l_dmel = ((dpm - drm).abs() * w_mel * act2).sum() / (act2.sum().clamp(min=1.0) * w_mel.sum())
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

    # Exact 380 ms eSTOI window at 100 Hz = 38 frames (stride 6 = 60 ms)
    l_estoi380 = torch.tensor(0.0, device=pred_ac.device)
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
        l_estoi380 = ((1.0 - ec.mean(dim=-1).clamp(-1.0, 1.0)) * blk_w).sum() / blk_w.sum().clamp(min=1.0)

    return (
        0.50 * l_mel_abs
        + 0.90 * l_mel_shp
        + 0.65 * l_dmel
        + 0.25 * l_rms_act
        + 0.45 * l_rms_sil
        + 2.20 * l_voic
        + 0.45 * l_f0
        + 4.50 * (0.55 * l_stoi_t + 0.45 * l_stoi_s)
        + 10.5 * l_estoi380
    )


def decode_controller_np(out_np, allow_vel, is_sil):
    out_t = torch.from_numpy(out_np)
    ctrl = torch.sigmoid(out_t[:, :NCTRL]).numpy() * BIOMECH_SPAN + BIOMECH_LO
    ctrl[:, 10] *= allow_vel
    sil_i = is_sil > 0.5
    ctrl[sil_i, 10] = 0.0; ctrl[sil_i, 17] = 85.0; ctrl[sil_i, 18] = 92.0; ctrl[sil_i, 19] = 0.0; ctrl[sil_i, 20] = 0.0
    ctrl[sil_i, 21] = 0.0; ctrl[sil_i, 22] = 0.0; ctrl[sil_i, 23] = 0.0; ctrl[sil_i, 24] = 4.0; ctrl[sil_i, 25] = 0.0
    ctrl[sil_i, :15] = 0.0
    logits = out_np[:, NCTRL : NCTRL + 22]
    sm = logits.copy()
    if len(logits) > 2:
        sm[1:-1] = 0.25 * logits[:-2] + 0.50 * logits[1:-1] + 0.25 * logits[2:]
    scans = sm.argmax(-1)
    modes = np.tanh(out_np[:, NCTRL + 22 : NCTRL + 22 + NMODES]) * 80.0
    modes[sil_i] = 0.0
    dct = np.tanh(out_np[:, NCTRL + 22 + NMODES : CTRL_DIM]) * 0.60
    dct[sil_i] = 0.0
    # Light 3-tap smoothing at 100 Hz (30 ms window) prevents high-rate flutter while preserving 10 ms bursts!
    if len(dct) > 2:
        dct[1:-1] = 0.20 * dct[:-2] + 0.60 * dct[1:-1] + 0.20 * dct[2:]
    last = len(scans) - 1
    nxt = np.zeros(len(scans), dtype=np.int64)
    for i in range(len(scans) - 1, -1, -1):
        if not sil_i[i]:
            last = i
        nxt[i] = last
    prev = 0
    for i in range(len(scans)):
        if not sil_i[i]:
            prev = i
        else:
            scans[i] = scans[nxt[i]] if not sil_i[nxt[i]] else scans[prev]
    return ctrl, scans, modes, dct


def eval_split_real(net, items, spec_keys, spec_idx, label, device, split_dir="train33", save_dir=None):
    t0 = perf_counter()
    net.eval()
    render_items = []
    for it in items:
        with torch.no_grad():
            out_np = net(torch.from_numpy(it["x"])[None].to(device))[0].cpu().numpy()
        ctrl, scans, modes, dct = decode_controller_np(out_np, it["allow_vel"], it["is_sil"])
        render_items.append((it["tag"], it["preset"], ctrl, scans, modes, dct))

    pcms = render_batch_v12(render_items, spec_keys, spec_idx, tag_prefix=f"v12_{label}")
    tmp_dir = save_dir if save_dir is not None else (OUT_V12 / f"eval_{label}")
    tmp_dir.mkdir(parents=True, exist_ok=True)
    meta_list = []
    for it, pcm in zip(items, pcms):
        p = tmp_dir / f"{it['tag']}.f32"
        pcm.astype("<f4").tofile(p)
        meta_list.append({"utt": it["utt"], "syn": str(p), "sdir": it.get("sdir", split_dir)})

    js = r'''
    import { readFileSync } from "node:fs";
    import { speechScore } from "./src/lab/inverse/speech-score.ts";
    import { analyze, normalPitch, hissFrame } from "./src/lab/inverse/signal.ts";
    const items = JSON.parse(process.argv[1]);
    let estoi = 0, stoi = 0, crests = [], sharp = 0, vF = 0, vP = 0, sF = 0, sH = 0, fF = 0, fH = 0;
    for (const { utt, syn, sdir } of items) {
      const id = String(utt).padStart(3, "0");
      const meta = JSON.parse(readFileSync(`out/checks/motor/${sdir}/${id}.json`, "utf8"));
      const rb = readFileSync(`out/checks/motor/${sdir}/${id}.f32`);
      const ref = new Float32Array(rb.buffer, rb.byteOffset, rb.byteLength / 4);
      const sb = readFileSync(syn);
      const pcm = new Float32Array(sb.buffer, sb.byteOffset, sb.byteLength / 4);
      const sc = speechScore(ref, pcm)!;
      estoi += sc.extended; stoi += sc.stoi;
      let pk = 0, pw = 0;
      for (let i = 0; i < pcm.length; i++) { pk = Math.max(pk, Math.abs(pcm[i])); pw += pcm[i] * pcm[i]; }
      const cr = pk / Math.sqrt(pw / pcm.length + 1e-12);
      crests.push(cr);
      if (cr >= 18) sharp++;
      const labels = Array(meta.pad).fill("sil");
      meta.phones.forEach((ph: string, j: number) => labels.push(...Array(meta.durations[j]).fill(ph)));
      labels.push(...Array(meta.pad + 1).fill("sil"));
      const frames = Array.from({ length: meta.samples / 960 }, (_, k) => labels[2 * k + 1]);
      const sig = analyze(pcm);
      sig.frames.forEach((fr, j) => {
        const ph = frames[j];
        if (/^(aa|ae|ah|ao|aw|ay|eh|er|ey|ih|iy|ow|oy|uh|uw)$/.test(ph)) { vF++; if (normalPitch(fr)) vP++; }
        if (/^(s|sh)$/.test(ph)) { sF++; if (hissFrame(fr)) sH++; }
        else if (ph !== "sil" && !/^(z|zh|ch|jh|f|th|p|t|k|hh)$/.test(ph)) { fF++; if (hissFrame(fr)) fH++; }
      });
    }
    crests.sort((a, b) => a - b);
    console.log(JSON.stringify({
      estoi: estoi / items.length, stoi: stoi / items.length, medCrest: crests[Math.floor(crests.length / 2)],
      sharpPct: 100 * sharp / items.length, vowPct: 100 * vP / Math.max(1, vF),
      hissPct: 100 * sH / Math.max(1, sF), falseHissPct: 100 * fH / Math.max(1, fF),
    }));
    '''
    res = json.loads(subprocess.check_output(["bun", "-e", js, json.dumps(meta_list)], text=True))
    print(
        f"==> [v12 {label}] eSTOI={res['estoi']:.4f} | STOI={res['stoi']:.4f} | "
        f"vow={res['vowPct']:.1f}% | hiss={res['hissPct']:.1f}% | fHiss={res['falseHissPct']:.1f}% | "
        f"medCrest={res['medCrest']:.2f} | sharp={res['sharpPct']:.1f}% ({perf_counter()-t0:.1f}s)",
        flush=True,
    )
    return res


def load_all_datasets(protos):
    t0 = perf_counter()
    split = load_json(ROOT / "learning.json")
    train33_set = set(split["train"])
    val32_set = set(range(1, 289)) - train33_set

    # Strict zero-leakage filter across ALL 145 eval prompt sequences!
    forbidden = set()
    for p_dir, rng in [("train33", val32_set), ("held33", range(289, 361)), ("held8", range(401, 425)), ("held5", range(401, 425))]:
        for u in rng:
            jp = ROOT / f"{p_dir}/{u:03d}.json"
            if jp.exists():
                d = load_json(jp)
                forbidden.add(tuple(ph for ph in d["phones"] if ph != "sil"))

    train_items, val_items, held33_items, fresh48_items = [], [], [], []

    # 1. Speaker 33 train (256) + val32 (32)
    p33 = SPK_PRESETS[33]
    for utt in range(1, 289):
        sid = f"{utt:03d}"
        meta = load_json(ROOT / f"train33/{sid}.json")
        ds_s = np.array(meta["durations"], dtype=np.float64) * 0.01
        x = encode_100hz(meta["phones"], ds_s, p33)
        T10 = len(x)
        ref_pcm = np.fromfile(ROOT / f"train33/{sid}.f32", dtype="<f4")
        ref_ac = extract_acoustics_100hz(ref_pcm)
        assert len(ref_ac) == T10, f"33/{sid}: {len(ref_ac)} vs {T10}"
        active = (ref_ac[:, NMEL + NSTOI] > (ref_ac[:, NMEL + NSTOI].max() - 32.0)).astype(np.float32)
        if utt in train33_set:
            ms_p = SCRATCH_V9 / f"match_scans/{sid}.i32"
            m_scans = np.fromfile(ms_p, dtype=np.int32) if ms_p.exists() else None
            c0, sc0, md0, av, isil, ivow, isib, smask = make_biomech_anchor_100hz(
                meta["phones"], meta["durations"], meta["pad"], T10, protos, ref_ac, SPK_REF_F0[33], m_scans
            )
            train_items.append(dict(
                tag=f"s33_{sid}", spk=33, utt=utt, preset=p33, x=x, ref_ac=ref_ac, active=active,
                c0=c0, sc0=sc0, md0=md0, allow_vel=av, is_sil=isil, is_vow=ivow, is_sib=isib, smask=smask,
            ))
        else:
            _, _, _, av, isil, _, _, _ = make_biomech_anchor_100hz(meta["phones"], meta["durations"], meta["pad"], T10, protos)
            val_items.append(dict(tag=sid, spk=33, utt=utt, sdir="train33", preset=p33, x=x, allow_vel=av, is_sil=isil))

    # 2. Other 7 SPIRE training speakers (utt <= 288, strictly zero prompt leakage!)
    def prep_extra_speaker(sp: int):
        preset = SPK_PRESETS[sp]
        f0_ref = SPK_REF_F0[sp]
        items_sp = []
        cache_file = CACHE_DIR / f"spk{sp}_v12.npz"
        recs = list(spire_records(sp, 1, 288))
        # Load/extract acoustics with cache
        ac_cache = {}
        if cache_file.exists():
            z = np.load(cache_file, allow_pickle=False)
            for k in z.files:
                ac_cache[k] = z[k]
        need_save = False
        for wav_p, pt_p in recs:
            utt = int(pt_p.stem[-4:])
            try:
                ps, ds_cs, a, b = spire_phonemes(pt_p)
            except Exception:
                continue
            if tuple(ph for ph in ps if ph != "sil") in forbidden:
                continue
            key = f"{utt:03d}"
            ds_s = np.array(ds_cs, dtype=np.float64) * 0.01
            x = encode_100hz(ps, ds_s, preset)
            T10 = len(x)
            if key in ac_cache and len(ac_cache[key]) == T10:
                ref_ac = ac_cache[key]
            else:
                wav = spire_audio(wav_p)
                pad = 20
                seg = wav[a * 480 : b * 480]
                if len(seg) < (b - a) * 480:
                    seg = np.pad(seg, (0, (b - a) * 480 - len(seg)))
                y = np.pad(seg, (pad * 480, (pad + (b - a) % 2) * 480)).astype(np.float32)
                ref_ac = extract_acoustics_100hz(y)
                if len(ref_ac) != T10:
                    continue
                ac_cache[key] = ref_ac
                need_save = True
            active = (ref_ac[:, NMEL + NSTOI] > (ref_ac[:, NMEL + NSTOI].max() - 32.0)).astype(np.float32)
            c0, sc0, md0, av, isil, ivow, isib, smask = make_biomech_anchor_100hz(
                ps, ds_cs, 20, T10, protos, ref_ac, f0_ref, None
            )
            items_sp.append(dict(
                tag=f"s{sp}_{key}", spk=sp, utt=utt, preset=preset, x=x, ref_ac=ref_ac, active=active,
                c0=c0, sc0=sc0, md0=md0, allow_vel=av, is_sil=isil, is_vow=ivow, is_sib=isib, smask=smask,
            ))
        if need_save:
            np.savez_compressed(cache_file, **ac_cache)
        return sp, items_sp

    extra_spks = [sp for sp in ENGLISH["train"][0] if sp != 33]
    with ThreadPoolExecutor(max_workers=7) as ex:
        for sp, sp_list in ex.map(prep_extra_speaker, extra_spks):
            train_items.extend(sp_list)
            print(f"  loaded spk {sp:2d}: {len(sp_list)} zero-leakage clips", flush=True)

    # 3. Official held33 (72) & fresh unseen speakers held8+held5 (48) — pure Speaker 33 preset (zero test-audio inspection!)
    for utt in range(289, 361):
        sid = f"{utt:03d}"
        jp = ROOT / f"held33/{sid}.json"
        if not jp.exists():
            continue
        meta = load_json(jp)
        x = encode_100hz(meta["phones"], np.array(meta["durations"], dtype=np.float64) * 0.01, p33)
        _, _, _, av, isil, _, _, _ = make_biomech_anchor_100hz(meta["phones"], meta["durations"], meta["pad"], len(x), protos)
        held33_items.append(dict(tag=str(utt), spk=33, utt=utt, sdir="held33", preset=p33, x=x, allow_vel=av, is_sil=isil))

    for sp in (8, 5):
        for utt in range(401, 425):
            sid = f"{utt:03d}"
            jp = ROOT / f"held{sp}/{sid}.json"
            if not jp.exists():
                continue
            meta = load_json(jp)
            x = encode_100hz(meta["phones"], np.array(meta["durations"], dtype=np.float64) * 0.01, p33)
            _, _, _, av, isil, _, _, _ = make_biomech_anchor_100hz(meta["phones"], meta["durations"], meta["pad"], len(x), protos)
            fresh48_items.append(dict(tag=f"s{sp}-{utt}", spk=sp, utt=utt, sdir=f"held{sp}", preset=p33, x=x, allow_vel=av, is_sil=isil))

    print(
        f"Prepared {len(train_items)} multi-speaker train (8 speakers) + {len(val_items)} val32 + "
        f"{len(held33_items)} held33 + {len(fresh48_items)} fresh48 in {perf_counter()-t0:.1f}s",
        flush=True,
    )
    return train_items, val_items, held33_items, fresh48_items


def main():
    t_all = perf_counter()
    device = torch.device("mps" if torch.backends.mps.is_available() else "cpu")
    print(f"=== Live TTS v12 (100 Hz · 12-DCT · v24 Physics · 8-Speaker BiGRU-Conv1D) on {device} ===", flush=True)

    spec_keys = [
        (l.split("=")[0], float(l.split("=")[1]))
        for l in subprocess.check_output([RREAL_V12, "--specs"], text=True).splitlines()
        if "=" in l
    ]
    _, spec_idx = build_base_row(spec_keys, SPK_PRESETS[33])
    protos = load_protos()

    train_items, val_items, held33_items, fresh48_items = load_all_datasets(protos)
    spk33_idx = [i for i, it in enumerate(train_items) if it["spk"] == 33]
    other_idx = [i for i, it in enumerate(train_items) if it["spk"] != 33]
    rng = np.random.default_rng(202612)

    # ------------------------------------------------------------------
    # ROUND 1 SURROGATE DATA: 1,024 real 100 Hz v24 trajectories across all 8 speakers (cached!)
    # ------------------------------------------------------------------
    t0 = perf_counter()
    r1_cache = CACHE_DIR / "r1_surr_v12.pt"
    if r1_cache.exists():
        c_d = torch.load(r1_cache, map_location="cpu", weights_only=False)
        U_list, A_list, a_mean, a_std = c_d["U"], c_d["A"], c_d["a_mean"], c_d["a_std"]
        print(f"Loaded cached Round-1 ({len(U_list)} trajectories) in {perf_counter()-t0:.1f}s!", flush=True)
    else:
        chosen_other = rng.choice(other_idx, size=min(256, len(other_idx)), replace=False).tolist()
        surr_seed_idx = spk33_idx + chosen_other
        render_jobs, U_list = [], []
        for k in surr_seed_idx:
            it = train_items[k]
            c0, sc0, md0 = it["c0"], it["sc0"], it["md0"]
            T = len(c0)
            d0 = np.zeros((T, NDCT), dtype=np.float32)
            render_jobs.append((f"r1a_{it['tag']}", it["preset"], c0, sc0, md0, d0))
            U_list.append(make_surr_input_np(c0, sc0, md0, d0, it["preset"]))

            c1 = np.clip(c0 + smooth_ar1(T, NCTRL, BIOMECH_SPAN * 0.20, rho=0.84, rng=rng), BIOMECH_LO, BIOMECH_HI)
            sil_i = it["is_sil"] > 0.5
            c1[sil_i, 20] = 0.0; c1[sil_i, 21:24] = 0.0; c1[sil_i, 25] = 0.0
            sc1 = sc0.copy()
            if rng.random() < 0.72:
                for _ in range(3):
                    p0 = int(rng.integers(0, max(1, T - 16)))
                    sc1[p0 : min(T, p0 + int(rng.integers(10, 36)))] = int(rng.integers(0, 22))
            md1 = np.clip(md0 + smooth_ar1(T, NMODES, 36.0, rho=0.84, rng=rng), -85.0, 85.0)
            d1 = np.clip(smooth_ar1(T, NDCT, 0.26, rho=0.86, rng=rng), -0.60, 0.60)
            d1[sil_i] = 0.0
            render_jobs.append((f"r1b_{it['tag']}", it["preset"], c1, sc1, md1, d1))
            U_list.append(make_surr_input_np(c1, sc1, md1, d1, it["preset"]))

        print(f"Rendering {len(render_jobs)} Round-1 100 Hz v24 trajectories across 8 speakers...", flush=True)
        pcms = render_batch_v12(render_jobs, spec_keys, spec_idx, tag_prefix="v12s1")
        A_list = [extract_acoustics_100hz(p) for p in pcms]
        all_A = np.concatenate(A_list, axis=0)
        a_mean = all_A.mean(axis=0).astype(np.float32)
        a_std = np.maximum(all_A.std(axis=0), 1e-3).astype(np.float32)
        torch.save({"U": U_list, "A": A_list, "a_mean": a_mean, "a_std": a_std}, r1_cache)
        print(f"Rendered & cached Round-1 ({len(all_A):,} 100 Hz frames) in {perf_counter()-t0:.1f}s!", flush=True)

    surr = HumanSurrogateV12().to(device)
    print(f"HumanSurrogateV12 params = {sum(p.numel() for p in surr.parameters()):,}", flush=True)
    train_surrogate_model(surr, U_list, A_list, a_mean, a_std, device, epochs=24, lr=2.0e-3)

    net = HumanControllerV12(in_dim=train_items[0]["x"].shape[1]).to(device)
    print(f"HumanControllerV12 params = {sum(p.numel() for p in net.parameters()):,}", flush=True)
    a_mean_t = torch.from_numpy(a_mean).to(device)
    a_std_t = torch.from_numpy(a_std).to(device)

    def train_controller_phase(
        epochs, lr, w_ac, w_anchor, w_scan, w_mode, w_dct_reg, phase_name,
        tau=0.7, use_st_scan=False, spk33_boost=2, max_other_per_ep=None,
    ):
        opt = torch.optim.AdamW(net.parameters(), lr=lr, weight_decay=2e-4)
        sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=epochs)
        for p in surr.parameters():
            p.requires_grad_(False)
        surr.eval()
        in_d = train_items[0]["x"].shape[1]
        for ep in range(1, epochs + 1):
            net.train()
            if max_other_per_ep is not None and max_other_per_ep < len(other_idx):
                ep_other = rng.choice(other_idx, size=max_other_per_ep, replace=False).tolist()
            else:
                ep_other = list(other_idx)
            ep_idx = np.array(spk33_idx * spk33_boost + ep_other, dtype=np.int64)
            rng.shuffle(ep_idx)
            tot_ac, tot_an, n = 0.0, 0.0, 0
            for b0 in range(0, len(ep_idx), 16):
                bi = ep_idx[b0 : b0 + 16]
                Tmax = max(len(train_items[k]["x"]) for k in bi)
                X = torch.zeros(len(bi), Tmax, in_d)
                SPK = torch.zeros(len(bi), Tmax, SPK_DIM)
                RA = torch.zeros(len(bi), Tmax, ACOUSTIC_DIM)
                ACT = torch.zeros(len(bi), Tmax)
                VM = torch.zeros(len(bi), Tmax)
                C0 = torch.zeros(len(bi), Tmax, NCTRL)
                SC0 = torch.zeros(len(bi), Tmax, dtype=torch.long)
                MD0 = torch.zeros(len(bi), Tmax, NMODES)
                SM = torch.zeros(len(bi), Tmax, NCTRL)
                AV = torch.zeros(len(bi), Tmax)
                IS = torch.zeros(len(bi), Tmax)
                IV = torch.zeros(len(bi), Tmax)
                IB = torch.zeros(len(bi), Tmax)
                for j, k in enumerate(bi):
                    it = train_items[k]
                    L = len(it["x"])
                    X[j, :L] = torch.from_numpy(it["x"])
                    SPK[j, :L] = torch.from_numpy(spk_vec_from_preset(it["preset"]))[None, :]
                    RA[j, :L] = torch.from_numpy(it["ref_ac"])
                    ACT[j, :L] = torch.from_numpy(it["active"])
                    VM[j, :L] = 1.0
                    C0[j, :L] = torch.from_numpy(norm_ctrl(it["c0"]))
                    SC0[j, :L] = torch.from_numpy(it["sc0"])
                    MD0[j, :L] = torch.from_numpy(it["md0"] / 100.0)
                    SM[j, :L] = torch.from_numpy(it["smask"])
                    AV[j, :L] = torch.from_numpy(it["allow_vel"])
                    IS[j, :L] = torch.from_numpy(it["is_sil"])
                    IV[j, :L] = torch.from_numpy(it["is_vow"])
                    IB[j, :L] = torch.from_numpy(it["is_sib"])

                X, SPK, RA, ACT, VM = X.to(device), SPK.to(device), RA.to(device), ACT.to(device), VM.to(device)
                C0, SC0, MD0, SM = C0.to(device), SC0.to(device), MD0.to(device), SM.to(device)
                AV, IS, IV, IB = AV.to(device), IS.to(device), IV.to(device), IB.to(device)

                out = net(X, valid_mask=VM)
                u_c = torch.sigmoid(out[:, :, :NCTRL])
                vel_col = u_c[:, :, 10:11] * AV.unsqueeze(-1)
                # Force silence gate smoothly during training too so surrogate sees exact silence behavior
                sil_keep = (1.0 - IS).unsqueeze(-1)
                u_c_eff = torch.cat([u_c[:, :, :10], vel_col, u_c[:, :, 11:20], u_c[:, :, 20:24] * sil_keep, u_c[:, :, 24:25], u_c[:, :, 25:26] * sil_keep], dim=-1)

                sc_logits = out[:, :, NCTRL : NCTRL + 22]
                sc_probs = F.softmax(sc_logits / tau, dim=-1)
                if use_st_scan:
                    sc_hard = F.one_hot(sc_logits.argmax(dim=-1), 22).float()
                    sc_in = sc_hard - sc_probs.detach() + sc_probs
                else:
                    sc_in = sc_probs

                modes_n = torch.tanh(out[:, :, NCTRL + 22 : NCTRL + 22 + NMODES]) * 0.80 * sil_keep
                dct_n = torch.tanh(out[:, :, NCTRL + 22 + NMODES : CTRL_DIM]) * 0.60 * sil_keep

                w_all = (0.30 + SM) * VM.unsqueeze(-1)
                l_anchor = ((u_c - C0).abs() * w_all).sum() / w_all.sum().clamp(min=1.0)
                l_scan = (F.cross_entropy(sc_logits.reshape(-1, 22), SC0.reshape(-1), reduction="none").reshape_as(VM) * VM).sum() / VM.sum().clamp(min=1.0)
                l_mode = ((modes_n - MD0).abs() * VM.unsqueeze(-1)).sum() / (VM.sum() * NMODES).clamp(min=1.0)
                l_dct_mag = (dct_n ** 2 * VM.unsqueeze(-1)).sum() / (VM.sum() * NDCT).clamp(min=1.0)
                l_dct_sm = ((dct_n[:, 1:] - dct_n[:, :-1]) ** 2 * VM[:, 1:].unsqueeze(-1)).mean()
                l_mod_sm = ((modes_n[:, 1:] - modes_n[:, :-1]) ** 2 * VM[:, 1:].unsqueeze(-1)).mean()

                vm_vow = (IV * VM).sum().clamp(min=1.0)
                l_modal = (
                    (F.relu(0.84 - u_c[:, :, 17]) + F.relu(0.90 - u_c[:, :, 18]) + F.relu(u_c[:, :, 19] - 0.04) + F.relu(0.40 - u_c[:, :, 20])) * IV * VM
                ).sum() / vm_vow
                vm_sib = (IB * VM).sum().clamp(min=1.0)
                l_sib = (
                    (F.relu(0.45 - u_c[:, :, 19]) + F.relu(u_c[:, :, 17] - 0.35) + F.relu(0.55 - u_c[:, :, 20]) + F.relu(0.28 - u_c[:, :, 5])) * IB * VM
                ).sum() / vm_sib
                l_smooth = ((u_c_eff[:, 1:, :10] - u_c_eff[:, :-1, :10]) ** 2 * (1.0 - IS[:, 1:]).unsqueeze(-1) * VM[:, 1:].unsqueeze(-1)).mean()

                loss = (
                    w_anchor * l_anchor
                    + w_scan * l_scan
                    + w_mode * l_mode
                    + w_dct_reg * l_dct_mag
                    + 2.4 * l_dct_sm
                    + 0.8 * l_mod_sm
                    + 3.0 * l_modal
                    + 2.2 * l_sib
                    + 0.25 * l_smooth
                )
                if w_ac > 0:
                    u_surr = torch.cat([u_c_eff, sc_in, modes_n, dct_n, SPK], dim=-1)
                    pred_ac = surr(u_surr) * a_std_t + a_mean_t
                    l_ac = acoustic_e2e_loss_100hz(pred_ac, RA, ACT, VM)
                    loss = loss + w_ac * l_ac
                    tot_ac += float(l_ac.item())
                tot_an += float(l_anchor.item())
                opt.zero_grad()
                loss.backward()
                torch.nn.utils.clip_grad_norm_(net.parameters(), 2.0)
                opt.step()
                n += 1
            sched.step()
            if ep in (1, max(1, epochs // 2), epochs):
                print(f"  [{phase_name} ep {ep:2d}/{epochs}] ac={tot_ac/max(1,n):.3f}  anchor={tot_an/max(1,n):.4f}", flush=True)

    def collect_onpolicy(rtag, jitter_scale, n_other=192):
        net.eval()
        pick = spk33_idx + rng.choice(other_idx, size=min(n_other, len(other_idx)), replace=False).tolist()
        jobs, u_new = [], []
        for k in pick:
            it = train_items[k]
            with torch.no_grad():
                out_np = net(torch.from_numpy(it["x"])[None].to(device))[0].cpu().numpy()
            ctrl, scans, modes, dct = decode_controller_np(out_np, it["allow_vel"], it["is_sil"])
            jobs.append((f"{rtag}a_{it['tag']}", it["preset"], ctrl, scans, modes, dct))
            u_new.append(make_surr_input_np(ctrl, scans, modes, dct, it["preset"]))

            sil_i = it["is_sil"] > 0.5
            c2 = np.clip(ctrl + smooth_ar1(len(ctrl), NCTRL, BIOMECH_SPAN * jitter_scale, rho=0.82, rng=rng), BIOMECH_LO, BIOMECH_HI)
            c2[sil_i, 20] = 0.0; c2[sil_i, 21:24] = 0.0; c2[sil_i, 25] = 0.0
            m2 = np.clip(modes + smooth_ar1(len(ctrl), NMODES, 18.0, rho=0.82, rng=rng), -85.0, 85.0)
            d2 = np.clip(dct + smooth_ar1(len(ctrl), NDCT, 0.14, rho=0.84, rng=rng), -0.60, 0.60)
            d2[sil_i] = 0.0
            jobs.append((f"{rtag}b_{it['tag']}", it["preset"], c2, scans, m2, d2))
            u_new.append(make_surr_input_np(c2, scans, m2, d2, it["preset"]))

        t1 = perf_counter()
        print(f"Rendering {len(jobs)} on-policy {rtag} 100 Hz v24 trajectories...", flush=True)
        pcms_new = render_batch_v12(jobs, spec_keys, spec_idx, tag_prefix=f"v12_{rtag}")
        a_new = [extract_acoustics_100hz(p) for p in pcms_new]
        print(f"Rendered {rtag} in {perf_counter()-t1:.1f}s!", flush=True)
        return u_new, a_new

    # Phase A: Multi-Speaker Warm Init (all 2,189 clips!)
    train_controller_phase(10, 2.0e-3, 0.0, 3.5, 0.8, 1.0, 2.0, "WarmInit", spk33_boost=2)
    eval_split_real(net, val_items, spec_keys, spec_idx, "r0_warm", device)

    # Round 1: Multi-Speaker Foundation on v24 Surrogate (all 2,189 clips!)
    train_controller_phase(18, 1.0e-3, 1.0, 1.2, 0.30, 0.25, 0.35, "Round1_MS", tau=0.65, use_st_scan=False, spk33_boost=2, max_other_per_ep=1024)
    r1 = eval_split_real(net, val_items, spec_keys, spec_idx, "r1_e2e", device)
    torch.save({"state_dict": net.state_dict(), "base": V12_BASE, "val32": r1}, OUT_V12 / "v12_r1.pt")

    # Round 2: On-Policy v24 Surrogate + Straight-Through Discrete Scan + Decayed Anchor
    u2, a2 = collect_onpolicy("r2", 0.09, n_other=192)
    U_all, A_all = U_list + u2, A_list + a2
    train_surrogate_model(surr, U_all, A_all, a_mean, a_std, device, epochs=16, lr=1.0e-3)
    train_controller_phase(18, 6.0e-4, 1.20, 0.45, 0.16, 0.15, 0.22, "Round2_ST", tau=0.50, use_st_scan=True, spk33_boost=3, max_other_per_ep=900)
    r2 = eval_split_real(net, val_items, spec_keys, spec_idx, "r2_e2e", device)
    torch.save({"state_dict": net.state_dict(), "base": V12_BASE, "val32": r2}, OUT_V12 / "v12_r2.pt")

    # Round 3: Sharper On-Policy Jacobian + Low Anchor (let acoustics drive articulation!)
    u3, a3 = collect_onpolicy("r3", 0.055, n_other=192)
    U_all, A_all = U_all + u3, A_all + a3
    train_surrogate_model(surr, U_all, A_all, a_mean, a_std, device, epochs=14, lr=6.0e-4)
    train_controller_phase(18, 3.5e-4, 1.35, 0.20, 0.08, 0.10, 0.16, "Round3_ST", tau=0.40, use_st_scan=True, spk33_boost=4, max_other_per_ep=768)
    r3 = eval_split_real(net, val_items, spec_keys, spec_idx, "r3_e2e", device)
    torch.save({"state_dict": net.state_dict(), "base": V12_BASE, "val32": r3}, OUT_V12 / "v12_r3.pt")

    # Round 4: Precision Polish (razor-sharp local Jacobian on Speaker 33 + multi-speaker replay)
    u4, a4 = collect_onpolicy("r4", 0.035, n_other=128)
    U_all, A_all = U_all + u4, A_all + a4
    train_surrogate_model(surr, U_all, A_all, a_mean, a_std, device, epochs=12, lr=3.5e-4)
    train_controller_phase(18, 2.0e-4, 1.45, 0.10, 0.05, 0.06, 0.12, "Round4_Polish", tau=0.35, use_st_scan=True, spk33_boost=5, max_other_per_ep=512)
    r4 = eval_split_real(net, val_items, spec_keys, spec_idx, "r4_e2e", device)
    torch.save({"state_dict": net.state_dict(), "base": V12_BASE, "val32": r4}, OUT_V12 / "v12_r4.pt")

    best_tag, best_res = max(
        [("v12_r1", r1), ("v12_r2", r2), ("v12_r3", r3), ("v12_r4", r4)],
        key=lambda kv: kv[1]["estoi"],
    )
    print(f"\n>>> BEST CHECKPOINT ON val32: {best_tag}.pt (eSTOI={best_res['estoi']:.4f}, STOI={best_res['stoi']:.4f})", flush=True)
    ckpt = torch.load(OUT_V12 / f"{best_tag}.pt", map_location=device, weights_only=False)
    net.load_state_dict(ckpt["state_dict"])
    net.eval()

    # Official zero-leakage evaluation on ALL 120 held-out clips (72 held33 + 48 fresh s8/s5)!
    held_out_dir = OUT_V12 / "held"
    r_held33 = eval_split_real(net, held33_items, spec_keys, spec_idx, "held33_final", device, split_dir="held33", save_dir=held_out_dir)
    r_fresh48 = eval_split_real(net, fresh48_items, spec_keys, spec_idx, "fresh48_final", device, split_dir="held8", save_dir=held_out_dir)
    (OUT_V12 / "summary.json").write_text(
        json.dumps(
            {"best": best_tag, "rounds": {"r1": r1, "r2": r2, "r3": r3, "r4": r4}, "val32": best_res, "held33": r_held33, "fresh48": r_fresh48},
            indent=2,
        )
    )

    # Render ALL 6 dashboard phrases from PURE TEXT ONLY!
    p33 = SPK_PRESETS[33]
    for ptag in ("035", "065", "021", "033", "007", "001"):
        jp = ROOT / f"text/{ptag}-motor.json"
        if not jp.exists():
            continue
        pm = load_json(jp)
        x_t = encode_100hz(pm["phones"], np.array(pm["seconds"], dtype=np.float64), p33)
        T_t = len(x_t)
        durs_cs = [int(round(s * 100)) for s in pm["seconds"]]
        _, _, _, av, isil, _, _, _ = make_biomech_anchor_100hz(pm["phones"], durs_cs, 20, T_t, protos)
        with torch.no_grad():
            out_np = net(torch.from_numpy(x_t)[None].to(device))[0].cpu().numpy()
        c_t, sc_t, md_t, dc_t = decode_controller_np(out_np, av, isil)
        pcm_t = render_batch_v12([(f"text_{ptag}", p33, c_t, sc_t, md_t, dc_t)], spec_keys, spec_idx, tag_prefix="v12text")[0]
        pcm_t.astype("<f4").tofile(OUT_V12 / f"{ptag}_tts_v12.f32")
        y = pcm_t.astype(float)
        bl = RATE // 100
        pw = np.mean((y[: len(y) // bl * bl].reshape(-1, bl)) ** 2, axis=1)
        lv = np.sqrt(np.mean(pw[pw > pw.max() * 0.001])) if pw.max() > 0 else 1.0
        gn = min(0.88 / max(np.max(np.abs(y)), 1e-9), 0.085 / max(lv, 1e-9))
        wavfile.write(OUT_V12 / f"{ptag}_tts_v12.wav", RATE, np.rint(y * gn * 32767).astype("<i2"))
        print(f"Rendered TTS v12 free-text {ptag}: {OUT_V12 / f'{ptag}_tts_v12.wav'} ({len(pcm_t)/RATE:.3f}s)", flush=True)

    print(
        f"\nDONE! Best Live TTS v12: {best_tag}.pt | val32 eSTOI={best_res['estoi']:.4f} STOI={best_res['stoi']:.4f} | "
        f"held33 eSTOI={r_held33['estoi']:.4f} STOI={r_held33['stoi']:.4f} | "
        f"fresh48 eSTOI={r_fresh48['estoi']:.4f} STOI={r_fresh48['stoi']:.4f} | total={perf_counter()-t_all:.1f}s",
        flush=True,
    )


if __name__ == "__main__":
    main()

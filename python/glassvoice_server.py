#!/usr/bin/env python3
"""Unified Glassvoice Live Local Server (http://127.0.0.1:8789):
- Serves static showcase site from out/biomechanics/motor/ with HTTP Range support (206) for 1080p MP4s.
- Keeps FastSolver v1 (FastInverseConformer + UniversalSurrogateV24) AND Live TTS (v13 if present, else v12)
  warm in Apple Silicon MPS memory (~35 MB total).
- 100% genuine Moving 3D v26 physical synthesis (r_real_v12_v24_bin) — zero neural vocoders, zero audio injection.

Endpoints:
  GET  /api/health      -> server status, device, loaded models, speaker presets
  POST /api/fastsolve   -> audio (base64 WAV or demo key) -> FastSolver v1 (+ optional TTO & live anatomy shift) -> v26 Moving 3D WAV
  POST /api/tts         -> arbitrary English text + speaker + style -> Live TTS v12/v13 -> v26 Moving 3D WAV
  POST /api/reload-tts  -> hot-reload latest Live TTS checkpoint (e.g. after v13 finishes training)
"""
from __future__ import annotations

import base64
import gzip
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import io
import json
import mimetypes
import os
from pathlib import Path
import re
import subprocess
import sys
import threading
from time import perf_counter
import traceback
import uuid
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
import torch

ROOT = Path(__file__).resolve().parents[3]
SITE_DIR = ROOT / "out/biomechanics/motor"
LIVE_TMP_DIR = ROOT / "out/one-sentence/021/live_api_tmp"
LIVE_TMP_DIR.mkdir(parents=True, exist_ok=True)

sys.path.insert(0, str(ROOT / "tools/voice/motor"))
sys.path.insert(0, str(ROOT / "tools/inverse"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021/tts_v14_american"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021/tts_build"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021/fast_solver"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021"))

import american_g2p as am
import train_v12_multispeaker as v12
import train_fast_solver as fs
import solve_fast as sf
from retime import predict as retime_predict, symbols as RETIME_SYMBOLS

RATE = 48000
V14_CKPT = ROOT / "out/one-sentence/021/tts_v14_american/v14b_american_best.pt"
V14_DUR_CKPT = ROOT / "out/one-sentence/021/tts_v14_american/american_duration_v14b.pt"
V13_CKPT = ROOT / "out/one-sentence/021/tts_v13/v13_best.pt"
V12_CKPT = ROOT / "out/one-sentence/021/tts_build/v12_multispeaker/v12_r4.pt"

# 100% Pure American Casual 48 kHz Voices derived from Meta Expresso (ZERO SPIRE / ZERO Indian voices!)
# Format: (FoldSize_mm, FoldStiffness_pct, TractScale_pct, FoldBulk_pct, ReturnPhase_us, TractDamping_pct)
SPEAKER_PRESETS: dict[str, dict] = {
    "jerry":       {"label": "Jerry · Casual American Male (ex01)",     "am_spk": "ex01", "preset": (14.5, 79.2, 83.3, 102.2, 13.7, 4.0)},
    "talia":       {"label": "Talia · Natural American Female (ex02)",  "am_spk": "ex02", "preset": (12.4, 75.5, 83.2, 100.0, 19.5, 4.0)},
    "thomas":      {"label": "Thomas · Deep American Baritone (ex03)",  "am_spk": "ex03", "preset": (15.2, 76.3, 85.7, 103.1, 12.0, 4.0)},
    "elisabeth":   {"label": "Elisabeth · Bright American Female (ex04)","am_spk": "ex04", "preset": (11.9, 78.5, 82.6,  99.2, 19.5, 4.0)},
    "thomas_bass": {"label": "Thomas Deep · Low American Bass",         "am_spk": "ex03", "preset": (17.8, 71.0, 90.0, 107.0, 12.5, 4.5)},
    "talia_warm":  {"label": "Talia Warm · Alto American Female",       "am_spk": "ex02", "preset": (13.0, 74.0, 84.0, 100.8, 19.2, 4.0)},
}

STYLE_MAP = {
    "default": 0,
    "happy": 1,
    "sad": 2,
    "confused": 3,
    "whisper": 4,
}

DEMO_FILES = {
    "021": ROOT / "out/inverse/bench/pressure/021.f32",
    "035": ROOT / "out/inverse/bench/pressure/035.f32",
    "001": ROOT / "out/inverse/bench/pressure/001.f32",
    "exp_female_default": ROOT / "out/modern-48k/clips/exp_female_default_human.f32",
    "exp_male_happy": ROOT / "out/modern-48k/clips/exp_male_happy_human.f32",
    "ears_p001_male_whisper": ROOT / "out/modern-48k/clips/ears_p001_male_whisper_human.f32",
    "sing": SITE_DIR / "live-demo-sing.wav",
}


# ---------------------------------------------------------------------------
# English G2P (CMUdict + clean fallback rules -> exact Chimera 40-phone vocab)
# ---------------------------------------------------------------------------
def load_cmudict() -> dict[str, list[str]]:
    path = ROOT / "public/data/cmudict.txt.gz"
    lex: dict[str, list[str]] = {}
    valid = set(RETIME_SYMBOLS.keys())
    with gzip.open(path, "rt", encoding="utf-8", errors="ignore") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith(";;;"):
                continue
            parts = line.split("\t") if "\t" in line else line.split(None, 1)
            if len(parts) < 2:
                continue
            w = re.sub(r"\(\d+\)$", "", parts[0].strip().lower())
            if w in lex:
                continue
            phs = [re.sub(r"[0-9]", "", p).lower() for p in parts[1].strip().split()]
            phs = [p for p in phs if p in valid]
            if phs:
                lex[w] = phs
    return lex


_FALLBACK_DIGRAPHS = [
    ("tion", ["sh", "ah", "n"]), ("sion", ["zh", "ah", "n"]), ("igh", ["ay"]),
    ("tch", ["ch"]), ("dge", ["jh"]), ("sch", ["s", "k"]),
    ("ch", ["ch"]), ("sh", ["sh"]), ("th", ["th"]), ("ph", ["f"]), ("wh", ["w"]),
    ("ng", ["ng"]), ("ck", ["k"]), ("qu", ["k", "w"]), ("gh", []),
    ("ee", ["iy"]), ("ea", ["iy"]), ("oo", ["uw"]), ("ou", ["aw"]), ("ow", ["ow"]),
    ("oi", ["oy"]), ("oy", ["oy"]), ("ai", ["ey"]), ("ay", ["ey"]), ("au", ["ao"]),
    ("aw", ["ao"]), ("ie", ["iy"]), ("ei", ["ey"]), ("er", ["er"]), ("ir", ["er"]),
    ("ur", ["er"]), ("ar", ["aa", "r"]), ("or", ["ao", "r"]),
]
_FALLBACK_SINGLE = {
    "a": ["ae"], "b": ["b"], "c": ["k"], "d": ["d"], "e": ["eh"], "f": ["f"],
    "g": ["g"], "h": ["hh"], "i": ["ih"], "j": ["jh"], "k": ["k"], "l": ["l"],
    "m": ["m"], "n": ["n"], "o": ["aa"], "p": ["p"], "q": ["k"], "r": ["r"],
    "s": ["s"], "t": ["t"], "u": ["ah"], "v": ["v"], "w": ["w"], "x": ["k", "s"],
    "y": ["y"], "z": ["z"],
}


def fallback_g2p_word(word: str) -> list[str]:
    w = re.sub(r"[^a-z]", "", word.lower())
    if not w:
        return []
    out: list[str] = []
    i = 0
    while i < len(w):
        matched = False
        for dg, phs in _FALLBACK_DIGRAPHS:
            if w.startswith(dg, i):
                out.extend(phs)
                i += len(dg)
                matched = True
                break
        if matched:
            continue
        if w[i] == "e" and i == len(w) - 1 and len(out) >= 2:
            i += 1
            continue
        out.extend(_FALLBACK_SINGLE.get(w[i], []))
        i += 1
    return out or ["ah"]


def text_to_phones(text: str, lex: dict[str, list[str]]) -> list[str]:
    text = text.strip()[:260]
    tokens = re.findall(r"[A-Za-z0-9']+|[.,!?;:—\-]", text)
    phones: list[str] = []
    for tok in tokens:
        if tok in ".,!?;:—-":
            if phones and phones[-1] != "sil":
                phones.append("sil")
            continue
        w = tok.lower()
        if w in lex:
            phones.extend(lex[w])
        elif w.strip("'") in lex:
            phones.extend(lex[w.strip("'")])
        else:
            phones.extend(fallback_g2p_word(w))
    while phones and phones[0] == "sil":
        phones.pop(0)
    while phones and phones[-1] == "sil":
        phones.pop()
    return phones or ["hh", "eh", "l", "ow"]


# ---------------------------------------------------------------------------
# Audio & Real Moving 3D v26 Rendering Helpers
# ---------------------------------------------------------------------------
def decode_wav_to_48k(wav_bytes: bytes) -> np.ndarray:
    sr, data = wavfile.read(io.BytesIO(wav_bytes))
    if data.ndim == 2:
        data = data.mean(axis=1)
    if data.dtype == np.int16:
        x = data.astype(np.float32) / 32768.0
    elif data.dtype == np.int32:
        x = data.astype(np.float32) / 2147483648.0
    elif data.dtype == np.uint8:
        x = (data.astype(np.float32) - 128.0) / 128.0
    else:
        x = data.astype(np.float32)
    if sr != RATE:
        from math import gcd
        g = gcd(int(sr), RATE)
        x = resample_poly(x, RATE // g, int(sr) // g).astype(np.float32)
    # Trim extreme duration for responsive live server (max 12 s)
    max_n = 12 * RATE
    if len(x) > max_n:
        x = x[:max_n]
    return np.nan_to_num(x, nan=0.0, posinf=0.0, neginf=0.0).astype(np.float32)


def encode_48k_to_wav_bytes(pcm: np.ndarray, normalize_rms: float = 0.085) -> bytes:
    y = pcm.astype(np.float64)
    bl = RATE // 100
    n_bl = len(y) // bl
    if n_bl > 0:
        pw = np.mean((y[: n_bl * bl].reshape(-1, bl)) ** 2, axis=1)
        mx = float(pw.max())
        lv = float(np.sqrt(np.mean(pw[pw > mx * 0.001]))) if mx > 1e-12 else 1.0
    else:
        lv = float(np.sqrt(np.mean(y * y) + 1e-12))
    pk = float(np.max(np.abs(y))) if len(y) else 1.0
    gn = min(0.88 / max(pk, 1e-9), normalize_rms / max(lv, 1e-9))
    buf = io.BytesIO()
    wavfile.write(buf, RATE, np.clip(np.rint(y * gn * 32767.0), -32768, 32767).astype("<i2"))
    return buf.getvalue()


def apply_anatomy_and_whisper(
    ctrl: np.ndarray,
    preset: tuple[float, ...],
    fold_size_delta: float = 0.0,
    tract_scale_delta: float = 0.0,
    pitch_semitones: float = 0.0,
    whisper_mode: bool = False,
) -> tuple[np.ndarray, tuple[float, ...], dict]:
    c = ctrl.copy()
    fs_mm, stiff, ts_pct, bulk, rp, td = preset
    fs_mm = float(np.clip(fs_mm + fold_size_delta, 9.0, 24.0))
    ts_pct = float(np.clip(ts_pct + tract_scale_delta, 68.0, 115.0))
    if abs(pitch_semitones) > 0.01:
        # Smooth physiological pitch transposition via FoldStiffness + CT offset
        stiff = float(np.clip(stiff * (2.0 ** (pitch_semitones / 18.0)), 52.0, 155.0))
        c[:, 15] = np.clip(c[:, 15] + pitch_semitones * 3.8, 0.0, 100.0)
    extra_base: dict = {}
    if whisper_mode:
        # Verified v26 Pure Open-Glottis Whisper physics (posterior GlottalChink shear layer -> rich F1/F2/F3 formants, zero fold buzz)
        extra_base = {
            "FoldDrive": 0.0,
            "FoldGap": 1.85,
            "RearGap": 2.10,
            "FoldDamping": 100.0,
            "FoldStiffness": 122.0,
            "JetClarity": 85.0,
            "JetWake": 100.0,
            "CoverFlow": 100.0,
            "WallSound": 28.0,
        }
        active = c[:, 20] > 0.45
        c[:, 20] = np.clip(c[:, 20] * 0.94, 0.0, 11.2)
        c[active, 22] = np.clip(c[active, 22] * 1.35 + 98.0, 35.0, 210.0)
        c[active, 21] = np.clip(c[active, 21] * 1.08 + 18.0, 0.0, 190.0)
        c[active, 25] = 92.0   # posterior cartilaginous GlottalChink -> activates warm whisper shear layer in jet.rs
        c[~active, 25] = 0.0
        c[:, 19] = 85.0  # abduct folds (PCA)
        c[:, 17] = 5.0   # relax LCA
        c[:, 18] = 5.0   # relax IA
    new_preset = (fs_mm, stiff, ts_pct, bulk, rp, td)
    return c, new_preset, extra_base


# ---------------------------------------------------------------------------
# Stateful GPU Engine Container
# ---------------------------------------------------------------------------
class ChimeraEngine:
    def __init__(self):
        self.device = torch.device("mps" if torch.backends.mps.is_available() else "cpu")
        self.lock = threading.Lock()
        print(f"[ChimeraServer] Initializing on {self.device} ...", flush=True)

        self.lex = load_cmudict()
        self.am_lex = am.load_american_cmudict()
        print(f"[ChimeraServer] Loaded CMUdict ({len(self.lex):,} entries, stress-aware American dict ready).", flush=True)

        self.spec_keys = [
            (l.split("=")[0], float(l.split("=")[1]))
            for l in subprocess.check_output([v12.RREAL_V12, "--specs"], text=True).splitlines()
            if "=" in l
        ]
        _, self.spec_idx = v12.build_base_row(self.spec_keys, v12.SPK_PRESETS[33])
        self.b_idxs = [self.spec_idx[k] for k in v12.BIOMECH_KEYS]
        self.scan_idx = self.spec_idx["Scan"]
        self.tm_idxs = [self.spec_idx[f"TractMode{k}"] for k in range(1, 7)]

        # 1. FastSolver v1 (Conformer + Differentiable UniversalSurrogateV24)
        fs_dir = ROOT / "out/one-sentence/021/fast_solver"
        ck_surr = torch.load(fs_dir / "surrogate_v24.pt", map_location=self.device, weights_only=False)
        self.surr = fs.UniversalSurrogateV24().to(self.device)
        self.surr.load_state_dict(ck_surr["state_dict"])
        self.surr.eval()
        for p in self.surr.parameters():
            p.requires_grad_(False)
        self.a_mean_t = torch.from_numpy(ck_surr["a_mean"]).to(self.device)
        self.a_std_t = torch.from_numpy(ck_surr["a_std"]).to(self.device)

        self.inv_conf = fs.FastInverseConformer().to(self.device)
        self.inv_conf.load_state_dict(
            torch.load(fs_dir / "inverse_conformer_v1.pt", map_location=self.device, weights_only=False)["state_dict"]
        )
        self.inv_conf.eval()
        print("[ChimeraServer] Loaded FastSolver v1 (Conformer 2.71M + Surrogate 3.13M).", flush=True)

        # 2. Live TTS (v14.5 Pure American Casual 48 kHz primary!)
        self.tts_version = "none"
        self.tts_mode = "none"
        self.tts_net = None
        self.am_dur_net = None
        self.tts_has_style = False
        self.tts_style_dim = 0
        self.tts_in_dim = v12.IN_DIM
        self.load_tts_model()

        # Warm up MPS kernels once
        with torch.no_grad():
            dummy = torch.zeros((1, 150, fs.ACOUSTIC_DIM), device=self.device)
            self.inv_conf(dummy)
            self.surr(torch.zeros((1, 150, fs.CTRL_DIM + fs.SPK_DIM), device=self.device))
            if self.tts_net is not None:
                self.tts_net(torch.zeros((1, 150, self.tts_in_dim), device=self.device))
            if self.am_dur_net is not None:
                self.am_dur_net(torch.zeros((1, 30, am.DUR_IN_DIM), device=self.device))
        if self.device.type == "mps":
            torch.mps.synchronize()
        print(f"[ChimeraServer] Ready! Engine=Moving3D-v26, TTS={self.tts_version}, MPS warmed.", flush=True)

    def load_tts_model(self):
        if V14_CKPT.exists() and V14_DUR_CKPT.exists():
            ck = torch.load(V14_CKPT, map_location=self.device, weights_only=False)
            in_dim = int(ck.get("in_dim", am.MOTOR_IN_DIM))
            channels = int(ck.get("channels", 256))
            n_heads = int(ck.get("n_heads", 8))
            net = am.AmericanMotorV14(in_dim=in_dim, channels=channels, n_heads=n_heads, dropout=0.0).to(self.device)
            net.load_state_dict(ck["state_dict"])
            net.eval()
            dur = am.AmericanDurationNet().to(self.device)
            dur.load_state_dict(torch.load(V14_DUR_CKPT, map_location=self.device, weights_only=False)["state_dict"])
            dur.eval()
            self.tts_net = net
            self.am_dur_net = dur
            self.tts_mode = "v14_american"
            self.tts_in_dim = in_dim
            self.tts_version = str(ck.get("version", "Live TTS v14.5 · Pure American Casual 48 kHz"))
            self.tts_has_style = True
            self.tts_style_dim = am.N_AM_STYLE
            print(f"[ChimeraServer] Loaded {self.tts_version} (ZERO SPIRE, ch={channels}).", flush=True)
        elif V13_CKPT.exists():
            ck = torch.load(V13_CKPT, map_location=self.device, weights_only=False)
            in_dim = int(ck.get("in_dim", v12.IN_DIM + 5))
            channels = int(ck.get("channels", 288))
            n_heads = int(ck.get("n_heads", 8))
            net = v12.HumanControllerV12(in_dim=in_dim, channels=channels, n_heads=n_heads, dropout=0.0).to(self.device)
            net.load_state_dict(ck["state_dict"])
            net.eval()
            self.tts_net = net
            self.am_dur_net = None
            self.tts_mode = "v13"
            self.tts_in_dim = in_dim
            self.tts_version = str(ck.get("version", "Live TTS v13"))
            self.tts_style_dim = max(0, in_dim - v12.IN_DIM)
            self.tts_has_style = self.tts_style_dim > 0
            print(f"[ChimeraServer] Hot-loaded {self.tts_version} (in_dim={in_dim}, ch={channels}).", flush=True)
        elif V12_CKPT.exists():
            ck = torch.load(V12_CKPT, map_location=self.device, weights_only=False)
            net = v12.HumanControllerV12().to(self.device)
            net.load_state_dict(ck["state_dict"])
            net.eval()
            self.tts_net = net
            self.am_dur_net = None
            self.tts_mode = "v12"
            self.tts_in_dim = v12.IN_DIM
            self.tts_version = "Live TTS v12"
            self.tts_style_dim = 0
            self.tts_has_style = False
            print(f"[ChimeraServer] Loaded {self.tts_version}.", flush=True)

    def render_single_v26(
        self,
        preset: tuple[float, ...],
        ctrl: np.ndarray,
        scans: np.ndarray,
        modes: np.ndarray,
        dct: np.ndarray,
        extra_base: dict | None = None,
    ) -> np.ndarray:
        base_row, _ = v12.build_base_row(self.spec_keys, preset)
        if extra_base:
            for k, val in extra_base.items():
                if k in self.spec_idx:
                    base_row[self.spec_idx[k]] = float(val)
        nspecs = len(self.spec_keys)
        T = len(ctrl)
        arr = np.zeros((T + 42, nspecs + v12.NDCT), dtype=np.float64)
        arr[:, :nspecs] = base_row
        arr[:42, self.b_idxs] = ctrl[0]
        arr[42:, self.b_idxs] = ctrl
        arr[:42, self.scan_idx] = float(scans[0])
        arr[42:, self.scan_idx] = scans.astype(np.float64)
        arr[:42, self.tm_idxs] = modes[0]
        arr[42:, self.tm_idxs] = modes
        arr[:42, nspecs:] = dct[0]
        arr[42:, nspecs:] = dct

        tag = f"api_{uuid.uuid4().hex[:10]}"
        bin_p = LIVE_TMP_DIR / f"{tag}.bin"
        f32_p = LIVE_TMP_DIR / f"{tag}-native.f32"
        try:
            bin_p.write_bytes(arr.astype("<f8").tobytes())
            r = subprocess.run([v12.RREAL_V12, "live-write", str(LIVE_TMP_DIR), tag], capture_output=True, text=True)
            if r.returncode != 0:
                raise RuntimeError(f"v26 render failed: {r.stderr[:400]}")
            pcm = np.fromfile(f32_p, dtype="<f4")
            return pcm
        finally:
            bin_p.unlink(missing_ok=True)
            f32_p.unlink(missing_ok=True)

    def run_fastsolve(self, payload: dict) -> dict:
        t_all = perf_counter()
        if payload.get("demo"):
            demo_key = str(payload["demo"])
            p = DEMO_FILES.get(demo_key)
            if p is None or not p.exists():
                raise ValueError(f"Unknown or missing demo '{demo_key}'")
            if p.suffix == ".f32":
                ref_pcm = np.fromfile(p, dtype="<f4")
            else:
                ref_pcm = decode_wav_to_48k(p.read_bytes())
        elif payload.get("wav_b64"):
            raw = base64.b64decode(payload["wav_b64"])
            ref_pcm = decode_wav_to_48k(raw)
        else:
            raise ValueError("Provide either 'wav_b64' or 'demo'")

        if len(ref_pcm) < RATE // 4:
            raise ValueError("Audio clip too short (need >= 0.25 s).")

        mode = str(payload.get("mode", "fast"))
        tto_steps = int(payload.get("tto_steps", 60 if mode == "hq" else 0))
        tto_steps = max(0, min(110, tto_steps))

        anat = payload.get("anatomy") or {}
        fold_delta = float(anat.get("fold_size_delta_mm", 0.0))
        tract_delta = float(anat.get("tract_scale_delta_pct", 0.0))
        pitch_st = float(anat.get("pitch_semitones", 0.0))
        whisper_mode = bool(anat.get("whisper_mode", False))

        ref_ac = fs.extract_fullband_100hz(ref_pcm)
        with self.lock:
            ref_ac_t = torch.from_numpy(ref_ac)[None].to(self.device)
            An_t = (ref_ac_t - self.a_mean_t) / self.a_std_t
            act_np = (ref_ac[:, fs.NMEL + fs.NSTOI] > (ref_ac[:, fs.NMEL + fs.NSTOI].max() - 32.0)).astype(np.float32)
            act_t = torch.from_numpy(act_np)[None].to(self.device)
            mel_mask_t, is_fb = sf.detect_bandwidth_mask(ref_ac, self.device)

            t0 = perf_counter()
            with torch.no_grad():
                out_c, spk_c = self.inv_conf(An_t)
            if self.device.type == "mps":
                torch.mps.synchronize()
            nn_ms = (perf_counter() - t0) * 1000.0

            tto_s = 0.0
            if tto_steps > 0:
                t1 = perf_counter()
                init_spk_logit = torch.logit(spk_c.clamp(1e-3, 1.0 - 1e-3))
                (u_01, sc_l, md_n, dc_n, sp_01), _ = sf.run_surrogate_tto(
                    self.surr,
                    out_c[:, :, : fs.NCTRL],
                    out_c[:, :, fs.NCTRL : fs.NCTRL + 22],
                    out_c[:, :, fs.NCTRL + 22 : fs.NCTRL + 22 + fs.NMODES],
                    out_c[:, :, fs.NCTRL + 22 + fs.NMODES : fs.CTRL_DIM],
                    init_spk_logit,
                    ref_ac_t, act_t, mel_mask_t, self.a_mean_t, self.a_std_t,
                    steps=tto_steps, lr=0.06,
                )
                if self.device.type == "mps":
                    torch.mps.synchronize()
                tto_s = perf_counter() - t1
            else:
                u_01 = torch.sigmoid(out_c[0, :, : fs.NCTRL]).cpu().numpy()
                sc_l = out_c[0, :, fs.NCTRL : fs.NCTRL + 22].cpu().numpy()
                md_n = (torch.tanh(out_c[0, :, fs.NCTRL + 22 : fs.NCTRL + 22 + fs.NMODES]) * 0.80).cpu().numpy()
                dc_n = (torch.tanh(out_c[0, :, fs.NCTRL + 22 + fs.NMODES : fs.CTRL_DIM]) * 0.60).cpu().numpy()
                sp_01 = spk_c[0].cpu().numpy()

        ctrl, scans, modes, dct, detected_preset = sf.decode_to_v24_arrays(u_01, sc_l, md_n, dc_n, sp_01, ref_ac)
        ctrl_adj, applied_preset, extra_base = apply_anatomy_and_whisper(
            ctrl, detected_preset, fold_delta, tract_delta, pitch_st, whisper_mode
        )

        tr0 = perf_counter()
        pcm = self.render_single_v26(applied_preset, ctrl_adj, scans, modes, dct, extra_base=extra_base)
        render_s = perf_counter() - tr0
        wav_bytes = encode_48k_to_wav_bytes(pcm, normalize_rms=0.068 if whisper_mode else 0.085)

        # Compact 50 Hz trace preview for UI
        sub = ctrl_adj[::2]
        return {
            "ok": True,
            "wav_b64": base64.b64encode(wav_bytes).decode("ascii"),
            "duration_s": round(len(pcm) / RATE, 2),
            "fullband": bool(is_fb),
            "nn_ms": round(nn_ms, 1),
            "tto_s": round(tto_s, 2),
            "render_s": round(render_s, 2),
            "total_s": round(perf_counter() - t_all, 2),
            "detected_preset": [round(float(x), 1) for x in detected_preset],
            "applied_preset": [round(float(x), 1) for x in applied_preset],
            "whisper_mode": whisper_mode,
            "summary": {
                "mean_support": round(float(sub[:, 20].mean()), 2),
                "mean_ct": round(float(sub[:, 15].mean()), 1),
                "mean_velum": round(float(sub[:, 10].mean()), 1),
                "n_frames": int(len(ctrl_adj)),
                "top_scan": int(np.bincount(scans).argmax()) if len(scans) else 0,
            },
        }

    def run_tts(self, payload: dict) -> dict:
        if self.tts_net is None:
            raise RuntimeError("No Live TTS checkpoint loaded.")
        t_all = perf_counter()
        text = str(payload.get("text", "")).strip()
        if not text:
            raise ValueError("Text cannot be empty.")

        spk_key = str(payload.get("speaker", "jerry"))
        spk_info = SPEAKER_PRESETS.get(spk_key, SPEAKER_PRESETS["jerry"])
        preset = tuple(spk_info["preset"])

        style = str(payload.get("style", "default")).lower()
        whisper_mode = style == "whisper" or bool(payload.get("whisper_mode", False))
        rate = float(np.clip(float(payload.get("rate", 1.0)), 0.72, 1.38))

        if self.tts_mode == "v14_american" and self.am_dur_net is not None:
            phones, stress, ws, we = am.text_to_american_tokens(text, self.am_lex)
            am_spk = str(spk_info.get("am_spk", "ex01"))
            spk_i = am.AM_SPK2ID.get(am_spk, 0)
            st_i = 0 if whisper_mode else am.AM_STYLE2ID.get(style, 0)
            xd = am.encode_duration_features(phones, stress, ws, we, spk_i, st_i)
            with self.lock:
                t0 = perf_counter()
                with torch.no_grad():
                    ds = np.exp(self.am_dur_net(torch.from_numpy(xd)[None].to(self.device))[0].cpu().numpy()) * (1.15 / rate)
                for k, (ph, st) in enumerate(zip(phones, stress)):
                    if ph == "sil":
                        ds[k] = float(np.clip(ds[k], 0.13 / rate, 0.25 / rate))
                    elif ph in am.VOWELS:
                        ds[k] = float(np.clip(ds[k], (0.080 if st == 1 else 0.042) / rate, 0.32 / rate))
                    elif ph in ("s", "sh", "z", "zh", "ch", "jh"):
                        ds[k] = float(np.clip(ds[k], 0.070 / rate, 0.19 / rate))
                    else:
                        ds[k] = float(np.clip(ds[k], 0.042 / rate, 0.15 / rate))
                x_in, allow_vel, is_sil = am.encode_american_100hz(phones, stress, ws, we, ds, spk_i, preset, st_i)
                with torch.no_grad():
                    out_np = self.tts_net(torch.from_numpy(x_in)[None].to(self.device))[0].cpu().numpy()
                if self.device.type == "mps":
                    torch.mps.synchronize()
                nn_ms = (perf_counter() - t0) * 1000.0
        else:
            phones = text_to_phones(text, self.lex)
            ds, _ = retime_predict(phones, v12.ACTOR)
            ds = (ds / rate).astype(np.float64)
            for idx, ph in enumerate(phones):
                if ph == "sil":
                    ds[idx] = min(float(ds[idx]), 0.16 / rate)

            x = v12.encode_100hz(phones, ds, preset)
            T10 = len(x)
            end = np.cumsum(ds)
            grid = np.arange(T10, dtype=np.float64) * 0.01 + 0.005 - v12.PADDING
            t_eff = grid + 0.036
            on0 = (t_eff >= 0) & (t_eff < end[-1])
            j0 = np.searchsorted(end, t_eff, side="right").clip(max=len(phones) - 1)
            is_sil = np.zeros(T10, dtype=np.float32)
            allow_vel = np.zeros(T10, dtype=np.float32)
            for i in range(T10):
                if not on0[i] or phones[j0[i]] == "sil":
                    is_sil[i] = 1.0
                else:
                    ph = phones[j0[i]]
                    prev_ph = phones[j0[i] - 1] if j0[i] > 0 else "sil"
                    next_ph = phones[j0[i] + 1] if j0[i] + 1 < len(phones) else "sil"
                    if ph in v12.NASALS or prev_ph in v12.NASALS or next_ph in v12.NASALS:
                        allow_vel[i] = 1.0

            if self.tts_has_style:
                st_vec = np.zeros((T10, self.tts_style_dim), dtype=np.float32)
                st_idx = STYLE_MAP.get(style, 0)
                if st_idx < self.tts_style_dim:
                    st_vec[:, st_idx] = 1.0
                x_in = np.concatenate([x, st_vec], axis=1)
            else:
                x_in = x

            with self.lock:
                t0 = perf_counter()
                with torch.no_grad():
                    out_np = self.tts_net(torch.from_numpy(x_in)[None].to(self.device))[0].cpu().numpy()
                if self.device.type == "mps":
                    torch.mps.synchronize()
                nn_ms = (perf_counter() - t0) * 1000.0

        ctrl, scans, modes, dct = v12.decode_controller_np(out_np, allow_vel, is_sil)

        # Expressive pitch/energy nudge when style is requested on v12 or v13
        pitch_nudge = 0.0
        if not self.tts_has_style:
            if style == "happy":
                pitch_nudge = 2.0
            elif style == "sad":
                pitch_nudge = -1.8

        ctrl_adj, applied_preset, extra_base = apply_anatomy_and_whisper(
            ctrl, preset, pitch_semitones=pitch_nudge, whisper_mode=whisper_mode
        )
        tr0 = perf_counter()
        pcm = self.render_single_v26(applied_preset, ctrl_adj, scans, modes, dct, extra_base=extra_base)
        render_s = perf_counter() - tr0
        wav_bytes = encode_48k_to_wav_bytes(pcm, normalize_rms=0.068 if whisper_mode else 0.085)

        return {
            "ok": True,
            "wav_b64": base64.b64encode(wav_bytes).decode("ascii"),
            "text": text,
            "phones": phones,
            "speaker": spk_key,
            "style": style,
            "tts_version": self.tts_version,
            "duration_s": round(len(pcm) / RATE, 2),
            "nn_ms": round(nn_ms, 1),
            "render_s": round(render_s, 2),
            "total_s": round(perf_counter() - t_all, 2),
            "preset": [round(float(v), 1) for v in applied_preset],
        }


ENGINE: ChimeraEngine | None = None


class ChimeraHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SITE_DIR), **kwargs)

    def log_message(self, fmt, *args):
        # Quiet clean request logging for API calls & errors
        msg = fmt % args
        if "/api/" in msg or not (" 200 " in msg or " 206 " in msg or " 304 " in msg):
            print(f"[HTTP] {self.address_string()} - {msg}", flush=True)

    def _send_json(self, code: int, obj: dict):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(HTTPStatus.NO_CONTENT)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        if self.path.split("?")[0] == "/api/health":
            self._send_json(200, {
                "ok": True,
                "device": str(ENGINE.device),
                "engine": "Moving 3D v26 (Solver::Spatial)",
                "fastsolver": True,
                "tts_version": ENGINE.tts_version,
                "tts_has_style": ENGINE.tts_has_style,
                "speakers": {k: v["label"] for k, v in SPEAKER_PRESETS.items()},
                "styles": list(STYLE_MAP.keys()),
            })
            return

        # Support HTTP Range (206 Partial Content) for smooth 1080p MP4 video seeking
        range_hdr = self.headers.get("Range")
        if range_hdr and range_hdr.startswith("bytes="):
            path = self.translate_path(self.path)
            if os.path.isfile(path):
                size = os.path.getsize(path)
                m = re.match(r"bytes=(\d*)-(\d*)", range_hdr)
                if m:
                    s_str, e_str = m.group(1), m.group(2)
                    start = int(s_str) if s_str else 0
                    end = int(e_str) if e_str else size - 1
                    end = min(end, size - 1)
                    if start <= end < size:
                        length = end - start + 1
                        ctype = self.guess_type(path)
                        self.send_response(HTTPStatus.PARTIAL_CONTENT)
                        self.send_header("Content-Type", ctype)
                        self.send_header("Accept-Ranges", "bytes")
                        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                        self.send_header("Content-Length", str(length))
                        self.end_headers()
                        with open(path, "rb") as f:
                            f.seek(start)
                            rem = length
                            while rem > 0:
                                chunk = f.read(min(65536, rem))
                                if not chunk:
                                    break
                                self.wfile.write(chunk)
                                rem -= len(chunk)
                        return
        super().do_GET()

    def do_POST(self):
        route = self.path.split("?")[0]
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            payload = json.loads(raw.decode("utf-8")) if raw else {}
            if route == "/api/fastsolve":
                res = ENGINE.run_fastsolve(payload)
                self._send_json(200, res)
            elif route == "/api/tts":
                res = ENGINE.run_tts(payload)
                self._send_json(200, res)
            elif route == "/api/reload-tts":
                with ENGINE.lock:
                    ENGINE.load_tts_model()
                self._send_json(200, {"ok": True, "tts_version": ENGINE.tts_version, "tts_has_style": ENGINE.tts_has_style})
            else:
                self._send_json(404, {"ok": False, "error": f"Unknown endpoint {route}"})
        except Exception as exc:
            traceback.print_exc()
            self._send_json(400, {"ok": False, "error": str(exc)})


def main():
    global ENGINE
    mimetypes.add_type("application/wasm", ".wasm")
    mimetypes.add_type("video/mp4", ".mp4")
    ENGINE = ChimeraEngine()
    host = "127.0.0.1"
    port = int(os.environ.get("CHIMERA_PORT", "8789"))
    ThreadingHTTPServer.allow_reuse_address = True
    srv = ThreadingHTTPServer((host, port), ChimeraHandler)
    print(f"[GlassvoiceServer] Listening on http://{host}:{port}/ (site={SITE_DIR})", flush=True)
    srv.serve_forever()


if __name__ == "__main__":
    main()

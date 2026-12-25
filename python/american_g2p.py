#!/usr/bin/env python3
"""100% Pure American English Phonology, Stress-Timed Duration Planner, and Moving 3D v26 Motor Controller (v14).
ZERO SPIRE (Indian English) data, ZERO SPIRE `retime` durations/curves anywhere in this module!"""
from __future__ import annotations

import gzip
import math
import os
from pathlib import Path
import re
import numpy as np
import torch
from torch import nn
import torch.nn.functional as F

ROOT = Path(os.environ.get("GLASSVOICE_ROOT", Path(__file__).resolve().parent.parent))

# Canonical 40 ARPAbet phones (identical to Chimera phone set, 0 = sil)
PHONES_40 = [
    "sil",
    "aa", "ae", "ah", "ao", "aw", "ay", "b", "ch", "d", "dh",
    "eh", "er", "ey", "f", "g", "hh", "ih", "iy", "jh", "k",
    "l", "m", "n", "ng", "ow", "oy", "p", "r", "s", "sh",
    "t", "th", "uh", "uw", "v", "w", "y", "z", "zh",
]
PH2ID = {p: i for i, p in enumerate(PHONES_40)}
NPHONES = len(PHONES_40)  # 40

VOWELS = {"aa", "ae", "ah", "ao", "aw", "ay", "eh", "er", "ey", "ih", "iy", "ow", "oy", "uh", "uw"}
NASALS = {"m", "n", "ng"}
STOPS = {"p", "b", "t", "d", "k", "g", "ch", "jh"}
FRICS = {"f", "v", "th", "dh", "s", "z", "sh", "zh", "hh"}
VOICELESS = {"p", "t", "k", "ch", "f", "th", "s", "sh", "hh"}

# 4 Native American English casual studio speakers from Meta Expresso (48 kHz)
AM_SPEAKERS = ["ex01", "ex02", "ex03", "ex04"]
AM_SPK2ID = {s: i for i, s in enumerate(AM_SPEAKERS)}
AM_STYLES = ["default", "happy", "sad", "confused", "whisper"]
AM_STYLE2ID = {s: i for i, s in enumerate(AM_STYLES)}

N_AM_SPK = len(AM_SPEAKERS)    # 4
N_AM_STYLE = len(AM_STYLES)    # 5
SPK_ANAT_DIM = 6               # [FoldSize, FoldStiffness, TractScale, FoldBulk, ReturnPhase, TractDamping]
CTRL_DIM = 66                  # [26 biomech, 22 MRI Scans, 6 TractModes, 12 DCT]
PADDING_S = 0.20               # 200 ms leading/trailing silence pad (20 frames @ 100 Hz)

# 150-D pure American 100 Hz motor input features:
#   40 cur_phone + 40 prev_phone + 40 next_phone + 4 stress (none/0/1/2)
#   + 10 timing/boundary/phonetic flags + 4 spk_1hot + 6 spk_anat + 5 style_1hot + 1 speech_active = 150!
MOTOR_IN_DIM = 3 * NPHONES + 4 + 10 + N_AM_SPK + SPK_ANAT_DIM + N_AM_STYLE + 1  # 150
DUR_IN_DIM = NPHONES + 4 + 6 + N_AM_SPK + N_AM_STYLE  # 59


# ---------------------------------------------------------------------------
# American English CMUdict G2P WITH Lexical Stress (0=unstressed, 1=primary, 2=secondary, 3=consonant/sil)
# ---------------------------------------------------------------------------
_EXTRA_CASUAL_WORDS: dict[str, list[tuple[str, int]]] = {
    "wanna": [("w", 3), ("aa", 1), ("n", 3), ("ah", 0)],
    "gonna": [("g", 3), ("ah", 1), ("n", 3), ("ah", 0)],
    "gotta": [("g", 3), ("aa", 1), ("t", 3), ("ah", 0)],
    "kinda": [("k", 3), ("ay", 1), ("n", 3), ("d", 3), ("ah", 0)],
    "sorta": [("s", 3), ("ao", 1), ("r", 3), ("t", 3), ("ah", 0)],
    "outta": [("aw", 1), ("t", 3), ("ah", 0)],
    "dunno": [("d", 3), ("ah", 0), ("n", 3), ("ow", 1)],
    "yeah": [("y", 3), ("ae", 1)],
    "yep": [("y", 3), ("eh", 1), ("p", 3)],
    "nope": [("n", 3), ("ow", 1), ("p", 3)],
    "okay": [("ow", 2), ("k", 3), ("ey", 1)],
    "ok": [("ow", 2), ("k", 3), ("ey", 1)],
    "um": [("ah", 1), ("m", 3)],
    "uh": [("ah", 1)],
    "hmm": [("hh", 3), ("m", 3)],
    "chimera": [("k", 3), ("ay", 0), ("m", 3), ("ih", 1), ("r", 3), ("ah", 0)],
    "vocoder": [("v", 3), ("ow", 2), ("k", 3), ("ow", 1), ("d", 3), ("er", 0)],
    "vocoders": [("v", 3), ("ow", 2), ("k", 3), ("ow", 1), ("d", 3), ("er", 0), ("z", 3)],
    "webassembly": [("w", 3), ("eh", 1), ("b", 3), ("ah", 0), ("s", 3), ("eh", 1), ("m", 3), ("b", 3), ("l", 3), ("iy", 0)],
    "wasm": [("w", 3), ("aa", 1), ("z", 3), ("ah", 0), ("m", 3)],
    "biomechanical": [("b", 3), ("ay", 2), ("ow", 0), ("m", 3), ("ah", 0), ("k", 3), ("ae", 1), ("n", 3), ("ih", 0), ("k", 3), ("ah", 0), ("l", 3)],
    "expresso": [("eh", 0), ("k", 3), ("s", 3), ("p", 3), ("r", 3), ("eh", 1), ("s", 3), ("ow", 0)],
}


def load_american_cmudict() -> dict[str, list[tuple[str, int]]]:
    """Load CMUdict preserving exact American English lexical stress (0, 1, 2 on vowels; 3 on consonants)."""
    path = ROOT / "public/data/cmudict.txt.gz"
    lex: dict[str, list[tuple[str, int]]] = dict(_EXTRA_CASUAL_WORDS)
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
            seq: list[tuple[str, int]] = []
            for tok in parts[1].strip().split():
                m = re.match(r"^([A-Z]+)([012])?$", tok)
                if not m:
                    continue
                ph = m.group(1).lower()
                if ph not in PH2ID:
                    continue
                st = int(m.group(2)) if m.group(2) is not None else 3
                seq.append((ph, st))
            if seq:
                lex[w] = seq
    return lex


_FB_DIGRAPHS = [
    ("tion", [("sh", 3), ("ah", 0), ("n", 3)]), ("sion", [("zh", 3), ("ah", 0), ("n", 3)]),
    ("igh", [("ay", 1)]), ("tch", [("ch", 3)]), ("dge", [("jh", 3)]), ("sch", [("s", 3), ("k", 3)]),
    ("ch", [("ch", 3)]), ("sh", [("sh", 3)]), ("th", [("th", 3)]), ("ph", [("f", 3)]), ("wh", [("w", 3)]),
    ("ng", [("ng", 3)]), ("ck", [("k", 3)]), ("qu", [("k", 3), ("w", 3)]), ("gh", []),
    ("ee", [("iy", 1)]), ("ea", [("iy", 1)]), ("oo", [("uw", 1)]), ("ou", [("aw", 1)]), ("ow", [("ow", 1)]),
    ("oi", [("oy", 1)]), ("oy", [("oy", 1)]), ("ai", [("ey", 1)]), ("ay", [("ey", 1)]), ("au", [("ao", 1)]),
    ("aw", [("ao", 1)]), ("ie", [("iy", 1)]), ("ei", [("ey", 1)]), ("er", [("er", 0)]), ("ir", [("er", 1)]),
    ("ur", [("er", 1)]), ("ar", [("aa", 1), ("r", 3)]), ("or", [("ao", 1), ("r", 3)]),
]
_FB_SINGLE = {
    "a": [("ae", 1)], "b": [("b", 3)], "c": [("k", 3)], "d": [("d", 3)], "e": [("eh", 1)], "f": [("f", 3)],
    "g": [("g", 3)], "h": [("hh", 3)], "i": [("ih", 1)], "j": [("jh", 3)], "k": [("k", 3)], "l": [("l", 3)],
    "m": [("m", 3)], "n": [("n", 3)], "o": [("aa", 1)], "p": [("p", 3)], "q": [("k", 3)], "r": [("r", 3)],
    "s": [("s", 3)], "t": [("t", 3)], "u": [("ah", 1)], "v": [("v", 3)], "w": [("w", 3)], "x": [("k", 3), ("s", 3)],
    "y": [("y", 3)], "z": [("z", 3)],
}


def fallback_word_g2p(word: str) -> list[tuple[str, int]]:
    w = re.sub(r"[^a-z]", "", word.lower())
    if not w:
        return []
    out: list[tuple[str, int]] = []
    i = 0
    while i < len(w):
        hit = False
        for dg, seq in _FB_DIGRAPHS:
            if w.startswith(dg, i):
                out.extend(seq)
                i += len(dg)
                hit = True
                break
        if hit:
            continue
        if w[i] == "e" and i == len(w) - 1 and len(out) >= 2:
            i += 1
            continue
        out.extend(_FB_SINGLE.get(w[i], []))
        i += 1
    return out or [("ah", 0)]


def word_to_phones_stress(word: str, lex: dict[str, list[tuple[str, int]]]) -> list[tuple[str, int]]:
    w = word.lower().strip()
    if w in lex:
        return list(lex[w])
    w2 = w.strip("'")
    if w2 in lex:
        return list(lex[w2])
    # Handle plural/possessive 's or s cleanly
    if w2.endswith("'s") and w2[:-2] in lex:
        base = list(lex[w2[:-2]])
        last_ph = base[-1][0]
        base.append(("s" if last_ph in VOICELESS else "z", 3))
        return base
    return fallback_word_g2p(w2)


def text_to_american_tokens(
    text: str, lex: dict[str, list[tuple[str, int]]]
) -> tuple[list[str], list[int], list[int], list[int]]:
    """Convert English text into aligned per-phone lists:
      phones: list[str]
      stress: list[int]  (0=unstressed vowel, 1=primary stress, 2=secondary stress, 3=consonant/sil)
      w_start: list[int] (1 if first phone of a word)
      w_end:   list[int] (1 if last phone of a word)
    """
    text = re.sub(r"\*+", "", text).strip()[:280]
    toks = re.findall(r"[A-Za-z']+|[.,!?;:—\-]", text)
    phones: list[str] = []
    stress: list[int] = []
    w_start: list[int] = []
    w_end: list[int] = []

    for tok in toks:
        if tok in ".,!?;:—-":
            if phones and phones[-1] != "sil":
                phones.append("sil")
                stress.append(3)
                w_start.append(0)
                w_end.append(0)
            continue
        seq = word_to_phones_stress(tok, lex)
        if not seq:
            continue
        for k, (ph, st) in enumerate(seq):
            phones.append(ph)
            stress.append(st)
            w_start.append(1 if k == 0 else 0)
            w_end.append(1 if k == len(seq) - 1 else 0)

    while phones and phones[0] == "sil":
        phones.pop(0); stress.pop(0); w_start.pop(0); w_end.pop(0)
    while phones and phones[-1] == "sil":
        phones.pop(); stress.pop(); w_start.pop(); w_end.pop()
    if not phones:
        return ["hh", "eh", "l", "ow"], [3, 1, 3, 1], [1, 0, 0, 0], [0, 0, 0, 1]
    return phones, stress, w_start, w_end


def phone_rel_weight(ph: str, st: int) -> float:
    """Intrinsic American English relative phoneme duration weight for splitting word spans."""
    if ph == "sil":
        return 1.5
    if ph in VOWELS:
        if st == 1:
            return 2.35 if ph in ("ay", "aw", "ey", "ow", "oy", "iy", "uw", "aa", "ao", "ae") else 1.85
        if st == 2:
            return 1.55
        return 0.90  # fast American unstressed schwa reduction!
    if ph in ("s", "sh", "z", "zh", "ch", "jh"):
        return 1.45
    if ph in ("f", "th", "v", "dh", "hh"):
        return 1.15
    if ph in ("m", "n", "ng", "l", "r", "w", "y"):
        return 1.00
    return 0.85  # crisp American stops (p, t, k, b, d, g)


def anat_vec(preset: tuple[float, ...]) -> np.ndarray:
    fs_mm, st, ts, bk, rp, td = preset
    return np.array([
        (fs_mm - 14.0) / 3.5,
        (st - 85.0) / 20.0,
        (ts - 84.0) / 5.0,
        (bk - 100.0) / 6.0,
        (rp - 16.0) / 5.0,
        (td - 5.0) / 2.5,
    ], dtype=np.float32)


# ---------------------------------------------------------------------------
# 100% Pure American English Duration Predictor (ZERO SPIRE!)
# ---------------------------------------------------------------------------
def encode_duration_features(
    phones: list[str],
    stress: list[int],
    w_start: list[int],
    w_end: list[int],
    spk_idx: int,
    style_idx: int,
) -> np.ndarray:
    P = len(phones)
    X = np.zeros((P, DUR_IN_DIM), dtype=np.float32)
    log_p = math.log1p(P) / 4.0
    for k in range(P):
        ph = phones[k]
        X[k, PH2ID.get(ph, 0)] = 1.0
        st = min(3, max(0, int(stress[k])))
        X[k, NPHONES + st] = 1.0
        o = NPHONES + 4
        X[k, o + 0] = float(w_start[k])
        X[k, o + 1] = float(w_end[k])
        X[k, o + 2] = (k + 0.5) / max(1, P)
        X[k, o + 3] = math.exp(-k / 2.5)
        X[k, o + 4] = math.exp((k - P + 1) / 2.5)  # American phrase-final lengthening!
        X[k, o + 5] = log_p
        if 0 <= spk_idx < N_AM_SPK:
            X[k, o + 6 + spk_idx] = 1.0
        if 0 <= style_idx < N_AM_STYLE:
            X[k, o + 6 + N_AM_SPK + style_idx] = 1.0
    return X


class AmericanDurationNet(nn.Module):
    """Lightweight Bi-Context Dilated Conv1D trained purely on American Expresso forced alignments."""
    def __init__(self, in_dim: int = DUR_IN_DIM, hidden: int = 128):
        super().__init__()
        self.in_proj = nn.Conv1d(in_dim, hidden, 1)
        self.blocks = nn.ModuleList([
            nn.Sequential(
                nn.Conv1d(hidden, hidden, 3, padding=d, dilation=d),
                nn.SiLU(),
                nn.Dropout(0.08),
                nn.Conv1d(hidden, hidden, 1),
            )
            for d in (1, 2, 4, 1)
        ])
        self.norms = nn.ModuleList([nn.LayerNorm(hidden) for _ in range(4)])
        self.out_norm = nn.LayerNorm(hidden)
        self.head = nn.Linear(hidden, 1)

    def forward(self, x):
        # x: [B, P, D] -> log_dur_s [B, P]
        h = F.silu(self.in_proj(x.transpose(1, 2)))
        for blk, ln in zip(self.blocks, self.norms):
            hn = ln(h.transpose(1, 2)).transpose(1, 2)
            h = h + blk(hn)
        h = self.out_norm(h.transpose(1, 2))
        return self.head(h).squeeze(-1)


# ---------------------------------------------------------------------------
# 100% Pure American 100 Hz Motor Input Encoder (150-D, ZERO SPIRE!)
# ---------------------------------------------------------------------------
def encode_american_100hz(
    phones: list[str],
    stress: list[int],
    w_start: list[int],
    w_end: list[int],
    ds_s: np.ndarray,
    spk_idx: int,
    preset: tuple[float, ...],
    style_idx: int,
    pad_frames: int = 20,
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Build 100% SPIRE-free 150-D 100 Hz features + (allow_vel, is_sil) masks.
    Returns (X[T10, 150], allow_vel[T10], is_sil[T10])."""
    ds = np.asarray(ds_s, dtype=np.float64)
    end = np.cumsum(ds)
    start = end - ds
    total_s = float(end[-1])
    speech_frames = int(round(total_s * 100.0))
    if speech_frames % 2 == 1:
        speech_frames += 1
    T10 = speech_frames + 2 * pad_frames
    # Account for ~36 ms Moving 3D muscle/airway lag
    grid = np.arange(T10, dtype=np.float64) * 0.01 + 0.005 - (pad_frames * 0.01)
    t_eff = grid + 0.036

    X = np.zeros((T10, MOTOR_IN_DIM), dtype=np.float32)
    allow_vel = np.zeros(T10, dtype=np.float32)
    is_sil = np.zeros(T10, dtype=np.float32)

    P = len(phones)
    pids = [PH2ID.get(p, 0) for p in phones]
    av_vec = anat_vec(preset)
    utt_dur_n = min(2.0, total_s / 3.5)

    for i in range(T10):
        t = t_eff[i]
        in_sp = (0.0 <= t < total_s)
        if not in_sp:
            cur_id = 0
            prev_id = 0
            next_id = pids[0] if t < 0.0 else 0
            st = 3
            phase = 0.0
            t_since = 1.0
            t_until = 1.0
            ldur = 0.0
            ws, we = 0.0, 0.0
            uv, obs = 0.0, 0.0
            is_sil[i] = 1.0
            act_f = 0.0
        else:
            j = int(np.searchsorted(end, t, side="right"))
            if j >= P:
                j = P - 1
            ph = phones[j]
            cur_id = pids[j]
            prev_id = pids[j - 1] if j > 0 else 0
            next_id = pids[j + 1] if j + 1 < P else 0
            st = min(3, max(0, int(stress[j])))
            dur_j = max(0.015, float(ds[j]))
            el = max(0.0, t - float(start[j]))
            rem = max(0.0, float(end[j]) - t)
            phase = float(np.clip(el / dur_j, 0.0, 1.0))
            t_since = float(np.clip(el / 0.10, 0.0, 1.0))
            t_until = float(np.clip(rem / 0.10, 0.0, 1.0))
            ldur = float(np.clip(math.log(dur_j / 0.08), -2.0, 2.0))
            ws = float(w_start[j])
            we = float(w_end[j])
            uv = 1.0 if ph in VOICELESS else 0.0
            obs = 1.0 if (ph in STOPS or ph in FRICS) else 0.0
            if ph == "sil":
                is_sil[i] = 1.0
                act_f = 0.0
            else:
                act_f = 1.0
                prev_ph = phones[j - 1] if j > 0 else "sil"
                next_ph = phones[j + 1] if j + 1 < P else "sil"
                if ph in NASALS or prev_ph in NASALS or next_ph in NASALS:
                    allow_vel[i] = 1.0

        X[i, cur_id] = 1.0
        X[i, NPHONES + prev_id] = 1.0
        X[i, 2 * NPHONES + next_id] = 1.0
        o = 3 * NPHONES
        X[i, o + st] = 1.0
        o += 4
        X[i, o + 0] = phase
        X[i, o + 1] = math.sin(math.pi * phase)
        X[i, o + 2] = t_since
        X[i, o + 3] = t_until
        X[i, o + 4] = ldur
        X[i, o + 5] = ws
        X[i, o + 6] = we
        X[i, o + 7] = float(np.clip(t / max(0.1, total_s), -0.2, 1.2))
        X[i, o + 8] = uv
        X[i, o + 9] = obs
        o += 10
        if 0 <= spk_idx < N_AM_SPK:
            X[i, o + spk_idx] = 1.0
        o += N_AM_SPK
        X[i, o : o + SPK_ANAT_DIM] = av_vec
        o += SPK_ANAT_DIM
        if 0 <= style_idx < N_AM_STYLE:
            X[i, o + style_idx] = 1.0
        o += N_AM_STYLE
        X[i, o] = act_f

    return X, allow_vel, is_sil


# ---------------------------------------------------------------------------
# Pure American 100 Hz Conformer Motor Controller (~3.8M params, MPS-fast!)
# ---------------------------------------------------------------------------
class ResBlock1D(nn.Module):
    def __init__(self, c: int, d: int, drop: float = 0.06):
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


class AmericanMotorV14(nn.Module):
    """Pure American 100 Hz Conformer-Conv1D Controller (150-D -> 66-D Moving 3D v26 controls)."""
    def __init__(self, in_dim: int = MOTOR_IN_DIM, channels: int = 320, n_heads: int = 8, dropout: float = 0.07):
        super().__init__()
        self.in_proj = nn.Conv1d(in_dim, channels, 1)
        self.pre_blocks = nn.ModuleList([ResBlock1D(channels, d, dropout) for d in (1, 2, 4, 8, 16)])
        self.attn_blocks = nn.ModuleList([SelfAttnBlock(channels, n_heads, dropout) for _ in range(3)])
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

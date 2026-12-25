#!/usr/bin/env python3
"""Live TTS v14 · 100% Pure American Casual 48 kHz Moving 3D Physical Speech Synthesis!

ZERO SPIRE (Indian English) data! ZERO SPIRE `retime` durations/curves!
Trained exclusively on ~1,150+ CTC-aligned, FastSolver+TTO-labeled 48 kHz studio American English
utterances from Meta Expresso across 4 native American speakers (Jerry ex01, Talia ex02,
Thomas ex03, Elisabeth ex04) and 5 casual/expressive styles (default, happy, sad, confused, whisper).

100% genuine Moving 3D v26 physical synthesis — zero neural vocoders, zero recorded audio injection."""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import subprocess
import sys
from time import perf_counter
import numpy as np
from scipy.io import wavfile
import torch
import torch.nn.functional as F

ROOT = Path(os.environ.get("GLASSVOICE_ROOT", Path(__file__).resolve().parent.parent))
OUT_V14 = ROOT / "out/one-sentence/021/tts_v14_american"
OUT_V14.mkdir(parents=True, exist_ok=True)
EVAL_PY = os.path.abspath(str(ROOT / "out/env/bin/python"))

sys.path.insert(0, str(OUT_V14))
sys.path.insert(0, str(ROOT / "tools/voice/motor"))
sys.path.insert(0, str(ROOT / "tools/inverse"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021/tts_build"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021/fast_solver"))
sys.path.insert(0, str(ROOT / "out/one-sentence/021"))

import american_g2p as am
import train_v12_multispeaker as v12
import train_fast_solver as fs
from chimera_server import apply_anatomy_and_whisper

RATE = 48000
SURR_IN_DIM = v12.CTRL_DIM + am.SPK_ANAT_DIM + 1  # 66 + 6 + 1 (is_whisper) = 73


def make_surr_u73(ctrl, scans, modes, dct, preset, is_whisper: bool = False) -> np.ndarray:
    T = len(ctrl)
    u = np.zeros((T, SURR_IN_DIM), dtype=np.float32)
    u[:, : v12.NCTRL] = v12.norm_ctrl(ctrl)
    u[np.arange(T), v12.NCTRL + np.clip(scans, 0, 21)] = 1.0
    u[:, v12.NCTRL + 22 : v12.NCTRL + 22 + v12.NMODES] = modes / 100.0
    u[:, v12.NCTRL + 22 + v12.NMODES : v12.CTRL_DIM] = dct
    u[:, v12.CTRL_DIM : v12.CTRL_DIM + am.SPK_ANAT_DIM] = am.anat_vec(preset)[None, :]
    u[:, -1] = 1.0 if is_whisper else 0.0
    return u


def render_batch_v26(items, spec_keys, spec_idx, tag_prefix="v14"):
    """Render list of (tag, preset, ctrl, scans, modes, dct, is_whisper) on REAL v26 Moving 3D!"""
    live_dir = v12.ROOT / "live"
    live_dir.mkdir(exist_ok=True)
    b_idxs = [spec_idx[k] for k in v12.BIOMECH_KEYS]
    scan_idx = spec_idx["Scan"]
    tm_idxs = [spec_idx[f"TractMode{k}"] for k in range(1, 7)]
    nspecs = len(spec_keys)
    tags = []

    for tag, preset, ctrl, scans, modes, dct, is_whisper in items:
        c_use, p_use, extra = apply_anatomy_and_whisper(ctrl, preset, whisper_mode=bool(is_whisper))
        base_row, _ = v12.build_base_row(spec_keys, p_use)
        for k, val in extra.items():
            if k in spec_idx:
                base_row[spec_idx[k]] = float(val)
        T = len(c_use)
        arr = np.zeros((T + 42, nspecs + v12.NDCT), dtype=np.float64)
        arr[:, :nspecs] = base_row
        arr[:42, b_idxs] = c_use[0]
        arr[42:, b_idxs] = c_use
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
        r = subprocess.run([v12.RREAL_V12, "live-write", str(live_dir), *ct], capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError(r.stderr[:500])

    with ThreadPoolExecutor(max_workers=n_workers) as ex:
        list(ex.map(run_chunk, chunks))

    pcms = []
    for ft in tags:
        p = live_dir / f"{ft}-native.f32"
        pcms.append(np.fromfile(p, dtype="<f4"))
        p.unlink(missing_ok=True)
        (live_dir / f"{ft}.bin").unlink(missing_ok=True)
    return pcms


def save_wav_norm(wav_path: Path, pcm: np.ndarray, is_whisper: bool = False):
    y = pcm.astype(np.float64)
    bl = RATE // 100
    n_bl = len(y) // bl
    if n_bl > 0:
        pw = np.mean((y[: n_bl * bl].reshape(-1, bl)) ** 2, axis=1)
        lv = float(np.sqrt(np.mean(pw[pw > pw.max() * 0.001]))) if pw.max() > 1e-12 else 1.0
    else:
        lv = float(np.sqrt(np.mean(y * y) + 1e-12))
    rms_tgt = 0.068 if is_whisper else 0.088
    gn = min(0.88 / max(float(np.max(np.abs(y))), 1e-9), rms_tgt / max(lv, 1e-9))
    wavfile.write(wav_path, RATE, np.clip(np.rint(y * gn * 32767.0), -32768, 32767).astype("<i2"))


def eval_pairs_pystoi(pairs: list[tuple[str, Path, Path]]) -> dict[str, dict]:
    payload = [(k, str(p.resolve()), str(r.resolve())) for k, p, r in pairs]
    code = (
        "import json, sys\n"
        "from pathlib import Path\n"
        "sys.path.insert(0, str(Path('out/one-sentence/021').resolve()))\n"
        "from eval_audio import evaluate_f32\n"
        "pairs = json.loads(sys.argv[1])\n"
        "out = {}\n"
        "for k, p, r in pairs:\n"
        "    ev = evaluate_f32(Path(p), Path(r), run_asr=False)\n"
        "    out[k] = {'estoi': float(ev['stoi']['estoi']), 'stoi': float(ev['stoi']['stoi']), 'mr_db': float(ev['spectral']['mr_mean_db'])}\n"
        "print(json.dumps(out))\n"
    )
    res = subprocess.check_output([EVAL_PY, "-c", code, json.dumps(payload)], text=True)
    return json.loads(res.strip().splitlines()[-1])


def train_surrogate_fb(surr, U_list, A_list, a_mean, a_std, device, epochs=22, lr=2.0e-3):
    for p in surr.parameters():
        p.requires_grad_(True)
    opt = torch.optim.AdamW(surr.parameters(), lr=lr, weight_decay=1e-4)
    sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=epochs)
    a_mean_t = torch.from_numpy(a_mean).to(device)
    a_std_t = torch.from_numpy(a_std).to(device)
    surr.train()
    rng = np.random.default_rng(202614)
    for ep in range(1, epochs + 1):
        # Length-sorted bucketed batching!
        order = sorted(range(len(U_list)), key=lambda k: len(U_list[k]) + int(rng.integers(-12, 13)))
        batches = [order[b0 : b0 + 16] for b0 in range(0, len(order), 16)]
        rng.shuffle(batches)
        tot, nb = 0.0, 0
        for bi in batches:
            Tmax = max(len(U_list[k]) for k in bi)
            U = torch.zeros(len(bi), Tmax, SURR_IN_DIM)
            A = torch.zeros(len(bi), Tmax, fs.ACOUSTIC_DIM)
            M = torch.zeros(len(bi), Tmax)
            for j, k in enumerate(bi):
                L = min(len(U_list[k]), len(A_list[k]))
                U[j, :L] = torch.from_numpy(U_list[k][:L])
                A[j, :L] = torch.from_numpy(A_list[k][:L])
                M[j, :L] = 1.0
            U, A, M = U.to(device), A.to(device), M.to(device)
            An = (A - a_mean_t) / a_std_t
            pred = surr(U)
            l_frame = ((pred - An).abs() * M.unsqueeze(-1)).sum() / (M.sum() * fs.ACOUSTIC_DIM)
            dm = M[:, 1:] * M[:, :-1]
            l_delta = (((pred[:, 1:, : fs.NMEL] - pred[:, :-1, : fs.NMEL]) - (An[:, 1:, : fs.NMEL] - An[:, :-1, : fs.NMEL])).abs() * dm.unsqueeze(-1)).sum() / (dm.sum() * fs.NMEL).clamp(min=1.0)
            loss = l_frame + 0.35 * l_delta
            opt.zero_grad()
            loss.backward()
            torch.nn.utils.clip_grad_norm_(surr.parameters(), 2.0)
            opt.step()
            tot += float(loss.item())
            nb += 1
        sched.step()
        if ep in (1, epochs // 2, epochs):
            print(f"  [American Surrogate v14 ep {ep:2d}/{epochs}] loss={tot/max(1,nb):.4f} (n={len(U_list)})", flush=True)
    surr.eval()


def build_item(c: dict) -> dict:
    preset = tuple(c["preset"])
    x, av, isil = am.encode_american_100hz(
        c["phones"], c["stress"], c["w_start"], c["w_end"],
        c["ds_s"], int(c["spk_idx"]), preset, int(c["style_idx"]), pad_frames=20,
    )
    ref_ac = c["ref_ac_fb"].astype(np.float32)
    act = c["active"].astype(np.float32)
    tc = c["ctrl_t"].astype(np.float32)
    ts = c["scans_t"].astype(np.int64)
    tm = c["modes_t"].astype(np.float32)
    td = c["dct_t"].astype(np.float32)
    L = min(len(x), len(ref_ac), len(tc))
    return {
        "id": c["id"],
        "speaker_id": c["speaker_id"],
        "spk_idx": int(c["spk_idx"]),
        "style": c["style"],
        "style_idx": int(c["style_idx"]),
        "is_whisper": c["style"] == "whisper",
        "preset": preset,
        "text": c["text"],
        "phones": c["phones"],
        "x": x[:L],
        "allow_vel": av[:L],
        "is_sil": isil[:L],
        "ref_ac": ref_ac[:L],
        "active": act[:L],
        "t_ctrl": tc[:L],
        "t_scans": ts[:L],
        "t_modes": tm[:L],
        "t_dct": td[:L],
        "human_f32": c.get("human_f32"),
    }


def eval_am_val32(net, val_items, spec_keys, spec_idx, label, device, save_wavs=False):
    t0 = perf_counter()
    net.eval()
    jobs = []
    for it in val_items:
        with torch.no_grad():
            out_np = net(torch.from_numpy(it["x"])[None].to(device))[0].cpu().numpy()
        c, sc, md, dc = v12.decode_controller_np(out_np, it["allow_vel"], it["is_sil"])
        jobs.append((it["id"], it["preset"], c, sc, md, dc, it["is_whisper"]))

    pcms = render_batch_v26(jobs, spec_keys, spec_idx, tag_prefix=f"v14_{label}")
    out_dir = OUT_V14 / f"eval_{label}"
    out_dir.mkdir(parents=True, exist_ok=True)
    pairs = []
    for it, pcm in zip(val_items, pcms):
        ref_len = len(np.fromfile(it["human_f32"], dtype="<f4"))
        if len(pcm) < ref_len:
            pcm = np.pad(pcm, (0, ref_len - len(pcm)))
        elif len(pcm) > ref_len:
            pcm = pcm[:ref_len]
        p = out_dir / f"{it['id']}.f32"
        pcm.astype("<f4").tofile(p)
        if save_wavs:
            save_wav_norm(out_dir / f"{it['id']}.wav", pcm, is_whisper=it["is_whisper"])
        pairs.append((it["id"], p, Path(it["human_f32"])))

    ev = eval_pairs_pystoi(pairs)
    by_style, by_spk = {}, {}
    for it in val_items:
        e = ev[it["id"]]["estoi"]
        by_style.setdefault(it["style"], []).append(e)
        by_spk.setdefault(it["speaker_id"], []).append(e)
    m_estoi = float(np.mean([v["estoi"] for v in ev.values()]))
    m_stoi = float(np.mean([v["stoi"] for v in ev.values()]))
    m_mr = float(np.mean([v["mr_db"] for v in ev.values()]))
    st_s = " | ".join(f"{k}={np.mean(vs):.3f}" for k, vs in sorted(by_style.items()))
    sp_s = " | ".join(f"{k}={np.mean(vs):.3f}" for k, vs in sorted(by_spk.items()))
    print(f"==> [am_val32 {label}] eSTOI={m_estoi:.4f} | STOI={m_stoi:.4f} | MR={m_mr:.2f} dB ({perf_counter()-t0:.1f}s)", flush=True)
    print(f"    by_style: {st_s}", flush=True)
    print(f"    by_spk  : {sp_s}", flush=True)
    return {
        "estoi": round(m_estoi, 4),
        "stoi": round(m_stoi, 4),
        "mr_db": round(m_mr, 2),
        "by_style": {k: round(float(np.mean(vs)), 4) for k, vs in sorted(by_style.items())},
        "by_spk": {k: round(float(np.mean(vs)), 4) for k, vs in sorted(by_spk.items())},
        "per_clip": ev,
    }


def main():
    t_all = perf_counter()
    device = torch.device("mps" if torch.backends.mps.is_available() else "cpu")
    print(f"=== Live TTS v14 · 100% Pure American Casual 48 kHz Moving 3D v26 on {device} ===", flush=True)

    spec_keys = [
        (l.split("=")[0], float(l.split("=")[1]))
        for l in subprocess.check_output([v12.RREAL_V12, "--specs"], text=True).splitlines()
        if "=" in l
    ]
    _, spec_idx = v12.build_base_row(spec_keys, v12.SPK_PRESETS[33])

    ds = torch.load(OUT_V14 / "american_48k_dataset.pt", map_location="cpu", weights_only=False)
    canonical_presets = ds["canonical_presets"]
    train_items = [build_item(c) for c in ds["train"]]
    val_items = [build_item(c) for c in ds["val32"]]
    print(f"Loaded {len(train_items)} pure American train + {len(val_items)} disjoint-text am_val32 clips!", flush=True)
    print(f"Canonical American anatomies: {canonical_presets}", flush=True)

    net = am.AmericanMotorV14(in_dim=am.MOTOR_IN_DIM, channels=320, n_heads=8, dropout=0.07).to(device)
    n_params = sum(p.numel() for p in net.parameters())
    print(f"AmericanMotorV14 params = {n_params:,} (in_dim={am.MOTOR_IN_DIM}, ch=320)", flush=True)
    rng = np.random.default_rng(202614)

    # ------------------------------------------------------------------
    # STAGE 0: Supervised Warm-Start on ALL ~1,150 FastSolver+TTO American Teachers (28 ep!)
    # ------------------------------------------------------------------
    print("\n=== STAGE 0: Pure American FastSolver+TTO Supervised Training (28 epochs) ===", flush=True)
    opt0 = torch.optim.AdamW(net.parameters(), lr=1.3e-3, weight_decay=1e-4)
    sched0 = torch.optim.lr_scheduler.CosineAnnealingLR(opt0, T_max=28, eta_min=1.2e-4)
    net.train()
    for ep in range(1, 29):
        t_ep = perf_counter()
        order = sorted(range(len(train_items)), key=lambda k: len(train_items[k]["x"]) + int(rng.integers(-14, 15)))
        batches = [order[b0 : b0 + 20] for b0 in range(0, len(order), 20)]
        rng.shuffle(batches)
        tot, nb = 0.0, 0
        for bi in batches:
            B = len(bi)
            Tmax = max(len(train_items[k]["x"]) for k in bi)
            X = torch.zeros(B, Tmax, am.MOTOR_IN_DIM)
            TC = torch.zeros(B, Tmax, v12.NCTRL)
            TS = torch.zeros(B, Tmax, dtype=torch.long)
            TM = torch.zeros(B, Tmax, v12.NMODES)
            TD = torch.zeros(B, Tmax, v12.NDCT)
            VM = torch.zeros(B, Tmax)
            for j, k in enumerate(bi):
                it = train_items[k]
                L = len(it["x"])
                X[j, :L] = torch.from_numpy(it["x"])
                TC[j, :L] = torch.from_numpy(v12.norm_ctrl(it["t_ctrl"]))
                TS[j, :L] = torch.from_numpy(it["t_scans"])
                TM[j, :L] = torch.from_numpy(np.clip(it["t_modes"] / 80.0, -0.98, 0.98))
                TD[j, :L] = torch.from_numpy(np.clip(it["t_dct"] / 0.60, -0.98, 0.98))
                VM[j, :L] = 1.0
            X, TC, TS, TM, TD, VM = X.to(device), TC.to(device), TS.to(device), TM.to(device), TD.to(device), VM.to(device)
            out = net(X, valid_mask=VM)
            u_c = torch.sigmoid(out[:, :, : v12.NCTRL])
            sc_l = out[:, :, v12.NCTRL : v12.NCTRL + 22]
            md_n = torch.tanh(out[:, :, v12.NCTRL + 22 : v12.NCTRL + 22 + v12.NMODES])
            dc_n = torch.tanh(out[:, :, v12.NCTRL + 22 + v12.NMODES : v12.CTRL_DIM])
            vm3 = VM.unsqueeze(-1)
            vsum = VM.sum().clamp(min=1.0)
            l_c = ((u_c - TC).abs() * vm3).sum() / (vsum * v12.NCTRL)
            l_s = (F.cross_entropy(sc_l.reshape(-1, 22), TS.reshape(-1), reduction="none").reshape(B, Tmax) * VM).sum() / vsum
            l_m = ((md_n - TM).abs() * vm3).sum() / (vsum * v12.NMODES)
            l_d = ((dc_n - TD).abs() * vm3).sum() / (vsum * v12.NDCT)
            loss = 10.0 * l_c + 0.50 * l_s + 2.0 * l_m + 2.5 * l_d
            opt0.zero_grad()
            loss.backward()
            torch.nn.utils.clip_grad_norm_(net.parameters(), 2.0)
            opt0.step()
            tot += float(loss.item())
            nb += 1
        sched0.step()
        if ep in (1, 7, 14, 21, 28):
            print(f"  [Stage 0 ep {ep:2d}/28] loss={tot/max(1,nb):.4f} ({perf_counter()-t_ep:.1f}s)", flush=True)

    r0 = eval_am_val32(net, val_items, spec_keys, spec_idx, "s0_warm", device)
    best_estoi = r0["estoi"]
    best_round = 0
    history = [{"round": 0, "am_val32": r0}]
    torch.save({
        "state_dict": net.state_dict(),
        "version": "Live TTS v14 · Pure American Casual 48 kHz (Moving 3D v26)",
        "arch": "AmericanMotorV14",
        "in_dim": am.MOTOR_IN_DIM,
        "channels": 320,
        "n_heads": 8,
        "canonical_presets": canonical_presets,
        "am_val32": r0,
        "round": 0,
    }, OUT_V14 / "v14_american_best.pt")

    # ------------------------------------------------------------------
    # FULL-BAND 48 kHz v26 SURROGATE INITIALIZATION (380 real v26 American clips!)
    # ------------------------------------------------------------------
    surr_cache = OUT_V14 / "am_r0_surr_v26.pt"
    if surr_cache.exists():
        sd = torch.load(surr_cache, map_location="cpu", weights_only=False)
        U_list, A_list = list(sd["U"]), list(sd["A"])
        print(f"Loaded cached v26 American surrogate seed ({len(U_list)} clips)", flush=True)
    else:
        t_s0 = perf_counter()
        # Pick 380 diverse clips (including ALL whispers + balanced speakers/styles) + render real v26 Moving 3D!
        whisp_idxs = [i for i, it in enumerate(train_items) if it["is_whisper"]]
        non_w = [i for i, it in enumerate(train_items) if not it["is_whisper"]]
        seed_idxs = whisp_idxs + rng.choice(non_w, size=min(340, len(non_w)), replace=False).tolist()
        jobs, U_list = [], []
        net.eval()
        for k in seed_idxs:
            it = train_items[k]
            # Mix 50% teacher + 50% Stage-0 on-policy prediction so surrogate is sharp right around the policy!
            if rng.random() < 0.5:
                c, sc, md, dc = it["t_ctrl"], it["t_scans"], it["t_modes"], it["t_dct"]
            else:
                with torch.no_grad():
                    out_np = net(torch.from_numpy(it["x"])[None].to(device))[0].cpu().numpy()
                c, sc, md, dc = v12.decode_controller_np(out_np, it["allow_vel"], it["is_sil"])
            jobs.append((f"s0_{it['id']}", it["preset"], c, sc, md, dc, it["is_whisper"]))
            U_list.append(make_surr_u73(c, sc, md, dc, it["preset"], it["is_whisper"]))
        print(f"Rendering {len(jobs)} real 48 kHz v26 Moving 3D American clips for Surrogate init...", flush=True)
        pcms = render_batch_v26(jobs, spec_keys, spec_idx, tag_prefix="v14s0")
        A_list = [fs.extract_fullband_100hz(p) for p in pcms]
        torch.save({"U": U_list, "A": A_list}, surr_cache)
        print(f"Rendered & cached {len(U_list)} American v26 surrogate trajectories in {perf_counter()-t_s0:.1f}s!", flush=True)

    all_A = np.concatenate(A_list, axis=0)
    a_mean = all_A.mean(axis=0).astype(np.float32)
    a_std = np.maximum(all_A.std(axis=0), 1e-3).astype(np.float32)
    a_mean_t = torch.from_numpy(a_mean).to(device)
    a_std_t = torch.from_numpy(a_std).to(device)
    mel_mask_t = torch.ones(fs.NMEL, device=device)

    surr = v12.HumanSurrogateV12(in_dim=SURR_IN_DIM, hidden=288).to(device)
    train_surrogate_fb(surr, U_list, A_list, a_mean, a_std, device, epochs=24, lr=2.0e-3)

    # ------------------------------------------------------------------
    # ROUNDS 1..3: On-Policy Full-Band 48 kHz Moving 3D v26 Closed-Loop Optimization!
    # ------------------------------------------------------------------
    round_cfg = [
        (1, 12, 4.5e-4, 0.42),
        (2, 12, 2.8e-4, 0.24),
        (3, 10, 1.6e-4, 0.14),
    ]

    for rnd, n_ep, lr_c, w_anc in round_cfg:
        print(f"\n=== ROUND {rnd}/3: Pure American 48 kHz v26 Closed-Loop Opt ({n_ep} ep, lr={lr_c}, w_anc={w_anc}) ===", flush=True)
        for p in surr.parameters():
            p.requires_grad_(False)
        surr.eval()
        net.train()
        opt = torch.optim.AdamW(net.parameters(), lr=lr_c, weight_decay=1e-4)
        sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=n_ep, eta_min=lr_c * 0.12)

        for ep in range(1, n_ep + 1):
            t_ep = perf_counter()
            tau = 0.55 - 0.25 * (ep - 1) / max(1, n_ep - 1)
            # Sample 768 length-bucketed American clips per epoch (48 tight MPS batches!)
            pick = rng.choice(len(train_items), size=min(768, len(train_items)), replace=False).tolist()
            pick.sort(key=lambda k: len(train_items[k]["x"]) + int(rng.integers(-12, 13)))
            batches = [pick[b0 : b0 + 16] for b0 in range(0, len(pick), 16)]
            rng.shuffle(batches)

            tot_ac, nb = 0.0, 0
            for bi in batches:
                B = len(bi)
                Tmax = max(len(train_items[k]["x"]) for k in bi)
                X = torch.zeros(B, Tmax, am.MOTOR_IN_DIM)
                RA = torch.zeros(B, Tmax, fs.ACOUSTIC_DIM)
                ACT = torch.zeros(B, Tmax)
                VM = torch.zeros(B, Tmax)
                AV = torch.zeros(B, Tmax)
                SIL = torch.zeros(B, Tmax)
                SPK = torch.zeros(B, Tmax, am.SPK_ANAT_DIM)
                WFLAG = torch.zeros(B, Tmax, 1)
                TC = torch.zeros(B, Tmax, v12.NCTRL)
                TS = torch.zeros(B, Tmax, dtype=torch.long)
                TM = torch.zeros(B, Tmax, v12.NMODES)
                TD = torch.zeros(B, Tmax, v12.NDCT)

                for j, k in enumerate(bi):
                    it = train_items[k]
                    L = len(it["x"])
                    X[j, :L] = torch.from_numpy(it["x"])
                    RA[j, :L] = torch.from_numpy(it["ref_ac"])
                    ACT[j, :L] = torch.from_numpy(it["active"])
                    VM[j, :L] = 1.0
                    AV[j, :L] = torch.from_numpy(it["allow_vel"])
                    SIL[j, :L] = torch.from_numpy(it["is_sil"])
                    SPK[j, :L] = torch.from_numpy(am.anat_vec(it["preset"]))
                    if it["is_whisper"]:
                        WFLAG[j, :L, 0] = 1.0
                    TC[j, :L] = torch.from_numpy(v12.norm_ctrl(it["t_ctrl"]))
                    TS[j, :L] = torch.from_numpy(it["t_scans"])
                    TM[j, :L] = torch.from_numpy(np.clip(it["t_modes"] / 80.0, -0.98, 0.98))
                    TD[j, :L] = torch.from_numpy(np.clip(it["t_dct"] / 0.60, -0.98, 0.98))

                X, RA, ACT, VM = X.to(device), RA.to(device), ACT.to(device), VM.to(device)
                AV, SIL, SPK, WFLAG = AV.to(device), SIL.to(device), SPK.to(device), WFLAG.to(device)
                TC, TS, TM, TD = TC.to(device), TS.to(device), TM.to(device), TD.to(device)

                out = net(X, valid_mask=VM)
                u_c = torch.sigmoid(out[:, :, : v12.NCTRL])
                non_sil = 1.0 - SIL
                u_c_g = u_c.clone()
                u_c_g[:, :, 10] = u_c[:, :, 10] * AV * non_sil
                u_c_g[:, :, 20] = u_c[:, :, 20] * non_sil
                u_c_g[:, :, 21] = u_c[:, :, 21] * non_sil
                u_c_g[:, :, 22] = u_c[:, :, 22] * non_sil
                u_c_g[:, :, 23] = u_c[:, :, 23] * non_sil
                u_c_g[:, :, 25] = u_c[:, :, 25] * non_sil

                sc_l = out[:, :, v12.NCTRL : v12.NCTRL + 22]
                sc_pr = F.softmax(sc_l / tau, dim=-1)
                sc_st = F.one_hot(sc_l.argmax(-1), 22).float() - sc_pr.detach() + sc_pr
                md_n = torch.tanh(out[:, :, v12.NCTRL + 22 : v12.NCTRL + 22 + v12.NMODES]) * 0.80 * non_sil.unsqueeze(-1)
                dc_n = torch.tanh(out[:, :, v12.NCTRL + 22 + v12.NMODES : v12.CTRL_DIM]) * 0.60 * non_sil.unsqueeze(-1)

                u_surr = torch.cat([u_c_g, sc_st, md_n, dc_n, SPK, WFLAG], dim=-1)
                pred_ac = surr(u_surr) * a_std_t + a_mean_t
                l_ac = fs.acoustic_cycle_loss(pred_ac, RA, ACT, VM, mel_band_mask=mel_mask_t)

                vm3 = VM.unsqueeze(-1)
                vsum = VM.sum().clamp(min=1.0)
                l_anc = (
                    ((u_c - TC) ** 2 * vm3).sum() / (vsum * v12.NCTRL) * 14.0
                    + (F.cross_entropy(sc_l.reshape(-1, 22), TS.reshape(-1), reduction="none").reshape(B, Tmax) * VM).sum() / vsum * 0.45
                    + ((md_n / 0.80 - TM) ** 2 * vm3).sum() / (vsum * v12.NMODES) * 2.5
                    + ((dc_n / 0.60 - TD) ** 2 * vm3).sum() / (vsum * v12.NDCT) * 2.5
                )
                l_sm = (
                    (((dc_n[:, 1:] - dc_n[:, :-1]) ** 2).mean()) * 4.5
                    + (((md_n[:, 1:] - md_n[:, :-1]) ** 2).mean()) * 1.5
                    + (dc_n ** 2).mean() * 0.35
                )
                loss = l_ac + w_anc * l_anc + l_sm
                opt.zero_grad()
                loss.backward()
                torch.nn.utils.clip_grad_norm_(net.parameters(), 2.0)
                opt.step()
                tot_ac += float(l_ac.item())
                nb += 1
            sched.step()
            if ep in (1, n_ep // 2, n_ep):
                print(f"  [R{rnd} ep {ep:2d}/{n_ep}] l_ac={tot_ac/max(1,nb):.3f} ({perf_counter()-t_ep:.1f}s)", flush=True)

        if device.type == "mps":
            torch.mps.empty_cache()

        rr = eval_am_val32(net, val_items, spec_keys, spec_idx, f"r{rnd}", device)
        history.append({"round": rnd, "am_val32": rr})
        if rr["estoi"] > best_estoi:
            best_estoi = rr["estoi"]
            best_round = rnd
            torch.save({
                "state_dict": net.state_dict(),
                "version": "Live TTS v14 · Pure American Casual 48 kHz (Moving 3D v26)",
                "arch": "AmericanMotorV14",
                "in_dim": am.MOTOR_IN_DIM,
                "channels": 320,
                "n_heads": 8,
                "canonical_presets": canonical_presets,
                "am_val32": rr,
                "round": rnd,
            }, OUT_V14 / "v14_american_best.pt")
            print(f"  *** NEW BEST Pure American v14 saved (round {rnd}, am_val32 eSTOI={best_estoi:.4f}, MR={rr['mr_db']:.2f} dB)! ***", flush=True)

        # On-policy real v26 Moving 3D rollout to sharpen surrogate for next round!
        if rnd < len(round_cfg):
            t_op = perf_counter()
            pick_op = rng.choice(len(train_items), size=min(360, len(train_items)), replace=False).tolist()
            jobs, new_U = [], []
            net.eval()
            with torch.no_grad():
                for k in pick_op:
                    it = train_items[k]
                    out_np = net(torch.from_numpy(it["x"])[None].to(device))[0].cpu().numpy()
                    c, sc, md, dc = v12.decode_controller_np(out_np, it["allow_vel"], it["is_sil"])
                    jobs.append((f"r{rnd}_{it['id']}", it["preset"], c, sc, md, dc, it["is_whisper"]))
                    new_U.append(make_surr_u73(c, sc, md, dc, it["preset"], it["is_whisper"]))
            pcms_op = render_batch_v26(jobs, spec_keys, spec_idx, tag_prefix=f"v14op{rnd}")
            new_A = [fs.extract_fullband_100hz(p) for p in pcms_op]
            U_list.extend(new_U)
            A_list.extend(new_A)
            if len(U_list) > 1500:
                U_list = U_list[:380] + U_list[-1120:]
                A_list = A_list[:380] + A_list[-1120:]
            print(f"  Rendered {len(jobs)} on-policy American v26 clips in {perf_counter()-t_op:.1f}s -> updating surrogate...", flush=True)
            train_surrogate_fb(surr, U_list, A_list, a_mean, a_std, device, epochs=16, lr=1.4e-3)

    # ------------------------------------------------------------------
    # FINAL EVALUATION + PURE-TEXT CASUAL AMERICAN SHOWCASE RENDERS!
    # ------------------------------------------------------------------
    print("\n=== FINAL EVALUATION: Live TTS v14 · Pure American Casual 48 kHz ===", flush=True)
    ck = torch.load(OUT_V14 / "v14_american_best.pt", map_location=device, weights_only=False)
    net.load_state_dict(ck["state_dict"])
    net.eval()
    final_val = eval_am_val32(net, val_items, spec_keys, spec_idx, "final_v14", device, save_wavs=True)

    # Render pure-text casual American showcase samples using AmericanDurationNet + AmericanMotorV14 (ZERO target audio!)
    dur_net = am.AmericanDurationNet().to(device)
    dur_net.load_state_dict(torch.load(OUT_V14 / "american_duration_v14.pt", map_location=device, weights_only=False)["state_dict"])
    dur_net.eval()
    lex = am.load_american_cmudict()

    showcase_dir = OUT_V14 / "showcase_american"
    showcase_dir.mkdir(exist_ok=True)
    demos = [
        ("jerry_casual", "ex01", "default", "Hey, how's it going? The physical vocal tract is now speaking live from your browser."),
        ("talia_casual", "ex02", "default", "Why are you beating up my jukebox? Remain on Alma street for three miles."),
        ("thomas_baritone", "ex03", "default", "The large green tent was put up and proper supports made for it."),
        ("elisabeth_happy", "ex04", "happy", "Oh awesome, I'm so excited to try this out right now!"),
        ("talia_whisper", "ex02", "whisper", "Can you hear this pure physical whisper with zero buzzing?"),
        ("jerry_confused", "ex01", "confused", "Wait, are you sure that's really a physical vocal tract simulation?"),
    ]
    sc_jobs = []
    for tag, spk, style, text in demos:
        phones, stress, ws, we = am.text_to_american_tokens(text, lex)
        spk_i = am.AM_SPK2ID[spk]
        st_i = am.AM_STYLE2ID[style]
        xd = am.encode_duration_features(phones, stress, ws, we, spk_i, st_i)
        with torch.no_grad():
            ds_pred = np.exp(dur_net(torch.from_numpy(xd)[None].to(device))[0].cpu().numpy()).clip(0.02, 0.45)
        for idx, ph in enumerate(phones):
            if ph == "sil":
                ds_pred[idx] = float(np.clip(ds_pred[idx], 0.08, 0.22))
        preset = tuple(canonical_presets[spk])
        xm, av, isil = am.encode_american_100hz(phones, stress, ws, we, ds_pred, spk_i, preset, st_i)
        with torch.no_grad():
            out_np = net(torch.from_numpy(xm)[None].to(device))[0].cpu().numpy()
        c, sc, md, dc = v12.decode_controller_np(out_np, av, isil)
        sc_jobs.append((tag, preset, c, sc, md, dc, style == "whisper"))

    sc_pcms = render_batch_v26(sc_jobs, spec_keys, spec_idx, tag_prefix="v14demo")
    for (tag, _, _, _, _, _, is_w), pcm in zip(sc_jobs, sc_pcms):
        pcm.astype("<f4").tofile(showcase_dir / f"{tag}.f32")
        save_wav_norm(showcase_dir / f"{tag}.wav", pcm, is_whisper=is_w)
        print(f"  Saved pure-text American showcase: {showcase_dir / f'{tag}.wav'} ({len(pcm)/RATE:.2f}s)", flush=True)

    summary = {
        "best_round": best_round,
        "n_params": n_params,
        "n_train": len(train_items),
        "n_val32": len(val_items),
        "canonical_presets": canonical_presets,
        "am_val32_final": final_val,
        "history": history,
        "elapsed_s": round(perf_counter() - t_all, 1),
    }
    (OUT_V14 / "summary_v14_american.json").write_text(json.dumps(summary, indent=2))
    print(f"\n=== ALL DONE in {(perf_counter()-t_all)/60:.1f} min! Saved to {OUT_V14 / 'summary_v14_american.json'} ===", flush=True)


if __name__ == "__main__":
    main()

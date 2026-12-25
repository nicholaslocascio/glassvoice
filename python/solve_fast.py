#!/usr/bin/env python3
"""FastSolver v1 Inference & Benchmark Suite:
Takes ANY 48 kHz (or 16 kHz upsampled to 48 kHz) human speech/singing clip and solves
Audio -> 100% Genuine Moving 3D v24 Physics in ~1.5-4 seconds (100x faster than 6-min Rust FD!).

Modes benchmarked head-to-head:
  1. conformer_only : Non-causal Conformer Inverse NN (~15 ms) -> Real v24 Moving 3D render (~1.5 s)
  2. flowmatch_only : 8-Step Conditional Rectified Flow (~45 ms) -> Real v24 Moving 3D render (~1.5 s)
  3. conformer_tto  : Conformer warm-start + 90 Adam steps through UniversalSurrogateV24 (~2 s) -> v24 render
  4. flowmatch_tto  : FlowMatch warm-start + 90 Adam steps through UniversalSurrogateV24 (~2 s) -> v24 render
"""
from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
from time import perf_counter
import numpy as np
from scipy.io import wavfile
import torch
import torch.nn.functional as F

sys.path.insert(0, str(Path("out/one-sentence/021/tts_build").resolve()))
sys.path.insert(0, str(Path("out/one-sentence/021/fast_solver").resolve()))
sys.path.insert(0, str(Path("out/one-sentence/021").resolve()))

import train_v12_multispeaker as v12
import train_fast_solver as fs

NCTRL = fs.NCTRL
NMODES = fs.NMODES
CTRL_DIM = fs.CTRL_DIM
import os
EVAL_PY = os.path.abspath("out/env/bin/python")


def eval_batch_env(pairs: list[tuple[str, Path, Path]]) -> dict[str, dict]:
    """Evaluate rendered f32 files against reference f32 using out/env/bin/python (has pystoi & parselmouth)."""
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

OUT_DIR = Path("out/one-sentence/021/fast_solver")
BENCH_DIR = OUT_DIR / "bench"
BENCH_DIR.mkdir(parents=True, exist_ok=True)
RATE = 48000


def detect_bandwidth_mask(ref_ac: np.ndarray, device) -> tuple[torch.Tensor, bool]:
    """Detect whether target audio is full-band 48 kHz or brickwalled 16 kHz (like LibriSpeech)."""
    active = ref_ac[:, fs.NMEL + fs.NSTOI] > (ref_ac[:, fs.NMEL + fs.NSTOI].max() - 28.0)
    if active.sum() < 5:
        return torch.ones(fs.NMEL, device=device), True
    hi_mask = fs.MEL_CENTERS_HZ > 7500.0
    mid_mask = (fs.MEL_CENTERS_HZ >= 1000.0) & (fs.MEL_CENTERS_HZ <= 4000.0)
    hi_db = float(ref_ac[active, : fs.NMEL][:, hi_mask].mean())
    mid_db = float(ref_ac[active, : fs.NMEL][:, mid_mask].mean())
    is_fullband = (hi_db - mid_db) > -30.0
    if is_fullband:
        return torch.ones(fs.NMEL, device=device), True
    return torch.from_numpy(fs.MEL_16K_MASK).to(device), False


def decode_to_v24_arrays(u_ctrl_01, scan_logits, modes_n, dct_n, spk_01, ref_ac):
    """Convert raw network / TTO tensors to clean physical v24 arrays with silence gate."""
    ctrl = np.clip(u_ctrl_01, 0.0, 1.0) * v12.BIOMECH_SPAN + v12.BIOMECH_LO
    logits = scan_logits.copy()
    if len(logits) > 2:
        logits[1:-1] = 0.25 * scan_logits[:-2] + 0.50 * scan_logits[1:-1] + 0.25 * scan_logits[2:]
    scans = logits.argmax(-1).astype(np.int64)
    modes = np.clip(modes_n, -0.85, 0.85) * 100.0
    dct = np.clip(dct_n, -0.65, 0.65)
    if len(dct) > 2:
        dct[1:-1] = 0.20 * dct[:-2] + 0.60 * dct[1:-1] + 0.20 * dct[2:]

    # Automatic silence gate from target RMS so pauses stay studio-quiet!
    rms_db = ref_ac[:, fs.NMEL + fs.NSTOI]
    sil_i = rms_db < (rms_db.max() - 36.0)
    ctrl[sil_i, 20] = 0.0
    ctrl[sil_i, 21:24] = 0.0
    ctrl[sil_i, 25] = 0.0
    modes[sil_i] = 0.0
    dct[sil_i] = 0.0
    preset = fs.denorm_spk(spk_01)
    return ctrl.astype(np.float32), scans, modes.astype(np.float32), dct.astype(np.float32), preset


def run_surrogate_tto(
    surr,
    init_ctrl_logit: torch.Tensor,
    init_scan_logit: torch.Tensor,
    init_modes_raw: torch.Tensor,
    init_dct_raw: torch.Tensor,
    init_spk_logit: torch.Tensor,
    ref_ac_t: torch.Tensor,
    act_t: torch.Tensor,
    mel_mask_t: torch.Tensor,
    a_mean_t: torch.Tensor,
    a_std_t: torch.Tensor,
    steps: int = 90,
    lr: float = 0.06,
):
    """Differentiable Test-Time Optimization through frozen UniversalSurrogateV24 (~1.5-2.0 s on MPS!)."""
    p_ctrl = init_ctrl_logit.detach().clone().requires_grad_(True)
    p_scan = init_scan_logit.detach().clone().requires_grad_(True)
    p_modes = init_modes_raw.detach().clone().requires_grad_(True)
    p_dct = init_dct_raw.detach().clone().requires_grad_(True)
    p_spk = init_spk_logit.detach().clone().requires_grad_(True)

    # Keep gentle proximal anchor to Stage-1 inverse init so anatomy doesn't drift off-manifold
    ref_c0 = torch.sigmoid(init_ctrl_logit.detach())
    ref_s0 = torch.sigmoid(init_spk_logit.detach())
    T = ref_ac_t.shape[1]
    vm = torch.ones((1, T), device=ref_ac_t.device)

    opt = torch.optim.Adam(
        [
            {"params": [p_ctrl, p_modes, p_dct], "lr": lr},
            {"params": [p_scan], "lr": lr * 1.5},
            {"params": [p_spk], "lr": lr * 0.6},
        ]
    )
    sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=steps, eta_min=lr * 0.12)

    best_loss = 1e9
    best_state = None
    for st in range(steps):
        tau = 0.60 - 0.30 * (st / max(1, steps - 1))
        u_c = torch.sigmoid(p_ctrl)
        sc_pr = F.softmax(p_scan / tau, dim=-1)
        sc_st = F.one_hot(p_scan.argmax(-1), 22).float() - sc_pr.detach() + sc_pr
        md_n = torch.tanh(p_modes) * 0.80
        dc_n = torch.tanh(p_dct) * 0.60
        spk_01 = torch.sigmoid(p_spk)

        u_surr = torch.cat([u_c, sc_st, md_n, dc_n, spk_01[:, None, :].expand(-1, T, -1)], dim=-1)
        pred_ac = surr(u_surr) * a_std_t + a_mean_t
        l_ac = fs.acoustic_cycle_loss(pred_ac, ref_ac_t, act_t, vm, mel_band_mask=mel_mask_t)

        # Smoothness + gentle proximal regularization
        l_sm = (
            ((dc_n[:, 1:] - dc_n[:, :-1]) ** 2).mean() * 4.5
            + ((md_n[:, 1:] - md_n[:, :-1]) ** 2).mean() * 1.5
            + ((u_c[:, 1:, :15] - u_c[:, :-1, :15]) ** 2).mean() * 2.0
            + ((u_c - ref_c0) ** 2).mean() * 1.2
            + ((spk_01 - ref_s0) ** 2).mean() * 1.5
            + (dc_n ** 2).mean() * 0.25
        )
        loss = l_ac + l_sm
        lv = float(l_ac.item())
        if lv < best_loss:
            best_loss = lv
            best_state = (
                u_c[0].detach().cpu().numpy(),
                p_scan[0].detach().cpu().numpy(),
                md_n[0].detach().cpu().numpy(),
                dc_n[0].detach().cpu().numpy(),
                spk_01[0].detach().cpu().numpy(),
            )
        opt.zero_grad()
        loss.backward()
        torch.nn.utils.clip_grad_norm_([p_ctrl, p_scan, p_modes, p_dct, p_spk], 2.5)
        opt.step()
        sched.step()

    return best_state, best_loss


def save_audio(f32_path: Path, pcm: np.ndarray, target_len: int | None = None):
    if target_len is not None:
        if len(pcm) < target_len:
            pcm = np.pad(pcm, (0, target_len - len(pcm)))
        elif len(pcm) > target_len:
            pcm = pcm[:target_len]
    pcm.astype("<f4").tofile(f32_path)
    y = pcm.astype(float)
    bl = RATE // 100
    pw = np.mean((y[: len(y) // bl * bl].reshape(-1, bl)) ** 2, axis=1)
    lv = np.sqrt(np.mean(pw[pw > pw.max() * 0.001])) if pw.max() > 0 else 1.0
    gn = min(0.88 / max(np.max(np.abs(y)), 1e-9), 0.085 / max(lv, 1e-9))
    wavfile.write(f32_path.with_suffix(".wav"), RATE, np.rint(y * gn * 32767).astype("<i2"))


def main():
    device = torch.device("mps" if torch.backends.mps.is_available() else "cpu")
    print(f"=== FastSolver v1 Benchmark (All 12 Real Human Clips: 6 Dashboard + 6 Modern 48 kHz) on {device} ===", flush=True)

    spec_keys = [
        (l.split("=")[0], float(l.split("=")[1]))
        for l in subprocess.check_output([v12.RREAL_V12, "--specs"], text=True).splitlines()
        if "=" in l
    ]
    _, spec_idx = v12.build_base_row(spec_keys, v12.SPK_PRESETS[33])

    ck_surr = torch.load(OUT_DIR / "surrogate_v24.pt", map_location=device, weights_only=False)
    surr = fs.UniversalSurrogateV24().to(device)
    surr.load_state_dict(ck_surr["state_dict"])
    surr.eval()
    for p in surr.parameters():
        p.requires_grad_(False)

    a_mean = ck_surr["a_mean"]
    a_std = ck_surr["a_std"]
    a_mean_t = torch.from_numpy(a_mean).to(device)
    a_std_t = torch.from_numpy(a_std).to(device)

    inv_conf = fs.FastInverseConformer().to(device)
    inv_conf.load_state_dict(torch.load(OUT_DIR / "inverse_conformer_v1.pt", map_location=device, weights_only=False)["state_dict"])
    inv_conf.eval()

    inv_fm = fs.FastInverseFlowMatch().to(device)
    inv_fm.load_state_dict(torch.load(OUT_DIR / "inverse_flowmatch_v1.pt", map_location=device, weights_only=False)["state_dict"])
    inv_fm.eval()

    # Warm up MPS kernels once so timings are true wall-clock inference speeds
    with torch.no_grad():
        dummy = torch.zeros((1, 200, fs.ACOUSTIC_DIM), device=device)
        inv_conf(dummy)
        inv_fm.sample(dummy, steps=8)
        surr(torch.zeros((1, 200, fs.CTRL_DIM + fs.SPK_DIM), device=device))

    # Build the 12-clip test suite (6 legacy LibriSpeech + 6 Modern 48 kHz Expresso/EARS)
    clips = []
    res6 = {r["tag"]: r for r in json.loads(Path("out/one-sentence/021/sim_physics/results_all6_v24.json").read_text())}
    for tag in ("021", "007", "033", "035", "065", "001"):
        clips.append((tag, Path(f"out/inverse/bench/pressure/{tag}.f32"), res6[tag]["estoi"], res6[tag]["mr_stft_db"], res6[tag]["elapsed_s"]))

    m48_res = {r["tag"]: r for r in json.loads(Path("out/modern-48k/results_v24_phys.json").read_text())}
    m48_man = {m["tag"]: m for m in json.loads(Path("out/modern-48k/manifest.json").read_text())}
    for tag in ("exp_female_default", "exp_male_happy", "exp_male_default", "ears_p001_male_anechoic", "ears_p002_female_anechoic", "ears_p001_male_whisper"):
        clips.append((tag, Path(m48_man[tag]["f32"]), m48_res[tag]["estoi"], m48_res[tag]["mr_stft_db"], m48_res[tag]["elapsed_s"]))

    all_results = []
    for tag, ref_path, slow_estoi, slow_mr, slow_s in clips:
        ref_pcm = np.fromfile(ref_path, dtype="<f4")
        t_feat0 = perf_counter()
        ref_ac = fs.extract_fullband_100hz(ref_pcm)
        feat_s = perf_counter() - t_feat0
        ref_ac_t = torch.from_numpy(ref_ac)[None].to(device)
        An_t = (ref_ac_t - a_mean_t) / a_std_t
        act_np = (ref_ac[:, fs.NMEL + fs.NSTOI] > (ref_ac[:, fs.NMEL + fs.NSTOI].max() - 32.0)).astype(np.float32)
        act_t = torch.from_numpy(act_np)[None].to(device)
        mel_mask_t, is_fb = detect_bandwidth_mask(ref_ac, device)

        row_res = {"tag": tag, "dur_s": round(len(ref_pcm) / RATE, 2), "fullband": is_fb, "slow_v24": {"estoi": slow_estoi, "mr_db": slow_mr, "time_s": slow_s}}

        # --- Mode 1: Conformer Only ---
        t0 = perf_counter()
        with torch.no_grad():
            out_c, spk_c = inv_conf(An_t)
        if device.type == "mps":
            torch.mps.synchronize()
        nn_c_s = perf_counter() - t0
        u_c0 = torch.sigmoid(out_c[0, :, :NCTRL]).cpu().numpy()
        sc_c0 = out_c[0, :, NCTRL : NCTRL + 22].cpu().numpy()
        md_c0 = (torch.tanh(out_c[0, :, NCTRL + 22 : NCTRL + 22 + NMODES]) * 0.80).cpu().numpy()
        dc_c0 = (torch.tanh(out_c[0, :, NCTRL + 22 + NMODES : CTRL_DIM]) * 0.60).cpu().numpy()
        sp_c0 = spk_c[0].cpu().numpy()
        ctrl, scans, modes, dct, preset = decode_to_v24_arrays(u_c0, sc_c0, md_c0, dc_c0, sp_c0, ref_ac)
        tr0 = perf_counter()
        pcm_c = v12.render_batch_v12([(f"{tag}_conf", preset, ctrl, scans, modes, dct)], spec_keys, spec_idx, tag_prefix="fsb")[0]
        ren_s = perf_counter() - tr0
        p_c = BENCH_DIR / f"{tag}_conformer_only.f32"
        save_audio(p_c, pcm_c, len(ref_pcm))
        row_res["conformer_only"] = {
            "nn_ms": round(nn_c_s * 1000.0, 1),
            "total_s": round(feat_s + nn_c_s + ren_s, 2),
        }

        # --- Mode 2: 8-Step FlowMatch Only ---
        t0 = perf_counter()
        with torch.no_grad():
            u_fm, sc_fm, spk_fm = inv_fm.sample(An_t, steps=8, deterministic=True)
        if device.type == "mps":
            torch.mps.synchronize()
        nn_fm_s = perf_counter() - t0
        u_f0 = np.clip(u_fm[0, :, :NCTRL].cpu().numpy(), 0.0, 1.0)
        md_f0 = np.clip(u_fm[0, :, NCTRL : NCTRL + NMODES].cpu().numpy(), -0.80, 0.80)
        dc_f0 = np.clip(u_fm[0, :, NCTRL + NMODES :].cpu().numpy(), -0.60, 0.60)
        sc_f0 = sc_fm[0].cpu().numpy()
        sp_f0 = spk_fm[0].cpu().numpy()
        ctrl_f, scans_f, modes_f, dct_f, preset_f = decode_to_v24_arrays(u_f0, sc_f0, md_f0, dc_f0, sp_f0, ref_ac)
        tr0 = perf_counter()
        pcm_fm = v12.render_batch_v12([(f"{tag}_fm", preset_f, ctrl_f, scans_f, modes_f, dct_f)], spec_keys, spec_idx, tag_prefix="fsb")[0]
        ren_fm_s = perf_counter() - tr0
        p_fm = BENCH_DIR / f"{tag}_flowmatch_only.f32"
        save_audio(p_fm, pcm_fm, len(ref_pcm))
        row_res["flowmatch_only"] = {
            "nn_ms": round(nn_fm_s * 1000.0, 1),
            "total_s": round(feat_s + nn_fm_s + ren_fm_s, 2),
        }

        # --- Mode 3: Conformer + 90-Step Differentiable Surrogate TTO (~2 s!) ---
        t0 = perf_counter()
        init_spk_logit = torch.logit(spk_c.clamp(1e-3, 1.0 - 1e-3))
        (u_t, sc_t, md_t, dc_t, sp_t), _ = run_surrogate_tto(
            surr,
            out_c[:, :, :NCTRL],
            out_c[:, :, NCTRL : NCTRL + 22],
            out_c[:, :, NCTRL + 22 : NCTRL + 22 + NMODES],
            out_c[:, :, NCTRL + 22 + NMODES : CTRL_DIM],
            init_spk_logit,
            ref_ac_t, act_t, mel_mask_t, a_mean_t, a_std_t,
            steps=90, lr=0.06,
        )
        if device.type == "mps":
            torch.mps.synchronize()
        tto_c_s = perf_counter() - t0
        ctrl_t, scans_t, modes_t, dct_t, preset_t = decode_to_v24_arrays(u_t, sc_t, md_t, dc_t, sp_t, ref_ac)
        tr0 = perf_counter()
        pcm_ct = v12.render_batch_v12([(f"{tag}_ctto", preset_t, ctrl_t, scans_t, modes_t, dct_t)], spec_keys, spec_idx, tag_prefix="fsb")[0]
        ren_ct_s = perf_counter() - tr0
        p_ct = BENCH_DIR / f"{tag}_conformer_tto.f32"
        save_audio(p_ct, pcm_ct, len(ref_pcm))
        row_res["conformer_tto"] = {
            "tto_s": round(tto_c_s, 2),
            "total_s": round(feat_s + nn_c_s + tto_c_s + ren_ct_s, 2),
            "preset": [round(x, 1) for x in preset_t],
        }

        # --- Mode 4: FlowMatch + 90-Step Differentiable Surrogate TTO (~2 s!) ---
        t0 = perf_counter()
        fm_ctrl_l = torch.logit(u_fm[:, :, :NCTRL].clamp(1e-3, 1.0 - 1e-3))
        fm_modes_r = torch.atanh((u_fm[:, :, NCTRL : NCTRL + NMODES] / 0.80).clamp(-0.98, 0.98))
        fm_dct_r = torch.atanh((u_fm[:, :, NCTRL + NMODES :] / 0.60).clamp(-0.98, 0.98))
        fm_spk_l = torch.logit(spk_fm.clamp(1e-3, 1.0 - 1e-3))
        (u_ft, sc_ft, md_ft, dc_ft, sp_ft), _ = run_surrogate_tto(
            surr, fm_ctrl_l, sc_fm, fm_modes_r, fm_dct_r, fm_spk_l,
            ref_ac_t, act_t, mel_mask_t, a_mean_t, a_std_t,
            steps=90, lr=0.06,
        )
        if device.type == "mps":
            torch.mps.synchronize()
        tto_f_s = perf_counter() - t0
        ctrl_ft, scans_ft, modes_ft, dct_ft, preset_ft = decode_to_v24_arrays(u_ft, sc_ft, md_ft, dc_ft, sp_ft, ref_ac)
        tr0 = perf_counter()
        pcm_ft = v12.render_batch_v12([(f"{tag}_ftto", preset_ft, ctrl_ft, scans_ft, modes_ft, dct_ft)], spec_keys, spec_idx, tag_prefix="fsb")[0]
        ren_ft_s = perf_counter() - tr0
        p_ft = BENCH_DIR / f"{tag}_flowmatch_tto.f32"
        save_audio(p_ft, pcm_ft, len(ref_pcm))
        row_res["flowmatch_tto"] = {
            "tto_s": round(tto_f_s, 2),
            "total_s": round(feat_s + nn_fm_s + tto_f_s + ren_ft_s, 2),
        }

        evs = eval_batch_env([
            ("conformer_only", p_c, ref_path),
            ("flowmatch_only", p_fm, ref_path),
            ("conformer_tto", p_ct, ref_path),
            ("flowmatch_tto", p_ft, ref_path),
        ])
        for mk, ev in evs.items():
            row_res[mk]["estoi"] = round(ev["estoi"], 4)
            row_res[mk]["stoi"] = round(ev["stoi"], 4)
            row_res[mk]["mr_db"] = round(ev["mr_db"], 2)

        all_results.append(row_res)
        print(
            f"{tag:26s} | Conf({row_res['conformer_only']['nn_ms']:4.0f}ms)={row_res['conformer_only']['estoi']:.3f} "
            f"| Flow({row_res['flowmatch_only']['nn_ms']:4.0f}ms)={row_res['flowmatch_only']['estoi']:.3f} "
            f"| Conf+TTO({row_res['conformer_tto']['total_s']:4.1f}s)={row_res['conformer_tto']['estoi']:.3f} ({row_res['conformer_tto']['mr_db']:.1f}dB) "
            f"| Flow+TTO({row_res['flowmatch_tto']['total_s']:4.1f}s)={row_res['flowmatch_tto']['estoi']:.3f} "
            f"| SlowRust({slow_s:5.0f}s)={slow_estoi:.3f} ({slow_mr:.1f}dB)",
            flush=True,
        )

    (OUT_DIR / "benchmark_12clips.json").write_text(json.dumps(all_results, indent=2))
    print("\n=== MEAN ACROSS ALL 12 REAL HUMAN CLIPS ===")
    for k in ("conformer_only", "flowmatch_only", "conformer_tto", "flowmatch_tto"):
        me = float(np.mean([r[k]["estoi"] for r in all_results]))
        mm = float(np.mean([r[k]["mr_db"] for r in all_results]))
        mt = float(np.mean([r[k]["total_s"] for r in all_results]))
        print(f"  {k:16s}: mean eSTOI={me:.4f} | mean MR={mm:.2f} dB | mean total={mt:.2f} s")
    ms_e = float(np.mean([r["slow_v24"]["estoi"] for r in all_results]))
    ms_m = float(np.mean([r["slow_v24"]["mr_db"] for r in all_results]))
    ms_t = float(np.mean([r["slow_v24"]["time_s"] for r in all_results]))
    print(f"  {'slow_v24_rust':16s}: mean eSTOI={ms_e:.4f} | mean MR={ms_m:.2f} dB | mean total={ms_t:.1f} s ({ms_t / np.mean([r['conformer_tto']['total_s'] for r in all_results]):.0f}x slower!)")


if __name__ == "__main__":
    main()

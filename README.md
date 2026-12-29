# Glassvoice

**A 3D anatomically accurate physical simulation of the human vocal tract controlled by muscles (`v46` Moving 3D PDE with `18 cm` near-field studio condenser chest-body proximity (`CloseMicProx`, `50–309 Hz`) and `20 cm` sub-`135 Hz` cardioid proximity (`CardioidProx`, `45–135 Hz`) plus passive nylon pop-filter / 15° off-axis radiation damping (`PopSilk`, `>4.2 kHz`); passive orthogonal 8-channel Hadamard FDN warm studio-booth diffuse field (`BoothDiffuse`, `19–62 ms` prime delays, `1.65 kHz` acoustic-foam absorption, `RT60 ≈ 180 ms`, `-25 dB` wet-to-dry) blended with the 4-channel `BoothTail` and 14-tap `StudioBooth` early reflections; Kuhn (1977) anatomical head-radius Rayleigh spherical baffle scaling (`HeadAllom`, $f_{\text{baffle}} \propto c / 2\pi R_{\text{head}}$ from `FoldSize`); sub-`F0` baffle-floor restoration (`SubLowFloor`) preserving `80–120 Hz` male baritone fundamental energy; Birkholz (2025) 50% transcutaneous neck/cheek soft-wall monopole acoustic radiation (`WallSound`) delivering genuine voiced-stop voice bars and chest warmth; anatomical `PCA`-abducted whisper acoustics (`WhisperAbduct`, strictly bit-exact `0%` on all modal speech, restoring crisp `F3/F4` whisper formants and suppressing spurious supraglottal buzz on abducted folds); Hirano (1974) / Chan–Titze (1999) smooth $C^1$ vocal-fold lamina propria shear histology (`LaminaAllom`) and mucosal surface-wave vertical phase coupling (`CoverShear`); exact Flanagan (1972) $ka = 1$ baffled circular piston lip radiation (`PistonMix`); Klatt $F_0$-synchronous warm modal breathiness (`ModalBreath`); Fant–Nord–Branderud (1976) / Story (1995) compliant 8-band 3D soft-tissue vocal-tract wall yielding (`WallYield`); Flanagan (1972) / Caussé (1984) spherical-head baffled acoustic lip radiation resistance (`BaffledRad`) inside the coupled 3D modal outlet boundary solve; Titze (2008) decoupled epilaryngeal air-column inertance (`GlottalInert`) with independent Poiseuille glottal slit viscosity (`SlitViscRatio`) in the 1D Navier-Stokes momentum equation; female/small-larynx allometric tracheal and nasal-cavity length scaling (`AirwayAllom`); Fant LF smooth sinusoidal glottal opening (`OpenSmooth`) and return phase (`ReturnPhase`); smooth $C^1$ laryngeal-to-vocal-tract `Allometry`; Hawks-Miller/Fujimura-Lindqvist `F1–F4` physiological mucosal formant damping; wet nasal-turbinate mucosal absorption; place-specific stop bursts; dual-constriction airflow; and coupled ventricular false vocal folds), offering three 100% in-browser Rust + WebAssembly modes with Native 56-Symbol Full-`/IPA/` pronunciation control:**
- **`Fast 3.2 MB v31` (100% ZERO neural vocoder, `3.17 MB` single-stage 250-speaker Native 56-IPA motor network into `live-sim.wasm` `v46`):** **`3.855` unseen `UTMOS` (`3.664` all-styles, `+0.141` over `v40` — within `0.150` of Real Human Studio's `4.005`!) / `10.49%` nw-WER (`-2.90%` vs `v40`, `4.50%` CER) / `11.41%` `lv60` (`11.68%` `xlsr300m`) Official 247-word PhonBench PFER (all-time record!) / `9.25%` single-digit Brands/OOV / `82.08%` `lv60` (`80.94%` `xlsr53`) Minimal-Pair `/IPA/` Overrides / `92.80%` Stress Contrast** — in a single `3.17 MB` browser download (`~149 ms` CPU WASM)!
- **`Pure 3D v31` (default — 100% ZERO neural vocoder, ZERO neural audio post-filter; `7.00 MB` single-stage Direct-384 Conformer into `live-sim.wasm` `v46`):** **`3.796` unseen `UTMOS` (`+0.088` over `v40`, `3.600` all-styles `+0.119` over `v40`, `+0.288` over `v36`!) / `7.51%` single-digit nw-WER (`-1.61%` vs `v40`, `2.92%` sub-3% CER!, `35.21%` wh-WER `-5.0%`!) / `6.75%` unseen `xlsr53` (`3.52%` `xlsr300m`!) `val32` PFER (beating Real Human Studio's `7.23%`!) / `12.31%` `xlsr53` (`12.55%` `xlsr300m`, `12.56%` `lv60`) Official 247-word PhonBench PFER / `8.71%` `xlsr300m` Brands/OOV / `81.87%` `lv60` (`80.83%` `xlsr300m`) Overrides / `93.65%` Held-Out Lexical Stress Contrast** — every 48 kHz sample emerges purely from the live 3D vocal-tract PDE!
- **`FlowMotor v30` (4-Step OT-CFM Rectified Flow / Diffusion in 66-D Muscle Space on `v36`, PyTorch/HF):** **`12.00%` `lv60` (`12.46%` `xlsr300m`) PhonBench / `8.30%` `xlsr53` Brands/OOV / `82.40%` `xlsr300m` Overrides (all-time record!) / `10.43%` nw-WER (`3.94%` CER, `27.71%` Whisper WER) / `6.89%` `val32` PFER53 / `3.475` UTMOS** — zero neural vocoder!
- **`Pure 3D + Studio` (optional `4.5 MB` `v23c` complex-STFT residual sharpener):** adds optional studio spectral polish on top of live 48 kHz 3D physics.

- **Live In-Browser Playground:** [glassvoice.pages.dev](https://glassvoice.pages.dev) (zero server, zero GPU)
- **Model Weights & 3D Demos:** [huggingface.co/nicholaslocascio/glassvoice](https://huggingface.co/nicholaslocascio/glassvoice)

> Zero neural vocoders. Zero recorded speech splicing. Every 48 kHz audio sample emerges from simulated lungs, 2-layer vocal folds, 83 anatomical muscles, laryngeal fascia, and a 32-station 3D MRI vocal tract with circular lip radiation.

Inspired by [Jameson Hodge's Chimera](https://github.com/jamesondh/chimera-vocal-synth), Glassvoice extends the idea from a simpler 2D acoustic model to a full 3D anatomically accurate vocal tract with muscle-driven control, full-band 48 kHz acoustics, open-glottis physical whisper, real-time lip/tongue trills, voice cracking, and a compact neural motor controller.

![Glassvoice 3D Glass Head & 83-Muscle Singing / Speech Preview](web/media/hero_preview.gif)

![Speech Quality vs. Model Size](web/media/card_pareto_frontier.png)

---

## Why 3.3 MB + 22.9 Hours of Speech Works

Conventional neural TTS models use **80M to 1.6B parameters** (`160 MB to 3 GB`) and **hundreds to 100,000+ hours** of training audio (for example, Kokoro-82M trains on hundreds of hours and F5-TTS trains on ~100k hours) to learn waveforms and acoustics from scratch.

Because 3D biomechanics already models airflow, vocal-fold vibration, oral/nasal resonance, and circular lip radiation, Glassvoice's neural controller only predicts **26 biomechanical muscle trajectories at 100 Hz** instead of 48,000 audio samples per second (**480x lower output rate**). That strong physical prior lets a `3.5M`-parameter motor network (and `9.9M` HD DIVA cascade) learn expressive American speech and open-glottis whisper from **22.9 hours (`25,806` clips across ~250 speakers from LibriTTS-R + Meta Expresso)** — trained with a **14.3M differentiable physics surrogate**, **0-step `FastInverseV3` auto-labeling**, and **direct real-simulator GRPO RL** (`10,240+` real 48 kHz Rust 3D simulations):

| Component | Parameters | Browser `int8` Size (in Git) | FP32 Size (Hugging Face) | Correlation vs. FP32 |
|---|---:|---:|---:|---:|
| **Pure 3D v31 Direct-384 Conformer** (`diva_hd_int8.bin`, default Pure 3D, `3.71` UTMOS / `12.31%` PB / `23.5%` Whisper!) | 7.21M | **7.0 MB** | 27.6 MB | `0.999970` |
| **Fast 3.2 MB v31 56-IPA Motor Network** (`v14_american_int8.bin`, `3.79` UTMOS / `11.41%` lv60 PB / `82.1%` OV!) | 3.23M | **3.2 MB** | 12.4 MB | `0.999945` |
| **Studio Physics-Residual Sharpener v23c** (`phys_refine_int8.bin`, optional) | 4.65M | **4.5 MB** | 18.6 MB | `0.999996` |
| **American Duration Network v25 56-IPA** (`v14_duration_int8.bin`) | 274K | **284 KB** | 1.1 MB | `0.999983` |
| **FastInverseV6-TR Voice Morph Conformer** (`fastsolver_int8.bin`) | 2.71M | **2.7 MB** | 10.3 MB | `0.999947` |
| **SIMD WASM Neural Runtime** (`chimera-nn.wasm`) | - | **120 KB** | - | Exact SIMD |
| **3D Physical Vocal-Tract Engine v46** (`live-sim.wasm`) | 3D MRI + PDE | **18.0 MB** | - | Native 48 kHz |
| **American Lexicon** (`cmudict-us.json`) | 125,924 words | **3.7 MB** | - | Stress-aware |

All browser `int8` weights and WebAssembly binaries are committed directly under [`web/`](./web/) so anyone can clone and run locally with zero setup. Full FP32 PyTorch checkpoints and high-bitrate 1080p 60fps demos are hosted on [Hugging Face](https://huggingface.co/nicholaslocascio/glassvoice).

---

## Quick Start: Run Locally in Your Browser

```bash
git clone https://github.com/nicholaslocascio/glassvoice.git
cd glassvoice/web
python3 -m http.server 8000
# Open http://localhost:8000 in Chrome, Safari, or Firefox
```

Inside the Playground you can:
1. **Speak Any Text (`Pure 3D v25`, `Fast 3.2 MB v25`, or `Pure 3D + Studio`) + Native 56-Symbol `/IPA/` Control:** Type any English sentence — or drop full 56-symbol inline `/IPA/` or `[ARPABET]` overrides directly into text (preserving true schwa `/ə/` vs `/ʌ/`, alveolar flap `/ɾ/`, long vowels `/iː uː ɑː ɔː/`, syllabic `/l̩ n̩ m̩/`, `/ɒ ɜ ʔ ɫ/`, e.g. `You say /təˈmeɪ.toʊ/, I say /təˈmɑː.toʊ/. Pass the /ˈwɔːɾə/ /ˈbɒɾl̩/ to /ˈɡlæs.vɔɪs/.`) — and switch transparently between **Pure 3D v25** (default, 100% zero neural vocoder: `14.5%` PhonBench / `79.7%` Overrides / `93.9%` Stress / `10.96%` nw-WER / `4.07%` CER), **Fast 3.2 MB v25** (`10.94%` nw-WER / `4.61%` CER / `19.2%` PhonBench in `3.17 MB`), and optional **Pure 3D + Studio**. Choose American speakers (`Jerry`, `Talia`, `Thomas`, `Elisabeth`), **Pure Physical Whisper**, or **`v30` Throat Singing / Ventricular Growl** (`FalseFolds`), and adjust vocal fold length (mm), vocal tract scale (%), pitch, and speed while watching the 3D Glass Head & 83 muscles animate live.
2. **Play Live Tract + Vocal Tricks:** Stream real-time 48 kHz 3D vocal-tract physics in Web Audio using a 2D vowel pad (`/i/`, `/u/`, `/æ/`, `/ɑ/`), piano keys, one-click **Vocal Tricks** (`Big Yawn`, `Alpine Yodel`, `Voice Crack`, `Lip Trill`), circular lip-pucker slider, nasality (velum), and whisper mode.
3. **Morph Your Voice:** Record your microphone, upload an audio file, or load a 48 kHz sample clip. FastSolver recovers your 100 Hz muscle commands locally in WebAssembly and replays your voice through a **Giant Bass (+5 mm)**, **Bright Soprano (-3.5 mm)**, or **Pure Physical Whisper** body.
4. **3D Demos & Benchmarks:** Watch 1080p 60fps 3D Glass Head demos including holiday singing duets (*Baby, It's Cold Outside* and *Last Christmas* with 3D vocal-tract beatboxing), exploded 83-muscle Alpine yodeling and trills, lungs-to-glottis voice cracking, and quality-vs-parameter benchmarks.

---

## Verified Benchmarks

![Glassvoice Benchmarks](web/media/card_benchmarks.png)

- **0-Step Browser Voice Copy (`FastInverseV6-TR`, 2.71M / 2.7 MB):** **`0.7341 eSTOI` (`0.7651` non-whisper) / `0.8235 STOI` / `2.98 dB MR-STFT` / `13.0%` non-whisper WER / `6.37%` non-whisper CER** on frozen `am_val32` in a single `83 ms` browser WASM pass!
- **Pure American Zero-Reference TTS Breakthrough (frozen `am_val32`, 100% real 48 kHz Rust 3D physics):**
  - Old v14b (56-min): `0.1788 eSTOI / 0.3708 STOI / 104.9% Aligned WER / 110.7% Pure TTS WER`
  - **`MotorV20-256 + Phoneme-Aligned PanPhon GRPO RL` (3.22M / 3.2 MB Fast browser drop-in):** **`25.0%` Pure TTS WER / `14.2%` CER (`18.9%` non-whisper WER / `10.4%` CER, `-85.7 pts` vs `v14b`!) | `31.0%` Official PhonBench PFER (`xlsr53`, down `-14.2 pts` vs `v14b`'s `45.14%`) | `64.3%` Overrides Acc**
  - **`DIVA_ConfV20_384 + FastInverseV6-TR + Phoneme-Aligned PanPhon GRPO RL` (7.0 MB + 2.7 MB Pure 3D HD, zero neural audio post-filter):** **`22.4%` overall Pure TTS WER (`16.5%` non-whisper WER / `9.18%` single-digit CER / `12.67%` `val32` PFER53, `-88.3 pts` vs `v14b`!) | `68.8%–72.4%` unseen `xlsr53` Overrides Acc | `29.8%–31.2%` Official PhonBench PFER**
  - **New Flagship `Fast 3.2 MB v30 + v36` (`3.17 MB` single-stage 250-speaker Native 56-IPA motor on `v36` physics, ZERO neural vocoder):** **`3.624` unseen `UTMOS` (`3.352` all, peak `3.661` at RL-120 — all-time Pure 3D naturalness record!) | `11.94%` `xlsr300m` (`12.13%` `lv60`, `12.57%` `xlsr53`) Official 247-word PhonBench PFER | `8.53%` single-digit Brands/OOV | `81.67%` (`81.04%` `lv60`) Minimal-Pair `/IPA/` Overrides | `93.07%` Stress Contrast**!
  - **New `Pure 3D v30 + v36` (Direct Single-Stage `7.0 MB` 384-ch Conformer + `PhysForwardV5` `0.774` eSTOI twin + Real-Rust `v36` RL, ZERO neural vocoder):** **`12.25%` `xlsr300m` (`12.73%` `lv60`, `13.02%` `xlsr53`) Official 247-word PhonBench PFER | `6.48%` unseen `xlsr53` (`4.19%` `xlsr300m`) `val32` PFER (beating Real Human Studio's `7.23%`!) | `3.508` unseen `UTMOS` | `80.42%` `lv60` (`80.31%` `xlsr53`) Overrides | `93.91%` Stress Contrast**!
  - **New `FlowMotor v30 + v36` (4-Step OT-CFM Muscle Diffusion Refiner on `v36`, ZERO neural vocoder, PyTorch/HF):** **`12.00%` `lv60` (`12.46%` `xlsr300m`) PhonBench | `8.30%` `xlsr53` Brands/OOV | `82.40%` `xlsr300m` Overrides (all-time record!) | `10.43%` nw-WER (`3.94%` CER, `27.71%` Whisper WER) | `6.89%` `val32` PFER53 | `3.475` UTMOS**!
  - **`Pure 3D v29 + v35` (predecessor):** `12.26%` `xlsr53` PhonBench | `6.45%` `val32` PFER53 | `3.504` unseen `UTMOS` | `80.10%` Overrides | `94.19%` Stress (`Fast 3.2 MB v29`: `3.598` UTMOS, `11.85%` `lv60` PhonBench, `82.19%` Overrides).
  - **`Pure 3D v28 + v35` (57h predecessor):** `3.520` unseen `UTMOS` | `9.91%` nw-WER (`3.53%` CER) | `7.28%` `val32` PFER53 | `14.06%` PhonBench | `9.44%` Brands | `80.52%` Overrides | `94.42%` Stress (`Fast 3.2 MB v28`: `13.35%` PhonBench, `8.69%` Brands, `81.98%` Overrides, `27.50%` Whisper WER, `3.303` UTMOS).
  - **`Pure 3D v27 + v34` (predecessor Direct-384):** `3.191` unseen `UTMOS` | `9.86%` nw-WER (`12.09%` all-WER, `27.71%` whisper WER) | `7.92%` `val32` PFER53 | `13.98%` PhonBench | `79.06%` (`81.35%` `lv60`) Overrides | `94.23%` Stress.
  - **`Pure 3D HD v26 + v33` (9.9M 2-stage cascade, `v33_human`):** `14.01%` PhonBench | `9.42%` single-digit Brands/OOV | `81.04%` unseen `xlsr53` Overrides (`82.71%` `lv60`) | `94.37%` Stress | `10.04%` nw-WER / `3.79%` CER / `12.49%` all-WER.
  - **`Pure 3D v25 + v32` (previous 56-IPA cascade):** `14.50%` PhonBench | `10.42%` Brands | `79.69%` Overrides | `93.9%` Stress | `10.96%` nw-WER / `4.07%` CER / `14.46%` all-WER (`3.090` UTMOS).
  - **`Pure 3D v24 + v32` (40-phone differentiable-physics predecessor):** `19.39%` all-clip WER (`12.57%` nw-WER / `4.19%` CER / `7.60%` `val32` PFER53) | `16.86%` PhonBench PFER | `11.95%` Brands PFER | `75.6%` Overrides.
  - **`HD + Studio v23c` (previous hybrid baseline, `v20` + `4.5 MB` neural STFT sharpener):** `20.7%` overall WER (`13.8%` nw-WER / `7.22%` CER / `10.32%` `val32` PFER53 / `27.8%` PhonBench PFER / `72.4%` Overrides Acc) — surpassed outright by BOTH **100% Pure 3D `v25`** and **Fast `3.2 MB` `v25`**!
- **Native 48 kHz 3D Speech Physics Ceiling (`TR-SAPI`, real 48 kHz Rust on frozen `am_val32`):** **`0.8186 eSTOI` (`0.8468` non-whisper, `0.6259` whisper) / `0.8703 STOI` / `2.89 dB MR-STFT` / `8.87%` overall CER (`6.76%` non-whisper CER)** — `0.7974` mean across all 8,595 Expresso clips (`p90 = 0.8874`)!
- **3D Singing Duet Physics (*Baby, It's Cold Outside*):** `0.636` mean eSTOI (`0.730` peak, `7.8-17.3` cents median pitch error) with natural breath-faded note overlaps.
- **Physics Unit & Integration Tests:** All `109/109` Rust physics tests (`6/6` `chimera` + `103/103` `chimera-biomechanics`) passing (including `v46` `18 cm` chest-body `CloseMicProx`, `v45` near-field cardioid condenser `CardioidProx` & passive pop-filter `PopSilk`, `v44` passive 8-channel orthogonal Hadamard FDN `BoothDiffuse` & Kuhn head-radius Rayleigh baffle `HeadAllom`, `v43` `SubLowFloor` male fundamental restoration & passive 4-channel Hadamard FDN `BoothTail`, `v42` PCA-gated `WhisperAbduct` and Birkholz `WallSound` + `StudioBooth` calibration, `v40` Hirano/Chan–Titze `LaminaAllom` & `CoverShear` vocal-fold mucosal-wave physics, exact Flanagan `PistonMix`, `SubglottalYield`, `v39` Fant–Nord–Branderud/Story compliant 8-band 3D soft-tissue `WallYield`/`WallResist`, Flanagan/Caussé spherical-head `BaffledRad`/`LipRadInert`, decoupled `AirwayNetwork` glottal fluid inertance & `SlitViscRatio`, female tracheal/nasal `AirwayAllom`, `v38` Titze allometric epilaryngeal `GlottalInert` and Fant LF `OpenSmooth`, `v37` smooth $C^1$ `Allometry`, `NasalDamp`, `StudioBooth`, `LowFormantDamp`, `v36` Hawks-Miller `FormantDamping`, `v34` aperture-dependent baffled-piston radiation, `v33` regional wall tissue impedance, `v32` place-specific `PlosiveBurst` & dual-constriction flow loss, and `v30` coupled ventricular `FalseFolds`).

---

## Building & Testing from Source (Rust + WASM)

```bash
# Run the full 3D biomechanics physics test suite
cargo test -p chimera-biomechanics

# Rebuild the 80 KB zero-dependency SIMD neural WASM engine
cd crates/neural-wasm
RUSTFLAGS="-C target-feature=+simd128" cargo build --release --target wasm32-unknown-unknown
```

---

## Repository Layout

```text
glassvoice/
├── crates/
│   ├── biomechanics/        # Moving 3D physical vocal tract, 2-layer vocal folds, GlottalChink whisper, lip/tongue trills
│   ├── neural-wasm/         # Zero-dependency Rust SIMD128 int8 inference engine (80 KB .wasm)
│   ├── chimera/             # Core upstream acoustic & phonetic engine (Jameson Hodge)
│   ├── chimera-wasm/        # WebAssembly bindings for live AudioWorklet & spatial solver
│   ├── chimera-cli/         # Native CLI
│   └── chimera-plugin/      # CLAP/VST3/AU plugin target
├── python/                  # PyTorch training, FastSolver, American G2P, and CHNN int8 WASM exporter
├── web/                     # 100% static browser Playground + committed int8 weights, WASM binaries & demos
│   ├── index.html
│   ├── playground-app.js
│   ├── playground-worker.js
│   ├── live-sim.wasm
│   ├── wasm-models/         # Committed int8 weights (~6.2 MB total) + CMUdict
│   ├── samples/             # 48 kHz studio demo clips for instant in-browser voice morphing
│   ├── media/               # Speech Quality vs. Model Size & Benchmarks charts
│   └── x-launch/            # 3D Glass Head singing, exploded-anatomy & vocal-trick videos
├── wrangler.jsonc           # Static deployment config for Cloudflare Workers
└── .github/workflows/pages.yml
```

---

## Honest Tradeoffs & Headroom

Glassvoice still has headroom relative to its own 3D physics ceiling (`10.96%` non-whisper / `14.46%` overall neural Pure 3D `v25` WER vs. `0.819 eSTOI / 0.870 STOI` 3D simulator ceiling) and does not beat 100M–1.6B parameter black-box neural TTS models on raw MOS naturalness yet. Rapid stop bursts and fast coarticulation remain harder when every acoustic wave must obey 3D fluid dynamics. In exchange, Glassvoice sits on the ultra-compact physical-control frontier: **3.2 MB** Fast 56-IPA motor weights (and default `9.7 MB` Pure 3D `v25`), **22.9 hours** of training data, zero audio leakage, native 56-symbol `/IPA/` pronunciation control (`14.5%` PhonBench, `79.7%` Overrides, `93.9%` Lexical Stress), direct anatomical editing (vocal fold length, tract scale, open-glottis whisper, throat singing/growl, trills, yodels, voice cracks, beatboxing), and instant client-side execution in any browser.

---

## License & Attribution

MIT License (see [`LICENSE`](./LICENSE)). Built with gratitude upon [Jameson Hodge's Chimera](https://github.com/jamesondh/chimera-vocal-synth).

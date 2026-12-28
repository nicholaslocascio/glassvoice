# Glassvoice

**A 3D anatomically accurate physical simulation of the human vocal tract controlled by muscles (`0.819 eSTOI / 0.870 STOI` physics ceiling), driven by a 3.5M-parameter (`3.2 MB`) neural motor network (`27.0%` Pure TTS WER) — plus an optional `9.7 MB` HD DIVA cascade (`22.4%` non-whisper WER / `10.4%` CER) — trained on 22.9 hours of multi-speaker 48 kHz speech with Trust-Region Real-Simulator Inversion (`TR-SAPI`) and direct real-simulator GRPO reinforcement learning. Runs 100% locally in your browser via Rust + WebAssembly.**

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
| **American TTS Motor Network v18-GRPO** (`v14_american_int8.bin`) | 3.22M | **3.2 MB** | 12.3 MB | `0.999920` |
| **HD DIVA Acoustic Conformer v18-GRPO** (`diva_hd_int8.bin`, optional HD toggle) | 7.19M | **7.0 MB** | 27.5 MB | `0.999966` |
| **American Duration Network v15** (`v14_duration_int8.bin`) | 272K | **282 KB** | 1.0 MB | `0.999990` |
| **FastInverseV5-TR Browser Conformer** (`fastsolver_int8.bin`) | 2.71M | **2.7 MB** | 10.3 MB | `0.999971` |
| **SIMD WASM Neural Runtime** (`chimera-nn.wasm`) | - | **82 KB** | - | Exact SIMD |
| **3D Physical Vocal-Tract Engine** (`live-sim.wasm`) | 3D MRI + PDE | **18.0 MB** | - | Native 48 kHz |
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
1. **Speak Any Text (`Fast 3.2 MB` or `HD DIVA`):** Type any English sentence, toggle between the instant `3.2 MB` **v18-GRPO** direct motor network (`27.0%` Pure TTS WER) and the `9.7 MB` **HD DIVA v18-GRPO** Acoustic+Inverse cascade (`22.4%` non-whisper WER / `10.4%` CER), choose American speakers (`Jerry`, `Talia`, `Thomas`, `Elisabeth`) or **Pure Physical Whisper**, and adjust vocal fold length (mm), vocal tract scale (%), pitch, and speed while watching the 3D Glass Head & 83 muscles animate live.
2. **Play Live Tract + Vocal Tricks:** Stream real-time 48 kHz 3D vocal-tract physics in Web Audio using a 2D vowel pad (`/i/`, `/u/`, `/æ/`, `/ɑ/`), piano keys, one-click **Vocal Tricks** (`Big Yawn`, `Alpine Yodel`, `Voice Crack`, `Lip Trill`), circular lip-pucker slider, nasality (velum), and whisper mode.
3. **Morph Your Voice:** Record your microphone, upload an audio file, or load a 48 kHz sample clip. FastSolver recovers your 100 Hz muscle commands locally in WebAssembly and replays your voice through a **Giant Bass (+5 mm)**, **Bright Soprano (-3.5 mm)**, or **Pure Physical Whisper** body.
4. **3D Demos & Benchmarks:** Watch 1080p 60fps 3D Glass Head demos including holiday singing duets (*Baby, It's Cold Outside* and *Last Christmas* with 3D vocal-tract beatboxing), exploded 83-muscle Alpine yodeling and trills, lungs-to-glottis voice cracking, and quality-vs-parameter benchmarks.

---

## Verified Benchmarks

![Glassvoice Benchmarks](web/media/card_benchmarks.png)

- **0-Step Browser Voice Copy (`FastInverseV5-TR`, 2.71M / 2.7 MB):** **`0.7215 eSTOI / 0.8135 STOI / 8.05% non-whisper CER`** on frozen `am_val32` in a single 10 ms forward pass (whisper `eSTOI` jumped `0.440 -> 0.524`!).
- **Pure American Zero-Reference TTS Breakthrough (frozen `am_val32`, 100% real 48 kHz Rust 3D physics):**
  - Old v14b (56-min): `0.1788 eSTOI / 0.3708 STOI / 104.9% Aligned WER / 110.7% Pure TTS WER`
  - **New `MotorV18-256 + TR-SAPI + GRPO RL` (3.22M / 3.2 MB browser drop-in):** **`0.3427 eSTOI / 0.5386 STOI / 35.4% Aligned WER / 27.0% Pure TTS WER (16.2% CER, -83.7 pts!)`**
  - **New `DIVA_ConfV18_384 + FastInverseV5-TR + GRPO RL` (7.0 MB + 2.7 MB HD DIVA toggle):** **`0.3630 eSTOI / 0.5614 STOI / 27.6% Aligned WER (22.4% non-whisper WER / 10.4% CER) / 27.7–29.3% Pure TTS WER (14.3–16.8% CER)`**
- **Native 48 kHz 3D Speech Physics Ceiling (`TR-SAPI`, real 48 kHz Rust on frozen `am_val32`):** **`0.8186 eSTOI` (`0.8468` non-whisper, `0.6259` whisper) / `0.8703 STOI` / `2.89 dB MR-STFT` / `8.87%` overall CER (`6.76%` non-whisper CER)** — `0.7974` mean across all 8,595 Expresso clips (`p90 = 0.8874`)!
- **3D Singing Duet Physics (*Baby, It's Cold Outside*):** `0.636` mean eSTOI (`0.730` peak, `7.8-17.3` cents median pitch error) with natural breath-faded note overlaps.
- **Physics Unit & Integration Tests:** All `90/90` Rust biomechanics tests passing.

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

Glassvoice still has headroom relative to its own 3D physics ceiling (`27.0%` neural Pure TTS WER vs. `0.819 eSTOI / 0.870 STOI / 6.76%` non-whisper CER 3D simulator ceiling) and does not beat 100M–1.6B parameter black-box neural TTS models on raw MOS naturalness yet. Rapid stop bursts and fast coarticulation remain harder when every acoustic wave must obey 3D fluid dynamics. In exchange, Glassvoice sits on the ultra-compact physical-control frontier: **3.2 MB** motor weights (plus optional `9.7 MB` HD DIVA), **22.9 hours** of training data, zero audio leakage, direct anatomical editing (vocal fold length, tract scale, open-glottis whisper, trills, yodels, voice cracks, beatboxing), and instant client-side execution in any browser.

---

## License & Attribution

MIT License (see [`LICENSE`](./LICENSE)). Built with gratitude upon [Jameson Hodge's Chimera](https://github.com/jamesondh/chimera-vocal-synth).

# Glassvoice v141 — New X Update Thread Specification

Post this as a **brand-new standalone 5-tweet thread** directly at **`https://x.com/compose/post`**.
- **DO NOT Quote-Post** `https://x.com/Nick_Locascio/status/2136490700783104058` and **DO NOT paste that status URL into Tweet 1** (pasting an `x.com/.../status/...` URL turns Tweet 1 into a Quote-Post and shrinks the hero video).
- This is a **new standalone update thread** explaining what sounded synthetic in Glassvoice v1, the pure first-principles physics changes we made across 90+ iterations (`v1 → v141`), and showcasing every demo freshly re-recorded on **`v141`**.

Every synthesized second across all attached MP4 videos is **100% newly rendered with Glassvoice `v141`** pure first-principles 48 kHz 3D MRI vocal-tract physics (zero neural vocoder, zero post-EQ, zero fake hiss).

## Instructions for Posting Agent
1. Open **`https://x.com/compose/post`** in an authenticated X session (brand-new thread — **NOT** a quote post, **NOT** a reply).
2. Paste **Tweet 1** verbatim and attach its exact MP4 file.
3. Click **`+` (Add another post)** for **Tweets 2–5**, pasting each verbatim text block and attaching its exact media file (MP4 video or PNG chart on Tweet 3).
4. Wait until **all attached videos/images finish uploading and processing** (no upload spinners or errors).
5. Verify character counts (all posts are verified ≤ 275 X-chars, counting URLs as 23 chars) and attachments, then publish (or pause for user confirmation if requested).

---

## Tweet 1 / 5 (Brand-New Standalone Post — NO Quote-Post!)
- **Attach MP4:** `/Users/nicholaslocascio/Projects/december/glassvoice/web/x-launch/07_v141_3d_head_hero_reel.mp4`
- **Video:** 34.2s, 1080p60 (18.3 MB) — Opens live on Frame 0 with 3D Glass Head Soprano & Baritone singing duet, then exploded 83-muscle yodel & lip trill, 5-lobe lung voice crack, pure `v141` female & baritone speech, and live 3-way body morph (all 100% `v141`)

```text
Huge Glassvoice update — v141 is live!

In v1, our 3D vocal tract still sounded synthetic: thin resonance, harsh glitchy consonants & fake post-EQ hiss.

90+ iterations of pure 48 kHz physics later—zero neural vocoder, zero post-EQ. Everything re-recorded on v141:
```

---

## Tweet 2 / 5 (What Was Broken in v1 + Exact Benchmark Jump + Pure v141 Voices & Morph)
- **Attach MP4:** `/Users/nicholaslocascio/Projects/december/glassvoice/web/x-launch/08_v141_3d_head_ab_proof.mp4`
- **Video:** 16.0s, 1080p60 (11.9 MB) — Pure `v141` 3D Glass Heads speaking female, baritone & male voices + pure TTS + live Deep Bass body morph (zero human repeats)

```text
2/ What changed from v1 → v141 (4 real 48 kHz studio speakers):
• Full-band MR-STFT: 10.12 → 7.25 dB (-2.87 dB)
• 11–24 kHz human air: -11.4 → +0.3 dB
• eSTOI: 0.622 → 0.721 (peak 0.765) · STOI 0.813
• Envelope corr: 0.882 → 0.933

Pure v141 voices, TTS & live bass morph:
```

---

## Tweet 3 / 5 (The Pure First-Principles Physics Fixes + Minimal Progress Chart)
- **Attach Image:** `/Users/nicholaslocascio/Projects/december/glassvoice/web/x-launch/card_v141_progress.png`
- **Image:** 2400×1200 clean editorial dark-mode progression chart (`v55 → v141`: Spectral Error, 11–24 kHz Air, Intelligibility)

```text
3/ Fixed rigid-wall glass whistles, spiky /s, t, k/ glitches & static hiss from pure physics (zero post-EQ):
• N=16 → N=32 3D MRI FEM modes to 14 kHz
• Wet mucosa damping (Q 35–50 → 12–22)
• 4th-order Kolmogorov 16–24 kHz rolloff
• Curle–Shadle tanh + 2-stage Stevens stops
```

---

## Tweet 4 / 5 (Breath, Glottis & Exploded 83-Muscle Vocal Tricks on v141)
- **Attach MP4:** `/Users/nicholaslocascio/Projects/december/glassvoice/web/x-launch/02b_exploded_muscles_v141.mp4`
- **Video:** 14.8s, 1080p60 (8.8 MB) — 100% `v141` exploded 83 muscles: Alpine yodel, tongue roll, circular `/u/` lip horn + lip trill, pure open-glottis whisper

```text
4/ We also replaced static hiss with F0-synchronous Holmberg–Klatt breath, Lucero glottal abduction damping & folded nasal-turbinate rolloff (141/141 Rust tests).

Re-recorded all 83-muscle vocal tricks on v141: yodel, tongue roll, circular /u/ lip trill & clean whisper:
```

---

## Tweet 5 / 5 (Coupled 5-Lobe Lungs & 2-Layer Folds Voice Crack on v141 + Live WASM & GitHub)
- **Attach MP4:** `/Users/nicholaslocascio/Projects/december/glassvoice/web/x-launch/02c_lungs_glottis_voice_crack_v141.mp4`
- **Video:** 11.6s, 1080p60 (6.1 MB) — 100% `v141` coupled 5-lobe lungs + 2-layer vocal folds physical voice crack (`169 → 311 Hz`) with live 100 Hz telemetry

```text
5/ Because the vocal folds are coupled to 5-lobe lungs—not a pitch knob—register breaks happen physically (169 → 311 Hz snap on v141).

Live 3D WASM playground & MIT Rust source:
https://glassvoice.pages.dev
https://github.com/nicholaslocascio/glassvoice
```

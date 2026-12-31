# Glassvoice Physics TODOs (Post-v141)

Tracked known issues to diagnose and fix from first principles in the next physics iteration:

1. **Whispered `"Jurassic World"` (`ex02_v141_pure_whisper.wav`) sounds terrible**
   - **Symptom:** Open-glottis whispered morph on female Subject 2 (`ex02_female`, `"Jurassic World is awesome!"`) sounds harsh/garbled/unnatural, whereas Alma Street whisper (`vt_05_whisper_v141.wav`) sounds clean.
   - **Likely physical cause to investigate:** Interaction between `GlottalChink` / `WhisperAbduct` / `BreathFlow` turbulent noise excitation, short female vocal-tract geometry (`11.4 mm` folds, `98%` tract), and voiced-to-whisper conversion on strong affricates/fricatives/stops (`/dʒ/`, `/s/`, `/k/`).
   - **Action:** Inspect 100 Hz motor schedule + `GlottalChink` vs `FoldDrive` transition + subglottal pressure scaling under `v141` pure physics; compare directly against `vt_05_whisper_v141.wav` and real whispered human speech.

2. **`v141` White Lotus 4-Head Harmony + Beatbox (`white_lotus_4head_beatbox_v141.wav`)**
   - **Symptom:** Sounds noticeably worse on `v141` than the earlier version (skipped from the `v141` X launch thread and featured demos).
   - **Likely physical cause to investigate:** High-pitch `517–813 Hz` vocalise balance under `v141` wet-mucosa damping + `N=32` FEM modal coupling, and 4th vocal-tract beatbox kick/snare transient levels under 2-stage Stevens decompression.

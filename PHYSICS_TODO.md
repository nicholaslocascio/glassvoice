# Glassvoice Physics TODOs (Post-v141)

Tracked known issues to diagnose and fix from first principles in the next physics iteration:

1. **Whispered `"Jurassic World"` (`ex02_v141_pure_whisper.wav`) sounds terrible**
   - **Symptom:** Open-glottis whispered morph on female Subject 2 (`ex02_female`, `"Jurassic World is awesome!"`) sounds harsh/garbled/unnatural, whereas Alma Street whisper (`vt_05_whisper_v141.wav`) sounds clean.
   - **Likely physical cause to investigate:** Interaction between `GlottalChink` / `WhisperAbduct` / `BreathFlow` turbulent noise excitation, short female vocal-tract geometry (`11.4 mm` folds, `98%` tract), and voiced-to-whisper conversion on strong affricates/fricatives/stops (`/dʒ/`, `/s/`, `/k/`).
   - **Action:** Inspect 100 Hz motor schedule + `GlottalChink` vs `FoldDrive` transition + subglottal pressure scaling under `v141` pure physics; compare directly against `vt_05_whisper_v141.wav` and real whispered human speech.

## Resolved
- **`v141` Singing Trajectory Refit (*Baby, It's Cold Outside* & *White Lotus*):** Root cause verified — replaying old `v24` open-loop `CT`/`FoldLength` muscle trajectories on `v141`'s updated larynx physics detuned singing by `-1.65` to `+1.33` semitones. Fixed by running closed-loop physical laryngeal muscle refitting directly inside `v141` on Modal (`FoldStiffness` + `CT(t)` + `FoldLength(t)`, zero post-EQ), locking median pitch error to `±5 cents` across the duet and main harmony tracks.

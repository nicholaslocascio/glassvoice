/* Glassvoice Public In-Browser Playground Controller
 * Orchestrates:
 *   1. Web Worker SIMD WASM engine (playground-worker.js) + optional auto-detected local server
 *   2. Synchronized Midsagittal Vocal Tract + Frontal Circular Lip Aperture + 4-Muscle Trace Visualizer
 *   3. Real-Time Moving 3D Vocal-Tract Musical Instrument (2D Vowel Pad + Piano + Lip Pucker + Whisper)
 *   4. In-Browser Voice-to-Body Morph (Mic Recording, Audio Upload, Verified 48 kHz Studio Clips) */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const NCTRL = 26;
  const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

  function hzToNote(hz) {
    const midi = Math.round(69 + 12 * Math.log2(hz / 440));
    const name = NOTE_NAMES[((midi % 12) + 12) % 12];
    const oct = Math.floor(midi / 12) - 1;
    return `${Math.round(hz)} Hz (${name}${oct})`;
  }

  // ---------------------------------------------------------------------------
  // Shared Midsagittal Vocal Tract + Frontal Circular Lip-Pucker Renderer
  // ---------------------------------------------------------------------------
  function drawVocalTract(canvas, ctrl, phase, labelText) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#0D0E12");
    bg.addColorStop(1, "#050507");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle studio grid
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (let x = 40; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 40; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const tx = ctrl[0] || 0, ty = ctrl[1] || 0, tipX = ctrl[2] || 0, tipY = ctrl[3] || 0;
    const rootX = ctrl[4] || 0, jaw = ctrl[6] || 0, lipGap = ctrl[7] || 0;
    const lipRound = ctrl[8] || 0, protrude = ctrl[9] || 0, velum = ctrl[10] || 0;
    const larynx = ctrl[13] || 0, epilx = ctrl[14] || 0;
    const ct = ctrl[15] || 25, lca = ctrl[17] || 90, pca = ctrl[19] || 0, sup = ctrl[20] || 0;

    const jawDrop = jaw * 1.55;
    const lipClose = Math.max(-18, Math.min(18, lipGap));
    const lipOut = Math.max(-8, Math.min(22, protrude * 1.15 + lipRound * 0.14));
    const velOpen = Math.max(0, Math.min(1, velum / 100));
    const larShiftY = -larynx * 1.6;
    const isWhisper = pca > 50 && sup > 0.6;
    const voicedGlow = isWhisper ? 0.12 : Math.max(0, Math.min(1, (sup / 9) * (lca / 100) * (1 - pca / 120)));

    // Shift anatomy slightly left to leave clean space for the Frontal Circular Lip Inset on the right!
    ctx.save();
    ctx.translate(-22, -6);

    // 1. Nasal Cavity (glows warm amber when Velum opens!)
    ctx.beginPath();
    ctx.moveTo(96, 124);
    ctx.bezierCurveTo(130, 56, 246, 44, 336, 74);
    ctx.bezierCurveTo(368, 90, 378, 130, 372, 174);
    ctx.lineTo(334, 168);
    ctx.bezierCurveTo(304, 126, 212, 116, 124, 138);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 203, 130, ${(0.07 + velOpen * (0.30 + voicedGlow * 0.22)).toFixed(3)})`;
    ctx.fill();
    ctx.strokeStyle = velOpen > 0.25 ? "rgba(255, 203, 130, 0.78)" : "rgba(135, 207, 255, 0.24)";
    ctx.lineWidth = velOpen > 0.25 ? 2 : 1.2;
    ctx.stroke();

    // 2. Nose, Upper Lip & Hard Palate
    ctx.strokeStyle = "#8bb4d6";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(106, 52);
    ctx.lineTo(74, 116);
    ctx.quadraticCurveTo(72, 130, 92, 134);
    const uLipX = 92 - lipOut;
    const uLipY = 162 - lipClose * 0.22;
    ctx.quadraticCurveTo(96 - lipOut * 0.5, 145, uLipX, uLipY);
    ctx.quadraticCurveTo(105, uLipY + 6, 118, 162);
    ctx.bezierCurveTo(148, 126, 228, 116, 286, 132);
    ctx.stroke();

    // Pharynx back wall
    ctx.beginPath();
    ctx.moveTo(368, 84);
    ctx.bezierCurveTo(384, 142, 380, 240, 368, 326);
    ctx.stroke();

    // 3. Soft Palate / Velum
    const velTipX = 366 - velOpen * 38;
    const velTipY = 148 + velOpen * 40;
    ctx.beginPath();
    ctx.moveTo(282, 130);
    ctx.quadraticCurveTo(328, 134 + velOpen * 18, velTipX, velTipY);
    ctx.quadraticCurveTo(322, 155 + velOpen * 16, 282, 144);
    ctx.closePath();
    ctx.fillStyle = velOpen > 0.25 ? "rgba(255, 203, 130, 0.56)" : "rgba(135, 207, 255, 0.34)";
    ctx.fill();
    ctx.strokeStyle = velOpen > 0.25 ? "#ffcb82" : "#87cfff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 4. Lower Lip & Jaw
    const lLipX = 94 - lipOut;
    const lLipY = Math.max(uLipY + 2, 178 + lipClose * 0.80 + jawDrop * 0.45);
    const chinX = 96 - lipOut * 0.25;
    const chinY = 232 + jawDrop;
    ctx.beginPath();
    ctx.moveTo(lLipX, lLipY);
    ctx.quadraticCurveTo(88 - lipOut * 0.5, lLipY + 20, chinX, chinY);
    ctx.quadraticCurveTo(138, 260 + jawDrop, 232, 258 + jawDrop * 0.55);
    ctx.strokeStyle = "#8bb4d6";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // 5. Tongue Contour
    const tTipX = 128 - tipX * 1.4 - tx * 0.85;
    const tTipY = Math.max(142, Math.min(234, 192 - tipY * 2.4 + jawDrop * 0.52));
    const tBladeX = 176 - tx * 1.8;
    const tBladeY = Math.max(132, Math.min(232, 180 - ty * 2.6 + jawDrop * 0.42));
    const tBodyX = 248 - tx * 2.1;
    const tBodyY = Math.max(136, Math.min(238, 184 - ty * 2.5 + jawDrop * 0.30));
    const tRootX = Math.max(272, Math.min(358, 320 - rootX * 2.0));
    const tRootY = 250 + larShiftY * 0.45;
    const epigX = Math.max(292, Math.min(354, tRootX + 10 + (epilx / 75) * 14));
    const epigY = 282 + larShiftY * 0.85;

    ctx.beginPath();
    ctx.moveTo(124, 218 + jawDrop * 0.6);
    ctx.quadraticCurveTo(116, (tTipY + 218 + jawDrop * 0.6) * 0.5, tTipX, tTipY);
    ctx.bezierCurveTo(tTipX + 20, tTipY - 8, tBladeX - 24, tBladeY - 2, tBladeX, tBladeY);
    ctx.bezierCurveTo(tBladeX + 30, tBladeY - 4, tBodyX - 22, tBodyY - 6, tBodyX, tBodyY);
    ctx.bezierCurveTo(tBodyX + 34, tBodyY + 12, tRootX + 10, tRootY - 32, tRootX, tRootY);
    ctx.quadraticCurveTo(epigX, epigY, 312, 308 + larShiftY);
    ctx.lineTo(226, 286 + jawDrop * 0.4);
    ctx.closePath();
    const tGrad = ctx.createRadialGradient(220, 218, 18, 220, 218, 120);
    tGrad.addColorStop(0, "rgba(255, 118, 134, 0.78)");
    tGrad.addColorStop(1, "rgba(182, 62, 86, 0.46)");
    ctx.fillStyle = tGrad;
    ctx.fill();
    ctx.strokeStyle = "#ff8fa0";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // 6. Trachea & Vocal Folds
    const glotY = 312 + larShiftY;
    const foldOpen = Math.max(0.08, (pca / 100) * 0.95 + (1 - lca / 100) * 0.35);
    const vib = voicedGlow > 0.08 ? Math.sin(phase * 0.8) * 4.5 * voicedGlow : 0;
    ctx.strokeStyle = "rgba(135, 207, 255, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(310, glotY - 12); ctx.lineTo(308, H);
    ctx.moveTo(364, glotY - 12); ctx.lineTo(366, H);
    ctx.stroke();

    const foldColor = isWhisper ? "#87cfff" : (voicedGlow > 0.12 ? "#65e6c6" : "#526980");
    ctx.save();
    ctx.shadowColor = foldColor;
    ctx.shadowBlur = (isWhisper ? 14 : voicedGlow * 18);
    ctx.fillStyle = foldColor;
    const gapPx = 2 + foldOpen * 12 + Math.abs(vib);
    ctx.beginPath();
    ctx.ellipse(337 - gapPx * 0.65, glotY, 15, 4.2 + (ct / 100) * 1.4, 0, 0, Math.PI * 2);
    ctx.ellipse(337 + gapPx * 0.65, glotY, 15, 4.2 + (ct / 100) * 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 7. Airflow / Acoustic Wave Streamline
    if (sup > 0.7) {
      const alpha = Math.min(0.75, (sup / 11) * 0.65);
      ctx.save();
      ctx.strokeStyle = isWhisper ? `rgba(135, 207, 255, ${alpha.toFixed(2)})` : `rgba(101, 230, 198, ${alpha.toFixed(2)})`;
      ctx.lineWidth = 2.4;
      ctx.setLineDash(isWhisper ? [4, 5] : [8, 6]);
      ctx.lineDashOffset = -phase * 3.5;
      ctx.beginPath();
      ctx.moveTo(337, glotY - 8);
      ctx.quadraticCurveTo(346, 210, 290, 156);
      ctx.quadraticCurveTo(195, 144, (uLipX + lLipX) * 0.5 - 12, (uLipY + lLipY) * 0.5);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // 8. Inset: FRONTAL CIRCULAR LIP-PUCKER GAUGE
    const lx = W - 82, ly = 96;
    ctx.save();
    ctx.fillStyle = "rgba(14, 15, 20, 0.90)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(W - 148, 16, 134, 154, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#9A9FA9";
    ctx.font = "600 10px -apple-system, ui-monospace, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.fillText("FRONTAL LIPS", lx, 34);

    // Compute circular O-ring vs wide spread ellipse from lipRound + protrude + lipGap
    const pucker = Math.max(0, Math.min(1, (lipRound + 10) / 85)); // 0=spread, 1=tight circular pucker
    const spread = Math.max(0, Math.min(1, (-lipRound) / 55));
    const openNorm = Math.max(0.12, Math.min(1.0, (lipGap + 18) / 34 + Math.max(0, jaw) * 0.015));
    const rxOuter = 38 - pucker * 16 + spread * 8;
    const ryOuter = 13 + openNorm * 16 + pucker * 9;
    const rxInner = Math.max(6, rxOuter * (0.68 - pucker * 0.24));
    const ryInner = Math.max(3, Math.min(rxInner * 1.15, openNorm * 14 + pucker * 5));

    // Outer vermilion lip rim
    const lipGrad = ctx.createRadialGradient(lx, ly, ryInner * 0.5, lx, ly, rxOuter + 6);
    lipGrad.addColorStop(0, "#d86b7e");
    lipGrad.addColorStop(0.7, "#ff8fa0");
    lipGrad.addColorStop(1, "rgba(255, 143, 160, 0.25)");
    ctx.fillStyle = lipGrad;
    ctx.beginPath();
    ctx.ellipse(lx, ly, rxOuter, ryOuter, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner oral aperture
    ctx.fillStyle = "#080d16";
    ctx.beginPath();
    ctx.ellipse(lx, ly, rxInner, ryInner, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = pucker > 0.5 ? "#65e6c6" : "rgba(255,255,255,0.28)";
    ctx.lineWidth = pucker > 0.5 ? 2 : 1.2;
    ctx.stroke();

    const lipTag = pucker > 0.55 ? "O-RING HORN" : (spread > 0.45 ? "WIDE SPREAD" : "NEUTRAL");
    ctx.fillStyle = pucker > 0.55 ? "#65e6c6" : "#87cfff";
    ctx.font = "700 10.5px ui-monospace, Menlo, monospace";
    ctx.fillText(lipTag, lx, 156);
    ctx.restore();

    // Subtle status HUD bottom-right
    ctx.fillStyle = "rgba(142, 169, 196, 0.85)";
    ctx.font = "600 11px ui-monospace, Menlo, monospace";
    ctx.textAlign = "right";
    if (labelText) ctx.fillText(labelText, W - 14, H - 12);
    ctx.textAlign = "left";
    ctx.fillStyle = isWhisper ? "#87cfff" : "#65e6c6";
    ctx.fillText(isWhisper ? "MODE: PURE WHISPER (UNVOICED JET)" : `SUPPORT: ${sup.toFixed(1)} · VELUM: ${Math.round(velum)}%`, 14, H - 12);
  }

  function drawMuscleTraces(canvas, traceCtrl, traceFrames, progressFrac) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#07080B";
    ctx.fillRect(0, 0, W, H);
    if (!traceCtrl || !traceFrames) return;

    const series = [
      { idx: 20, lo: 0, hi: 14, color: "#65e6c6" },   // Support
      { idx: 15, lo: 0, hi: 100, color: "#87cfff" },  // CT
      { idx: 10, lo: 0, hi: 100, color: "#ffcb82" },  // Velum
      { idx: 8,  lo: -60, hi: 80, color: "#ff8fa0" }, // LipRound
    ];
    for (const s of series) {
      ctx.beginPath();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1.9;
      for (let i = 0; i < traceFrames; i++) {
        const x = (i / Math.max(1, traceFrames - 1)) * W;
        const v = (traceCtrl[i * NCTRL + s.idx] - s.lo) / (s.hi - s.lo);
        const y = H - 10 - Math.max(0, Math.min(1, v)) * (H - 20);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    if (progressFrac >= 0 && progressFrac <= 1) {
      const px = progressFrac * W;
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, H);
      ctx.stroke();
    }
  }

  // ---------------------------------------------------------------------------
  // Engine Mode (Defaults to 100% In-Browser WASM; auto-detects Local MPS GPU)
  // ---------------------------------------------------------------------------
  let engineMode = "wasm"; // "wasm" | "server"
  let serverAvailable = false;
  let worker = null;
  let reqId = 0;
  const pending = new Map();

  function getWorker() {
    if (!worker) {
      worker = new Worker("playground-worker.js?v=2");
      worker.onmessage = (ev) => {
        const msg = ev.data || {};
        if (msg.type === "status") {
          $("engine-status").textContent = msg.text;
          return;
        }
        if (msg.type === "progress") {
          if (activeProgressCb) activeProgressCb(msg.pct, msg.stage);
          return;
        }
        const entry = pending.get(msg.id);
        if (!entry) return;
        pending.delete(msg.id);
        if (msg.type === "error") entry.reject(new Error(msg.message));
        else entry.resolve(msg);
      };
      worker.onerror = (err) => {
        $("engine-status").textContent = "Worker error: " + err.message;
      };
    }
    return worker;
  }

  let activeProgressCb = null;
  function callWorker(payload, transfer, onProgress) {
    const w = getWorker();
    const id = ++reqId;
    activeProgressCb = onProgress || null;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      w.postMessage({ ...payload, id }, transfer || []);
    });
  }

  function updateEngineUI() {
    const wasmBtn = $("eng-wasm");
    const srvBtn = $("eng-server");
    if (wasmBtn) wasmBtn.classList.toggle("active", engineMode === "wasm");
    if (srvBtn) srvBtn.classList.toggle("active", engineMode === "server");
    $("tts-go").textContent =
      engineMode === "wasm"
        ? "Speak in 3D Physics"
        : "Speak on Local GPU";
    $("engine-status").textContent =
      engineMode === "wasm"
        ? "Runs locally in your browser · WebAssembly"
        : "Connected to local GPU server";
  }

  if ($("eng-wasm")) $("eng-wasm").addEventListener("click", () => { engineMode = "wasm"; updateEngineUI(); });
  if ($("eng-server")) $("eng-server").addEventListener("click", () => { if (serverAvailable) { engineMode = "server"; updateEngineUI(); } });

  // Probe optional local server only on localhost (zero 404 noise on public deployments)
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    fetch("/api/health", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j && j.ok) {
          serverAvailable = true;
          const toggle = $("engine-toggle");
          if (toggle) toggle.style.display = "inline-flex";
          if ($("eng-server")) {
            $("eng-server").disabled = false;
            $("eng-server").title = `Switch to local ${j.device.toUpperCase()} server`;
          }
        }
      })
      .catch(() => {});
  }

  // Allow any CTA button with data-open-tab to jump to a tab cleanly
  document.querySelectorAll("[data-open-tab]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = el.dataset.openTab;
      const tabBtn = document.querySelector(`.tab-btn[data-tab="${target}"]`);
      if (tabBtn) {
        tabBtn.click();
        tabBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Tab Navigation
  // ---------------------------------------------------------------------------
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
      if (target !== "instrument" && instRunning) stopInstrument();
    });
  });

  // ---------------------------------------------------------------------------
  // TAB 1: Pure American TTS -> Moving 3D v26
  // ---------------------------------------------------------------------------
  const neutralCtrl = new Float32Array(NCTRL);
  neutralCtrl[15] = 26; neutralCtrl[17] = 90; neutralCtrl[18] = 96;
  drawVocalTract($("tts-tract-canvas"), neutralCtrl, 0, "Ready");
  drawVocalTract($("morph-tract-canvas"), neutralCtrl, 0, "Ready");
  drawVocalTract($("inst-tract-canvas"), neutralCtrl, 0, "Ready");

  const bindSlider = (id, lblId, fmt) => {
    const el = $(id), lbl = $(lblId);
    const upd = () => { lbl.textContent = fmt(Number(el.value)); };
    el.addEventListener("input", upd);
    upd();
  };
  bindSlider("tts-fold", "tts-fold-val", (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} mm`);
  bindSlider("tts-tract", "tts-tract-val", (v) => `${v >= 0 ? "+" : ""}${v}%`);
  bindSlider("tts-pitch", "tts-pitch-val", (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} st`);
  bindSlider("tts-rate", "tts-rate-val", (v) => `${v.toFixed(2)}×`);

  $("tts-reset").addEventListener("click", () => {
    $("tts-fold").value = 0; $("tts-tract").value = 0; $("tts-pitch").value = 0; $("tts-rate").value = 1.0;
    ["tts-fold", "tts-tract", "tts-pitch", "tts-rate"].forEach((id) => $(id).dispatchEvent(new Event("input")));
  });

  $("tts-chips").querySelectorAll(".chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      $("tts-text").value = ch.dataset.text;
      if (ch.dataset.spk) $("tts-speaker").value = ch.dataset.spk;
      if (ch.dataset.style) $("tts-style").value = ch.dataset.style;
      $("tts-fold").value = ch.dataset.fold || 0;
      $("tts-tract").value = ch.dataset.tract || 0;
      $("tts-pitch").value = 0;
      ["tts-fold", "tts-tract", "tts-pitch"].forEach((id) => $(id).dispatchEvent(new Event("input")));
      runTTS();
    });
  });

  let ttsState = { traceCtrl: null, traceFrames: 0, durationS: 0, url: null };
  let ttsRaf = null;

  function syncTTSVisuals() {
    const audio = $("tts-audio");
    if (!ttsState.traceCtrl || !ttsState.traceFrames) return;
    const dur = audio.duration || ttsState.durationS || 1;
    const cur = audio.currentTime || 0;
    const frac = Math.max(0, Math.min(1, cur / dur));
    const idx = Math.min(ttsState.traceFrames - 1, Math.floor(frac * ttsState.traceFrames));
    const ctrl = ttsState.traceCtrl.subarray(idx * NCTRL, (idx + 1) * NCTRL);
    drawVocalTract($("tts-tract-canvas"), ctrl, cur * 60, `t = ${cur.toFixed(2)} s`);
    drawMuscleTraces($("tts-trace-canvas"), ttsState.traceCtrl, ttsState.traceFrames, frac);
    $("tts-vis-time").textContent = `${cur.toFixed(2)} / ${dur.toFixed(2)} s`;
    if (!audio.paused && !audio.ended) {
      ttsRaf = requestAnimationFrame(syncTTSVisuals);
    }
  }
  $("tts-audio").addEventListener("play", () => { cancelAnimationFrame(ttsRaf); syncTTSVisuals(); });
  $("tts-audio").addEventListener("seeked", syncTTSVisuals);

  async function runTTS() {
    const btn = $("tts-go");
    const prog = $("tts-prog"), fill = $("tts-prog-fill"), ptxt = $("tts-prog-text");
    btn.disabled = true;
    prog.classList.add("show");
    fill.style.width = "10%";
    ptxt.textContent = engineMode === "wasm" ? "Loading SIMD WASM & American Motor NN…" : "Synthesizing on Local MPS GPU…";

    try {
      const payload = {
        text: $("tts-text").value.trim(),
        speaker: $("tts-speaker").value,
        style: $("tts-style").value,
        rate: Number($("tts-rate").value),
        foldDelta: Number($("tts-fold").value),
        tractDelta: Number($("tts-tract").value),
        pitchSt: Number($("tts-pitch").value),
      };

      if (engineMode === "wasm") {
        const res = await callWorker({ cmd: "tts", ...payload }, [], (pct, stage) => {
          fill.style.width = `${Math.max(8, pct)}%`;
          ptxt.textContent = `${stage} (${pct}%)`;
        });
        if (ttsState.url) URL.revokeObjectURL(ttsState.url);
        const blob = new Blob([res.wavBuf], { type: "audio/wav" });
        const url = URL.createObjectURL(blob);
        ttsState = { traceCtrl: res.traceCtrl, traceFrames: res.traceFrames, durationS: res.durationS, url };
        $("tts-audio").src = url;
        $("tts-dl").href = url;
        $("tts-meta-txt").textContent =
          `${res.durationS.toFixed(2)}s audio · Motor NN ${res.nnMs} ms + 3D physics ${res.renderS}s · Fold ${res.preset[0]}mm · Tract ${res.preset[2]}%`;
        $("tts-phones").textContent = `Phonemes (${res.phones.length}): ${res.phones.join(" ")}`;
        $("tts-vis-label").textContent = res.whisperMode ? "Pure Physical Whisper" : `3D Vocal Tract (${$("tts-speaker").options[$("tts-speaker").selectedIndex].text.split("·")[0].trim()})`;
        $("tts-res").classList.add("show");
        drawMuscleTraces($("tts-trace-canvas"), res.traceCtrl, res.traceFrames, 0);
        drawVocalTract($("tts-tract-canvas"), res.traceCtrl.subarray(0, NCTRL), 0, "Ready to play");
        $("engine-status").textContent = "Models cached in browser · 100% local WebAssembly";
        $("tts-audio").currentTime = 0;
        $("tts-audio").play().catch(() => {});
      } else {
        const r = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: payload.text, speaker: payload.speaker, style: payload.style, rate: payload.rate,
          }),
        });
        const j = await r.json();
        if (!j.ok) throw new Error(j.error || "Server TTS error");
        const bin = Uint8Array.from(atob(j.wav_b64), (c) => c.charCodeAt(0));
        if (ttsState.url) URL.revokeObjectURL(ttsState.url);
        const url = URL.createObjectURL(new Blob([bin], { type: "audio/wav" }));
        ttsState = { traceCtrl: null, traceFrames: 0, durationS: j.duration_s, url };
        $("tts-audio").src = url;
        $("tts-dl").href = url;
        $("tts-meta-txt").textContent =
          `Local MPS GPU · ${j.duration_s}s audio · NN ${j.nn_ms} ms + v26 ${j.render_s}s`;
        $("tts-phones").textContent = `American ARPAbet (${j.phones.length}): ${j.phones.join(" ")}`;
        $("tts-res").classList.add("show");
        $("tts-audio").currentTime = 0;
        $("tts-audio").play().catch(() => {});
      }
      fill.style.width = "100%";
      ptxt.textContent = "Done. 100% physical 3D vocal-tract synthesis.";
    } catch (err) {
      ptxt.textContent = `Error: ${err.message}`;
    } finally {
      btn.disabled = false;
    }
  }
  $("tts-go").addEventListener("click", runTTS);

  // ---------------------------------------------------------------------------
  // TAB 2: Live Real-Time Moving 3D v26 Vocal-Tract Musical Instrument
  // ---------------------------------------------------------------------------
  let instCtx = null;
  let instNode = null;
  let instWasm = null;
  let instSpecs = null;
  let instIdx = null;
  let instRunning = false;
  let instWhisper = false;
  let instPuckX = 0.5, instPuckY = 0.5;
  let instPuckManual = false;
  let instLastWave = new Float32Array(512);
  let instCtrl = new Float32Array(NCTRL);
  let instPhase = 0;
  let instRaf = null;

  const V12_INST_BASE = {
    Scan: 0, TongueDrive: 0, JawDrive: 0, MouthDrive: 0, PalateDrive: 0,
    FoldDrive: 1, ChestDrive: 0, Trajectory: 1, Cycle: 0, Inhale: 0, NeckContact: 1,
    StripDetail: 100, ConstrictionLoss: 100, FoldLayers: 2, CoverFlow: 100,
    FoldTaper: 4, BodyLoad: 48, AxialLoss: 22, ContactDamping: 68, JetWake: 100,
    JetLoad: 0, JetMouth: 14, JetGlottis: 14, IncisorJet: 18, WallSound: 14,
    WallLocality: 100, MotorUnits: 0, LarynxVariation: 0, SupportVariation: 0,
    Asymmetry: 0, FoldBulk: 102, ArticSpeed: 155, TractDamping: 5, FoldDamping: 0,
    JetClarity: 175, ReturnPhase: 16, GlottalChink: 0, PharynxWidth: 98, OralWidth: 102, NasalWidth: 100,
  };

  function computeInstrumentControls() {
    // Bilinear interpolation of the 4 cardinal vowels on the 2D pad!
    // x: 0 (front) -> 1 (back), y: 0 (high/close) -> 1 (low/open)
    const x = instPuckX, y = instPuckY;
    const lerp2 = (tl, tr, bl, br) =>
      tl * (1 - x) * (1 - y) + tr * x * (1 - y) + bl * (1 - x) * y + br * x * y;

    // Corners: TL=/i/ "ee", TR=/u/ "ooh", BL=/æ/ "bat", BR=/ɑ/ "ah"
    const tx = lerp2(10, -10, 7, -9);
    const ty = lerp2(10, 9, -4, -9);
    const tipX = lerp2(4, -5, 2, -4);
    const tipY = lerp2(4, -5, -4, -6);
    const rootX = lerp2(5, 4, 2, -8);
    const jaw = lerp2(-1, 1, 11, 12);
    const lipGapAuto = lerp2(5, -5, 11, 10);
    const lipRoundAuto = lerp2(-45, 76, -24, -4);
    const protrudeAuto = lerp2(-2, 11, 0, 0);

    const lipRound = instPuckManual ? Number($("inst-puck").value) : lipRoundAuto;
    const protrude = instPuckManual ? Math.max(-3, Math.min(12, lipRound * 0.14)) : protrudeAuto;
    const lipGap = instPuckManual ? Math.max(-10, Math.min(14, lipGapAuto - Math.max(0, lipRound) * 0.10)) : lipGapAuto;

    const velum = Number($("inst-vel").value);
    const sup = Number($("inst-sup").value);
    const f0 = Number($("inst-f0").value);
    const foldMm = Number($("inst-fold").value);
    const tractPct = Number($("inst-tract").value);

    // Map desired f0 Hz -> FoldStiffness + CT physiologically
    const baseF0 = 135 * (15.2 / foldMm);
    const ratio = Math.max(0.45, Math.min(3.5, f0 / baseF0));
    const stiff = Math.max(50, Math.min(165, 78 * Math.pow(ratio, 1.45)));
    const ct = Math.max(5, Math.min(100, 26 + 38 * Math.log2(ratio)));

    instCtrl.fill(0);
    instCtrl[0] = tx; instCtrl[1] = ty; instCtrl[2] = tipX; instCtrl[3] = tipY;
    instCtrl[4] = rootX; instCtrl[6] = jaw; instCtrl[7] = lipGap;
    instCtrl[8] = lipRound; instCtrl[9] = protrude; instCtrl[10] = velum;
    instCtrl[15] = ct; instCtrl[16] = 42;
    instCtrl[17] = instWhisper ? 5 : 92;
    instCtrl[18] = instWhisper ? 5 : 96;
    instCtrl[19] = instWhisper ? 85 : 0;
    instCtrl[20] = instWhisper ? Math.min(6.0, sup * 0.72) : sup;
    instCtrl[21] = instWhisper ? 24 : 10;
    instCtrl[22] = instWhisper ? 115 : 14;
    instCtrl[23] = 16; instCtrl[24] = 4;

    return { stiff, foldMm, tractPct, f0, lipRound };
  }

  function applyInstrumentToWasm() {
    const p = computeInstrumentControls();
    const vName =
      instPuckY < 0.38 ? (instPuckX < 0.45 ? "/i/ ee" : "/u/ ooh (pucker)") :
      instPuckY > 62 / 100 ? (instPuckX < 0.45 ? "/æ/ bat" : "/ɑ/ ah") : "/ə/ schwa";
    $("inst-state-lbl").textContent = `${vName} · LipRound ${Math.round(p.lipRound)} · ${hzToNote(p.f0)}`;
    if (!instWasm || !instIdx) return;
    const s = (k, v) => { const i = instIdx[k]; if (i !== undefined) instWasm.set(i, v); };
    s("TongueX", instCtrl[0]); s("TongueY", instCtrl[1]);
    s("TipX", instCtrl[2]); s("TipY", instCtrl[3]); s("RootX", instCtrl[4]);
    s("Jaw", instCtrl[6]); s("LipGap", instCtrl[7]);
    s("LipRound", instCtrl[8]); s("Protrude", instCtrl[9]); s("Velum", instCtrl[10]);
    s("CT", instCtrl[15]); s("TA", instCtrl[16]);
    s("LCA", instCtrl[17]); s("IA", instCtrl[18]); s("PCA", instCtrl[19]);
    s("Support", instCtrl[20]);
    s("JetMouth", instCtrl[21]); s("JetGlottis", instCtrl[22]);
    s("FoldSize", p.foldMm);
    s("TractScale", p.tractPct);
    if (instWhisper) {
      s("FoldDrive", 0); s("FoldGap", 0.60); s("RearGap", 0.85);
      s("FoldDamping", 100); s("FoldStiffness", 140); s("JetClarity", 185);
    } else {
      s("FoldDrive", 1); s("FoldGap", 0.0); s("RearGap", 0.0);
      s("FoldDamping", 0); s("FoldStiffness", p.stiff); s("JetClarity", 175);
    }
  }

  async function startInstrument() {
    $("inst-toggle").disabled = true;
    $("inst-cpu").textContent = "Loading Moving 3D v26 WASM…";
    try {
      if (!instWasm) {
        const resp = await fetch("live-sim.wasm?v=26");
        const inst = await WebAssembly.instantiate(await resp.arrayBuffer(), {});
        instWasm = inst.instance.exports;
        const ptr = instWasm.schema(), len = instWasm.schema_len();
        instSpecs = JSON.parse(new TextDecoder().decode(new Uint8Array(instWasm.memory.buffer, ptr, len)));
        instIdx = Object.fromEntries(instSpecs.map((sp, i) => [sp.key, i]));
      }
      instCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 48000 });
      await instCtx.resume();

      for (let i = 0; i < instSpecs.length; i++) instWasm.set(i, instSpecs[i].default);
      for (const [k, v] of Object.entries(V12_INST_BASE)) {
        if (instIdx[k] !== undefined) instWasm.set(instIdx[k], v);
      }
      applyInstrumentToWasm();
      // Start genuine Moving 3D v26 (Solver::Spatial = 2)
      instWasm.start(instCtx.sampleRate, 2, true);
      // Short silent pre-roll (120 ms) so lungs & folds settle smoothly
      for (let k = 0; k < 12; k++) instWasm.render(480);

      const blockSize = 1024;
      instNode = instCtx.createScriptProcessor(blockSize, 0, 1);
      instNode.onaudioprocess = (ev) => {
        const out = ev.outputBuffer.getChannelData(0);
        const t0 = performance.now();
        applyInstrumentToWasm();
        const ptr = instWasm.render(blockSize);
        const pcm = new Float32Array(instWasm.memory.buffer, ptr, blockSize);
        const gain = instWhisper ? 1.85 : 0.85;
        for (let i = 0; i < blockSize; i++) {
          const v = Math.tanh(pcm[i] * gain);
          out[i] = v;
          if (i < 512) instLastWave[i] = v;
        }
        const dt = performance.now() - t0;
        const budget = (blockSize / instCtx.sampleRate) * 1000;
        if (Math.random() < 0.25) {
          $("inst-cpu").textContent = `LIVE 48 kHz · ${dt.toFixed(1)} ms / ${budget.toFixed(1)} ms budget (${Math.round((dt / budget) * 100)}% CPU)`;
        }
      };
      instNode.connect(instCtx.destination);
      instRunning = true;
      $("inst-toggle").textContent = "⏹ Stop Live Vocal Tract";
      $("inst-toggle").disabled = false;
      renderInstrumentLoop();
    } catch (err) {
      $("inst-cpu").textContent = "Error: " + err.message;
      $("inst-toggle").disabled = false;
    }
  }

  function stopInstrument() {
    instRunning = false;
    cancelAnimationFrame(instRaf);
    if (instNode) { try { instNode.disconnect(); } catch (_) {} instNode = null; }
    if (instCtx) { try { instCtx.close(); } catch (_) {} instCtx = null; }
    $("inst-toggle").textContent = "🔊 Start Live 3D Vocal Tract";
    $("inst-cpu").textContent = "Audio stopped · Click Start & drag pad";
  }

  function renderInstrumentLoop() {
    if (!instRunning) return;
    instPhase += 1;
    drawVocalTract($("inst-tract-canvas"), instCtrl, instPhase, "LIVE 3D PHYSICS");
    const wcv = $("inst-wave-canvas"), ctx = wcv.getContext("2d");
    const W = wcv.width, H = wcv.height;
    ctx.fillStyle = "#07080B";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = instWhisper ? "#87cfff" : "#65e6c6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 512; i++) {
      const x = (i / 511) * W;
      const y = H * 0.5 - instLastWave[i] * (H * 0.42);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    instRaf = requestAnimationFrame(renderInstrumentLoop);
  }

  $("inst-toggle").addEventListener("click", () => { if (instRunning) stopInstrument(); else startInstrument(); });
  $("inst-whisper").addEventListener("click", () => {
    instWhisper = !instWhisper;
    $("inst-whisper").textContent = instWhisper ? "🤫 Whisper Mode: ON" : "🤫 Whisper Mode: OFF";
    $("inst-whisper").style.borderColor = instWhisper ? "var(--mint)" : "";
    $("inst-whisper").style.color = instWhisper ? "var(--mint)" : "";
    applyInstrumentToWasm();
  });

  // 2D Vowel Pad interaction
  const pad = $("vowel-pad"), puck = $("pad-puck");
  let padDown = false;
  function movePad(ev) {
    const r = pad.getBoundingClientRect();
    const cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
    instPuckX = Math.max(0, Math.min(1, (cx - r.left) / r.width));
    instPuckY = Math.max(0, Math.min(1, (cy - r.top) / r.height));
    instPuckManual = false;
    puck.style.left = `${(instPuckX * 100).toFixed(1)}%`;
    puck.style.top = `${(instPuckY * 100).toFixed(1)}%`;
    $("inst-puck-lbl").textContent = "Auto (Pad)";
    applyInstrumentToWasm();
    if (!instRunning) drawVocalTract($("inst-tract-canvas"), instCtrl, 0, "Click Start to hear");
  }
  pad.addEventListener("pointerdown", (e) => { padDown = true; pad.setPointerCapture(e.pointerId); movePad(e); });
  pad.addEventListener("pointermove", (e) => { if (padDown) movePad(e); });
  pad.addEventListener("pointerup", () => { padDown = false; });

  $("inst-piano").querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", () => {
      const hz = Number(b.dataset.hz);
      $("inst-f0").value = Math.round(hz);
      $("inst-f0").dispatchEvent(new Event("input"));
      $("inst-piano").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    });
  });

  $("inst-f0").addEventListener("input", () => {
    const hz = Number($("inst-f0").value);
    $("inst-f0-lbl").textContent = `${hz} Hz`;
    $("inst-pitch-val").textContent = hzToNote(hz);
    applyInstrumentToWasm();
  });
  $("inst-sup").addEventListener("input", () => { $("inst-sup-lbl").textContent = Number($("inst-sup").value).toFixed(1); applyInstrumentToWasm(); });
  $("inst-puck").addEventListener("input", () => {
    instPuckManual = true;
    const v = Number($("inst-puck").value);
    $("inst-puck-lbl").textContent = v > 35 ? `+${v} (O-Ring)` : `${v}`;
    applyInstrumentToWasm();
    if (!instRunning) drawVocalTract($("inst-tract-canvas"), instCtrl, 0, "Manual Pucker");
  });
  $("inst-vel").addEventListener("input", () => { $("inst-vel-lbl").textContent = `${$("inst-vel").value}%`; applyInstrumentToWasm(); });
  $("inst-fold").addEventListener("input", () => { $("inst-fold-lbl").textContent = `${Number($("inst-fold").value).toFixed(1)} mm`; applyInstrumentToWasm(); });
  $("inst-tract").addEventListener("input", () => { $("inst-tract-lbl").textContent = `${$("inst-tract").value}%`; applyInstrumentToWasm(); });

  // ---------------------------------------------------------------------------
  // TAB 3: Voice-to-Body Morph (100% In-Browser FastSolver v1 WASM)
  // ---------------------------------------------------------------------------
  bindSlider("m-fold", "m-fold-val", (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} mm`);
  bindSlider("m-tract", "m-tract-val", (v) => `${v >= 0 ? "+" : ""}${v}%`);
  bindSlider("m-pitch", "m-pitch-val", (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} st`);

  let morphSourcePcm48k = null;
  let morphSourceUrl = null;
  let morphResState = { traceCtrl: null, traceFrames: 0, durationS: 0, url: null };
  let morphRaf = null;

  async function decodeAudioBufferTo48kMono(arrayBuf) {
    const tmpCtx = new (window.AudioContext || window.webkitAudioContext)();
    const decoded = await tmpCtx.decodeAudioData(arrayBuf.slice(0));
    await tmpCtx.close();
    const targetLen = Math.min(8 * 48000, Math.ceil(decoded.duration * 48000));
    const off = new OfflineAudioContext(1, targetLen, 48000);
    const src = off.createBufferSource();
    src.buffer = decoded;
    src.connect(off.destination);
    src.start(0);
    const rendered = await off.startRendering();
    return new Float32Array(rendered.getChannelData(0));
  }

  async function loadMorphAudioBlob(blob, label) {
    $("morph-prog").classList.add("show");
    $("morph-prog-fill").style.width = "15%";
    $("morph-prog-text").textContent = `Decoding "${label}" to 48 kHz mono…`;
    const ab = await blob.arrayBuffer();
    morphSourcePcm48k = await decodeAudioBufferTo48kMono(ab);
    if (morphSourceUrl) URL.revokeObjectURL(morphSourceUrl);
    morphSourceUrl = URL.createObjectURL(blob);
    $("morph-src-audio").src = morphSourceUrl;
    $("morph-src-name").textContent = `${label} (${(morphSourcePcm48k.length / 48000).toFixed(2)} s)`;
    $("morph-src-box").classList.add("show");
    $("morph-go").disabled = false;
    $("morph-prog-fill").style.width = "100%";
    $("morph-prog-text").textContent = "Source audio ready! Choose a body morph preset or click Solve & Morph.";
  }

  $("morph-demos").querySelectorAll(".chip").forEach((ch) => {
    ch.addEventListener("click", async () => {
      try {
        const r = await fetch(ch.dataset.url);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        await loadMorphAudioBlob(await r.blob(), ch.dataset.name);
      } catch (err) {
        $("morph-prog").classList.add("show");
        $("morph-prog-text").textContent = `Error loading demo: ${err.message}`;
      }
    });
  });

  $("morph-file").addEventListener("change", async (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) await loadMorphAudioBlob(f, f.name);
  });

  // Mic Recording
  let mediaRec = null, recChunks = [], recTimer = null;
  $("morph-rec").addEventListener("click", async () => {
    if (mediaRec && mediaRec.state === "recording") {
      mediaRec.stop();
      clearTimeout(recTimer);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recChunks = [];
      mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = (ev) => { if (ev.data.size > 0) recChunks.push(ev.data); };
      mediaRec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        $("morph-rec").textContent = "🎙️ Record Mic (up to 6s)";
        const blob = new Blob(recChunks, { type: mediaRec.mimeType || "audio/webm" });
        await loadMorphAudioBlob(blob, "Microphone Recording");
      };
      mediaRec.start();
      $("morph-rec").textContent = "⏹ Stop Recording…";
      recTimer = setTimeout(() => { if (mediaRec && mediaRec.state === "recording") mediaRec.stop(); }, 6000);
    } catch (err) {
      $("morph-prog").classList.add("show");
      $("morph-prog-text").textContent = `Mic error: ${err.message}`;
    }
  });

  $("morph-presets").querySelectorAll(".chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      $("m-fold").value = ch.dataset.fold;
      $("m-tract").value = ch.dataset.tract;
      $("m-pitch").value = ch.dataset.pitch;
      $("m-whisper").checked = ch.dataset.whisp === "1";
      ["m-fold", "m-tract", "m-pitch"].forEach((id) => $(id).dispatchEvent(new Event("input")));
      if (morphSourcePcm48k) runMorph();
    });
  });

  function syncMorphVisuals() {
    const audio = $("morph-audio");
    if (!morphResState.traceCtrl || !morphResState.traceFrames) return;
    const dur = audio.duration || morphResState.durationS || 1;
    const cur = audio.currentTime || 0;
    const frac = Math.max(0, Math.min(1, cur / dur));
    const idx = Math.min(morphResState.traceFrames - 1, Math.floor(frac * morphResState.traceFrames));
    const ctrl = morphResState.traceCtrl.subarray(idx * NCTRL, (idx + 1) * NCTRL);
    drawVocalTract($("morph-tract-canvas"), ctrl, cur * 60, `t = ${cur.toFixed(2)} s`);
    drawMuscleTraces($("morph-trace-canvas"), morphResState.traceCtrl, morphResState.traceFrames, frac);
    $("morph-vis-time").textContent = `${cur.toFixed(2)} / ${dur.toFixed(2)} s`;
    if (!audio.paused && !audio.ended) morphRaf = requestAnimationFrame(syncMorphVisuals);
  }
  $("morph-audio").addEventListener("play", () => { cancelAnimationFrame(morphRaf); syncMorphVisuals(); });
  $("morph-audio").addEventListener("seeked", syncMorphVisuals);

  async function runMorph() {
    if (!morphSourcePcm48k) return;
    const btn = $("morph-go");
    const prog = $("morph-prog"), fill = $("morph-prog-fill"), ptxt = $("morph-prog-text");
    btn.disabled = true;
    prog.classList.add("show");
    fill.style.width = "10%";
    ptxt.textContent = "Loading FastSolver Conformer (2.66 MB int8) & extracting 82-D acoustics…";
    try {
      const pcmCopy = new Float32Array(morphSourcePcm48k);
      const res = await callWorker(
        {
          cmd: "morph",
          pcm48k: pcmCopy.buffer,
          foldDelta: Number($("m-fold").value),
          tractDelta: Number($("m-tract").value),
          pitchSt: Number($("m-pitch").value),
          whisperMode: $("m-whisper").checked,
        },
        [pcmCopy.buffer],
        (pct, stage) => {
          fill.style.width = `${Math.max(8, pct)}%`;
          ptxt.textContent = `${stage} (${pct}%)`;
        }
      );
      if (morphResState.url) URL.revokeObjectURL(morphResState.url);
      const url = URL.createObjectURL(new Blob([res.wavBuf], { type: "audio/wav" }));
      morphResState = { traceCtrl: res.traceCtrl, traceFrames: res.traceFrames, durationS: res.durationS, url };
      $("morph-audio").src = url;
      $("morph-dl").href = url;
      $("morph-meta-txt").textContent =
        `${res.durationS.toFixed(2)}s audio · Inverse NN ${res.nnMs} ms + 3D physics ${res.renderS}s`;
      $("morph-anat-txt").textContent =
        `Detected anatomy: Fold ${res.detectedPreset[0]} mm, Tract ${res.detectedPreset[2]}%  →  Applied: Fold ${res.preset[0]} mm, Tract ${res.preset[2]}%${res.whisperMode ? " · Pure Whisper" : ""}`;
      $("morph-vis-label").textContent = res.whisperMode ? "Morphed: Pure Physical Whisper" : `Morphed: Fold ${res.preset[0]} mm · Tract ${res.preset[2]}%`;
      $("morph-res").classList.add("show");
      drawMuscleTraces($("morph-trace-canvas"), res.traceCtrl, res.traceFrames, 0);
      drawVocalTract($("morph-tract-canvas"), res.traceCtrl.subarray(0, NCTRL), 0, "Ready to play");
      $("engine-status").textContent = "Models cached in browser · 100% local WebAssembly";
      fill.style.width = "100%";
      ptxt.textContent = "Morphed! Press Play to compare with your source recording.";
      $("morph-audio").currentTime = 0;
      $("morph-audio").play().catch(() => {});
    } catch (err) {
      ptxt.textContent = `Error: ${err.message}`;
    } finally {
      btn.disabled = false;
    }
  }
  $("morph-go").addEventListener("click", runMorph);

  updateEngineUI();
})();

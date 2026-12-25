/* Glassvoice Head-First In-Browser Playground Controller
 * Orchestrates:
 *   1. Shared luminous obsidian Glass Head + Frontal Circular Lip-Horn Canvas (inspired by chimera.audio)
 *   2. Web Worker SIMD WASM engine (playground-worker.js)
 *   3. Real-Time Moving 3D Vocal-Tract Musical Instrument (drag head OR 2D vowel pad + piano + whisper)
 *   4. In-Browser FastSolver Voice-to-Body Morph */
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
  // Shared Luminous Obsidian Sagittal Glass Head + Floating Frontal Lip Horn
  // ---------------------------------------------------------------------------
  const headCanvas = $("main-head-canvas");

  function drawVocalTract(canvas, ctrl, phase, labelText) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, W, H);

    // Subtle radial backlight behind the head
    const glow = ctx.createRadialGradient(W * 0.44, H * 0.48, 20, W * 0.44, H * 0.48, H * 0.65);
    glow.addColorStop(0, "rgba(121, 199, 255, 0.06)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const tx = ctrl[0] || 0, ty = ctrl[1] || 0, tipX = ctrl[2] || 0, tipY = ctrl[3] || 0;
    const rootX = ctrl[4] || 0, jaw = ctrl[6] || 0, lipGap = ctrl[7] || 0;
    const lipRound = ctrl[8] || 0, protrude = ctrl[9] || 0, velum = ctrl[10] || 0;
    const larynx = ctrl[13] || 0, epilx = ctrl[14] || 0;
    const ct = ctrl[15] || 25, lca = ctrl[17] || 90, pca = ctrl[19] || 0, sup = ctrl[20] || 0;

    const jawDrop = jaw * 1.75;
    const lipClose = Math.max(-18, Math.min(18, lipGap));
    const lipOut = Math.max(-8, Math.min(24, protrude * 1.25 + lipRound * 0.14));
    const velOpen = Math.max(0, Math.min(1, velum / 100));
    const larShiftY = -larynx * 1.7;
    const isWhisper = pca > 50 && sup > 0.6;
    const voicedGlow = isWhisper ? 0.12 : Math.max(0, Math.min(1, (sup / 9) * (lca / 100) * (1 - pca / 120)));

    // Center the sagittal head facing right (like chimera.audio!)
    ctx.save();
    ctx.translate(W * 0.42, H * 0.04);
    const sc = H / 455;
    ctx.scale(sc, sc);

    // 1. Cranial Wireframe Silhouette (outer + inner skull vault, facing right)
    ctx.strokeStyle = "rgba(121, 199, 255, 0.52)";
    ctx.lineWidth = 2.0;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Outer cranium + back of neck
    ctx.beginPath();
    ctx.moveTo(-124, 442);
    ctx.bezierCurveTo(-132, 345, -142, 278, -162, 232);
    ctx.bezierCurveTo(-194, 152, -162, 42, -52, 22);
    ctx.bezierCurveTo(44, 6, 118, 56, 128, 134);
    // Brow + nose bridge + tip
    ctx.lineTo(132, 162);
    ctx.lineTo(156, 206);
    ctx.quadraticCurveTo(160, 218, 138, 224);
    ctx.stroke();

    // Inner skull vault hairline
    ctx.strokeStyle = "rgba(121, 199, 255, 0.24)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-138, 214);
    ctx.bezierCurveTo(-172, 146, -142, 56, -48, 38);
    ctx.bezierCurveTo(36, 22, 102, 66, 112, 134);
    ctx.bezierCurveTo(88, 150, 24, 154, -42, 184);
    ctx.quadraticCurveTo(-92, 204, -138, 214);
    ctx.stroke();

    // Subtle eye socket
    ctx.beginPath();
    ctx.ellipse(98, 148, 22, 14, -0.15, 0, Math.PI * 2);
    ctx.stroke();

    // 2. Cervical Vertebrae (stacked rounded rects behind pharynx)
    ctx.strokeStyle = "rgba(121, 199, 255, 0.22)";
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 6; i++) {
      const vy = 224 + i * 35;
      ctx.beginPath();
      ctx.roundRect(-94, vy, 34, 24, 6);
      ctx.stroke();
    }

    // 3. Nasal Cavity (glows warm amber when Velum opens!)
    ctx.beginPath();
    ctx.moveTo(118, 214);
    ctx.bezierCurveTo(96, 166, 16, 160, -34, 182);
    ctx.bezierCurveTo(-56, 194, -62, 222, -58, 254);
    ctx.lineTo(-32, 248);
    ctx.bezierCurveTo(-12, 216, 46, 208, 102, 224);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 184, 92, ${(0.03 + velOpen * (0.28 + voicedGlow * 0.20)).toFixed(3)})`;
    ctx.fill();
    ctx.strokeStyle = velOpen > 0.22 ? "rgba(255, 184, 92, 0.80)" : "rgba(121, 199, 255, 0.30)";
    ctx.lineWidth = velOpen > 0.22 ? 1.8 : 1.2;
    ctx.stroke();

    // 4. Hard Palate & Upper Lip (facing right)
    const uLipX = 136 + lipOut;
    const uLipY = 248 - lipClose * 0.24;
    ctx.strokeStyle = "#FF8CA2";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(138, 224);
    ctx.quadraticCurveTo(136 + lipOut * 0.5, 236, uLipX, uLipY);
    ctx.quadraticCurveTo(124, uLipY + 6, 112, 248);
    ctx.stroke();

    ctx.strokeStyle = "rgba(121, 199, 255, 0.72)";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(112, 248);
    ctx.bezierCurveTo(86, 216, 24, 208, -18, 222);
    ctx.stroke();

    // Pharynx back wall
    ctx.beginPath();
    ctx.moveTo(-54, 190);
    ctx.bezierCurveTo(-64, 240, -62, 326, -54, 438);
    ctx.stroke();

    // 5. Soft Palate / Velum
    const velTipX = -52 + velOpen * 30;
    const velTipY = 236 + velOpen * 34;
    ctx.beginPath();
    ctx.moveTo(-16, 220);
    ctx.quadraticCurveTo(-38, 224 + velOpen * 14, velTipX, velTipY);
    ctx.quadraticCurveTo(-34, 240 + velOpen * 14, -16, 232);
    ctx.closePath();
    ctx.fillStyle = velOpen > 0.22 ? "rgba(255, 184, 92, 0.42)" : "rgba(245, 245, 247, 0.16)";
    ctx.fill();
    ctx.strokeStyle = velOpen > 0.22 ? "#FFB85C" : "#E5E7EE";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // 6. Lower Lip, Jaw & Chin
    const lLipX = 134 + lipOut;
    const lLipY = Math.max(uLipY + 3, 266 + lipClose * 0.85 + jawDrop * 0.45);
    const chinX = 130 + lipOut * 0.2;
    const chinY = 322 + jawDrop;
    ctx.strokeStyle = "#FF8CA2";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(lLipX, lLipY);
    ctx.quadraticCurveTo(138 + lipOut * 0.4, lLipY + 18, chinX, chinY);
    ctx.stroke();

    // Jaw line (coral wireframe accent)
    ctx.strokeStyle = "rgba(255, 138, 110, 0.85)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(116, lLipY + 26);
    ctx.lineTo(108, chinY - 4);
    ctx.lineTo(34, chinY - 4);
    ctx.stroke();

    // Chin -> front throat profile
    ctx.strokeStyle = "rgba(121, 199, 255, 0.50)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(chinX, chinY);
    ctx.quadraticCurveTo(96, chinY + 24, 34, 348 + jawDrop * 0.35);
    ctx.quadraticCurveTo(16, 368, 12, 442);
    ctx.stroke();

    // 7. Tongue Contour + Internal Muscle Fan Lines (chimera-inspired luminous mint!)
    const tTipX = 104 + tipX * 1.4 + tx * 0.85;
    const tTipY = Math.max(226, Math.min(314, 276 - tipY * 2.3 + jawDrop * 0.5));
    const tBladeX = 64 + tx * 1.9;
    const tBladeY = Math.max(218, Math.min(312, 262 - ty * 2.5 + jawDrop * 0.4));
    const tBodyX = 12 + tx * 2.1;
    const tBodyY = Math.max(224, Math.min(316, 268 - ty * 2.4 + jawDrop * 0.28));
    const tRootX = Math.max(-44, Math.min(10, -24 + rootX * 1.9));
    const tRootY = 330 + larShiftY * 0.45;
    const epigX = Math.max(-42, Math.min(2, tRootX - 8 - (epilx / 75) * 12));
    const epigY = 358 + larShiftY * 0.85;

    ctx.beginPath();
    ctx.moveTo(96, 306 + jawDrop * 0.55);
    ctx.quadraticCurveTo(106, (tTipY + 306 + jawDrop * 0.55) * 0.5, tTipX, tTipY);
    ctx.bezierCurveTo(tTipX - 16, tTipY - 8, tBladeX + 20, tBladeY - 2, tBladeX, tBladeY);
    ctx.bezierCurveTo(tBladeX - 24, tBladeY - 4, tBodyX + 18, tBodyY - 6, tBodyX, tBodyY);
    ctx.bezierCurveTo(tBodyX - 28, tBodyY + 12, tRootX - 6, tRootY - 30, tRootX, tRootY);
    ctx.quadraticCurveTo(epigX, epigY, -16, 384 + larShiftY);
    ctx.lineTo(52, 342 + jawDrop * 0.35);
    ctx.closePath();

    const tGrad = ctx.createRadialGradient(42, 294, 12, 42, 294, 96);
    tGrad.addColorStop(0, "rgba(91, 227, 182, 0.24)");
    tGrad.addColorStop(1, "rgba(91, 227, 182, 0.04)");
    ctx.fillStyle = tGrad;
    ctx.fill();
    ctx.strokeStyle = "#5BE3B6";
    ctx.lineWidth = 2.1;
    ctx.stroke();

    // Radiating tongue muscle fibers (genioglossus fan)
    const hubX = 76, hubY = 326 + jawDrop * 0.45;
    ctx.strokeStyle = "rgba(91, 227, 182, 0.24)";
    ctx.lineWidth = 1.0;
    const fanPts = [
      [tTipX, tTipY],
      [(tTipX + tBladeX) * 0.5, (tTipY + tBladeY) * 0.5],
      [tBladeX, tBladeY],
      [(tBladeX + tBodyX) * 0.5, (tBladeY + tBodyY) * 0.5],
      [tBodyX, tBodyY],
      [(tBodyX + tRootX) * 0.5, (tBodyY + tRootY) * 0.5],
      [tRootX, tRootY],
    ];
    for (const [fx, fy] of fanPts) {
      ctx.beginPath();
      ctx.moveTo(hubX, hubY);
      ctx.quadraticCurveTo((hubX + fx) * 0.5, (hubY + fy) * 0.5 + 8, fx, fy);
      ctx.stroke();
    }

    // Interactive tongue crosshair marker
    const chX = (tBladeX + tBodyX) * 0.5 + 8, chY = (tBladeY + tBodyY) * 0.5 + 18;
    ctx.strokeStyle = "#5BE3B6";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(chX, chY, 7, 0, Math.PI * 2);
    ctx.moveTo(chX - 11, chY); ctx.lineTo(chX + 11, chY);
    ctx.moveTo(chX, chY - 11); ctx.lineTo(chX, chY + 11);
    ctx.stroke();

    // 8. Trachea & Vibrating 2-Layer Vocal Folds
    const glotY = 392 + larShiftY;
    const foldOpen = Math.max(0.08, (pca / 100) * 0.95 + (1 - lca / 100) * 0.35);
    const vib = voicedGlow > 0.08 ? Math.sin(phase * 0.85) * 4.2 * voicedGlow : 0;
    ctx.strokeStyle = "rgba(121, 199, 255, 0.32)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-48, glotY - 10); ctx.lineTo(-48, 446);
    ctx.moveTo(-10, glotY - 10); ctx.lineTo(-10, 446);
    ctx.stroke();

    const foldColor = isWhisper ? "#79C7FF" : (voicedGlow > 0.12 ? "#5BE3B6" : "#4E5B6B");
    ctx.save();
    ctx.shadowColor = foldColor;
    ctx.shadowBlur = isWhisper ? 12 : voicedGlow * 18;
    ctx.fillStyle = foldColor;
    const gapPx = 1.5 + foldOpen * 9 + Math.abs(vib);
    ctx.beginPath();
    ctx.ellipse(-29 - gapPx * 0.55, glotY, 12, 3.6 + (ct / 100) * 1.2, 0, 0, Math.PI * 2);
    ctx.ellipse(-29 + gapPx * 0.55, glotY, 12, 3.6 + (ct / 100) * 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 9. Animated Airflow Streamline
    if (sup > 0.65) {
      const alpha = Math.min(0.80, (sup / 11) * 0.72);
      ctx.save();
      ctx.strokeStyle = isWhisper ? `rgba(121, 199, 255, ${alpha.toFixed(2)})` : `rgba(91, 227, 182, ${alpha.toFixed(2)})`;
      ctx.lineWidth = 2.2;
      ctx.setLineDash(isWhisper ? [3, 5] : [8, 7]);
      ctx.lineDashOffset = -phase * 3.8;
      ctx.beginPath();
      ctx.moveTo(-29, glotY - 6);
      ctx.quadraticCurveTo(-36, 300, 0, 240);
      ctx.quadraticCurveTo(64, 224, (uLipX + lLipX) * 0.5 + 22, (uLipY + lLipY) * 0.5);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // 10. Right-Side Clean Minimal Readouts & Floating Frontal Lip Horn (zero boxes!)
    const rx = W * 0.78;
    const ly = H * 0.30;
    const pucker = Math.max(0, Math.min(1, (lipRound + 10) / 85));
    const spread = Math.max(0, Math.min(1, (-lipRound) / 55));
    const openNorm = Math.max(0.12, Math.min(1.0, (lipGap + 18) / 34 + Math.max(0, jaw) * 0.015));
    const rxOuter = 50 - pucker * 20 + spread * 10;
    const ryOuter = 16 + openNorm * 22 + pucker * 12;
    const rxInner = Math.max(8, rxOuter * (0.68 - pucker * 0.24));
    const ryInner = Math.max(4, Math.min(rxInner * 1.15, openNorm * 18 + pucker * 7));

    ctx.save();
    ctx.fillStyle = "#5E636E";
    ctx.font = "600 11px 'SF Mono', ui-monospace, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.fillText("FRONTAL LIPS", rx, ly - 58);

    // Outer lip rim
    ctx.strokeStyle = "#FF8CA2";
    ctx.fillStyle = "rgba(255, 140, 162, 0.16)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(rx, ly, rxOuter, ryOuter, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner oral aperture
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.ellipse(rx, ly, rxInner, ryInner, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = pucker > 0.5 ? "#5BE3B6" : "rgba(255, 255, 255, 0.32)";
    ctx.lineWidth = pucker > 0.5 ? 2.0 : 1.2;
    ctx.stroke();

    const lipTag = pucker > 0.55 ? "O-RING HORN" : (spread > 0.45 ? "WIDE SPREAD" : "NEUTRAL");
    ctx.fillStyle = pucker > 0.55 ? "#5BE3B6" : "#8E94A0";
    ctx.font = "600 11.5px 'SF Mono', ui-monospace, Menlo, monospace";
    ctx.fillText(lipTag, rx, ly + 62);
    ctx.restore();

    // Clean chimera-style telemetry readouts (lower-right, no clutter)
    const tx0 = W * 0.67, ty0 = H * 0.63;
    const drawStat = (x, y, dotCol, lbl, val, valCol) => {
      ctx.fillStyle = dotCol;
      ctx.beginPath();
      ctx.arc(x, y - 4, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#6B707B";
      ctx.font = "600 11px 'SF Mono', ui-monospace, Menlo, monospace";
      ctx.textAlign = "left";
      ctx.fillText(lbl, x + 10, y);
      ctx.fillStyle = valCol;
      ctx.font = "600 22px -apple-system, 'SF Pro Display', sans-serif";
      ctx.fillText(val, x, y + 28);
    };

    const jawCm = Math.max(0.1, (0.6 + jaw * 0.12)).toFixed(1);
    drawStat(tx0, ty0, "#5BE3B6", "AIR PRESSURE", isWhisper ? "WHISPER" : `${sup.toFixed(1)}`, isWhisper ? "#79C7FF" : "#5BE3B6");
    drawStat(tx0 + 165, ty0, "#FF8A6E", "JAW", `${jawCm} cm`, "#FF8A6E");
    drawStat(tx0, ty0 + 72, "#FFB85C", "SOFT PALATE", velOpen > 0.25 ? `${Math.round(velum)}%` : "SHUT", velOpen > 0.25 ? "#FFB85C" : "#F5F5F7");
    drawStat(tx0 + 165, ty0 + 72, "#79C7FF", "STATE", labelText || "READY", "#F5F5F7");
  }

  function drawMuscleTraces(canvas, traceCtrl, traceFrames, progressFrac) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#030406";
    ctx.fillRect(0, 0, W, H);
    if (!traceCtrl || !traceFrames) return;

    const series = [
      { idx: 20, lo: 0, hi: 14, color: "#5BE3B6" },
      { idx: 15, lo: 0, hi: 100, color: "#79C7FF" },
      { idx: 10, lo: 0, hi: 100, color: "#FFB85C" },
      { idx: 8,  lo: -60, hi: 80, color: "#FF7B8E" },
    ];
    for (const s of series) {
      ctx.beginPath();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1.8;
      for (let i = 0; i < traceFrames; i++) {
        const x = (i / Math.max(1, traceFrames - 1)) * W;
        const v = (traceCtrl[i * NCTRL + s.idx] - s.lo) / (s.hi - s.lo);
        const y = H - 8 - Math.max(0, Math.min(1, v)) * (H - 16);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    if (progressFrac >= 0 && progressFrac <= 1) {
      const px = progressFrac * W;
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, H);
      ctx.stroke();
    }
  }

  // ---------------------------------------------------------------------------
  // Engine Mode (Defaults to 100% In-Browser WASM)
  // ---------------------------------------------------------------------------
  let engineMode = "wasm";
  let serverAvailable = false;
  let worker = null;
  let reqId = 0;
  const pending = new Map();
  let activeTab = "tts";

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
    if ($("eng-wasm")) $("eng-wasm").classList.toggle("active", engineMode === "wasm");
    if ($("eng-server")) $("eng-server").classList.toggle("active", engineMode === "server");
    $("tts-go").textContent = engineMode === "wasm" ? "▶ Speak" : "▶ Speak (GPU)";
    $("engine-status").textContent =
      engineMode === "wasm"
        ? "3D vocal tract · 3.5 MB motor net · local WASM"
        : "Connected to local GPU server";
  }

  if ($("eng-wasm")) $("eng-wasm").addEventListener("click", () => { engineMode = "wasm"; updateEngineUI(); });
  if ($("eng-server")) $("eng-server").addEventListener("click", () => { if (serverAvailable) { engineMode = "server"; updateEngineUI(); } });

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    fetch("/api/health", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j && j.ok) {
          serverAvailable = true;
          const toggle = $("engine-toggle");
          if (toggle) toggle.style.display = "inline-flex";
          if ($("eng-server")) $("eng-server").disabled = false;
        }
      })
      .catch(() => {});
  }

  // ---------------------------------------------------------------------------
  // Top Body Preset Pills (sync with Speak voice + Play anatomy!)
  // ---------------------------------------------------------------------------
  $("quick-body-pills").querySelectorAll(".body-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $("quick-body-pills").querySelectorAll(".body-pill").forEach((b) => b.classList.toggle("active", b === pill));
      const spk = pill.dataset.quickSpk;
      const sty = pill.dataset.quickStyle;
      const fold = pill.dataset.quickFold;
      const tract = pill.dataset.quickTract;
      if (spk) $("tts-speaker").value = spk;
      if (sty) $("tts-style").value = sty;
      if (fold) {
        $("inst-fold").value = fold;
        $("inst-fold").dispatchEvent(new Event("input"));
      }
      if (tract) {
        $("inst-tract").value = tract;
        $("inst-tract").dispatchEvent(new Event("input"));
      }
      const wantWhisper = sty === "whisper";
      if (activeTab === "instrument" && instWhisper !== wantWhisper) {
        $("inst-whisper").click();
      } else if (activeTab === "morph") {
        $("m-whisper").checked = wantWhisper;
        if (spk === "thomas_bass") { $("m-fold").value = 5.0; $("m-tract").value = 10; $("m-pitch").value = -5; }
        else if (spk === "talia") { $("m-fold").value = -3.0; $("m-tract").value = -8; $("m-pitch").value = 5; }
        else { $("m-fold").value = 0; $("m-tract").value = 0; $("m-pitch").value = 0; }
        ["m-fold", "m-tract", "m-pitch"].forEach((id) => $(id).dispatchEvent(new Event("input")));
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Tab Navigation
  // ---------------------------------------------------------------------------
  const HINTS = {
    tts: "Press Speak below · 100% 3D physical airflow, zero neural vocoder",
    instrument: "Press Play Live, then drag directly on the head or vowel pad",
    morph: "Pick a sample clip or record your mic, then press Morph Voice",
  };

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      activeTab = target;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
      $("hero-stage").style.display = target === "gallery" ? "none" : "block";
      headCanvas.classList.toggle("interactive", target === "instrument");
      if (HINTS[target]) $("stage-hint").textContent = HINTS[target];
      if (target !== "instrument" && instRunning) stopInstrument();
      if (target === "instrument") {
        applyInstrumentToWasm();
        drawVocalTract(headCanvas, instCtrl, instPhase, instRunning ? "LIVE 48 KHZ" : "PLAY MODE");
      } else if (target === "tts") {
        drawVocalTract(headCanvas, neutralCtrl, 0, "READY");
      } else if (target === "morph") {
        drawVocalTract(headCanvas, neutralCtrl, 0, "MORPH");
      }
    });
  });

  // ---------------------------------------------------------------------------
  // MODE 1: SPEAK (American TTS -> 3D Physics)
  // ---------------------------------------------------------------------------
  const neutralCtrl = new Float32Array(NCTRL);
  neutralCtrl[15] = 26; neutralCtrl[17] = 90; neutralCtrl[18] = 96; neutralCtrl[20] = 0;
  drawVocalTract(headCanvas, neutralCtrl, 0, "READY");

  const bindSlider = (id, lblId, fmt) => {
    const el = $(id), lbl = $(lblId);
    if (!el || !lbl) return;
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

  $("tts-text").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); runTTS(); }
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
    if (activeTab === "tts") {
      drawVocalTract(headCanvas, ctrl, cur * 60, `${cur.toFixed(2)} s`);
    }
    drawMuscleTraces($("tts-trace-canvas"), ttsState.traceCtrl, ttsState.traceFrames, frac);
    $("tts-vis-time").textContent = `${cur.toFixed(2)} / ${dur.toFixed(2)} s`;
    if (!audio.paused && !audio.ended) ttsRaf = requestAnimationFrame(syncTTSVisuals);
  }
  $("tts-audio").addEventListener("play", () => { cancelAnimationFrame(ttsRaf); syncTTSVisuals(); });
  $("tts-audio").addEventListener("seeked", syncTTSVisuals);

  async function runTTS() {
    const btn = $("tts-go");
    const prog = $("tts-prog"), fill = $("tts-prog-fill"), ptxt = $("tts-prog-text");
    btn.disabled = true;
    prog.classList.add("show");
    fill.style.width = "10%";
    ptxt.textContent = engineMode === "wasm" ? "Running 3.5 MB motor network + 3D physics…" : "Synthesizing on local GPU…";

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
        const url = URL.createObjectURL(new Blob([res.wavBuf], { type: "audio/wav" }));
        ttsState = { traceCtrl: res.traceCtrl, traceFrames: res.traceFrames, durationS: res.durationS, url };
        $("tts-audio").src = url;
        $("tts-dl").href = url;
        $("tts-meta-txt").textContent =
          `${res.durationS.toFixed(2)}s · NN ${res.nnMs} ms + 3D physics ${res.renderS}s · Fold ${res.preset[0]}mm`;
        $("tts-phones").textContent = `Phonemes (${res.phones.length}): ${res.phones.join(" ")}`;
        $("tts-vis-label").textContent = res.whisperMode ? "Pure Whisper ▾" : `Fold ${res.preset[0]}mm · Tract ${res.preset[2]}% ▾`;
        $("tts-res").classList.add("show");
        drawMuscleTraces($("tts-trace-canvas"), res.traceCtrl, res.traceFrames, 0);
        drawVocalTract(headCanvas, res.traceCtrl.subarray(0, NCTRL), 0, "PLAYING");
        $("engine-status").textContent = "Models cached in browser · 100% local WASM";
        $("tts-audio").currentTime = 0;
        $("tts-audio").play().catch(() => {});
      } else {
        const r = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: payload.text, speaker: payload.speaker, style: payload.style, rate: payload.rate }),
        });
        const j = await r.json();
        if (!j.ok) throw new Error(j.error || "Server TTS error");
        const bin = Uint8Array.from(atob(j.wav_b64), (c) => c.charCodeAt(0));
        if (ttsState.url) URL.revokeObjectURL(ttsState.url);
        const url = URL.createObjectURL(new Blob([bin], { type: "audio/wav" }));
        ttsState = { traceCtrl: null, traceFrames: 0, durationS: j.duration_s, url };
        $("tts-audio").src = url;
        $("tts-dl").href = url;
        $("tts-meta-txt").textContent = `GPU · ${j.duration_s}s · NN ${j.nn_ms} ms + 3D ${j.render_s}s`;
        $("tts-phones").textContent = `Phonemes (${j.phones.length}): ${j.phones.join(" ")}`;
        $("tts-res").classList.add("show");
        $("tts-audio").currentTime = 0;
        $("tts-audio").play().catch(() => {});
      }
      fill.style.width = "100%";
      ptxt.textContent = "Done. 100% 3D physical synthesis.";
    } catch (err) {
      ptxt.textContent = `Error: ${err.message}`;
    } finally {
      btn.disabled = false;
    }
  }
  $("tts-go").addEventListener("click", runTTS);

  // ---------------------------------------------------------------------------
  // MODE 2: PLAY LIVE (48 kHz Real-Time 3D Vocal Tract)
  // ---------------------------------------------------------------------------
  let instCtx = null, instNode = null, instWasm = null, instSpecs = null, instIdx = null;
  let instRunning = false, instWhisper = false;
  let instPuckX = 0.5, instPuckY = 0.5, instPuckManual = false;
  let instLastWave = new Float32Array(512);
  let instCtrl = new Float32Array(NCTRL);
  let instPhase = 0, instRaf = null;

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
    const x = instPuckX, y = instPuckY;
    const lerp2 = (tl, tr, bl, br) =>
      tl * (1 - x) * (1 - y) + tr * x * (1 - y) + bl * (1 - x) * y + br * x * y;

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
      instPuckY < 0.38 ? (instPuckX < 0.45 ? "/i/ ee" : "/u/ ooh") :
      instPuckY > 0.62 ? (instPuckX < 0.45 ? "/æ/ bat" : "/ɑ/ ah") : "/ə/ schwa";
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
    s("FoldSize", p.foldMm); s("TractScale", p.tractPct);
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
    $("inst-cpu").textContent = "Loading 3D physics WASM…";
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
      instWasm.start(instCtx.sampleRate, 2, true);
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
          $("inst-cpu").textContent = `LIVE 48 kHz · ${dt.toFixed(1)} ms / ${budget.toFixed(1)} ms (${Math.round((dt / budget) * 100)}% CPU)`;
        }
      };
      instNode.connect(instCtx.destination);
      instRunning = true;
      $("inst-toggle").textContent = "⏹ Stop";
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
    $("inst-toggle").textContent = "▶ Play Live";
    $("inst-cpu").textContent = "48 kHz live physics";
  }

  function renderInstrumentLoop() {
    if (!instRunning) return;
    instPhase += 1;
    if (activeTab === "instrument") {
      drawVocalTract(headCanvas, instCtrl, instPhase, instWhisper ? "WHISPER" : "LIVE 48 KHZ");
    }
    const wcv = $("inst-wave-canvas"), ctx = wcv.getContext("2d");
    const W = wcv.width, H = wcv.height;
    ctx.fillStyle = "#030406";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = instWhisper ? "#79C7FF" : "#5BE3B6";
    ctx.lineWidth = 1.8;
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
    $("inst-whisper").textContent = instWhisper ? "Whisper: ON" : "Whisper: OFF";
    $("inst-whisper").classList.toggle("active", instWhisper);
    applyInstrumentToWasm();
    if (!instRunning && activeTab === "instrument") drawVocalTract(headCanvas, instCtrl, 0, instWhisper ? "WHISPER" : "PLAY MODE");
  });

  // Allow dragging BOTH the 2D vowel pad AND directly on the Head canvas when in Play mode!
  const pad = $("vowel-pad"), puck = $("pad-puck");
  function setVowelXY(nx, ny) {
    instPuckX = Math.max(0, Math.min(1, nx));
    instPuckY = Math.max(0, Math.min(1, ny));
    instPuckManual = false;
    puck.style.left = `${(instPuckX * 100).toFixed(1)}%`;
    puck.style.top = `${(instPuckY * 100).toFixed(1)}%`;
    $("inst-puck-lbl").textContent = "Auto";
    applyInstrumentToWasm();
    if (!instRunning && activeTab === "instrument") drawVocalTract(headCanvas, instCtrl, 0, "PLAY MODE");
  }

  let padDown = false;
  function movePad(ev) {
    const r = pad.getBoundingClientRect();
    const cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
    setVowelXY((cx - r.left) / r.width, (cy - r.top) / r.height);
  }
  pad.addEventListener("pointerdown", (e) => { padDown = true; pad.setPointerCapture(e.pointerId); movePad(e); });
  pad.addEventListener("pointermove", (e) => { if (padDown) movePad(e); });
  pad.addEventListener("pointerup", () => { padDown = false; });

  let headDown = false;
  function moveHead(ev) {
    if (activeTab !== "instrument") return;
    const r = headCanvas.getBoundingClientRect();
    // Map mouth/tongue region inside head canvas to 0..1 vowel space
    const rx = (ev.clientX - r.left) / r.width;
    const ry = (ev.clientY - r.top) / r.height;
    setVowelXY((0.56 - rx) / 0.28, (ry - 0.35) / 0.36);
  }
  headCanvas.addEventListener("pointerdown", (e) => {
    if (activeTab !== "instrument") return;
    headDown = true; headCanvas.setPointerCapture(e.pointerId); moveHead(e);
  });
  headCanvas.addEventListener("pointermove", (e) => { if (headDown) moveHead(e); });
  headCanvas.addEventListener("pointerup", () => { headDown = false; });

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
    if (!instRunning && activeTab === "instrument") drawVocalTract(headCanvas, instCtrl, 0, "PUCKER");
  });
  $("inst-vel").addEventListener("input", () => { $("inst-vel-lbl").textContent = `${$("inst-vel").value}%`; applyInstrumentToWasm(); });
  $("inst-fold").addEventListener("input", () => { $("inst-fold-lbl").textContent = `${Number($("inst-fold").value).toFixed(1)} mm`; applyInstrumentToWasm(); });
  $("inst-tract").addEventListener("input", () => { $("inst-tract-lbl").textContent = `${$("inst-tract").value}%`; applyInstrumentToWasm(); });

  // ---------------------------------------------------------------------------
  // MODE 3: MORPH YOUR VOICE (In-Browser FastSolver WASM)
  // ---------------------------------------------------------------------------
  bindSlider("m-fold", "m-fold-val", (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} mm`);
  bindSlider("m-tract", "m-tract-val", (v) => `${v >= 0 ? "+" : ""}${v}%`);
  bindSlider("m-pitch", "m-pitch-val", (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} st`);

  let morphSourcePcm48k = null, morphSourceUrl = null;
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
    $("morph-prog-text").textContent = `Decoding "${label}"…`;
    const ab = await blob.arrayBuffer();
    morphSourcePcm48k = await decodeAudioBufferTo48kMono(ab);
    if (morphSourceUrl) URL.revokeObjectURL(morphSourceUrl);
    morphSourceUrl = URL.createObjectURL(blob);
    $("morph-src-audio").src = morphSourceUrl;
    $("morph-src-name").textContent = `${label} (${(morphSourcePcm48k.length / 48000).toFixed(2)} s)`;
    $("morph-src-box").classList.add("show");
    $("morph-go").disabled = false;
    $("morph-prog-fill").style.width = "100%";
    $("morph-prog-text").textContent = "Loaded. Pick a target body preset or press Morph Voice.";
  }

  $("morph-demos").querySelectorAll(".chip").forEach((ch) => {
    ch.addEventListener("click", async () => {
      try {
        const r = await fetch(ch.dataset.url);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        await loadMorphAudioBlob(await r.blob(), ch.dataset.name);
      } catch (err) {
        $("morph-prog").classList.add("show");
        $("morph-prog-text").textContent = `Error loading sample: ${err.message}`;
      }
    });
  });

  $("morph-file").addEventListener("change", async (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) await loadMorphAudioBlob(f, f.name);
  });

  let mediaRec = null, recChunks = [], recTimer = null;
  $("morph-rec").addEventListener("click", async () => {
    if (mediaRec && mediaRec.state === "recording") {
      mediaRec.stop(); clearTimeout(recTimer); return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recChunks = [];
      mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = (ev) => { if (ev.data.size > 0) recChunks.push(ev.data); };
      mediaRec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        $("morph-rec").textContent = "● Record Mic";
        const blob = new Blob(recChunks, { type: mediaRec.mimeType || "audio/webm" });
        await loadMorphAudioBlob(blob, "Microphone");
      };
      mediaRec.start();
      $("morph-rec").textContent = "⏹ Stop Recording";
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
    if (activeTab === "morph") drawVocalTract(headCanvas, ctrl, cur * 60, `${cur.toFixed(2)} s`);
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
    ptxt.textContent = "Recovering muscle trajectories in WASM…";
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
      $("morph-meta-txt").textContent = `${res.durationS.toFixed(2)}s · Inverse NN ${res.nnMs} ms + 3D physics ${res.renderS}s`;
      $("morph-anat-txt").textContent =
        `Detected: Fold ${res.detectedPreset[0]} mm, Tract ${res.detectedPreset[2]}% → Applied: Fold ${res.preset[0]} mm, Tract ${res.preset[2]}%${res.whisperMode ? " · Whisper" : ""}`;
      $("morph-vis-label").textContent = res.whisperMode ? "Pure Whisper ▾" : `Fold ${res.preset[0]}mm · Tract ${res.preset[2]}% ▾`;
      $("morph-res").classList.add("show");
      drawMuscleTraces($("morph-trace-canvas"), res.traceCtrl, res.traceFrames, 0);
      drawVocalTract(headCanvas, res.traceCtrl.subarray(0, NCTRL), 0, "MORPHED");
      $("engine-status").textContent = "Models cached in browser · 100% local WASM";
      fill.style.width = "100%";
      ptxt.textContent = "Morphed! Press Play to compare.";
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

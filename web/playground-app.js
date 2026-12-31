/* Glassvoice Real 3D WebGL Playground Controller
 * Drives the genuine Three.js + HeadModel 3D Glass Head (83 muscles, glass skin,
 * skull, mandible, tongue, soft palate, circular lips, vibrating 2-layer vocal folds)
 * directly from live 48 kHz Moving 3D WASM physics frames! */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const NCTRL = 26;
  const STRIPS_LEN = 3 + 11 * 32;
  const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

  function hzToNote(hz) {
    const midi = Math.round(69 + 12 * Math.log2(hz / 440));
    const name = NOTE_NAMES[((midi % 12) + 12) % 12];
    const oct = Math.floor(midi / 12) - 1;
    return `${Math.round(hz)} Hz (${name}${oct})`;
  }

  function captureWasmFrame(w) {
    const mem = w.memory.buffer;
    const baseLen = w.view_len();
    const base = new Float32Array(mem, w.view(), baseLen);
    const walls = w.lining ? w.lining() : 0;
    const body = w.dimensions ? w.dimensions() : 0;
    const strips = w.cross_sections ? w.cross_sections() : 0;
    const extra = w.base_contact ? w.base_contact() : 0;
    const afterWalls = baseLen + (walls ? 10 : 0);
    const afterBody = afterWalls + (body ? 5 : 0);
    const totalLen = afterBody + (strips ? STRIPS_LEN : 0) + (extra ? 4 : 0);
    const out = new Float32Array(totalLen);
    out.set(base);
    if (walls) out.set(new Float32Array(mem, walls, 10), baseLen);
    if (body) out.set(new Float32Array(mem, body, 5), afterWalls);
    if (strips) out.set(new Float32Array(mem, strips, STRIPS_LEN), afterBody);
    if (extra) out.set(new Float32Array(mem, extra, 4), totalLen - 4);
    return out;
  }

  function updateHud(ctrl, stateText) {
    const lipRound = ctrl[8] || 0;
    const velum = ctrl[10] || 0;
    const pca = ctrl[19] || 0;
    const sup = ctrl[20] || 0;
    const isWhisper = pca > 50 && sup > 0.6;
    if ($("hud-sup")) $("hud-sup").textContent = isWhisper ? "WHISPER" : sup.toFixed(1);
    if ($("hud-lip")) $("hud-lip").textContent = lipRound > 30 ? "O-RING HORN" : lipRound < -22 ? "WIDE SPREAD" : "NEUTRAL";
    if ($("hud-vel")) $("hud-vel").textContent = velum > 22 ? `${Math.round(velum)}%` : "SHUT";
    if ($("hud-state") && stateText) $("hud-state").textContent = stateText;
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
  // Web Worker & Real 3D Glass Head Initialization
  // ---------------------------------------------------------------------------
  let engineMode = "wasm";
  let serverAvailable = false;
  let worker = null;
  let reqId = 0;
  const pending = new Map();
  let activeTab = "tts";

  function getWorker() {
    if (!worker) {
      worker = new Worker("playground-worker.js?v=141");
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

  let head3d = null;
  let idlePoseFrame = null;

  async function initHead3D() {
    const mount = $("head3d-mount");
    const loading = $("head3d-loading");
    try {
      // Wait up to 4s for module script head3d.js to register window.GlassHead3D
      for (let i = 0; i < 80 && !window.GlassHead3D; i++) {
        await new Promise((r) => setTimeout(r, 50));
      }
      if (!window.GlassHead3D) throw new Error("3D engine failed to load");
      head3d = new window.GlassHead3D(mount);
      // Fetch 3D binaries + lightweight 98 KB neutral pose in parallel for instant 3D render!
      const [, poseResp] = await Promise.all([
        head3d.loadAssets("head3d"),
        fetch("head3d/idle-pose.f32?v=1"),
      ]);
      if (poseResp.ok) {
        idlePoseFrame = new Float32Array(await poseResp.arrayBuffer());
      } else {
        const poseRes = await callWorker({ cmd: "idlePose" }, [], null);
        idlePoseFrame = poseRes.frame;
      }
      head3d.setFrame(0, idlePoseFrame);
      head3d.setMode("glass");
      if (loading) loading.style.display = "none";
      $("engine-status").textContent = "3D Glass Head ready · 100% local WASM";
    } catch (err) {
      if (loading) loading.textContent = `3D viewer unavailable: ${err.message}`;
    }
  }
  initHead3D();

  // 3D Head Look Mode Switcher (Glass / Explode / Cutaway) + continuous Explode slider!
  const expSlider = $("head-explode-slider");
  $("head-view-pills").querySelectorAll(".view-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $("head-view-pills").querySelectorAll(".view-pill").forEach((b) => b.classList.toggle("active", b === pill));
      const mode = pill.dataset.headMode;
      if (head3d) head3d.setMode(mode);
      if (expSlider) expSlider.value = mode === "explode" ? 100 : 0;
    });
  });
  if (expSlider) {
    expSlider.addEventListener("input", () => {
      const v = Number(expSlider.value) / 100;
      if (head3d) head3d.setExplode(v);
      $("head-view-pills").querySelectorAll(".view-pill").forEach((b) => {
        b.classList.toggle("active", v > 0.15 ? b.dataset.headMode === "explode" : b.dataset.headMode === "glass");
      });
    });
  }

  function updateEngineUI() {
    if ($("eng-wasm")) $("eng-wasm").classList.toggle("active", engineMode === "wasm");
    if ($("eng-server")) $("eng-server").classList.toggle("active", engineMode === "server");
    $("tts-go").textContent = engineMode === "wasm" ? "Speak" : "Speak (GPU)";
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

  // Optional quick body pills (only bind if present)
  const quickPills = $("quick-body-pills");
  if (quickPills) quickPills.querySelectorAll(".body-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $("quick-body-pills").querySelectorAll(".body-pill").forEach((b) => b.classList.toggle("active", b === pill));
      const spk = pill.dataset.quickSpk;
      const sty = pill.dataset.quickStyle;
      const fold = pill.dataset.quickFold;
      const tract = pill.dataset.quickTract;
      if (spk) $("tts-speaker").value = spk;
      if (sty) $("tts-style").value = sty;
      if (fold) { $("inst-fold").value = fold; $("inst-fold").dispatchEvent(new Event("input")); }
      if (tract) { $("inst-tract").value = tract; $("inst-tract").dispatchEvent(new Event("input")); }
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

  // Tab Navigation
  const HINTS = {
    tts: "Drag 3D head to orbit · Scroll to zoom · Press Speak below",
    instrument: "Press Play Live & drag vowel pad · Orbit 3D head live",
    morph: "Pick a sample clip or record your mic · Watch 3D head morph",
  };

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      activeTab = target;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
      $("hero-stage").style.display = target === "gallery" ? "none" : "block";
      if (HINTS[target]) $("stage-hint").textContent = HINTS[target];
      if (target !== "instrument" && instRunning) stopInstrument();
      if (target === "tts" && $("hud-state")) $("hud-state").textContent = "READY";
      if (target === "instrument" && $("hud-state")) $("hud-state").textContent = instRunning ? "LIVE 48 KHZ" : "PLAY MODE";
      if (target === "morph" && $("hud-state")) $("hud-state").textContent = "MORPH";
    });
  });

  // ---------------------------------------------------------------------------
  // MODE 1: SPEAK (American TTS -> Real 3D Glass Head)
  // ---------------------------------------------------------------------------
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

  let ttsQuality = "hd";
  const qualityPills = $("tts-quality-pills");
  if (qualityPills) {
    qualityPills.querySelectorAll(".view-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const q = pill.dataset.quality;
        ttsQuality = q === "fast" ? "fast" : (q === "studio" ? "studio" : "hd");
        qualityPills.querySelectorAll(".view-pill").forEach((b) => b.classList.toggle("active", b === pill));
      });
    });
  }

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

  let ttsState = { traceCtrl: null, traceFrames: 0, poseBuf: null, poseScans: null, poseCount: 0, poseStride: 0, durationS: 0, url: null };
  let ttsRaf = null;
  let lastTtsPoseIdx = -1;

  function syncTTSVisuals() {
    const audio = $("tts-audio");
    if (!ttsState.traceCtrl || !ttsState.traceFrames) return;
    const dur = audio.duration || ttsState.durationS || 1;
    const cur = audio.currentTime || 0;
    const frac = Math.max(0, Math.min(1, cur / dur));

    const idx = Math.min(ttsState.traceFrames - 1, Math.floor(frac * ttsState.traceFrames));
    const ctrl = ttsState.traceCtrl.subarray(idx * NCTRL, (idx + 1) * NCTRL);
    updateHud(ctrl, `${cur.toFixed(2)} s`);
    drawMuscleTraces($("tts-trace-canvas"), ttsState.traceCtrl, ttsState.traceFrames, frac);
    $("tts-vis-time").textContent = `${cur.toFixed(2)} / ${dur.toFixed(2)} s`;

    if (head3d && activeTab === "tts" && ttsState.poseBuf && ttsState.poseCount > 0) {
      const pidx = Math.min(ttsState.poseCount - 1, Math.floor(frac * ttsState.poseCount));
      if (pidx !== lastTtsPoseIdx) {
        lastTtsPoseIdx = pidx;
        const frame = ttsState.poseBuf.subarray(pidx * ttsState.poseStride, (pidx + 1) * ttsState.poseStride);
        head3d.setFrame(ttsState.poseScans[pidx] || 0, frame);
      }
    }
    if (!audio.paused && !audio.ended) ttsRaf = requestAnimationFrame(syncTTSVisuals);
  }
  $("tts-audio").addEventListener("play", () => { lastTtsPoseIdx = -1; cancelAnimationFrame(ttsRaf); syncTTSVisuals(); });
  $("tts-audio").addEventListener("seeked", () => { lastTtsPoseIdx = -1; syncTTSVisuals(); });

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
        quality: ttsQuality,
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
        ttsState = {
          traceCtrl: res.traceCtrl,
          traceFrames: res.traceFrames,
          poseBuf: res.poseBuf,
          poseScans: res.poseScans,
          poseCount: res.poseCount,
          poseStride: res.poseStride,
          durationS: res.durationS,
          url,
        };
        lastTtsPoseIdx = -1;
        $("tts-audio").src = url;
        $("tts-dl").href = url;
        const qTag = res.quality === "studio" ? "Pure 3D v141 + Studio" : (res.quality === "hd" ? "Pure 3D v141 (7.0 MB)" : "Fast 3.2 MB v141");
        $("tts-meta-txt").textContent =
          `${qTag} · ${res.durationS.toFixed(2)}s · NN ${res.nnMs} ms + 3D physics ${res.renderS}s · Fold ${res.preset[0]}mm`;
        $("tts-phones").textContent = `Phonemes (${res.phones.length}): ${res.phones.join(" ")}`;
        $("tts-vis-label").textContent = res.whisperMode ? "Pure Whisper ▾" : `Fold ${res.preset[0]}mm · Tract ${res.preset[2]}% ▾`;
        $("tts-res").classList.add("show");
        drawMuscleTraces($("tts-trace-canvas"), res.traceCtrl, res.traceFrames, 0);
        if (head3d && res.poseBuf && res.poseCount > 0) {
          head3d.setFrame(res.poseScans[0] || 0, res.poseBuf.subarray(0, res.poseStride));
        }
        updateHud(res.traceCtrl.subarray(0, NCTRL), "READY");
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
        ttsState = { traceCtrl: null, traceFrames: 0, poseBuf: null, poseScans: null, poseCount: 0, poseStride: 0, durationS: j.duration_s, url };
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
  // MODE 2: PLAY LIVE (48 kHz Real-Time 3D Vocal Tract + Real 3D Glass Head)
  // ---------------------------------------------------------------------------
  let instCtx = null, instNode = null, instWasm = null, instSpecs = null, instIdx = null;
  let instRunning = false, instWhisper = false;
  let instPuckX = 0.5, instPuckY = 0.5, instPuckManual = false;
  let instLastWave = new Float32Array(512);
  let instCtrl = new Float32Array(NCTRL);
  let instRaf = null;
  let instFrameCount = 0;
  let activeTrick = null; // { name, t0, durMs, saved }

  const V12_INST_BASE = {
    Scan: 0, TongueDrive: 0, JawDrive: 0, MouthDrive: 0, PalateDrive: 0,
    FoldDrive: 1, ChestDrive: 0, Trajectory: 1, Cycle: 0, Inhale: 0, NeckContact: 1,
    StripDetail: 100, ConstrictionLoss: 100, FoldLayers: 2, CoverFlow: 100,
    FoldTaper: 4, BodyLoad: 48, AxialLoss: 22, ContactDamping: 55, JetWake: 100,
    JetLoad: 4.5, JetMouth: 14, JetGlottis: 18, IncisorJet: 18, WallSound: 0,
    WallLocality: 100, MotorUnits: 14, LarynxVariation: 0.9, SupportVariation: 1.1,
    Asymmetry: 0, FoldBulk: 102, ArticSpeed: 155, TractDamping: 15, FoldDamping: 0,
    JetClarity: 100, ReturnPhase: 36, GlottalChink: 0, PharynxWidth: 98, OralWidth: 102,
    NasalWidth: 100, PlosiveBurst: 100, NaturalVoice: 100, AnatRefine: 100, CavityAllom: 100,
    ThermalLoss: 40, NasalDamp: 70, OpenSmooth: 100, MucosalRound: 100, BaffledRad: 180,
    TissueContrast: 100, AirwayAllom: 100, SubglottalYield: 100, EffortDynamics: 65,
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
    instCtrl[13] = 0; // Larynx
    instCtrl[15] = ct; instCtrl[16] = 42;
    instCtrl[17] = instWhisper ? 5 : 92;
    instCtrl[18] = instWhisper ? 5 : 96;
    instCtrl[19] = instWhisper ? 85 : 0;
    instCtrl[20] = instWhisper ? Math.min(6.0, sup * 0.72) : sup;
    instCtrl[21] = instWhisper ? 24 : 10;
    instCtrl[22] = instWhisper ? 115 : 14;
    instCtrl[23] = 16; instCtrl[24] = 4;

    let stiffOut = stiff;
    let f0Out = f0;
    let lipRoundOut = lipRound;
    let extraChink = 0;

    if (activeTrick) {
      const elapsed = performance.now() - activeTrick.t0;
      const u = Math.min(1, Math.max(0, elapsed / activeTrick.durMs));
      const tr = activeTrick.name;
      if (tr === "yawn") {
        // Deep biomechanical yawn: wide jaw drop, lowered larynx, soft breathy sigh
        const bell = Math.sin(Math.PI * Math.pow(u, 0.82));
        instCtrl[0] = -6.0 * bell;
        instCtrl[1] = -9.5 * bell;
        instCtrl[4] = -7.0 * bell;
        instCtrl[6] = 3.0 + 15.5 * bell;   // deep jaw opening
        instCtrl[7] = 4.0 + 11.0 * bell;   // wide lip opening
        instCtrl[8] = -8.0 * bell;
        instCtrl[10] = 28.0 * bell;        // relaxed soft palate
        instCtrl[13] = -9.0 * bell;        // deep larynx drop
        f0Out = 185 - 88 * u;
        const rY = Math.max(0.45, Math.min(3.5, f0Out / baseF0));
        stiffOut = Math.max(48, Math.min(165, 76 * Math.pow(rY, 1.45)));
        instCtrl[15] = Math.max(5, Math.min(100, 24 + 38 * Math.log2(rY)));
        instCtrl[20] = 2.5 + 5.8 * Math.sin(Math.PI * Math.min(1, u * 1.08));
        instCtrl[22] = 18 + 68 * bell;
        extraChink = 18 * bell;
        lipRoundOut = instCtrl[8];
      } else if (tr === "yodel") {
        // Rapid Alpine chest <-> falsetto register jumps
        const segs = [
          { hz: 162, x: 0.78, y: 0.80, falsetto: 0 },
          { hz: 342, x: 0.22, y: 0.18, falsetto: 1 },
          { hz: 168, x: 0.78, y: 0.78, falsetto: 0 },
          { hz: 378, x: 0.75, y: 0.16, falsetto: 1 },
          { hz: 185, x: 0.78, y: 0.80, falsetto: 0 },
          { hz: 335, x: 0.24, y: 0.20, falsetto: 1 },
        ];
        const si = Math.min(segs.length - 1, Math.floor(u * segs.length));
        const sg = segs[si];
        instPuckX = sg.x; instPuckY = sg.y;
        f0Out = sg.hz;
        const rY = Math.max(0.45, Math.min(3.5, f0Out / baseF0));
        stiffOut = Math.max(52, Math.min(172, (sg.falsetto ? 88 : 76) * Math.pow(rY, 1.42)));
        instCtrl[15] = sg.falsetto ? 86 : 32;
        instCtrl[16] = sg.falsetto ? 16 : 56;
        instCtrl[13] = sg.falsetto ? 4.5 : -2.5;
        instCtrl[20] = sg.falsetto ? 7.6 : 9.4;
        extraChink = sg.falsetto ? 9 : 0;
      } else if (tr === "crack") {
        // Rising chest strain -> abrupt glottal break into 295 Hz airy falsetto
        const broken = u > 0.50 && u < 0.84;
        f0Out = broken ? (292 + 18 * Math.sin((u - 0.50) * 18)) : (152 + 54 * Math.min(u, 0.50) * 2.0);
        if (u >= 0.84) f0Out = 172 - 22 * ((u - 0.84) / 0.16);
        const rC = Math.max(0.45, Math.min(3.5, f0Out / baseF0));
        stiffOut = Math.max(52, Math.min(172, (broken ? 92 : 78) * Math.pow(rC, 1.45)));
        instCtrl[15] = broken ? 90 : (28 + 52 * Math.min(u, 0.50) * 2.0);
        instCtrl[16] = broken ? 14 : 62;
        instCtrl[20] = broken ? 7.2 : (7.0 + 4.2 * Math.min(u, 0.50) * 2.0);
        instCtrl[22] = broken ? 58 : 16;
        extraChink = broken ? 14 : 0;
      } else if (tr === "trill") {
        // Circular O-ring lip trill at ~24 Hz with melodic fifth sweep
        const env = Math.sin(Math.PI * u);
        const osc = Math.sin(2 * Math.PI * 24 * (elapsed / 1000));
        f0Out = 135 + 75 * env;
        const rT = Math.max(0.45, Math.min(3.5, f0Out / baseF0));
        stiffOut = Math.max(50, Math.min(165, 78 * Math.pow(rT, 1.45)));
        instCtrl[15] = Math.max(5, Math.min(100, 26 + 38 * Math.log2(rT)));
        instCtrl[6] = 2.0;
        instCtrl[8] = 68;
        instCtrl[9] = 10.5;
        instCtrl[7] = -2.0 + 7.5 * osc;
        instCtrl[20] = 8.4 + 2.2 * osc;
        instCtrl[21] = 35 + 25 * Math.max(0, osc);
        lipRoundOut = 68;
      }
      if (elapsed >= activeTrick.durMs) {
        const s = activeTrick.saved;
        instPuckX = s.x; instPuckY = s.y; instPuckManual = s.manual;
        activeTrick = null;
        if ($("inst-tricks")) {
          $("inst-tricks").querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        }
      }
    }

    return { stiff: stiffOut, foldMm, tractPct, f0: f0Out, lipRound: lipRoundOut, extraChink };
  }

  function applyInstrumentToWasm() {
    const p = computeInstrumentControls();
    const vName =
      instPuckY < 0.38 ? (instPuckX < 0.45 ? "/i/ ee" : "/u/ ooh") :
      instPuckY > 0.62 ? (instPuckX < 0.45 ? "/æ/ bat" : "/ɑ/ ah") : "/ə/ schwa";
    $("inst-state-lbl").textContent = `${vName} · LipRound ${Math.round(p.lipRound)} · ${hzToNote(p.f0)}`;
    if (activeTab === "instrument") updateHud(instCtrl, instRunning ? (instWhisper ? "WHISPER" : "LIVE 48 KHZ") : "PLAY MODE");
    if (!instWasm || !instIdx) return;
    const s = (k, v) => { const i = instIdx[k]; if (i !== undefined) instWasm.set(i, v); };
    s("TongueX", instCtrl[0]); s("TongueY", instCtrl[1]);
    s("TipX", instCtrl[2]); s("TipY", instCtrl[3]); s("RootX", instCtrl[4]);
    s("Jaw", instCtrl[6]); s("LipGap", instCtrl[7]);
    s("LipRound", instCtrl[8]); s("Protrude", instCtrl[9]); s("Velum", instCtrl[10]);
    s("Larynx", instCtrl[13]); s("GlottalChink", p.extraChink || 0);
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
        const resp = await fetch("live-sim.wasm.gz?v=141");
        if (!resp.ok) throw new Error(`HTTP ${resp.status} loading live-sim.wasm.gz`);
        let bytes = new Uint8Array(await resp.arrayBuffer());
        if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
          const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
          bytes = new Uint8Array(await new Response(stream).arrayBuffer());
        }
        const inst = await WebAssembly.instantiate(bytes, {});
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
      const sampleRate = instCtx.sampleRate;
      instNode = instCtx.createScriptProcessor(blockSize, 0, 1);
      instNode.onaudioprocess = (ev) => {
        const out = ev.outputBuffer.getChannelData(0);
        if (!instRunning || !instCtx || !instWasm) {
          out.fill(0);
          return;
        }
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
        const budget = (blockSize / sampleRate) * 1000;
        if (Math.random() < 0.25 && instRunning) {
          $("inst-cpu").textContent = `LIVE 48 kHz · ${dt.toFixed(1)} ms / ${budget.toFixed(1)} ms (${Math.round((dt / budget) * 100)}% CPU)`;
        }
      };
      instNode.connect(instCtx.destination);
      instRunning = true;
      $("inst-toggle").textContent = "Stop Audio";
      $("inst-toggle").disabled = false;
      renderInstrumentLoop();
    } catch (err) {
      $("inst-cpu").textContent = "Error: " + err.message;
      $("inst-toggle").disabled = false;
    }
  }

  function stopInstrument() {
    instRunning = false;
    activeTrick = null;
    if ($("inst-tricks")) {
      $("inst-tricks").querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    }
    cancelAnimationFrame(instRaf);
    if (instNode) { try { instNode.onaudioprocess = null; instNode.disconnect(); } catch (_) {} instNode = null; }
    if (instCtx) { try { instCtx.close(); } catch (_) {} instCtx = null; }
    $("inst-toggle").textContent = "Start Live 3D Audio";
    $("inst-cpu").textContent = "48 kHz live physics";
    if ($("hud-state")) $("hud-state").textContent = "PLAY MODE";
  }

  function renderInstrumentLoop() {
    if (!instRunning) return;
    instFrameCount++;
    // Update the real 3D Glass Head at ~20 Hz during live audio so Web Audio stays butter smooth!
    if (head3d && instWasm && activeTab === "instrument" && (instFrameCount % 3 === 0)) {
      head3d.setFrame(0, captureWasmFrame(instWasm));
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
    $("inst-whisper").textContent = instWhisper ? "Whisper: On" : "Whisper: Off";
    $("inst-whisper").classList.toggle("active", instWhisper);
    applyInstrumentToWasm();
  });

  if ($("inst-tricks")) {
    const TRICK_DUR = { yawn: 2400, yodel: 2200, crack: 2000, trill: 2000 };
    $("inst-tricks").querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const name = btn.dataset.trick;
        if (!instRunning) await startInstrument();
        if (!instRunning) return;
        $("inst-tricks").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
        activeTrick = {
          name,
          t0: performance.now(),
          durMs: TRICK_DUR[name] || 2000,
          saved: { x: instPuckX, y: instPuckY, manual: instPuckManual },
        };
        applyInstrumentToWasm();
      });
    });
  }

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
    $("inst-puck-lbl").textContent = "Auto";
    applyInstrumentToWasm();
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
  });
  $("inst-vel").addEventListener("input", () => { $("inst-vel-lbl").textContent = `${$("inst-vel").value}%`; applyInstrumentToWasm(); });
  $("inst-fold").addEventListener("input", () => { $("inst-fold-lbl").textContent = `${Number($("inst-fold").value).toFixed(1)} mm`; applyInstrumentToWasm(); });
  $("inst-tract").addEventListener("input", () => { $("inst-tract-lbl").textContent = `${$("inst-tract").value}%`; applyInstrumentToWasm(); });

  // ---------------------------------------------------------------------------
  // MODE 3: MORPH YOUR VOICE (In-Browser FastSolver WASM -> Real 3D Glass Head)
  // ---------------------------------------------------------------------------
  bindSlider("m-fold", "m-fold-val", (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} mm`);
  bindSlider("m-tract", "m-tract-val", (v) => `${v >= 0 ? "+" : ""}${v}%`);
  bindSlider("m-pitch", "m-pitch-val", (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} st`);

  let morphSourcePcm48k = null, morphSourceUrl = null;
  let morphResState = { traceCtrl: null, traceFrames: 0, poseBuf: null, poseScans: null, poseCount: 0, poseStride: 0, durationS: 0, url: null };
  let morphRaf = null;
  let lastMorphPoseIdx = -1;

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
    updateHud(ctrl, `${cur.toFixed(2)} s`);
    drawMuscleTraces($("morph-trace-canvas"), morphResState.traceCtrl, morphResState.traceFrames, frac);
    $("morph-vis-time").textContent = `${cur.toFixed(2)} / ${dur.toFixed(2)} s`;

    if (head3d && activeTab === "morph" && morphResState.poseBuf && morphResState.poseCount > 0) {
      const pidx = Math.min(morphResState.poseCount - 1, Math.floor(frac * morphResState.poseCount));
      if (pidx !== lastMorphPoseIdx) {
        lastMorphPoseIdx = pidx;
        const frame = morphResState.poseBuf.subarray(pidx * morphResState.poseStride, (pidx + 1) * morphResState.poseStride);
        head3d.setFrame(morphResState.poseScans[pidx] || 0, frame);
      }
    }
    if (!audio.paused && !audio.ended) morphRaf = requestAnimationFrame(syncMorphVisuals);
  }
  $("morph-audio").addEventListener("play", () => { lastMorphPoseIdx = -1; cancelAnimationFrame(morphRaf); syncMorphVisuals(); });
  $("morph-audio").addEventListener("seeked", () => { lastMorphPoseIdx = -1; syncMorphVisuals(); });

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
      morphResState = {
        traceCtrl: res.traceCtrl,
        traceFrames: res.traceFrames,
        poseBuf: res.poseBuf,
        poseScans: res.poseScans,
        poseCount: res.poseCount,
        poseStride: res.poseStride,
        durationS: res.durationS,
        url,
      };
      lastMorphPoseIdx = -1;
      $("morph-audio").src = url;
      $("morph-dl").href = url;
      $("morph-meta-txt").textContent = `${res.durationS.toFixed(2)}s · Inverse NN ${res.nnMs} ms + 3D physics ${res.renderS}s`;
      $("morph-anat-txt").textContent =
        `Detected: Fold ${res.detectedPreset[0]} mm, Tract ${res.detectedPreset[2]}% → Applied: Fold ${res.preset[0]} mm, Tract ${res.preset[2]}%${res.whisperMode ? " · Whisper" : ""}`;
      $("morph-vis-label").textContent = res.whisperMode ? "Pure Whisper ▾" : `Fold ${res.preset[0]}mm · Tract ${res.preset[2]}% ▾`;
      $("morph-res").classList.add("show");
      drawMuscleTraces($("morph-trace-canvas"), res.traceCtrl, res.traceFrames, 0);
      if (head3d && res.poseBuf && res.poseCount > 0) {
        head3d.setFrame(res.poseScans[0] || 0, res.poseBuf.subarray(0, res.poseStride));
      }
      updateHud(res.traceCtrl.subarray(0, NCTRL), "MORPHED");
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

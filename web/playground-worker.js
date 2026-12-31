/* Glassvoice 100% In-Browser WebAssembly Synthesis Worker
 * Runs SIMD Rust-WASM neural models (Duration56 284 KB + Pure 3D v33 Direct-384 7.00 MB
 * + Fast 3.2 MB v33 3.17 MB + FastInverseV6-TR 2.66 MB) + genuine Moving 3D v141 pure
 * first-principles physical synthesis (live-sim.wasm.gz: N=32 3D MRI FEM to 14 kHz,
 * Fujimura-Lindqvist wet mucosa, 4th-order Kolmogorov 16-24 kHz continuum, sequential
 * 2-stage Stevens stops) completely client-side with ZERO neural vocoder and ZERO post-EQ! */
"use strict";

const RATE = 48000;
const STEP = 480; // 10 ms (100 Hz)
const PRE = 42;   // 420 ms pre-roll matching native r_real_v12_v24_bin
const NDCT = 12;
const NCTRL = 26;
const NMODES = 6;
const CTRL_DIM = 66;

const PHONES_40 = [
  "sil",
  "aa", "ae", "ah", "ao", "aw", "ay", "b", "ch", "d", "dh",
  "eh", "er", "ey", "f", "g", "hh", "ih", "iy", "jh", "k",
  "l", "m", "n", "ng", "ow", "oy", "p", "r", "s", "sh",
  "t", "th", "uh", "uw", "v", "w", "y", "z", "zh",
];
const PH2ID_40 = Object.fromEntries(PHONES_40.map((p, i) => [p, i]));

// Native 56-Symbol Full-IPA Inventory (first 40 = exact PHONES_40 + 16 rich English IPA symbols)
const EXTRA_IPA_16 = [
  ["ə", "ah"],  // 40: true unstressed schwa (distinct from stressed /ʌ/)
  ["ɾ", "d"],   // 41: alveolar tap/flap (butter, water, ladder)
  ["ɒ", "aa"],  // 42: lot vowel (British/learner /ɒ/)
  ["ɜ", "er"],  // 43: central unrounded /ɜ/
  ["iː", "iy"], // 44: long tense /iː/
  ["uː", "uw"], // 45: long tense /uː/
  ["ɑː", "aa"], // 46: long /ɑː/
  ["ɔː", "ao"], // 47: long /ɔː/
  ["l̩", "l"],   // 48: syllabic /l̩/ (bottle, little)
  ["n̩", "n"],   // 49: syllabic /n̩/ (button)
  ["m̩", "m"],   // 50: syllabic /m̩/ (rhythm)
  ["ʔ", "t"],   // 51: glottal stop
  ["ɫ", "l"],   // 52: dark velarized /ɫ/
  ["o", "ow"],  // 53: monophthong /o/
  ["e", "ey"],  // 54: monophthong /e/
  ["a", "ae"],  // 55: low front /a/
];
const PHONES_56 = [...PHONES_40, ...EXTRA_IPA_16.map(([sym]) => sym)];
const PH2ID = Object.fromEntries(PHONES_56.map((p, i) => [p, i]));
const PH56_TO_40 = Object.fromEntries([
  ...PHONES_40.map((p, i) => [p, i]),
  ...EXTRA_IPA_16.map(([sym, parent]) => [sym, PH2ID_40[parent]]),
]);
const NPHONES = PHONES_56.length; // 56

const VOWELS = new Set([
  "aa", "ae", "ah", "ao", "aw", "ay", "eh", "er", "ey", "ih", "iy", "ow", "oy", "uh", "uw",
  "ə", "ɒ", "ɜ", "iː", "uː", "ɑː", "ɔː", "o", "e", "a",
]);
const NASALS = new Set(["m", "n", "ng", "n̩", "m̩"]);
const STOPS = new Set(["p", "b", "t", "d", "k", "g", "ch", "jh", "ɾ", "ʔ"]);
const FRICS = new Set(["f", "v", "th", "dh", "s", "z", "sh", "zh", "hh"]);
const VOICELESS = new Set(["p", "t", "k", "ch", "f", "th", "s", "sh", "hh", "ʔ"]);
const SIBILANTS = new Set(["s", "sh", "z", "zh", "ch", "jh"]);

const AM_SPK2ID = { ex01: 0, ex02: 1, ex03: 2, ex04: 3 };
const AM_STYLE2ID = { default: 0, happy: 1, sad: 2, confused: 3, whisper: 4 };

const SPEAKER_PRESETS = {
  jerry:       { label: "Jerry · Casual American Male",      am_spk: "ex01", preset: [14.5, 79.2, 83.3, 102.2, 13.7, 4.0] },
  talia:       { label: "Talia · Natural American Female",   am_spk: "ex02", preset: [12.4, 75.5, 83.2, 100.0, 19.5, 4.0] },
  thomas:      { label: "Thomas · Deep American Baritone",   am_spk: "ex03", preset: [15.2, 76.3, 85.7, 103.1, 12.0, 4.0] },
  elisabeth:   { label: "Elisabeth · Bright American Female",am_spk: "ex04", preset: [11.9, 78.5, 82.6,  99.2, 19.5, 4.0] },
  thomas_bass: { label: "Thomas Deep · Low American Bass",   am_spk: "ex03", preset: [17.8, 71.0, 90.0, 107.0, 12.5, 4.5] },
  talia_warm:  { label: "Talia Warm · Alto American Female", am_spk: "ex02", preset: [13.0, 74.0, 84.0, 100.8, 19.2, 4.0] },
};

const BIOMECH_KEYS = [
  "TongueX", "TongueY", "TipX", "TipY", "RootX", "Groove",
  "Jaw", "LipGap", "LipRound", "Protrude", "Velum",
  "LowerLift", "LowerTuck", "Larynx", "Epilarynx",
  "CT", "TA", "LCA", "IA", "PCA", "Support",
  "JetMouth", "JetGlottis", "IncisorJet", "FoldTaper", "GlottalChink",
];
const BIOMECH_LO = new Float32Array([
  -14, -16, -15, -12, -12, 0, -7, -22, -60, -4, 0, 0, 0, -10, 0,
    0,   0,   0,   0,   0, 0,  0,   0,   0, -6, 0,
]);
const BIOMECH_HI = new Float32Array([
   14,  16,  12,  17,  13, 8, 20,  18,  80, 13, 100, 12, 7, 10, 75,
  100, 100, 100, 100, 100, 14, 190, 160, 160, 10, 35,
]);
const BIOMECH_SPAN = BIOMECH_HI.map((hi, i) => hi - BIOMECH_LO[i]);

const SPK_LO = [9.0, 55.0, 80.0, 88.0, 2.0, 0.0];
const SPK_HI = [20.5, 140.0, 102.0, 118.0, 42.0, 16.0];

// 100% Pure First-Principles v141 3D Vocal-Tract Physics Baseline
// ZERO legacy post-EQ, ZERO studio booth, ZERO fake hiss/noise injectors!
const V12_BASE = {
  Scan: 0, TongueDrive: 0, JawDrive: 0, MouthDrive: 0, PalateDrive: 0,
  FoldDrive: 1, ChestDrive: 0, Trajectory: 1, Cycle: 0, Inhale: 0, NeckContact: 1,
  StripDetail: 100, ConstrictionLoss: 100, JetGlottis: 18, FoldSize: 18.6,
  FoldLayers: 2, CoverFlow: 100, FoldTaper: 4, BodyLoad: 48, AxialLoss: 22,
  ContactDamping: 75, JetWake: 100, JetLoad: 4.0, JetMouth: 18, WallSound: 0,
  WallLocality: 100, MotorUnits: 14, LarynxVariation: 0.9, SupportVariation: 1.1,
  Asymmetry: 0, IncisorJet: 25, FoldStiffness: 78, FoldBulk: 106, TractScale: 89,
  ArticSpeed: 185, TractDamping: 20, FoldDamping: 0, JetClarity: 100,
  ReturnPhase: 16, GlottalChink: 0, PharynxWidth: 98, OralWidth: 102, NasalWidth: 100,
  PlosiveBurst: 100, FormantDamping: 0, LowFormantDamp: 0, AcousticSpace: 0,
  NasalDamp: 70, ThermalLoss: 40, NaturalVoice: 100, AnatRefine: 100,
  Allometry: 100, OpenSmooth: 240, GlottalInert: 340,
  GlottalRecovery: 100, BaffledRad: 240, WallYield: 145, AirwayAllom: 100,
  LaminaAllom: 100, CoverShear: -15, WhisperAbduct: 100,
  FalseFolds: 12, ChestRad: 85, ChestLarynx: 60, MucosalRound: 135,
  EpiRecovery: 100, FoldZipper: 70, MucosaBand: 55, PiriformFossa: 65,
  BreathFlow: 50, PeriodReturn: 65, OrganicFolds: 28, VenaShimmer: 45, ChinkSync: 90,
  SubglottalYield: 120, TissueContrast: 100, VoicingAgility: 75, SqueezeFilm: 0,
  OpenGlottisDamp: 6, LarynxCavities: 45, SublingualCavity: 55, BuccalCavity: 25,
  SubglottalCoupling: 30, SinusMask: 70, TorsoBounce: 25, LocalStretch: 80,
  EffortDynamics: 100, CavityAllom: 100,
  // Explicitly zero all legacy post-EQ, booth, and synthetic hiss controls
  CardioidProx: 0, CloseMicProx: 0, PopSilk: 0, GlottalXover: 0, GlottalTexture: 0,
  FemaleBreath: 0, StudioBooth: 0, BoothTail: 0, BoothDiffuse: 0, SkullBaffle: 0,
  MicProximity: 0, TorsoBaffle: 0, HeadAllom: 0, PistonMix: 0, GlottalAir: 0,
  ModalBreath: 0, SlitViscRatio: 0, TractAreaAllom: 0, FemaleTract: 0,
  ConsonantBody: 0, LipDiffract: 0, MucosaThixotropy: 0,
};

// Precompute exact 12-DCT cosine basis over interior sections 1..29 (29 slices)
const DCT_BASIS = Array.from({ length: NDCT }, (_, m) => {
  const row = new Float64Array(29);
  for (let j = 0; j < 29; j++) {
    row[j] = Math.cos((Math.PI * m * (j + 0.5)) / 29.0);
  }
  return row;
});

// ---------------------------------------------------------------------------
// Stress-Preserving American English G2P (exact match to american_g2p.py)
// ---------------------------------------------------------------------------
const FB_DIGRAPHS = [
  ["tion", [["sh", 3], ["ah", 0], ["n", 3]]], ["sion", [["zh", 3], ["ah", 0], ["n", 3]]],
  ["igh", [["ay", 1]]], ["tch", [["ch", 3]]], ["dge", [["jh", 3]]], ["sch", [["s", 3], ["k", 3]]],
  ["ch", [["ch", 3]]], ["sh", [["sh", 3]]], ["th", [["th", 3]]], ["ph", [["f", 3]]], ["wh", [["w", 3]]],
  ["ng", [["ng", 3]]], ["ck", [["k", 3]]], ["qu", [["k", 3], ["w", 3]]], ["gh", []],
  ["ee", [["iy", 1]]], ["ea", [["iy", 1]]], ["oo", [["uw", 1]]], ["ou", [["aw", 1]]], ["ow", [["ow", 1]]],
  ["oi", [["oy", 1]]], ["oy", [["oy", 1]]], ["ai", [["ey", 1]]], ["ay", [["ey", 1]]], ["au", [["ao", 1]]],
  ["aw", [["ao", 1]]], ["ie", [["iy", 1]]], ["ei", [["ey", 1]]], ["er", [["er", 0]]], ["ir", [["er", 1]]],
  ["ur", [["er", 1]]], ["ar", [["aa", 1], ["r", 3]]], ["or", [["ao", 1], ["r", 3]]],
];
const FB_SINGLE = {
  a: [["ae", 1]], b: [["b", 3]], c: [["k", 3]], d: [["d", 3]], e: [["eh", 1]], f: [["f", 3]],
  g: [["g", 3]], h: [["hh", 3]], i: [["ih", 1]], j: [["jh", 3]], k: [["k", 3]], l: [["l", 3]],
  m: [["m", 3]], n: [["n", 3]], o: [["aa", 1]], p: [["p", 3]], q: [["k", 3]], r: [["r", 3]],
  s: [["s", 3]], t: [["t", 3]], u: [["ah", 1]], v: [["v", 3]], w: [["w", 3]], x: [["k", 3], ["s", 3]],
  y: [["y", 3]], z: [["z", 3]],
};

function parseCompactPron(str) {
  return str.split(" ").map((tok) => {
    const last = tok.charCodeAt(tok.length - 1);
    if (last >= 48 && last <= 50) {
      return [tok.slice(0, -1), last - 48];
    }
    return [tok, 3];
  });
}

function fallbackWordG2P(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return [];
  const out = [];
  let i = 0;
  while (i < w.length) {
    let hit = false;
    for (const [dg, seq] of FB_DIGRAPHS) {
      if (w.startsWith(dg, i)) {
        for (const p of seq) out.push(p);
        i += dg.length;
        hit = true;
        break;
      }
    }
    if (hit) continue;
    if (w[i] === "e" && i === w.length - 1 && out.length >= 2) {
      i += 1;
      continue;
    }
    const s = FB_SINGLE[w[i]];
    if (s) for (const p of s) out.push(p);
    i += 1;
  }
  return out.length ? out : [["ah", 0]];
}

function wordToPhonesStress(word, lex) {
  const w = word.toLowerCase().trim();
  if (lex[w]) return parseCompactPron(lex[w]);
  const w2 = w.replace(/^'+|'+$/g, "");
  if (lex[w2]) return parseCompactPron(lex[w2]);
  if (w2.endsWith("'s") && lex[w2.slice(0, -2)]) {
    const base = parseCompactPron(lex[w2.slice(0, -2)]);
    const lastPh = base[base.length - 1][0];
    base.push([VOICELESS.has(lastPh) ? "s" : "z", 3]);
    return base;
  }
  return fallbackWordG2P(w2);
}

// Native Lossless 56-Symbol Full-IPA & [ARPABET] Pronunciation Override Parser (exact match to v25)
const IPA_56_VOWELS = {
  "iː": "iː", "uː": "uː", "ɑː": "ɑː", "ɔː": "ɔː", "ɜː": "er", "ɜ˞": "er", "ɝ": "er", "ɚ": "er",
  "eɪ": "ey", "oʊ": "ow", "aɪ": "ay", "aʊ": "aw", "ɔɪ": "oy",
  "i": "iy", "ɪ": "ih", "ɛ": "eh", "æ": "ae", "ɑ": "aa", "ɒ": "ɒ",
  "ɔ": "ao", "ʊ": "uh", "u": "uw", "ʌ": "ah", "ə": "ə", "ɜ": "ɜ",
  "o": "o", "e": "e", "a": "a", "ɐ": "ə",
};
const IPA_56_CONS = {
  "tʃ": "ch", "dʒ": "jh", "t͡ʃ": "ch", "d͡ʒ": "jh",
  "l̩": "l̩", "n̩": "n̩", "m̩": "m̩",
  p: "p", b: "b", t: "t", d: "d", k: "k", g: "g", "ɡ": "g",
  f: "f", v: "v", "θ": "th", "ð": "dh", s: "s", z: "z",
  "ʃ": "sh", "ʒ": "zh", h: "hh", m: "m", n: "n", "ŋ": "ng",
  l: "l", "ɫ": "ɫ", "ɹ": "r", r: "r", w: "w", j: "y",
  "ɾ": "ɾ", "ʔ": "ʔ",
};
const IPA_UNITS_RE = new RegExp(
  [...Object.keys(IPA_56_VOWELS), ...Object.keys(IPA_56_CONS), "ˈ", "ˌ"]
    .sort((a, b) => b.length - a.length)
    .map((u) => u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|"),
  "g"
);

function parseInlineIPA(rawIpa) {
  let s = rawIpa.normalize("NFC")
    .replace(/l\u0329/g, "l̩").replace(/n\u0329/g, "n̩").replace(/m\u0329/g, "m̩")
    .replace(/ɜɹ/g, "ɝ").replace(/əɹ/g, "ɚ").replace(/aː/g, "ɑː").replace(/ɐɪ/g, "aɪ")
    .replace(/[.\s\u0361\u035c]/g, "");
  const units = s.match(IPA_UNITS_RE) || [];
  if (!units.length) return [];
  const out = [];
  let pending = null;
  let firstStressable = -1;
  let hasExplicitPrimary = false;
  for (const u of units) {
    if (u === "ˈ") { pending = 1; continue; }
    if (u === "ˌ") { pending = 2; continue; }
    if (IPA_56_VOWELS[u]) {
      const ph = IPA_56_VOWELS[u];
      const st = pending !== null ? pending : 0;
      if (st === 1) hasExplicitPrimary = true;
      if (firstStressable < 0 && ph !== "ə") firstStressable = out.length;
      out.push([ph, st]);
      pending = null;
    } else if (IPA_56_CONS[u]) {
      out.push([IPA_56_CONS[u], 3]);
    }
  }
  if (!hasExplicitPrimary && firstStressable >= 0) out[firstStressable][1] = 1;
  return out;
}

function arpaSeqTo56(seq) {
  return seq.map(([ph, st]) => (ph === "ah" && st === 0 ? ["ə", 0] : [ph, st]));
}

function parseInlineArpabet(rawArpa) {
  const parts = rawArpa.trim().toLowerCase().split(/[\s,]+/).filter(Boolean);
  const out = [];
  for (const tok of parts) {
    const m = tok.match(/^([a-z]+)([012])?$/);
    if (!m) continue;
    const ph = m[1];
    if (!(ph in PH2ID_40) || ph === "sil") continue;
    const st = m[2] !== undefined ? Number(m[2]) : (VOWELS.has(ph) ? 1 : 3);
    out.push(ph === "ah" && st === 0 ? ["ə", 0] : [ph, st]);
  }
  return out;
}

function shortUtteranceDurScale(nPhones) {
  // Smooth correction for DurationNet OOD over-lengthening on 1-2 word clips (P < 16).
  // Zero effect on normal sentences (P >= 16)!
  if (nPhones >= 16) return 1.0;
  if (nPhones <= 8) return 0.65;
  return 0.65 + 0.35 * ((nPhones - 8) / 8.0);
}

function textToAmericanTokens(text, lex) {
  const clean = text.replace(/\*+/g, "").trim().slice(0, 280);
  const toks = clean.match(/\/[^\/\n]+\/|\[[^\]\n]+\]|[A-Za-z']+|[.,!?;:—\-]/g) || [];
  const phones = [], stress = [], ws = [], we = [];
  for (const tok of toks) {
    if (".,!?;:—-".includes(tok)) {
      if (phones.length && phones[phones.length - 1] !== "sil") {
        phones.push("sil"); stress.push(3); ws.push(0); we.push(0);
      }
      continue;
    }
    let seq;
    if (tok.startsWith("/") && tok.endsWith("/") && tok.length > 2) {
      seq = parseInlineIPA(tok.slice(1, -1));
      if (!seq.length) continue;
    } else if (tok.startsWith("[") && tok.endsWith("]") && tok.length > 2) {
      seq = parseInlineArpabet(tok.slice(1, -1));
      if (!seq.length) continue;
    } else {
      seq = arpaSeqTo56(wordToPhonesStress(tok, lex));
    }
    for (let k = 0; k < seq.length; k++) {
      phones.push(seq[k][0]);
      stress.push(seq[k][1]);
      ws.push(k === 0 ? 1 : 0);
      we.push(k === seq.length - 1 ? 1 : 0);
    }
  }
  while (phones.length && phones[0] === "sil") { phones.shift(); stress.shift(); ws.shift(); we.shift(); }
  while (phones.length && phones[phones.length - 1] === "sil") { phones.pop(); stress.pop(); ws.pop(); we.pop(); }
  if (!phones.length) {
    return { phones: ["hh", "eh", "l", "ow"], stress: [3, 1, 3, 1], ws: [1, 0, 0, 0], we: [0, 0, 0, 1] };
  }
  return { phones, stress, ws, we };
}

function anatVec(preset) {
  const [fs_mm, st, ts, bk, rp, td] = preset;
  return [
    (fs_mm - 14.0) / 3.5,
    (st - 85.0) / 20.0,
    (ts - 84.0) / 5.0,
    (bk - 100.0) / 6.0,
    (rp - 16.0) / 5.0,
    (td - 5.0) / 2.5,
  ];
}

function encodeDurationFeatures(phones, stress, ws, we, spkIdx, styleIdx) {
  const P = phones.length;
  const D = NPHONES + 4 + 6 + 4 + 5; // 75 (Native 56-IPA)
  const X = new Float32Array(P * D);
  const logP = Math.log1p(P) / 4.0;
  for (let k = 0; k < P; k++) {
    const b = k * D;
    X[b + (PH2ID[phones[k]] || 0)] = 1.0;
    const st = Math.min(3, Math.max(0, stress[k]));
    X[b + NPHONES + st] = 1.0;
    const o = NPHONES + 4;
    X[b + o + 0] = ws[k];
    X[b + o + 1] = we[k];
    X[b + o + 2] = (k + 0.5) / Math.max(1, P);
    X[b + o + 3] = Math.exp(-k / 2.5);
    X[b + o + 4] = Math.exp((k - P + 1) / 2.5);
    X[b + o + 5] = logP;
    if (spkIdx >= 0 && spkIdx < 4) X[b + o + 6 + spkIdx] = 1.0;
    if (styleIdx >= 0 && styleIdx < 5) X[b + o + 10 + styleIdx] = 1.0;
  }
  return X;
}

function encodeAmerican100Hz(phones, stress, ws, we, ds, spkIdx, preset, styleIdx, padFrames = 20) {
  const P = phones.length;
  const end = new Float64Array(P);
  const start = new Float64Array(P);
  let acc = 0;
  for (let k = 0; k < P; k++) {
    start[k] = acc;
    acc += ds[k];
    end[k] = acc;
  }
  const totalS = acc;
  let speechFrames = Math.round(totalS * 100.0);
  if (speechFrames % 2 === 1) speechFrames += 1;
  const T10 = speechFrames + 2 * padFrames;
  const D = 3 * NPHONES + 4 + 10 + 4 + 6 + 5 + 1; // 198 (Native 56-IPA)
  const X = new Float32Array(T10 * D);
  const allowVel = new Float32Array(T10);
  const isSil = new Float32Array(T10);
  const pids = phones.map((p) => PH2ID[p] || 0);
  const av = anatVec(preset);

  for (let i = 0; i < T10; i++) {
    const t = i * 0.01 + 0.005 - padFrames * 0.01;
    const inSp = t >= 0.0 && t < totalS;
    let curId = 0, prevId = 0, nextId = 0, st = 3;
    let phase = 0, tSince = 1, tUntil = 1, ldur = 0, wsv = 0, wev = 0, uv = 0, obs = 0, actF = 0;

    if (!inSp) {
      nextId = t < 0.0 ? pids[0] : 0;
      isSil[i] = 1.0;
    } else {
      // searchsorted side="right"
      let lo = 0, hi = P;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (end[mid] <= t) lo = mid + 1;
        else hi = mid;
      }
      const j = Math.min(P - 1, lo);
      const ph = phones[j];
      curId = pids[j];
      prevId = j > 0 ? pids[j - 1] : 0;
      nextId = j + 1 < P ? pids[j + 1] : 0;
      st = Math.min(3, Math.max(0, stress[j]));
      const durJ = Math.max(0.015, ds[j]);
      const el = Math.max(0.0, t - start[j]);
      const rem = Math.max(0.0, end[j] - t);
      phase = Math.max(0.0, Math.min(1.0, el / durJ));
      tSince = Math.max(0.0, Math.min(1.0, el / 0.10));
      tUntil = Math.max(0.0, Math.min(1.0, rem / 0.10));
      ldur = Math.max(-2.0, Math.min(2.0, Math.log(durJ / 0.08)));
      wsv = ws[j];
      wev = we[j];
      uv = VOICELESS.has(ph) ? 1.0 : 0.0;
      obs = STOPS.has(ph) || FRICS.has(ph) ? 1.0 : 0.0;
      if (ph === "sil") {
        isSil[i] = 1.0;
      } else {
        actF = 1.0;
        const prevPh = j > 0 ? phones[j - 1] : "sil";
        const nextPh = j + 1 < P ? phones[j + 1] : "sil";
        if (NASALS.has(ph) || NASALS.has(prevPh) || NASALS.has(nextPh)) {
          allowVel[i] = 1.0;
        }
      }
    }

    const b = i * D;
    X[b + curId] = 1.0;
    X[b + NPHONES + prevId] = 1.0;
    X[b + 2 * NPHONES + nextId] = 1.0;
    let o = 3 * NPHONES;
    X[b + o + st] = 1.0;
    o += 4;
    X[b + o + 0] = phase;
    X[b + o + 1] = Math.sin(Math.PI * phase);
    X[b + o + 2] = tSince;
    X[b + o + 3] = tUntil;
    X[b + o + 4] = ldur;
    X[b + o + 5] = wsv;
    X[b + o + 6] = wev;
    X[b + o + 7] = Math.max(-0.2, Math.min(1.2, t / Math.max(0.1, totalS)));
    X[b + o + 8] = uv;
    X[b + o + 9] = obs;
    o += 10;
    if (spkIdx >= 0 && spkIdx < 4) X[b + o + spkIdx] = 1.0;
    o += 4;
    for (let k = 0; k < 6; k++) X[b + o + k] = av[k];
    o += 6;
    if (styleIdx >= 0 && styleIdx < 5) X[b + o + styleIdx] = 1.0;
    o += 5;
    X[b + o] = actF;
  }

  return { X, T10, allowVel, isSil };
}

// 40-phone (150-D) projection for optional v23c Studio physics-residual sharpener compatibility
function projectX56To40(X56, T10) {
  const D56 = 198, D40 = 150;
  const X40 = new Float32Array(T10 * D40);
  const extraParents = EXTRA_IPA_16.map(([, parent]) => PH2ID_40[parent]);
  for (let i = 0; i < T10; i++) {
    const b56 = i * D56, b40 = i * D40;
    for (let slot = 0; slot < 3; slot++) {
      const s56 = b56 + slot * 56, s40 = b40 + slot * 40;
      for (let p = 0; p < 40; p++) X40[s40 + p] = X56[s56 + p];
      for (let k = 0; k < 16; k++) {
        const v = X56[s56 + 40 + k];
        if (v !== 0) X40[s40 + extraParents[k]] += v;
      }
    }
    // Tail 30 features (stress 4 + pos 10 + spk 4 + anat 6 + style 5 + act 1) copy verbatim
    for (let k = 0; k < 30; k++) X40[b40 + 120 + k] = X56[b56 + 168 + k];
  }
  return X40;
}

const sigmoid = (x) => 1.0 / (1.0 + Math.exp(-x));
const clamp = (x, lo, hi) => (x < lo ? lo : x > hi ? hi : x);

function decodeController(raw, T, allowVel, isSil) {
  // Clean v16 biomechanical decoder: NO destructive mid-sentence sil clamping!
  // Preserves coarticulation & word-initial stops/fricatives across inter-word pauses.
  const ctrl = new Float32Array(T * NCTRL);
  const scans = new Int32Array(T);
  const modes = new Float32Array(T * NMODES);
  const dct = new Float32Array(T * NDCT);

  for (let t = 0; t < T; t++) {
    const rb = t * CTRL_DIM;
    const cb = t * NCTRL;
    for (let k = 0; k < NCTRL; k++) {
      ctrl[cb + k] = sigmoid(raw[rb + k]) * BIOMECH_SPAN[k] + BIOMECH_LO[k];
    }
    const mb = t * NMODES;
    for (let k = 0; k < NMODES; k++) {
      modes[mb + k] = Math.tanh(raw[rb + NCTRL + 22 + k]) * 80.0;
    }
    const db = t * NDCT;
    for (let k = 0; k < NDCT; k++) {
      dct[db + k] = Math.tanh(raw[rb + NCTRL + 22 + NMODES + k]) * 0.60;
    }
  }

  // 3-tap smoothed scan logits -> argmax
  for (let t = 0; t < T; t++) {
    let bestS = 0, bestV = -1e9;
    for (let s = 0; s < 22; s++) {
      let v = raw[t * CTRL_DIM + NCTRL + s];
      if (t > 0 && t < T - 1) {
        v = 0.20 * raw[(t - 1) * CTRL_DIM + NCTRL + s] + 0.60 * v + 0.20 * raw[(t + 1) * CTRL_DIM + NCTRL + s];
      }
      if (v > bestV) { bestV = v; bestS = s; }
    }
    scans[t] = bestS;
  }

  // 3-tap DCT smoothing
  if (T > 2) {
    const dctCopy = new Float32Array(dct);
    for (let t = 1; t < T - 1; t++) {
      for (let k = 0; k < NDCT; k++) {
        dct[t * NDCT + k] = 0.15 * dctCopy[(t - 1) * NDCT + k] + 0.70 * dctCopy[t * NDCT + k] + 0.15 * dctCopy[(t + 1) * NDCT + k];
      }
    }
  }

  // Soft outer silence-pad lung-support fade (only extreme 12-frame outer pads)
  const padFade = 12;
  if (T > 2 * padFade) {
    for (let t = 0; t < padFade; t++) {
      ctrl[t * NCTRL + 20] *= t / (padFade - 1);
      ctrl[(T - 1 - t) * NCTRL + 20] *= t / (padFade - 1);
    }
  }
  return { ctrl, scans, modes, dct };
}

function decodeInverse(raw, spk01, rmsDb, T) {
  const ctrl = new Float32Array(T * NCTRL);
  const scans = new Int32Array(T);
  const modes = new Float32Array(T * NMODES);
  const dct = new Float32Array(T * NDCT);

  let maxRms = -65.0;
  for (let t = 0; t < T; t++) if (rmsDb[t] > maxRms) maxRms = rmsDb[t];
  const silThresh = maxRms - 36.0;

  for (let t = 0; t < T; t++) {
    const rb = t * CTRL_DIM;
    const cb = t * NCTRL;
    for (let k = 0; k < NCTRL; k++) {
      ctrl[cb + k] = sigmoid(raw[rb + k]) * BIOMECH_SPAN[k] + BIOMECH_LO[k];
    }
    let bestS = 0, bestV = -1e9;
    for (let s = 0; s < 22; s++) {
      let v = raw[rb + NCTRL + s];
      if (t > 0 && t < T - 1) {
        v = 0.25 * raw[(t - 1) * CTRL_DIM + NCTRL + s] + 0.50 * v + 0.25 * raw[(t + 1) * CTRL_DIM + NCTRL + s];
      }
      if (v > bestV) { bestV = v; bestS = s; }
    }
    scans[t] = bestS;
    const mb = t * NMODES;
    for (let k = 0; k < NMODES; k++) {
      modes[mb + k] = clamp(Math.tanh(raw[rb + NCTRL + 22 + k]) * 0.80, -0.85, 0.85) * 100.0;
    }
    const db = t * NDCT;
    for (let k = 0; k < NDCT; k++) {
      dct[db + k] = clamp(Math.tanh(raw[rb + NCTRL + 22 + NMODES + k]) * 0.60, -0.65, 0.65);
    }
  }
  if (T > 2) {
    const dctCopy = new Float32Array(dct);
    for (let t = 1; t < T - 1; t++) {
      for (let k = 0; k < NDCT; k++) {
        dct[t * NDCT + k] = 0.20 * dctCopy[(t - 1) * NDCT + k] + 0.60 * dctCopy[t * NDCT + k] + 0.20 * dctCopy[(t + 1) * NDCT + k];
      }
    }
  }
  for (let t = 0; t < T; t++) {
    if (rmsDb[t] < silThresh) {
      const cb = t * NCTRL;
      ctrl[cb + 20] = 0; ctrl[cb + 21] = 0; ctrl[cb + 22] = 0; ctrl[cb + 23] = 0; ctrl[cb + 25] = 0;
      for (let k = 0; k < NMODES; k++) modes[t * NMODES + k] = 0;
      for (let k = 0; k < NDCT; k++) dct[t * NDCT + k] = 0;
    }
  }
  const preset = SPK_LO.map((lo, i) => clamp(spk01[i], 0, 1) * (SPK_HI[i] - lo) + lo);
  return { ctrl, scans, modes, dct, preset };
}

function applyAnatomyAndWhisper(ctrl, T, preset, foldDelta = 0, tractDelta = 0, pitchSt = 0, whisperMode = false) {
  const c = new Float32Array(ctrl);
  let [fsMm, stiff, tsPct, bulk, rp, td] = preset;
  fsMm = clamp(fsMm + foldDelta, 9.0, 24.0);
  tsPct = clamp(tsPct + tractDelta, 68.0, 115.0);
  if (Math.abs(pitchSt) > 0.01) {
    stiff = clamp(stiff * Math.pow(2.0, pitchSt / 18.0), 52.0, 155.0);
    for (let t = 0; t < T; t++) {
      c[t * NCTRL + 15] = clamp(c[t * NCTRL + 15] + pitchSt * 3.8, 0.0, 100.0);
    }
  }
  let extraBase = null;
  if (whisperMode) {
    // Exact match to v25 PhysForwardV2 open-glottis physical whisper regime (WHISPER_EXTRA_BASE)
    extraBase = {
      FoldDrive: 0.0, FoldGap: 0.62, RearGap: 0.88, FoldDamping: 100.0,
      FoldStiffness: 140.0, JetClarity: 185.0,
    };
    for (let t = 0; t < T; t++) {
      const cb = t * NCTRL;
      const active = c[cb + 20] > 0.35;
      c[cb + 17] = Math.min(c[cb + 17], 8.0);   // LCA open
      c[cb + 18] = Math.min(c[cb + 18], 8.0);   // IA open
      c[cb + 19] = Math.max(c[cb + 19], 82.0);  // PCA abducted
      c[cb + 20] = clamp(c[cb + 20] * 0.78, 0.0, 7.5);
      if (active) {
        c[cb + 22] = clamp(Math.max(c[cb + 22], 78.0), 0.0, 145.0);
        c[cb + 25] = clamp(Math.max(c[cb + 25], 28.0), 0.0, 35.0);
      } else {
        c[cb + 25] = 0.0;
      }
    }
  }
  return { ctrl: c, preset: [fsMm, stiff, tsPct, bulk, rp, td], extraBase };
}

function encodeWav16(pcm, normalizeRms = 0.085) {
  const n = pcm.length;
  const bl = RATE / 100; // 480
  const nBl = Math.floor(n / bl);
  let lv = 1.0;
  if (nBl > 0) {
    const pw = new Float64Array(nBl);
    let mx = 0;
    for (let b = 0; b < nBl; b++) {
      let s = 0;
      const o = b * bl;
      for (let i = 0; i < bl; i++) s += pcm[o + i] * pcm[o + i];
      pw[b] = s / bl;
      if (pw[b] > mx) mx = pw[b];
    }
    if (mx > 1e-12) {
      let sum = 0, cnt = 0;
      const thr = mx * 0.001;
      for (let b = 0; b < nBl; b++) if (pw[b] > thr) { sum += pw[b]; cnt++; }
      lv = Math.sqrt(sum / Math.max(1, cnt));
    }
  }
  let pk = 1e-9;
  for (let i = 0; i < n; i++) {
    const a = Math.abs(pcm[i]);
    if (a > pk) pk = a;
  }
  const gn = Math.min(0.88 / pk, normalizeRms / Math.max(lv, 1e-9));

  const buf = new ArrayBuffer(44 + n * 2);
  const dv = new DataView(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(off + i, s.charCodeAt(i)); };
  writeStr(0, "RIFF");
  dv.setUint32(4, 36 + n * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true);
  dv.setUint32(24, RATE, true);
  dv.setUint32(28, RATE * 2, true);
  dv.setUint16(32, 2, true);
  dv.setUint16(34, 16, true);
  writeStr(36, "data");
  dv.setUint32(40, n * 2, true);
  let off = 44;
  for (let i = 0; i < n; i++) {
    const v = Math.max(-32768, Math.min(32767, Math.round(pcm[i] * gn * 32767)));
    dv.setInt16(off, v, true);
    off += 2;
  }
  return buf;
}

// ---------------------------------------------------------------------------
// Lazy Asset & WASM Instance Manager
// ---------------------------------------------------------------------------
let simWasm = null;
let simSpecs = null;
let simSpecIdx = null;
let simBiomechIdxs = null;
let simScanIdx = -1;
let simModeIdxs = null;

let nnWasm = null;
let durLoaded = false;
let motorLoaded = false;
let divaLoaded = false;
let divaInvLoaded = false;
let invLoaded = false;
let refineLoaded = false;
let cmuLex = null;

async function fetchBytes(url, label) {
  postMessage({ type: "status", text: `Loading ${label}…` });
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status} fetching ${url}`);
  return new Uint8Array(await r.arrayBuffer());
}

async function fetchWasmMaybeGzip(url, label) {
  const raw = await fetchBytes(url, label);
  if (raw.length >= 2 && raw[0] === 0x1f && raw[1] === 0x8b) {
    postMessage({ type: "status", text: `Decompressing ${label}…` });
    const ds = new DecompressionStream("gzip");
    const stream = new Blob([raw]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  return raw;
}

async function ensureSim() {
  if (simWasm) return;
  const bytes = await fetchWasmMaybeGzip("live-sim.wasm.gz?v=141", "Moving 3D v141 physics WASM");
  const inst = await WebAssembly.instantiate(bytes, {});
  simWasm = inst.instance.exports;
  const ptr = simWasm.schema();
  const len = simWasm.schema_len();
  const jsonStr = new TextDecoder().decode(new Uint8Array(simWasm.memory.buffer, ptr, len));
  simSpecs = JSON.parse(jsonStr);
  simSpecIdx = Object.fromEntries(simSpecs.map((s, i) => [s.key, i]));
  simBiomechIdxs = BIOMECH_KEYS.map((k) => simSpecIdx[k]);
  simScanIdx = simSpecIdx["Scan"];
  simModeIdxs = [1, 2, 3, 4, 5, 6].map((k) => simSpecIdx[`TractMode${k}`]);
}

async function ensureNNCore() {
  if (nnWasm) return;
  const bytes = await fetchBytes("wasm-models/chimera-nn.wasm?v=5", "SIMD neural WASM engine");
  const inst = await WebAssembly.instantiate(bytes, {});
  nnWasm = inst.instance.exports;
}

async function loadModelIntoNN(url, label, loaderFn) {
  await ensureNNCore();
  const bytes = await fetchBytes(url, label);
  const ptr = nnWasm.alloc_bytes(bytes.length);
  new Uint8Array(nnWasm.memory.buffer, ptr, bytes.length).set(bytes);
  const ok = loaderFn(bytes.length);
  if (!ok) throw new Error(`Failed to parse ${label}`);
}

async function ensureTTSModels() {
  await ensureSim();
  await ensureNNCore();
  if (!cmuLex) {
    postMessage({ type: "status", text: "Loading American English lexicon…" });
    const r = await fetch("wasm-models/cmudict-us.json?v=2");
    if (!r.ok) throw new Error(`HTTP ${r.status} loading cmudict-us.json`);
    cmuLex = await r.json();
  }
  if (!durLoaded) {
    await loadModelIntoNN("wasm-models/v14_duration_int8.bin?v=25", "American Duration v25 56-IPA NN (284 KB)", nnWasm.load_duration);
    durLoaded = true;
  }
  if (!motorLoaded) {
    await loadModelIntoNN("wasm-models/v14_american_int8.bin?v=33", "Fast 3.2 MB v33 56-IPA Motor NN (3.17 MB · 3.89 UTMOS · 11.65% PB)", nnWasm.load_motor);
    motorLoaded = true;
  }
}

async function ensureInverseModel() {
  await ensureSim();
  await ensureNNCore();
  if (!invLoaded) {
    await loadModelIntoNN("wasm-models/fastsolver_int8.bin?v=19", "FastInverseV6-TR Conformer (2.66 MB)", nnWasm.load_inverse);
    invLoaded = true;
  }
}

async function ensureDivaModels() {
  await ensureTTSModels();
  if (!divaLoaded) {
    // v33 Direct-384 (7.00 MB single-stage Real-Rust v48 GRPO, 3.81 UTMOS / 7.51% nw-WER / 2.91% CER / 27.9% wh-WER / 11.81% lv60 PhonBench / 80.9% Overrides!)
    await loadModelIntoNN("wasm-models/diva_hd_int8.bin?v=33", "Pure 3D v33 Direct-384 Conformer (7.00 MB)", nnWasm.load_diva);
    divaLoaded = true;
    divaInvLoaded = true;
  }
}

async function ensureStudioModels() {
  await ensureDivaModels();
  if (!refineLoaded) {
    await loadModelIntoNN("wasm-models/phys_refine_int8.bin?v=23c", "Studio Physics-Residual Sharpener v23c (4.5 MB)", nnWasm.load_refine);
    refineLoaded = true;
  }
}

const STRIPS_LEN = 3 + 11 * 32; // exact match to Simulation.frame() in src/lab/simulation.ts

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

function renderV26InWasm(preset, ctrl, scans, modes, dct, T, extraBase, whisperMode, refineX = null) {
  // 1. Set all default + V12_BASE + speaker preset parameters before start()
  for (let i = 0; i < simSpecs.length; i++) {
    simWasm.set(i, simSpecs[i].default);
  }
  for (const [k, v] of Object.entries(V12_BASE)) {
    const idx = simSpecIdx[k];
    if (idx !== undefined) simWasm.set(idx, v);
  }
  const [fsMm, stiff, tsPct, bulk, rp, td] = preset;
  simWasm.set(simSpecIdx["FoldSize"], fsMm);
  simWasm.set(simSpecIdx["FoldStiffness"], stiff);
  simWasm.set(simSpecIdx["TractScale"], tsPct);
  simWasm.set(simSpecIdx["FoldBulk"], bulk);
  // v141 pure first-principles 3D MRI FEM physics (N=32 to 14 kHz, wet mucosa, 4th-order Kolmogorov 16-24 kHz continuum, sequential Stevens stops — ZERO post-EQ, ZERO fake hiss)
  simWasm.set(simSpecIdx["ReturnPhase"], clamp(rp * 1.75 + 54.0, 10.0, 260.0));
  simWasm.set(simSpecIdx["TractDamping"], Math.max(td, 20.0));
  if (extraBase) {
    for (const [k, v] of Object.entries(extraBase)) {
      const idx = simSpecIdx[k];
      if (idx !== undefined) simWasm.set(idx, v);
    }
  }

  const applyFrame = (t) => {
    const cb = t * NCTRL;
    for (let k = 0; k < NCTRL; k++) {
      let v = ctrl[cb + k];
      if (k === 25 && !whisperMode) v = clamp(v + 5.0, 0.0, 35.0);
      simWasm.set(simBiomechIdxs[k], v);
    }
    simWasm.set(simScanIdx, scans[t]);
    const mb = t * NMODES;
    for (let k = 0; k < NMODES; k++) simWasm.set(simModeIdxs[k], modes[mb + k]);
  };
  const applyDct = (t) => {
    const db = t * NDCT;
    for (let j = 0; j < 29; j++) {
      let sum = 0.0;
      for (let m = 0; m < NDCT; m++) sum += dct[db + m] * DCT_BASIS[m][j];
      simWasm.fit_section(j + 1, clamp(sum, -0.90, 0.90));
    }
  };

  // Start Moving 3D v26 (model 2 = Solver::Spatial, preview = true)
  applyFrame(0);
  simWasm.start(RATE, 2, true);

  const outPcm = new Float32Array(T * STEP);
  const traceFrames = Math.ceil(T / 2); // 50 Hz muscle trace
  const traceCtrl = new Float32Array(traceFrames * NCTRL);
  const traceScans = new Uint8Array(traceFrames);

  // Full 3D anatomical pose frames at 25 Hz (every 4th 10 ms step) for real Three.js HeadModel!
  const poseStep = 4;
  const poseCount = Math.ceil(T / poseStep);
  let poseStride = 0;
  let poseBuf = null;
  const poseScans = new Uint8Array(poseCount);

  const totalRows = T + PRE;
  let lastPct = -1;
  for (let r = 0; r < totalRows; r++) {
    const t = r < PRE ? 0 : r - PRE;
    applyFrame(t);
    applyDct(t);
    const outPtr = simWasm.render(STEP);
    if (r >= PRE) {
      const slice = new Float32Array(simWasm.memory.buffer, outPtr, STEP);
      outPcm.set(slice, t * STEP);
      if ((t & 1) === 0) {
        const tf = t >> 1;
        traceCtrl.set(ctrl.subarray(t * NCTRL, (t + 1) * NCTRL), tf * NCTRL);
        traceScans[tf] = scans[t];
      }
      if ((t % poseStep) === 0) {
        const pf = (t / poseStep) | 0;
        const fr = captureWasmFrame(simWasm);
        if (!poseBuf) {
          poseStride = fr.length;
          poseBuf = new Float32Array(poseCount * poseStride);
        }
        poseBuf.set(fr, pf * poseStride);
        poseScans[pf] = scans[t];
      }
    }
    const pct = Math.floor(((r + 1) / totalRows) * 100);
    if (pct >= lastPct + 8 || r === totalRows - 1) {
      lastPct = pct;
      postMessage({ type: "progress", pct, stage: "Simulating 3D vocal-tract physics…" });
    }
  }

  let finalPcm = outPcm;
  let refineMs = 0;
  if (refineX && refineLoaded && nnWasm && nnWasm.run_refine_pcm48) {
    postMessage({ type: "progress", pct: 95, stage: "Applying 4.5 MB Studio physics-residual sharpener (WASM SIMD)…" });
    const tRef = performance.now();
    const nPcm = outPcm.length;
    const inPtr = nnWasm.alloc_input(nPcm + refineX.length);
    const view = new Float32Array(nnWasm.memory.buffer, inPtr, nPcm + refineX.length);
    view.set(outPcm, 0);
    view.set(refineX, nPcm);
    const nOut = nnWasm.run_refine_pcm48(nPcm, T, 7.5);
    if (nOut > 0) {
      finalPcm = new Float32Array(new Float32Array(nnWasm.memory.buffer, nnWasm.out_ptr(), nOut));
    }
    refineMs = performance.now() - tRef;
  }

  const wavBuf = encodeWav16(finalPcm, whisperMode ? 0.068 : 0.085);
  return {
    wavBuf,
    durationS: finalPcm.length / RATE,
    refineMs: Math.round(refineMs),
    traceCtrl,
    traceScans,
    traceFrames,
    poseBuf: poseBuf || new Float32Array(0),
    poseScans,
    poseCount,
    poseStride,
  };
}

// ---------------------------------------------------------------------------
// Message Router
// ---------------------------------------------------------------------------
self.onmessage = async (ev) => {
  const msg = ev.data || {};
  const id = msg.id || 0;
  try {
    if (msg.cmd === "idlePose") {
      await ensureSim();
      for (let i = 0; i < simSpecs.length; i++) simWasm.set(i, simSpecs[i].default);
      for (const [k, v] of Object.entries(V12_BASE)) {
        const idx = simSpecIdx[k];
        if (idx !== undefined) simWasm.set(idx, v);
      }
      simWasm.set(simSpecIdx["Scan"], 0);
      simWasm.set(simSpecIdx["Jaw"], 2.0);
      simWasm.set(simSpecIdx["Support"], 0.0);
      simWasm.start(RATE, 2, true);
      simWasm.render(STEP);
      const frame = captureWasmFrame(simWasm);
      postMessage({ type: "result", id, cmd: "idlePose", scan: 0, frame }, [frame.buffer]);
      return;
    }

    if (msg.cmd === "preload") {
      await ensureDivaModels();
      postMessage({ type: "ready", id, ttsReady: true, invReady: divaInvLoaded, refineReady: refineLoaded });
      return;
    }

    if (msg.cmd === "tts") {
      const tAll = performance.now();
      const quality = msg.quality === "fast" ? "fast" : (msg.quality === "studio" ? "studio" : "hd");
      if (quality === "studio") await ensureStudioModels();
      else if (quality === "hd") await ensureDivaModels();
      else await ensureTTSModels();
      const text = String(msg.text || "").trim();
      if (!text) throw new Error("Please enter some English text.");

      const spkKey = msg.speaker || "jerry";
      const spkInfo = SPEAKER_PRESETS[spkKey] || SPEAKER_PRESETS.jerry;
      const style = String(msg.style || "default").toLowerCase();
      const whisperMode = style === "whisper" || Boolean(msg.whisperMode);
      const falseFolds = style === "growl" ? 84.0 : (style === "throat" ? 58.0 : 0.0);
      const rate = clamp(Number(msg.rate || 1.0), 0.72, 1.38);
      const foldDelta = Number(msg.foldDelta || 0);
      const tractDelta = Number(msg.tractDelta || 0);
      const pitchSt = Number(msg.pitchSt || 0);

      const { phones, stress, ws, we } = textToAmericanTokens(text, cmuLex);
      const spkIdx = AM_SPK2ID[spkInfo.am_spk] ?? 0;
      // v25 natively trained styleIdx=4 for open-glottis physical whisper!
      const styleIdx = whisperMode ? 4 : (falseFolds > 0 ? 0 : (AM_STYLE2ID[style] ?? 0));

      postMessage({
        type: "progress",
        pct: 5,
        stage: quality === "studio"
          ? "Running Pure 3D v141 (7.0 MB) + Studio v23c (3D Physics v141 + 4.5 MB Sharpener)…"
          : (quality === "hd"
            ? "Running Pure 3D Physics v141 (7.0 MB · N=32 3D MRI FEM · Zero Vocoder · Zero Post-EQ · WASM SIMD)…"
            : "Running Fast 3.2 MB + Pure 3D Physics v141 (Zero Post-EQ · WASM SIMD)…"),
      });
      const tNN = performance.now();

      // 1. Duration NN (with smooth short-utterance pacing correction for 1-2 word clips)
      const xd = encodeDurationFeatures(phones, stress, ws, we, spkIdx, styleIdx);
      const xdPtr = nnWasm.alloc_input(xd.length);
      new Float32Array(nnWasm.memory.buffer, xdPtr, xd.length).set(xd);
      const nDur = nnWasm.run_duration(phones.length);
      const logDur = new Float32Array(nnWasm.memory.buffer, nnWasm.out_ptr(), nDur);
      const shortScale = shortUtteranceDurScale(phones.length);
      const ds = new Float64Array(phones.length);
      for (let k = 0; k < phones.length; k++) {
        let d = (Math.exp(logDur[k]) * shortScale) / rate;
        const ph = phones[k];
        if (ph === "sil") d = clamp(d, 0.08 / rate, 0.28 / rate);
        else d = clamp(d, 0.024 / rate, 0.50 / rate);
        ds[k] = d;
      }

      // 2. Motor NN or HD DIVA Cascade (100 Hz)
      const { X, T10, allowVel, isSil } = encodeAmerican100Hz(phones, stress, ws, we, ds, spkIdx, spkInfo.preset, styleIdx);
      const xmPtr = nnWasm.alloc_input(X.length);
      new Float32Array(nnWasm.memory.buffer, xmPtr, X.length).set(X);
      const nOut = quality === "fast" ? nnWasm.run_motor(T10) : nnWasm.run_diva(T10);
      const rawMotor = new Float32Array(new Float32Array(nnWasm.memory.buffer, nnWasm.out_ptr(), nOut));
      const nnMs = performance.now() - tNN;

      // 3. Decode + Anatomy + Moving 3D v30 WASM Render (+ optional v23c Studio sharpener)
      const dec = decodeController(rawMotor, T10, allowVel, isSil);
      const adj = applyAnatomyAndWhisper(dec.ctrl, T10, spkInfo.preset, foldDelta, tractDelta, pitchSt, whisperMode);
      if (falseFolds > 0) {
        adj.extraBase = { ...(adj.extraBase || {}), FalseFolds: falseFolds };
      }
      const tSim = performance.now();
      const refineX = quality === "studio" ? projectX56To40(X, T10) : null;
      const sim = renderV26InWasm(adj.preset, adj.ctrl, dec.scans, dec.modes, dec.dct, T10, adj.extraBase, whisperMode, refineX);
      const renderS = (performance.now() - tSim) / 1000.0;

      postMessage(
        {
          type: "result",
          id,
          cmd: "tts",
          quality,
          wavBuf: sim.wavBuf,
          durationS: sim.durationS,
          nnMs: Math.round((nnMs + (sim.refineMs || 0)) * 10) / 10,
          renderS: Math.round(renderS * 100) / 100,
          totalS: Math.round(((performance.now() - tAll) / 1000) * 100) / 100,
          phones,
          preset: adj.preset.map((x) => Math.round(x * 10) / 10),
          whisperMode,
          traceCtrl: sim.traceCtrl,
          traceScans: sim.traceScans,
          traceFrames: sim.traceFrames,
          poseBuf: sim.poseBuf,
          poseScans: sim.poseScans,
          poseCount: sim.poseCount,
          poseStride: sim.poseStride,
        },
        [sim.wavBuf, sim.traceCtrl.buffer, sim.traceScans.buffer, sim.poseBuf.buffer, sim.poseScans.buffer]
      );
      return;
    }

    if (msg.cmd === "morph") {
      const tAll = performance.now();
      await ensureInverseModel();
      const pcm = new Float32Array(msg.pcm48k);
      if (pcm.length < RATE / 4) throw new Error("Audio clip too short (need at least 0.25 s).");
      // Cap at 8 seconds for snappy browser synthesis
      const maxN = Math.min(pcm.length, 8 * RATE);
      const foldDelta = Number(msg.foldDelta || 0);
      const tractDelta = Number(msg.tractDelta || 0);
      const pitchSt = Number(msg.pitchSt || 0);
      const whisperMode = Boolean(msg.whisperMode);

      postMessage({ type: "progress", pct: 6, stage: "Extracting 82-D acoustics & running FastSolver Conformer (WASM SIMD)…" });
      const tNN = performance.now();
      const inPtr = nnWasm.alloc_input(maxN);
      new Float32Array(nnWasm.memory.buffer, inPtr, maxN).set(pcm.subarray(0, maxN));
      const T = nnWasm.run_inverse_pcm(maxN);
      if (!T) throw new Error("FastSolver produced 0 frames.");
      const rawCtrl = new Float32Array(new Float32Array(nnWasm.memory.buffer, nnWasm.out_ptr(), T * CTRL_DIM));
      const spk01 = new Float32Array(new Float32Array(nnWasm.memory.buffer, nnWasm.spk_ptr(), 6));
      const rmsDb = new Float32Array(new Float32Array(nnWasm.memory.buffer, nnWasm.rms_ptr(), T));
      const nnMs = performance.now() - tNN;

      const dec = decodeInverse(rawCtrl, spk01, rmsDb, T);
      const adj = applyAnatomyAndWhisper(dec.ctrl, T, dec.preset, foldDelta, tractDelta, pitchSt, whisperMode);
      const tSim = performance.now();
      const sim = renderV26InWasm(adj.preset, adj.ctrl, dec.scans, dec.modes, dec.dct, T, adj.extraBase, whisperMode);
      const renderS = (performance.now() - tSim) / 1000.0;

      postMessage(
        {
          type: "result",
          id,
          cmd: "morph",
          wavBuf: sim.wavBuf,
          durationS: sim.durationS,
          nnMs: Math.round(nnMs * 10) / 10,
          renderS: Math.round(renderS * 100) / 100,
          totalS: Math.round(((performance.now() - tAll) / 1000) * 100) / 100,
          detectedPreset: dec.preset.map((x) => Math.round(x * 10) / 10),
          preset: adj.preset.map((x) => Math.round(x * 10) / 10),
          whisperMode,
          traceCtrl: sim.traceCtrl,
          traceScans: sim.traceScans,
          traceFrames: sim.traceFrames,
          poseBuf: sim.poseBuf,
          poseScans: sim.poseScans,
          poseCount: sim.poseCount,
          poseStride: sim.poseStride,
        },
        [sim.wavBuf, sim.traceCtrl.buffer, sim.traceScans.buffer, sim.poseBuf.buffer, sim.poseScans.buffer]
      );
      return;
    }
  } catch (err) {
    postMessage({ type: "error", id, message: err && err.message ? err.message : String(err) });
  }
};

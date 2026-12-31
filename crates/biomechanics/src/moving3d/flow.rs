//! Internal currents of the projected 3D field, in mL/s. Each internal
//! section boundary has a signed flow measurement and a reciprocal pressure
//! source. No parallel 1D tract. See tools/anatomy/README.md for derivation.
use super::trill::{Site, Trill};
use super::{BULK, Matrix, N, SECTIONS, Slice, Vector, ZERO, dot, mul};
use crate::tract::Shape;
use chimera::airway::network::NoiseSpec;
use chimera::math::{PI, Rng, exp, ln, smoothstep, sqrt};
use chimera::physics::{MU, NU, RE_CRIT, RHO};

const FACES: usize = SECTIONS - 1;
const MIN_AREA_CM2: f64 = 1e-4;

#[derive(Clone)]
struct Plane {
    // Q = fluxᵀ v. Piola transport preserves each flux under deformation.
    flux: Vector,
    // For visualization only. Account for projection of the three boundary
    // sources onto finitely many modes. This removes finite-basis ripples
    // in a steady stream, including at the very first and last stations.
    residual: [f64; 3],
}

#[derive(Clone)]
pub(super) struct Passage {
    planes: Vec<Plane>,
    pub(super) trill: Trill,
    pub(super) sweep: Vector,
    tip: Restriction,
    gain: f64,
    loss: Restriction,
    prior: Restriction,
    boundary: Restriction,
    old_boundary: Restriction,
    elapsed: usize,
    travel: usize,
    release: [Jet; 2],
    // An internal constriction can drive a jet independently of the
    // mobile lip nozzle. Only crossfade sources on the same flux plane.
    terminal: bool,
    lip: Jet,
    lip_rng: Rng,
    rng: Rng,
    step: f64,
    pub(super) resistance: f64,
    pub(super) jets: f64,
    pub(super) plosive_burst: f64,
    pub(super) natural_voice: f64,
    prev_open: f64,
    prev_j_oral: usize,
    trapped_pa: f64,
    burst_env: f64,
    burst_smooth: f64,
    burst_tail: f64,
    burst_tail_smooth: f64,
    burst_tail_lp: f64,
    burst_face: Vector,
    burst_hp: f64,
    burst_hp2: f64,
    burst_lp: f64,
    burst_hp_hz: f64,
    burst_lp_hz: f64,
    burst_tau: f64,
    burst_sharp: bool,
    burst_armed: bool,
    burst_front_pass: f64,
    burst_rng: Rng,
    /// v121: Distance-weighted anterior oral fricative & stop-burst dipole pressure (Pa)
    /// for seamless >f_31 (11-24 kHz) front-cavity continuum radiation in `MovingField`.
    pub(super) last_oral_hf: f64,
}
impl Passage {
    pub(super) fn new(
        step: f64,
        vol: f64,
        elements: &[Slice],
        s: &Vector,
        inlet: &Vector,
        outlet: &Vector,
    ) -> Self {
        let gain = step * BULK / vol;
        let mut upstream = ZERO;
        let planes = (0..FACES)
            .map(|j| {
                // Integrate div(-grad(phi_i)/k_i) = k_i phi_i from
                // glottis to this cut. The zeroth pressure mode is one.
                for k in 0..N {
                    upstream[k] += elements[j].mass[k][0];
                }
                Plane {
                    flux: std::array::from_fn(|k| upstream[k] * s[k] / gain),
                    residual: [
                        1. - dot(&upstream, inlet),
                        dot(&upstream, outlet),
                        dot(&upstream, &elements[15].mean) - if j >= 15 { 1. } else { 0. },
                    ],
                }
            })
            .collect();
        Self {
            planes,
            trill: Trill::default(),
            sweep: ZERO,
            tip: Restriction::default(),
            gain,
            loss: Restriction::default(),
            prior: Restriction::default(),
            boundary: Restriction::default(),
            old_boundary: Restriction::default(),
            elapsed: 0,
            travel: 0,
            release: Default::default(),
            terminal: false,
            lip: Jet::default(),
            lip_rng: Rng::new(0x506a_6d35),
            rng: Rng::new(0x8721_9dca),
            step,
            resistance: 0.,
            jets: 0.,
            plosive_burst: 0.,
            natural_voice: 0.,
            prev_open: 2.0,
            prev_j_oral: SECTIONS - 1,
            trapped_pa: 0.,
            burst_env: 0.,
            burst_smooth: 0.,
            burst_tail: 0.,
            burst_tail_smooth: 0.,
            burst_tail_lp: 0.,
            burst_face: ZERO,
            burst_hp: 0.,
            burst_hp2: 0.,
            burst_lp: 0.,
            burst_hp_hz: 1150.,
            burst_lp_hz: 7800.,
            burst_tau: 0.0038,
            burst_sharp: false,
            burst_armed: false,
            burst_front_pass: 0.,
            burst_rng: Rng::new(0x7c41_a93d),
            last_oral_hf: 0.,
        }
    }
    /// Reintegrate the divergence of the registered velocity basis.
    pub(super) fn project(
        &mut self,
        vol: f64,
        elements: &[Slice],
        s: &Matrix,
        inlet: &Vector,
        outlet: &Vector,
    ) {
        self.gain = self.step * BULK / vol;
        let mut upstream = ZERO;
        for (j, plane) in self.planes.iter_mut().enumerate() {
            for (a, row) in upstream.iter_mut().zip(&elements[j].mass) {
                *a += row[0];
            }
            plane.flux = mul(s, &upstream).map(|v| v / self.gain);
            plane.residual = [
                1. - dot(&upstream, inlet),
                dot(&upstream, outlet),
                dot(&upstream, &elements[15].mean) - if j >= 15 { 1. } else { 0. },
            ];
        }
    }
    /// Velocity change per Pa at the first plane above the inlet. As for
    /// the oral jets, use the vector dual to measured flow at that plane.
    pub(super) fn wake_impulse(&self, inverse: &Matrix) -> Vector {
        mul(inverse, &self.planes[0].flux).map(|x| x * self.gain)
    }
    pub(super) fn measure(&self, j: usize, v: &Vector, inlet: f64, outlet: f64, nose: f64) -> f64 {
        let plane = &self.planes[j];
        let [a, b, c] = plane.residual;
        dot(&plane.flux, v) + a * inlet + b * outlet + c * nose
    }
    pub(super) fn rotate(&mut self, r: &Matrix) {
        if self.loss.active {
            self.loss.sense = mul(r, &self.loss.sense);
            self.loss.impulse = mul(r, &self.loss.impulse);
        }
    }
    pub(super) fn adjust(
        &mut self,
        shape: &Shape,
        inverse: &Matrix,
        v: &Vector,
        pressure: &Vector,
        elements: &[Slice],
        travel: usize,
    ) {
        self.prior = self.loss;
        self.old_boundary = self.boundary;
        self.boundary.active = false;
        self.travel = travel;
        self.elapsed = 0;
        self.loss.active = false;
        if self.trill.site == Site::Tongue {
            let sense = self.planes[27].flux;
            let impulse = mul(inverse, &sense).map(|x| x * self.gain);
            self.tip = Restriction {
                sense,
                impulse,
                admittance: dot(&sense, &impulse),
                ..Restriction::default()
            };
        }
        if self.trill.jet_share > 0. && self.jets >= 1e-7 {
            let port = |j: usize| mul(inverse, &self.planes[j].flux).map(|x| x * self.gain);
            self.lip.active = true;
            self.lip.front = port(FACES - 1);
            self.lip.back = port(FACES - 2);
            self.lip.hi = 1. - exp(-2. * PI * 160. * self.step);
        } else {
            self.lip = Jet::default();
        }
        if self.jets < 1e-7 && self.resistance < 1e-7 {
            self.release = Default::default();
            return;
        }
        let mean = shape.area.map(|a| a * 0.01);
        let a = shape.minima(&mean);
        let mut src = [NoiseSpec::new(0, 0, 0, 0.); 3];
        let n = shape.jet_map(0, &a, 0., |j| dot(&self.planes[j].flux, v), &mut src);
        // Treat one dominant contraction. Smoothly turn the additional
        // pressure loss off in wide passages. The baseline wall loss and
        // the lip radiation impedance remain in the moving solver.
        if self.resistance >= 1e-7 {
            let j = (7..SECTIONS)
                .min_by(|&i, &j| a[i].total_cmp(&a[j]))
                .unwrap();
            let open = a[j];
            let weight = self.resistance * (1. - smoothstep(0.48, 1.1, open));
            let dynamic = self.trill.coverage() > 0.
                && match self.trill.site {
                    Site::Lip => j >= 30,
                    Site::Tongue => j == 27,
                    Site::Disabled => false,
                };
            if weight > 0. && !dynamic {
                let branch = j.min(FACES - 1);
                let f = self.planes[branch].flux;
                // Pressure force is dual to volume flow. Apply the inverse
                // fluid inertia in the CURRENT deformed domain.
                let impulse = mul(inverse, &f).map(|x| x * self.gain);
                let up = mean[j - 1];
                let down = if j + 1 == SECTIONS {
                    f64::INFINITY
                } else {
                    mean[j + 1]
                };
                self.loss = Restriction::new(
                    f,
                    impulse,
                    open,
                    up,
                    down,
                    weight,
                    0.05 * shape.length / SECTIONS as f64,
                );
                // The last two lip stations share one radiating port. A
                // deep seal can extend farther inward, where min_by picks
                // the first tied minimum. An internal loss there traps a
                // pocket and whistles as the lips move. Compare the
                // neighboring areas at the pressure solver's resolution,
                // since a sealed lip can retain roundoff area. A resolved
                // gap keeps a dental constriction independent.
                let connected = j < SECTIONS - 2
                    && (j + 1..=SECTIONS - 2).all(|k| a[k] <= MIN_AREA_CM2);
                if j >= SECTIONS - 2 || connected {
                    self.boundary = self.loss;
                    self.loss.active = false;
                    // v32 dual-constriction physics (full-band mode): when the lips narrow
                    // simultaneously with a separated internal tongue constriction (e.g., /w/,
                    // /sp/, /sk/, /kt/, labialized /ʃ, ɹ/), keep the internal restriction
                    // active rather than dropping it behind the lip port.
                    if shape.jet_clarity > 0. {
                        let j_int = (7..SECTIONS - 3)
                            .min_by(|&i, &k| a[i].total_cmp(&a[k]))
                            .unwrap();
                        let open_int = a[j_int];
                        let w_int = self.resistance * (1. - smoothstep(0.18, 0.45, open_int));
                        let separated = (j_int + 1..=SECTIONS - 2).any(|k| a[k] > 0.35);
                        let dynamic_int = self.trill.coverage() > 0.
                            && matches!(self.trill.site, Site::Tongue)
                            && j_int == 27;
                        if w_int > 0. && separated && !dynamic_int {
                            let f_int = self.planes[j_int].flux;
                            let imp_int = mul(inverse, &f_int).map(|x| x * self.gain);
                            self.loss = Restriction::new(
                                f_int,
                                imp_int,
                                open_int,
                                mean[j_int - 1],
                                mean[j_int + 1],
                                w_int,
                                0.05 * shape.length / SECTIONS as f64,
                            );
                        }
                    }
                } else if shape.jet_clarity > 0. {
                    // Conversely, if the tightest constriction is internal (e.g. velar/alveolar),
                    // also keep an independent tight lip constriction at the outlet active.
                    let j_lip = (SECTIONS - 2..SECTIONS)
                        .min_by(|&i, &k| a[i].total_cmp(&a[k]))
                        .unwrap();
                    let open_lip = a[j_lip];
                    let w_lip = self.resistance * (1. - smoothstep(0.18, 0.45, open_lip));
                    let separated = (j + 1..j_lip).any(|k| a[k] > 0.35);
                    let dynamic_lip = self.trill.coverage() > 0.
                        && matches!(self.trill.site, Site::Lip);
                    if w_lip > 0. && separated && !dynamic_lip {
                        let br = j_lip.min(FACES - 1);
                        let f_lip = self.planes[br].flux;
                        let imp_lip = mul(inverse, &f_lip).map(|x| x * self.gain);
                        let down_lip = if j_lip + 1 == SECTIONS {
                            f64::INFINITY
                        } else {
                            mean[j_lip + 1]
                        };
                        self.boundary = Restriction::new(
                            f_lip,
                            imp_lip,
                            open_lip,
                            mean[j_lip - 1],
                            down_lip,
                            w_lip,
                            0.05 * shape.length / SECTIONS as f64,
                        );
                    }
                }
            }
        }
        // When a closed seal (< 0.5 mm²) hands off between an internal
        // constriction and the terminal lip port without the tract opening
        // in between, keep the seal continuous instead of ramping both
        // through a 1.1 cm² phantom opening and slamming shut on the final
        // substeps.
        if self.travel > 0 {
            const SEAL_CM2: f64 = 5e-3;
            if self.prior.active
                && !self.loss.active
                && !self.old_boundary.active
                && self.boundary.active
                && self.prior.area <= SEAL_CM2
                && self.boundary.area <= SEAL_CM2
            {
                self.old_boundary = self.boundary.scaled(self.prior.area);
                self.prior.active = false;
            } else if self.old_boundary.active
                && !self.boundary.active
                && !self.prior.active
                && self.loss.active
                && self.old_boundary.area <= SEAL_CM2
                && self.loss.area <= SEAL_CM2
            {
                self.prior = self.loss.scaled(self.old_boundary.area);
            }
        }
        // Velocity-triggered physical plosive release transient: tracks trapped
        // upstream pressure while an oral constriction is tight (< 0.22 cm²) and
        // fires a brief (~3.8 ms) broadband release burst strictly when the seal
        // snaps open (zero firing on steady vowels or when plosive_burst == 0).
        if self.plosive_burst > 1e-6 {
            let j_oral = (12..SECTIONS)
                .min_by(|&i, &j| a[i].total_cmp(&a[j]))
                .unwrap();
            let open_oral = a[j_oral];
            // Measure intraoral pressure built up behind the previously sealed station
            // BEFORE checking release so even a rapid 5-10 ms stop closure reads its true
            // trapped pressure and fires at the actual place of release (`prev_j_oral`).
            let seal_lim = if self.natural_voice > 0. {
                // v78/v128: True stop-closure threshold (<0.09 cm²; prevents false stop bursts on
                // tight female /s/ fricative grooves 4-7 mm² while preserving crisp /p,t,k/!)
                0.09
            } else {
                0.22
            };
            // v78/v79: Stevens (1998) physical intraoral pressure threshold: nasals /m,n/ and
            // transient sonorant pinches (<160 Pa) never fire a plosive burst; voiced /b,d,g/
            // (180-350 Pa) fire softly; voiceless /p,t,k/ (500-900 Pa) fire crisply!
            let min_trapped = if self.natural_voice > 0. { 160. } else { 35. };
            if self.prev_open < seal_lim {
                let p_prev = dot(&elements[self.prev_j_oral.saturating_sub(1)].mean, pressure).max(0.);
                self.trapped_pa = (self.trapped_pa * 0.55 + p_prev * 0.45).max(p_prev);
            }
            let open_at_seal = a[self.prev_j_oral];
            if open_oral < seal_lim {
                let p_up = dot(&elements[j_oral.saturating_sub(1)].mean, pressure).max(0.);
                self.trapped_pa = (self.trapped_pa * 0.55 + p_up * 0.45).max(p_up);
            }
            // v81/v128: Single-shot armed stop-release physics (when NaturalVoice > 0):
            // A real human plosive stop seal closes below 0.022 cm² (2.2 mm²) — NOT 6.5 mm²,
            // which falsely armed & exploded on female alveolar /s/ fricative grooves!
            if self.natural_voice > 0. && open_oral < 0.022 {
                self.burst_armed = true;
            }
            let can_fire = if self.natural_voice > 0. {
                self.burst_armed
            } else {
                true
            };
            if can_fire
                && self.prev_open < seal_lim
                && open_at_seal > self.prev_open * 1.15
                && (open_at_seal - self.prev_open) > 0.015
                && self.trapped_pa > min_trapped
            {
                let j_rel = self.prev_j_oral;
                let p_scale = if self.natural_voice > 0. {
                    // v78: Stevens (1998) physical trans-constriction pressure drop scaling ~ (dP)^1.15
                    // (eliminates +25-35 dB false explosions on low-pressure voiced /d,b/ and nasal /m/!)
                    ((self.trapped_pa - 110.).max(0.) / 520.).powf(1.15).clamp(0.0, 1.8)
                } else {
                    sqrt((self.trapped_pa / 400.).clamp(0.05, 4.0))
                };
                let rate_scale = ((open_at_seal - self.prev_open) / 0.16).clamp(0.20, 1.6);
                let tightness = if self.natural_voice > 0. {
                    smoothstep(seal_lim, 0.04, self.prev_open).max(0.25)
                } else {
                    1.0
                };
                let nv_b = self.natural_voice.clamp(0., 1.0);
                let len_scale = (170.0 / shape.length.max(100.)).clamp(0.84, 1.28);
                let vol_ml =
                    shape.area.iter().sum::<f64>() * (shape.length / SECTIONS as f64) * 1e-3;
                let vol_scale = (62.0 / vol_ml.max(15.0)).cbrt().clamp(0.85, 1.42);
                let cav_scale = sqrt(len_scale * vol_scale).clamp(0.88, 1.36);
                // v114/v133: Curle-Shadle geometric cross-sectional area similitude on plosive release
                // impulse (cap upper bound at 1.05 so large male baritone tracts never fire 3x /t/ spikes!).
                let area_sim =
                    (1. - nv_b) + nv_b * (1.0 / (cav_scale * cav_scale)).clamp(0.58, 1.05);
                let add = self.plosive_burst * p_scale * rate_scale * tightness * area_sim;
                self.burst_env = if self.natural_voice > 0. {
                    // v130/v133: Soft-saturate transient shock peak (~1.05 ceiling) so both male &
                    // female voiceless /p,t,k/ releases stay natural without 3x HF_crest spikes!
                    let bounded = 1.05 * chimera::math::tanh(add / 1.05);
                    self.burst_env.max(bounded)
                } else {
                    (self.burst_env + add).min(2.6)
                };
                if self.natural_voice > 0. {
                    // v130: Stevens (1998 Ch. 7) physical post-release oral-cavity decompression
                    // frication/aspiration tail (~14 ms) strictly for high-pressure voiceless
                    // stops (trapped_pa > 280 Pa; zero on voiced /b,d,g/ or vowels!). Bridges
                    // the 15 ms dead gap between transient release and following vowel onset!
                    let asp_p = ((self.trapped_pa - 280.).max(0.) / 480.).clamp(0., 1.2);
                    let tail_add = self.plosive_burst * asp_p * tightness * area_sim;
                    self.burst_tail = self.burst_tail.max(tail_add).min(1.1);
                }
                let bf = j_rel.min(FACES - 1);
                self.burst_face = mul(inverse, &self.planes[bf].flux).map(|x| x * self.gain);
                self.burst_front_pass = exp(-0.22 * (SECTIONS - 1 - bf) as f64);
                // Place-specific anatomical stop-burst acoustics (Stevens 1998):
                // - Bilabial (j >= 29, /p,b/): diffuse low-mid, brief 2.6 ms transient (no front cavity)
                // - Alveolar/dental (24..=28, /t,d,tʃ,dʒ/): sharp 2-pole HP high-band front-cavity burst
                // - Velar/palatal (j < 24, /k,g/): compact mid-band 1.1-4.25 kHz, longer 5.0 ms release
                let (hp_base, lp_base, tau, sharp) = if j_rel >= 29 {
                    (450., 2600., 0.0026, false)
                } else if j_rel >= 24 {
                    (2350., 8800., 0.0042, true)
                } else {
                    (1100., 4250., 0.0050, false)
                };
                let f_sc = (1. - nv_b) + nv_b * cav_scale;
                self.burst_hp_hz = (hp_base * f_sc).clamp(400., 4200.);
                self.burst_lp_hz = (lp_base * f_sc).clamp(2200., 12000.);
                self.burst_tau = tau;
                self.burst_sharp = sharp;
                if self.natural_voice > 0. {
                    self.burst_armed = false;
                    self.trapped_pa = 0.;
                } else {
                    self.trapped_pa *= 0.25;
                }
            } else if open_oral >= 0.28 {
                self.trapped_pa *= 0.5;
                if self.natural_voice > 0. {
                    self.burst_armed = false;
                }
            }
            self.prev_open = open_oral;
            self.prev_j_oral = j_oral;
        } else {
            self.burst_env = 0.;
            self.burst_smooth = 0.;
            self.burst_tail = 0.;
            self.burst_tail_smooth = 0.;
            self.burst_tail_lp = 0.;
            self.trapped_pa = 0.;
            self.burst_armed = false;
            self.prev_open = 2.0;
            self.prev_j_oral = SECTIONS - 1;
        }
        self.terminal = n >= 2 && src[1].src == FACES - 1;
        for (k, jet) in self.release.iter_mut().enumerate() {
            if k + 1 >= n || self.jets < 1e-7 {
                if self.natural_voice > 0. && jet.active && jet.amp_env > 1e-12 {
                    // v128: Smoothly fade out deactivated fricative jet over ~2 ms instead
                    // of hard-zeroing filter state in 10 us (eliminates 25 dB glitch pops!).
                    jet.target_amp = 0.;
                } else {
                    *jet = Jet::default();
                }
                continue;
            }
            let spec = src[k + 1];
            let open = a[spec.src];
            let send = |j: usize| mul(inverse, &self.planes[j].flux).map(|x| x * self.gain);
            jet.configure(
                spec,
                open,
                self.jets,
                self.step,
                shape.jet_clarity > 0. && k == 1,
                self.natural_voice,
                self.planes[spec.src].flux,
                send(spec.fwd),
                send(spec.bwd),
            );
        }
    }

    pub(super) fn outlet(&mut self, free: f64, admittance: f64) -> Option<f64> {
        if self.trill.site == Site::Lip {
            let loaded = self.trill.coverage() > 0.;
            let q = self.trill.solve(free, admittance, self.step);
            if loaded {
                return Some(q);
            }
        }
        if self.elapsed < self.travel && (self.old_boundary.active || self.boundary.active) {
            let w = self.elapsed as f64 / self.travel as f64;
            Some(
                self.old_boundary
                    .between(&self.boundary, w)
                    .root(free, admittance),
            )
        } else if self.boundary.active {
            Some(self.boundary.root(free, admittance))
        } else {
            None
        }
    }
    #[inline]
    pub(super) fn step(&mut self, v: &mut Vector) {
        self.background(v);
        if self.trill.site == Site::Tongue && self.tip.admittance > 1e-12 {
            let t = &self.tip;
            let free = dot(&t.sense, v);
            self.trill.solve(free, t.admittance, self.step);
            for (speed, b) in v.iter_mut().zip(t.impulse) {
                *speed -= b * self.trill.drop;
            }
        }
    }
    #[inline]
    fn background(&mut self, v: &mut Vector) {
        self.last_oral_hf = 0.;
        let share = self.trill.jet_coverage * self.trill.jet_share;
        if self.lip.active {
            self.lip.slit(&self.trill, self.jets, self.step);
            let dp = self.lip.step(v, self.trill.flow, share, &mut self.lip_rng);
            self.last_oral_hf += dp * self.lip.front_pass;
        }
        if self.release[0].active || self.release[1].active {
            // Both eddy and obstacle see the same initial speed when release[0] is active;
            // if only release[1] is tailing off, read its own sense plane.
            // v131: Energy conservation during stop-release transient (`burst_smooth > 0`):
            // a steady-state turbulent obstacle jet cannot simultaneously draw 100% power on top
            // of the transient release shock (prevents 2x alveolar /t,d/ burst double-counting
            // while leaving steady /s,z,ʃ,f/ where burst_smooth == 0 100% untouched!).
            let burst_share = if self.natural_voice > 0. {
                1. - (self.burst_smooth / 0.75).clamp(0., 0.85)
            } else {
                1.
            };
            let q = if self.release[0].active {
                dot(&self.release[0].sense, v)
            } else {
                dot(&self.release[1].sense, v)
            };
            for jet in &mut self.release {
                if jet.active {
                    let weight = (if self.terminal { 1. - share } else { 1. }) * burst_share;
                    let dp = jet.step(v, q, weight, &mut self.rng);
                    self.last_oral_hf += dp * jet.front_pass;
                }
            }
        }
        if self.burst_env > 1e-5
            || self.burst_smooth > 1e-5
            || self.burst_tail > 1e-5
            || self.burst_tail_smooth > 1e-5
        {
            let decay = exp(-self.step / self.burst_tau);
            self.burst_env *= decay;
            let env_use = if self.natural_voice > 0. {
                // v128/v130/v138: Physical ~0.8 ms articulatory stop-opening attack ramp +
                // sequential ~2.5 ms rise on the 14 ms post-release decompression aspiration tail
                // so the aspiration bridges VOT smoothly AFTER the initial transient release
                // instead of stacking coherently on top of Sample 0!
                let a_att = 1. - exp(-self.step / 0.0008);
                self.burst_smooth += a_att * (self.burst_env - self.burst_smooth);
                self.burst_tail *= exp(-self.step / 0.014);
                let a_tatt = 1. - exp(-self.step / 0.0025);
                self.burst_tail_smooth += a_tatt * (self.burst_tail - self.burst_tail_smooth);
                self.burst_smooth
            } else {
                self.burst_smooth = 0.;
                self.burst_tail = 0.;
                self.burst_tail_smooth = 0.;
                self.burst_env
            };
            let w = self.burst_rng.bipolar() * 1.732;
            let a_hp = 1. - exp(-2. * PI * self.burst_hp_hz * self.step);
            let a_lp = 1. - exp(-2. * PI * self.burst_lp_hz * self.step);
            self.burst_hp += a_hp * (w - self.burst_hp);
            let hp1 = w - self.burst_hp;
            let hp = if self.burst_sharp {
                self.burst_hp2 += a_hp * (hp1 - self.burst_hp2);
                hp1 - self.burst_hp2
            } else {
                hp1
            };
            self.burst_lp += a_lp * (hp - self.burst_lp);
            let burst_gain = if self.natural_voice > 0. {
                // v78/v114/v130/v138/v140: Calibrated Stevens (1998) sequential two-stage stop-release
                // amplitude (3.5 alveolar / 2.9 velar & bilabial) balancing crisp 5-11 kHz /p,t,k/
                // presence with sub-25 real-human HF_crest across all speakers!
                let nv_b = self.natural_voice.min(1.0);
                let nat_g = if self.burst_sharp { 3.5 } else { 2.9 };
                (1.0 - nv_b) * 22.0 + nv_b * nat_g
            } else {
                22.0
            };
            let dp_tail = if self.natural_voice > 0. && self.burst_tail_smooth > 1e-5 {
                let a_tlp = 1. - exp(-2. * PI * (0.72 * self.burst_lp_hz) * self.step);
                self.burst_tail_lp += a_tlp * (self.burst_lp - self.burst_tail_lp);
                let nv_b = self.natural_voice.min(1.0);
                let tail_g = if self.burst_sharp { 1.7 } else { 1.4 };
                nv_b * tail_g * self.burst_tail_smooth * self.burst_tail_lp
            } else {
                self.burst_tail_lp = 0.;
                0.
            };
            let dp = burst_gain * env_use * self.burst_lp + dp_tail;
            // Attenuate burst feed into >f_31 oral_air so alveolar bursts stay natural, never piercing.
            self.last_oral_hf += dp * self.burst_front_pass * 0.30;
            for i in 0..N {
                v[i] += self.burst_face[i] * dp;
            }
        }
        if self.elapsed < self.travel {
            self.elapsed += 1;
            if self.elapsed < self.travel && (self.prior.active || self.loss.active) {
                let at = self.elapsed as f64 / self.travel as f64;
                self.prior.between(&self.loss, at).step(v);
                return;
            }
        }
        if self.loss.active {
            self.loss.step(v);
        }
    }
}

#[derive(Default, Clone, Copy)]
struct Restriction {
    active: bool,
    area: f64,
    sense: Vector,
    impulse: Vector,
    admittance: f64,
    linear: f64,
    quad: [f64; 2],
}
impl Restriction {
    fn new(
        sense: Vector,
        impulse: Vector,
        open: f64,
        upstream: f64,
        downstream: f64,
        weight: f64,
        length: f64,
    ) -> Self {
        // Borda-Carnot expansion and a 10% contraction term, as for a
        // network junction. Poiseuille resistance over half a station.
        // CGS pressure * 0.1 = Pa. Area floor in cm² guards near contact.
        let inverse = 1. / open.max(MIN_AREA_CM2);
        let loss = |area: f64| {
            (inverse - 1. / area.max(MIN_AREA_CM2)).max(0.).powi(2) * RHO * 0.05 * weight
        };
        let u = loss(upstream);
        let d = loss(downstream);
        let admittance = dot(&sense, &impulse);
        Self {
            active: admittance > 1e-12,
            area: open.max(MIN_AREA_CM2),
            sense,
            impulse,
            admittance,
            linear: 0.1 * weight * 8. * PI * MU * length * inverse * inverse,
            quad: [d + 0.1 * u, u + 0.1 * d],
        }
    }
    fn scaled(&self, area: f64) -> Self {
        let area = area.max(MIN_AREA_CM2);
        let s = (self.area / area).powi(2);
        Self {
            area,
            linear: self.linear * s,
            quad: [self.quad[0] * s, self.quad[1] * s],
            ..*self
        }
    }
    fn root(&self, raw: f64, admittance: f64) -> f64 {
        let b = 1. + admittance * self.linear;
        let k = self.quad[usize::from(raw < 0.)];
        2. * raw / (b + sqrt(b * b + 4. * admittance * k * raw.abs()))
    }
    // Both viscous and separation losses diverge as 1/A². Advance the
    // aperture geometrically (log-area) so resistance changes smoothly by a
    // constant factor per substep instead of jumping 3000x on the first or
    // last acoustic sample next to a seal.
    fn between(&self, b: &Self, k: f64) -> Self {
        let from = if self.active { self } else { b };
        let to = if b.active { b } else { self };
        let blend = |x: f64, y: f64| x + k * (y - x);
        let a0 = if self.active { self.area } else { 1.1 }.max(MIN_AREA_CM2);
        let a1 = if b.active { b.area } else { 1.1 }.max(MIN_AREA_CM2);
        let area = exp(ln(a0) + k * (ln(a1) - ln(a0)));
        let left = if self.active {
            (1. - k) * (self.area / area).powi(2)
        } else {
            0.
        };
        let right = if b.active {
            k * (b.area / area).powi(2)
        } else {
            0.
        };
        let sense = std::array::from_fn(|i| blend(from.sense[i], to.sense[i]));
        let impulse = std::array::from_fn(|i| blend(from.impulse[i], to.impulse[i]));
        Self {
            active: true,
            sense,
            impulse,
            area,
            admittance: dot(&sense, &impulse),
            linear: left * self.linear + right * b.linear,
            quad: std::array::from_fn(|i| left * self.quad[i] + right * b.quad[i]),
        }
    }
    #[inline]
    fn step(&self, v: &mut Vector) {
        if self.admittance <= 1e-12 {
            return;
        }
        // Implicit solve Q = Qfree - Y(R Q + K |Q| Q). The smaller
        // magnitude root retains the sign and cannot supply kinetic energy.
        let raw = dot(&self.sense, v);
        let q = self.root(raw, self.admittance);
        let dp = (q - raw) / self.admittance;
        for i in 0..N {
            v[i] += self.impulse[i] * dp;
        }
    }
}

#[derive(Clone, Default)]
struct Jet {
    active: bool,
    sharp: bool,
    nv_2pole: bool,
    natural_voice: f64,
    dt: f64,
    sense: Vector,
    front: Vector,
    back: Vector,
    amplitude: f64,
    target_amp: f64,
    amp_env: f64,
    re_env: f64,
    q_dir: f64,
    front_pass: f64,
    re_factor: f64,
    sat: f64,
    hi: f64,
    lo: f64,
    smooth: f64,
    smooth2: f64,
    lp: f64,
    output: f64,
}
impl Jet {
    fn configure(
        &mut self,
        spec: NoiseSpec,
        open: f64,
        gain: f64,
        dt: f64,
        sharp: bool,
        natural_voice: f64,
        sense: Vector,
        front: Vector,
        back: Vector,
    ) {
        let was_active = self.active;
        let open_now = open > MIN_AREA_CM2;
        if !open_now && natural_voice > 0. && was_active && self.amp_env > 1e-12 {
            self.target_amp = 0.;
            self.natural_voice = natural_voice;
            self.dt = dt;
            return;
        }
        self.active = open_now;
        self.sharp = sharp;
        self.nv_2pole = sharp && natural_voice > 0.;
        self.natural_voice = natural_voice;
        self.dt = dt;
        self.sense = sense;
        self.front = front;
        self.back = back;
        // v107: Howe & McGowan (2005 JASA 117:3854) 2-pole Kolmogorov obstacle-jet rolloff
        // under NaturalVoice > 0: cascaded 2-pole HP + 2-pole LP peaks at geometric mean
        // sqrt(f_hi * f_lo) with exact peak gain 1 / (1 + f_hi / f_lo)^2, giving true -6 dB/oct
        // radiated rolloff above the /s/ Strouhal peak instead of staying flat to 24 kHz Nyquist!
        let bp_norm = if natural_voice > 0.
            && sharp
            && spec.highpass_hz > 100.
            && spec.lowpass_hz > spec.highpass_hz
        {
            let r = spec.highpass_hz / spec.lowpass_hz;
            let exact = ((1. + r) * (1. + r)).min(2.8);
            1. + natural_voice.min(1.0) * (exact - 1.)
        } else {
            1.
        };
        let amp = 0.1 * gain * spec.gain * bp_norm * sqrt(96000. * dt);
        self.amplitude = amp;
        self.target_amp = amp;
        if natural_voice <= 0. || !was_active {
            self.amp_env = if natural_voice > 0. { 0. } else { amp };
        }
        self.front_pass = exp(-0.22 * (SECTIONS - 1 - spec.fwd.min(SECTIONS - 1)) as f64);
        self.re_factor = 2. / (NU * sqrt(PI * open.max(MIN_AREA_CM2)));
        // v116/v117/v137: Curle (1955) / Shadle (1990) physical turbulence saturation ceiling:
        // under NaturalVoice > 0, smooth hyperbolic saturation `sat * tanh(excess / sat)`
        // (Re_sat = 5800 wall-parallel shear < 6800 perpendicular incisor impingement < 12000
        // legacy) stays strictly linear across voiced /z/ & steady /s/ (Re = 2500-6000) while
        // physically capping explosive Re = 11000-15000 transient stop-release pinch surges
        // (bit-exact legacy Re_sat = 12000 at NaturalVoice = 0).
        let nv_s = natural_voice.clamp(0., 1.0);
        let re_sat = if nv_s > 0. {
            let target_re = if sharp { 6800. } else { 5800. };
            12000. + nv_s * (target_re - 12000.)
        } else {
            12000.
        };
        self.sat = re_sat * re_sat - RE_CRIT * RE_CRIT;
        self.hi = 1. - exp(-2. * PI * spec.highpass_hz * dt);
        self.lo = 1. - exp(-2. * PI * spec.lowpass_hz * dt);
    }
    #[inline]
    fn slit(&mut self, slit: &Trill, jets: f64, dt: f64) {
        // The jet and flow solver share a rectangular slit. Units here
        // are cm, cm², mL/s. D_h = 4A/P = 2wh/(w+h), Re = |Q|D_h/(ν A).
        // The canceled form stays finite at contact. Use the same eddy
        // bandwidth rule as Shape::jet_map, updated at the acoustic rate.
        let w = 0.1 * slit.width;
        let h = 0.1 * slit.jet_gap;
        let area = w * h;
        let diameter = 2. * area / (w + h);
        self.dt = dt;
        self.re_factor = 2. / (NU * (w + h));
        self.sat = 12000. * 12000. - RE_CRIT * RE_CRIT;
        let corner = if area > MIN_AREA_CM2 {
            (0.32 * slit.flow.abs() / (area * diameter)).clamp(850., 2900.)
        } else {
            850.
        };
        self.lo = 1. - exp(-2. * PI * corner * dt);
        let amp = 0.1 * jets * 7.0e-6 * (1. - smoothstep(0.48, 1.1, area)) * sqrt(96000. * dt);
        self.amplitude = amp;
        self.target_amp = amp;
        self.amp_env = amp;
        self.front_pass = 0.85;
    }
    #[inline]
    fn step(&mut self, v: &mut Vector, q: f64, weight: f64, rng: &mut Rng) -> f64 {
        let w = rng.bipolar() * 1.732;
        self.smooth += self.hi * (w - self.smooth);
        let hp1 = w - self.smooth;
        if self.sharp {
            // 2-pole dipole highpass (rejects sub-3 kHz cavity antiresonance) +
            // Howe-McGowan (2005) 2-pole Kolmogorov LP under NaturalVoice > 0 (1-pole legacy at 0).
            self.smooth2 += self.hi * (hp1 - self.smooth2);
            self.lp += self.lo * ((hp1 - self.smooth2) - self.lp);
            if self.nv_2pole {
                self.output += self.lo * (self.lp - self.output);
            } else {
                self.output = self.lp;
            }
        } else {
            self.lp += self.lo * (hp1 - self.lp);
            self.output += self.lo * (self.lp - self.output);
        }
        let re = q.abs() * self.re_factor;
        let sat = if self.sat > 0. {
            self.sat
        } else {
            12000. * 12000. - RE_CRIT * RE_CRIT
        };
        if self.natural_voice > 0. {
            // v128/v129: Physical asymmetric Kelvin-Helmholtz rollup (~0.25 ms attack) &
            // convective eddy dissipation (~1.8 ms decay, Shadle 1985 / Krane 2005 / Birkholz 2013):
            // bridges acoustic zero-crossings & glottal closures smoothly without chopping OR
            // averaging voiced /z/ peaks below threshold! Sharp incisor-obstacle impingement
            // (`self.sharp`, strictly gated by anterior `impact > 0`) transitions at Re_c ~ 1150
            // (Stevens 1998 Table 2.1), bringing female voiced /z/ & soft /s/ to full silky life,
            // while wall-parallel duct shear (`!self.sharp`) retains duct transition (~1530-2250)
            // so open vowels remain completely hiss-free. Bit-exact legacy path at NaturalVoice == 0.
            let dt = if self.dt > 0. { self.dt } else { 1. / 96000. };
            let a_dec = 1. - exp(-dt / 0.0018);
            let a_att = 1. - exp(-dt / 0.00025);
            self.amp_env += a_dec * (self.target_amp - self.amp_env);
            let a_re = if re > self.re_env { a_att } else { a_dec };
            self.re_env += a_re * (re - self.re_env);
            self.q_dir += a_dec * (q - self.q_dir);
            if self.target_amp == 0. && self.amp_env < 1e-12 {
                self.active = false;
                self.re_env = 0.;
                return 0.;
            }
            let (re_lo, re_hi) = if self.sharp {
                (0.62 * RE_CRIT, 1.12 * RE_CRIT)
            } else {
                (0.85 * RE_CRIT, 1.25 * RE_CRIT)
            };
            let turb_w = smoothstep(re_lo, re_hi, self.re_env);
            if turb_w <= 1e-6 || self.amp_env <= 1e-12 {
                return 0.;
            }
            let excess = (self.re_env * self.re_env - re_lo * re_lo).max(0.);
            let sat_drive = sat * chimera::math::tanh(excess / sat);
            let level = weight * self.amp_env * turb_w * sat_drive;
            let (face, dp) = if self.q_dir >= 0. {
                (&self.front, level * self.output)
            } else {
                (&self.back, -level * self.output)
            };
            for i in 0..N {
                v[i] += face[i] * dp;
            }
            return dp;
        }
        if re <= RE_CRIT {
            return 0.;
        }
        let excess = re * re - RE_CRIT * RE_CRIT;
        let level = weight * self.amplitude * excess / (1. + excess / sat);
        let (face, dp) = if q >= 0. {
            (&self.front, level * self.output)
        } else {
            (&self.back, -level * self.output)
        };
        for i in 0..N {
            v[i] += face[i] * dp;
        }
        dp
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::moving3d::MovingField;
    use crate::tract::N_SCAN;

    #[test]
    fn a_lip_jet_uses_the_solved_flow_and_hydraulic_diameter() {
        let mut rng = Rng::new(217);
        let mut v = ZERO;
        let mut slit = Trill {
            width: 16.,
            jet_gap: 1.,
            flow: 400.,
            ..Default::default()
        };
        let mut jet = Jet::default();
        jet.front[0] = 1.;
        jet.back[1] = 1.;
        jet.hi = 0.01;
        jet.slit(&slit, 1., 1. / 96000.);
        let diameter_cm = 4. * 0.16 / (2. * (1.6 + 0.1));
        let re = 400. / 0.16 * diameter_cm / NU;
        assert!((re - slit.flow * jet.re_factor).abs() < 1e-9 && re > RE_CRIT);
        jet.step(&mut v, slit.flow, 1., &mut rng);
        assert!(v[0] != 0. && v[1] == 0.);
        jet.step(&mut v, -slit.flow, 1., &mut rng);
        assert!(v[1] != 0.);
        // Nonzero filter memory alone cannot continue driving a sealed port.
        let prior = v;
        slit.jet_gap = 0.;
        slit.flow = 0.;
        jet.slit(&slit, 1., 1. / 96000.);
        assert!(jet.re_factor.is_finite());
        for _ in 0..108 {
            jet.step(&mut v, slit.flow, 1., &mut rng);
        }
        assert_eq!(v, prior);
    }

    #[test]
    fn a_moving_lip_seal_cannot_excite_the_bulk_outlet_jet() {
        let mut field = MovingField::new(1, 96000.);
        let mut shape = Shape::new(1);
        let mut controls = crate::controls::Controls::default();
        use crate::controls::Key::{LipJet, TrillGap, TrillSite};
        controls.set(TrillSite, 1.);
        controls.set(TrillGap, -0.5);
        controls.set(LipJet, 100.);
        // The MRI outlet is open. Only its moving slit is closed.
        shape.area[30] = 12.;
        shape.area[31] = 11.;
        field.configure_trill(&controls, &shape);
        field.passage.jets = 1.;
        field.deform(&shape, 192);
        let p = &mut field.passage;
        assert!(p.terminal && p.lip.active && p.release[0].active);
        assert_eq!(p.outlet(700., 1.), Some(0.));
        assert_eq!(p.trill.jet_gap, 0.);
        assert_eq!(p.trill.jet_coverage, 1.);
        let mut v = p.release[0].sense;
        let scale = 900. / dot(&v, &v);
        for x in &mut v {
            *x *= scale;
        }
        let before = v;
        // Deliberately leave a large modal current behind the seal.
        for _ in 0..24 {
            p.background(&mut v);
        }
        assert_eq!(v, before);
        p.trill.jet_share = 0.;
        for _ in 0..24 {
            p.background(&mut v);
        }
        assert_ne!(v, before);
    }

    #[test]
    fn inner_lip_seal_survives_outer_lip_motion() {
        let mut field = MovingField::new(1, 96000.);
        let mut shape = Shape::new(1);
        field.passage.resistance = 1.;
        for (inner, outer) in [
            (32., 0.),
            (0., 0.),
            (0., 2.8),
            (0., 15.),
            (0.2, 25.),
            (0., 0.),
        ] {
            shape.area[30] = inner;
            shape.area[31] = outer;
            field.deform(&shape, 192);
            // A single narrow aperture. A zero net source through an
            // initially unpressurized passage must not reopen this seal.
            assert!(!field.passage.loss.active);
            assert!(field.passage.boundary.active);
            for _ in 0..192 {
                field.step(100., 100.);
            }
            let q = field.passage.outlet(100., 1.).unwrap();
            assert!((0. ..100.).contains(&q), "outlet flow {q}");
            if inner == 0. || outer == 0. {
                assert!(q < 1., "closed outlet flow {q}");
            }
        }
        shape.area[30] = 115.;
        shape.area[31] = 185.;
        shape.area[26] = 0.;
        field.deform(&shape, 192);
        assert!(field.passage.loss.active && !field.passage.boundary.active);
    }
    #[test]
    fn a_contiguous_three_station_lip_seal_has_only_one_pressure_drop() {
        let mut field = MovingField::new(1, 96000.);
        let mut shape = Shape::new(1);
        field.passage.resistance = 1.;
        for inner in [7., 0., 1.4, 4., 15.] {
            shape.area[29..].copy_from_slice(&[inner, 0., 0.]);
            field.deform(&shape, 192);
            assert!(field.passage.boundary.active && !field.passage.loss.active);
        }
        // A dental or tongue constriction by itself is an internal boundary.
        shape.area[29..].copy_from_slice(&[0., 150., 120.]);
        field.deform(&shape, 192);
        assert!(!field.passage.boundary.active && field.passage.loss.active);
    }
    #[test]
    fn sub_resolution_lip_gap_does_not_split_a_connected_seal() {
        // The lip margin can leave a few ulps of area when the outer
        // outlet and the adjacent lip section close at the start of /m/.
        let mut field = MovingField::new(1, 96000.);
        let mut shape = Shape::new(1);
        field.passage.resistance = 1.;
        for gap in [0., 3.374564689379478e-14, 1e-6, 0.] {
            shape.area[29..].copy_from_slice(&[0., gap, 0.]);
            field.deform(&shape, 192);
            let passage = &field.passage;
            assert!(
                passage.boundary.active && !passage.loss.active,
                "an unresolved gap of {gap} mm² cannot form another pocket"
            );
        }
        // Keeping a real gap makes the inner dental constriction independent.
        shape.area[29..].copy_from_slice(&[0., 2., 0.]);
        field.deform(&shape, 192);
        assert!(field.passage.loss.active && !field.passage.boundary.active);
    }
    #[test]
    fn seal_handoff_between_dental_and_lip_does_not_leak_or_click() {
        let mut field = MovingField::new(1, 96000.);
        field.continuous = true;
        field.ramp = Some(Box::default());
        let mut shape = Shape::new(1);
        field.passage.resistance = 1.;
        // Pressurize behind a closed dental seal (station 29 = 0, station 30 = 2 mm²)
        // to typical human stop pressure (~700 Pa).
        shape.area[29..].copy_from_slice(&[0., 2., 70.]);
        field.deform(&shape, 192);
        field.wall_delta = ZERO;
        field.wall = ZERO;
        field.continuous = true;
        field.ramp = Some(Box::default());
        for _ in 0..384 {
            field.step(60., 0.);
        }
        // Close station 30 too: hands off from internal loss to boundary.
        shape.area[29..].copy_from_slice(&[0., 0., 65.]);
        field.interpolate();
        field.deform(&shape, 192);
        let mut max_y = 0.0f64;
        for _ in 0..192 {
            max_y = max_y.max(field.step(60., 0.).abs());
        }
        assert!(
            max_y < 1.0,
            "loss->boundary seal handoff leaked: max |dQ| = {max_y}"
        );
    }
    #[test]
    fn flow_across_each_internal_plane_balances_the_three_ports() {
        let mut largest: f64 = 0.;
        for i in 0..N_SCAN {
            let mut model = MovingField::new(i, 96000.);
            // Freeze the walls and let pressure, motion and radiation settle.
            let mut average = ZERO;
            let mut lip = 0.;
            for t in 0..43200 {
                model.step(133., 33.);
                if t >= 24000 {
                    for j in 0..N {
                        average[j] += model.velocity[j] / 19200.;
                    }
                    lip += model.flow / 19200.;
                }
            }
            for j in 0..FACES {
                let expected = if j < 15 { 133. } else { 100. };
                let q = model.passage.measure(j, &average, 133., lip, 33.);
                largest = largest.max((q - expected).abs());
                assert!(
                    (q - expected).abs() < 0.20,
                    "scan {i}, face {j}: {q}, lip {lip}"
                );
            }
        }
        println!("largest internal mean flow error {largest} mL/s");
    }

    #[test]
    fn implicit_drop_never_creates_energy_or_reverses_the_stream() {
        for sign in [-1., 1.] {
            for area in [0., 1e-5, 0.09, 0.35, 2.] {
                let sense = std::array::from_fn(|i| 1. / (1. + i as f64));
                let impulse = std::array::from_fn(|i| sense[i] / (1. + i as f64));
                let loss = Restriction::new(sense, impulse, area, 5., 8., 1., 0.4);
                let mut v = std::array::from_fn(|i| sign * 50. / (i + 1) as f64);
                let energy =
                    |v: &Vector| (0..N).map(|i| v[i] * v[i] * (1. + i as f64)).sum::<f64>();
                let before = energy(&v);
                loss.step(&mut v);
                assert!(energy(&v) < before && sign * dot(&v, &sense) > 0.);
            }
        }
    }

    #[test]
    fn dual_constriction_preserves_both_internal_and_lip_losses() {
        let mut field = MovingField::new(1, 96000.);
        let mut shape = Shape::new(1);
        shape.jet_clarity = 1.0;
        field.passage.resistance = 1.0;
        // Separate velar constriction (j=20) and narrow rounded lip (j=31), open between.
        shape.area[20] = 8.0;
        shape.area[31] = 5.0;
        field.deform(&shape, 192);
        assert!(
            field.passage.loss.active && field.passage.boundary.active,
            "expected both internal and lip restrictions active for dual constriction"
        );
        // Contiguous lip seal still produces only a single boundary pressure drop.
        let mut shape2 = Shape::new(1);
        shape2.jet_clarity = 1.0;
        shape2.area[29..].copy_from_slice(&[0., 0., 0.]);
        field.deform(&shape2, 192);
        assert!(field.passage.boundary.active && !field.passage.loss.active);
    }

    #[test]
    fn place_specific_plosive_burst_distinguishes_bilabial_alveolar_velar() {
        let probe = |j_seal: usize| {
            let mut field = MovingField::new(1, 96000.);
            let mut shape = Shape::new(1);
            field.passage.resistance = 1.0;
            field.passage.plosive_burst = 1.0;
            shape.area[j_seal] = 1.0; // 0.01 cm² tight seal
            field.deform(&shape, 192);
            for _ in 0..384 {
                field.step(120., 0.);
            }
            // Snap seal open
            shape.area[j_seal] = 95.0;
            field.deform(&shape, 192);
            (
                field.passage.burst_env,
                field.passage.burst_hp_hz,
                field.passage.burst_lp_hz,
                field.passage.burst_tau,
                field.passage.burst_sharp,
            )
        };
        let (e_bi, hp_bi, lp_bi, tau_bi, sh_bi) = probe(30);
        let (e_al, hp_al, lp_al, tau_al, sh_al) = probe(26);
        let (e_ve, hp_ve, lp_ve, tau_ve, sh_ve) = probe(20);
        assert!(e_bi > 0.05 && e_al > 0.05 && e_ve > 0.05);
        assert!(hp_bi < hp_ve && hp_ve < hp_al);
        assert!(lp_bi < lp_ve && lp_ve < lp_al);
        assert!(tau_bi < tau_al && tau_al < tau_ve);
        assert!(!sh_bi && sh_al && !sh_ve);
    }

    #[test]
    fn sharp_obstacle_jet_rolls_off_at_high_freq_and_is_bit_exact_when_off() {
        let dt = 1. / 96000.;
        let spec = NoiseSpec::new(27, 29, 26, 1.0e-5).band(9000., 4800.);
        let mut unit = ZERO;
        unit[0] = 1.;
        let run = |nv: f64| {
            let mut j = Jet::default();
            j.configure(spec, 0.14, 1.0, dt, true, nv, unit, unit, unit);
            let mut rng = Rng::new(0x1234_5678);
            let mut v = ZERO;
            let mut outs = Vec::with_capacity(4096);
            for _ in 0..4096 {
                j.step(&mut v, 250., 1.0, &mut rng);
                outs.push(j.output);
            }
            outs
        };
        let leg = run(0.0);
        let nat = run(1.0);
        // Estimate >18 kHz energy via 2nd-order finite difference power vs total RMS^2
        let hf_ratio = |xs: &[f64]| {
            let tot: f64 = xs.iter().map(|x| x * x).sum::<f64>().max(1e-18);
            let d2: f64 = xs
                .windows(3)
                .map(|w| {
                    let d = w[2] - 2. * w[1] + w[0];
                    d * d
                })
                .sum();
            d2 / tot
        };
        assert!(
            hf_ratio(&nat) < hf_ratio(&leg) * 0.55,
            "2-pole Kolmogorov obstacle jet ({}) must roll off >18 kHz much faster than 1-pole ({})",
            hf_ratio(&nat),
            hf_ratio(&leg)
        );
    }

    #[test]
    fn wall_shear_jet_saturates_earlier_than_incisor_obstacle_dipole() {
        let dt = 1. / 96000.;
        let spec = NoiseSpec::new(26, 27, 24, 1.0e-5).band(6000., 1800.);
        let mut unit = ZERO;
        unit[0] = 1.;
        let mut j_wall_leg = Jet::default();
        let mut j_wall_nat = Jet::default();
        let mut j_obst_nat = Jet::default();
        j_wall_leg.configure(spec, 0.04, 1.0, dt, false, 0.0, unit, unit, unit);
        j_wall_nat.configure(spec, 0.04, 1.0, dt, false, 1.0, unit, unit, unit);
        j_obst_nat.configure(spec, 0.04, 1.0, dt, true, 1.0, unit, unit, unit);
        assert!(
            j_wall_nat.sat < j_obst_nat.sat && j_obst_nat.sat < j_wall_leg.sat,
            "expected wall sat ({}) < obstacle sat ({}) < legacy sat ({})",
            j_wall_nat.sat,
            j_obst_nat.sat,
            j_wall_leg.sat
        );
        // At high transient pinch flow (Re ~ 11000), wall shear must be substantially calmer
        // than legacy while staying finite and passive.
        let mut v_leg = ZERO;
        let mut v_nat = ZERO;
        let mut r1 = Rng::new(42);
        let mut r2 = Rng::new(42);
        let (mut e_leg, mut e_nat) = (0.0, 0.0);
        for _ in 0..2048 {
            v_leg[0] = 0.;
            v_nat[0] = 0.;
            j_wall_leg.step(&mut v_leg, 300., 1.0, &mut r1);
            j_wall_nat.step(&mut v_nat, 300., 1.0, &mut r2);
            e_leg += v_leg[0] * v_leg[0];
            e_nat += v_nat[0] * v_nat[0];
        }
        assert!(
            e_nat < e_leg * 0.72 && e_nat > 0.,
            "high-Re wall-shear pinch must saturate cleanly: nat={e_nat} vs leg={e_leg}"
        );
    }

    #[test]
    fn convective_jet_envelope_eliminates_hard_re_crit_chops_and_respects_nv0() {
        let dt = 1. / 96000.;
        let spec = NoiseSpec::new(26, 27, 24, 1.0e-5).band(6000., 1800.);
        let mut unit = ZERO;
        unit[0] = 1.;
        let mut j_leg = Jet::default();
        let mut j_nat = Jet::default();
        j_leg.configure(spec, 0.08, 1.0, dt, false, 0.0, unit, unit, unit);
        j_nat.configure(spec, 0.08, 1.0, dt, false, 1.0, unit, unit, unit);
        let mut r1 = Rng::new(77);
        let mut r2 = Rng::new(77);
        let mut v1 = ZERO;
        let mut v2 = ZERO;
        // Build up steady turbulent flow above RE_CRIT (~10 ms = 960 samples).
        for _ in 0..960 {
            j_leg.step(&mut v1, 220., 1.0, &mut r1);
            j_nat.step(&mut v2, 220., 1.0, &mut r2);
        }
        // Now inject a brief 0.5 ms acoustic zero-crossing dip (q = 0):
        // legacy (NV=0) must drop to exact 0.0 immediately; NV=1 must decay smoothly via
        // the 1.8 ms convective eddy envelope without hard-chopping!
        let mut leg_dip = 0.0;
        let mut nat_dip = 0.0;
        for _ in 0..48 {
            leg_dip += j_leg.step(&mut v1, 0., 1.0, &mut r1).abs();
            nat_dip += j_nat.step(&mut v2, 0., 1.0, &mut r2).abs();
        }
        assert_eq!(leg_dip, 0.0, "NV=0 must remain bit-exact hard RE_CRIT");
        assert!(
            nat_dip > 1e-4,
            "NV=1 convective envelope must bridge brief 0.5 ms acoustic zero crossings smoothly, got {nat_dip}"
        );
        // After sustained zero flow (20 ms), NV=1 jet must fully subside to zero.
        let mut nat_tail = 0.0;
        for _ in 0..1920 {
            nat_tail = j_nat.step(&mut v2, 0., 1.0, &mut r2).abs();
        }
        assert_eq!(nat_tail, 0.0, "NV=1 jet must decay to silence after sustained zero flow");
    }

    #[test]
    fn impinging_incisor_jet_excites_voiced_z_while_wall_duct_stays_quiet() {
        // Female voiced /z/ (open = 0.08 cm^2, pulsed Q = 55 mL/s during 40% open glottal phase,
        // Re_peak ~ 1460 < pipe RE_CRIT = 1800):
        // - Incisor obstacle dipole (`sharp=true`) transitions physically at Re_c ~ 1150 and bridges
        //   glottal closures via asymmetric KH rollup (0.25 ms) + convective decay (1.8 ms).
        // - Wall-parallel duct shear (`sharp=false`) stays completely silent (zero vowel hiss).
        // - Legacy (`NV=0`) stays bit-exact zero below RE_CRIT=1800.
        let dt = 1. / 96000.;
        let spec = NoiseSpec::new(26, 27, 24, 1.0e-5).band(9000., 4800.);
        let mut unit = ZERO;
        unit[0] = 1.;
        let run = |sharp: bool, nv: f64| {
            let mut j = Jet::default();
            j.configure(spec, 0.08, 1.0, dt, sharp, nv, unit, unit, unit);
            let mut r = Rng::new(99);
            let mut v = ZERO;
            let mut e = 0.0;
            // 200 Hz pulsed voiced /z/ (period = 480 samples @ 96 kHz, 40% open phase)
            for t in 0..4800 {
                let q = if (t % 480) < 192 { 55.0 } else { 10.0 };
                let dp = j.step(&mut v, q, 1.0, &mut r);
                if t >= 1920 {
                    e += dp * dp;
                }
            }
            e
        };
        let e_incisor = run(true, 1.0);
        let e_wall = run(false, 1.0);
        let e_leg = run(true, 0.0);
        assert_eq!(e_leg, 0.0, "NV=0 must remain bit-exact silent below RE_CRIT=1800");
        assert_eq!(e_wall, 0.0, "wall-parallel duct must stay silent at Re~1460 (zero vowel hiss)");
        assert!(
            e_incisor > 1e-4,
            "impinging incisor obstacle must excite smooth voiced /z/ at Re~1460, got {e_incisor}"
        );
    }

    #[test]
    fn voiceless_stop_release_produces_bounded_burst_and_smooth_decompression_tail() {
        let probe = |flow_in: f64, nv: f64| {
            let mut field = MovingField::new(1, 96000.);
            let mut shape = Shape::new(1);
            field.passage.resistance = 1.0;
            field.passage.plosive_burst = 1.0;
            field.passage.natural_voice = nv;
            shape.area[26] = 0.5; // 0.005 cm^2 sealed stop (< 0.022 cm^2)
            field.deform(&shape, 192);
            field.wall = ZERO;
            field.wall_delta = ZERO;
            for _ in 0..480 {
                field.step(flow_in, 0.);
            }
            // Snap seal open
            shape.area[26] = 95.0;
            field.deform(&shape, 192);
            field.wall = ZERO;
            field.wall_delta = ZERO;
            let burst_init = field.passage.burst_env;
            let tail_init = field.passage.burst_tail;
            // Step 12 ms (1152 samples @ 96 kHz): fast burst has decayed, tail still bridges smoothly
            for _ in 0..1152 {
                field.step(0., 0.);
            }
            (burst_init, tail_init, field.passage.burst_tail)
        };
        let (b_leg, t_leg, _) = probe(140., 0.0);
        let (b_voiceless, t_voiceless, t_12ms) = probe(140., 1.0);
        // 25 mL/s over 5 ms into a compliant sealed cavity builds ~200 Pa (voiced /d/ pressure),
        // staying below the 280 Pa voiceless aspiration threshold!
        let (_, t_soft, _) = probe(25., 1.0);
        assert!(b_leg > 0.05 && t_leg == 0.0, "NV=0 must leave decompression tail bit-exact 0");
        assert!(
            b_voiceless > 0.10 && b_voiceless <= 1.06,
            "voiceless stop burst must be active & soft-bounded (<=1.05): {b_voiceless}"
        );
        assert!(
            t_voiceless > 0.15 && t_12ms > t_voiceless * 0.30,
            "voiceless stop must carry ~14 ms post-release decompression tail: init={t_voiceless}, 12ms={t_12ms}"
        );
        assert!(
            t_soft < t_voiceless * 0.35,
            "low-pressure voiced stop must not trigger strong voiceless aspiration tail: soft={t_soft} vs vl={t_voiceless}"
        );
    }

    #[test]
    fn stop_release_burst_yields_steady_jet_to_prevent_alveolar_double_counting() {
        let dt = 1. / 96000.;
        let spec = NoiseSpec::new(26, 27, 24, 1.0e-5).band(9000., 4800.);
        let mut unit = ZERO;
        unit[0] = 1.;
        let measure = |burst_smooth: f64, nv: f64| {
            let mut field = MovingField::new(1, 96000.);
            field.passage.natural_voice = nv;
            field.passage.jets = 1.0;
            field.passage.burst_smooth = burst_smooth;
            field.passage.release[0].configure(spec, 0.06, 1.0, dt, true, nv, unit, unit, unit);
            let mut v = ZERO;
            let mut e = 0.0;
            for t in 0..960 {
                v[0] = 240.;
                field.passage.burst_smooth = burst_smooth;
                field.passage.background(&mut v);
                if t >= 480 {
                    e += field.passage.last_oral_hf * field.passage.last_oral_hf;
                }
            }
            e
        };
        let e_steady = measure(0.0, 1.0);
        let e_during_burst = measure(0.75, 1.0);
        let e_leg_steady = measure(0.0, 0.0);
        let e_leg_burst = measure(0.75, 0.0);
        assert_eq!(e_leg_steady, e_leg_burst, "NV=0 must be bit-exact invariant to burst_smooth");
        assert!(
            e_during_burst < e_steady * 0.10 && e_during_burst > 0.,
            "steady jet must yield smoothly during active stop-release shock: burst={e_during_burst} vs steady={e_steady}"
        );
    }

    #[test]
    fn curle_shadle_tanh_saturation_preserves_steady_fricatives_and_caps_pinch_surges() {
        let dt = 1. / 96000.;
        let spec = NoiseSpec::new(26, 27, 24, 1.0e-5).band(9000., 4800.);
        let mut unit = ZERO;
        unit[0] = 1.;
        let measure = |flow_ml_s: f64, open_cm2: f64, nv: f64| {
            let mut field = MovingField::new(1, 96000.);
            field.passage.natural_voice = nv;
            field.passage.jets = 1.0;
            field.passage.release[0].configure(spec, open_cm2, 1.0, dt, true, nv, unit, unit, unit);
            let mut v = ZERO;
            let mut e = 0.0;
            for t in 0..1920 {
                v[0] = flow_ml_s;
                field.passage.background(&mut v);
                if t >= 960 {
                    e += field.passage.last_oral_hf * field.passage.last_oral_hf;
                }
            }
            sqrt(e / 960.)
        };
        // Normal steady /s/ (Q = 180 mL/s, A = 0.10 cm^2 -> Re ~ 4280): tanh stays linear!
        let s_leg = measure(180., 0.10, 0.0);
        let s_nat = measure(180., 0.10, 1.0);
        // Explosive transient pinch surge (Q = 380 mL/s, A = 0.03 cm^2 -> Re ~ 16500): capped!
        let surge_leg = measure(380., 0.03, 0.0);
        let surge_nat = measure(380., 0.03, 1.0);
        // Normalized by steady /s/, natural physics cuts pinch-to-fricative spike ratio sharply!
        let ratio_leg = surge_leg / s_leg.max(1e-12);
        let ratio_nat = surge_nat / s_nat.max(1e-12);
        assert!(
            ratio_nat < ratio_leg * 0.55,
            "Curle-Shadle tanh saturation must curb stop-pinch surge ratio vs steady /s/: nat={ratio_nat:.2} vs leg={ratio_leg:.2}"
        );
        assert!(
            s_nat > s_leg * 0.85,
            "steady /s/ must not be damped by pinch ceiling: s_nat={s_nat:.3} vs s_leg={s_leg:.3}"
        );
    }

    #[test]
    fn sequential_stop_decompression_separates_transient_peak_from_aspiration_tail() {
        let mut field = MovingField::new(1, 96000.);
        field.passage.natural_voice = 1.0;
        field.passage.plosive_burst = 1.0;
        field.passage.burst_env = 1.0;
        field.passage.burst_tail = 1.0;
        field.passage.burst_tau = 0.0042;
        field.passage.burst_hp_hz = 2350.;
        field.passage.burst_lp_hz = 8800.;
        field.passage.burst_sharp = true;
        // At t=0.25 ms (24 samples), transient burst_smooth is already rising fast while
        // sequential aspiration tail (2.5 ms attack) stays low (< 0.15), then peaks around 4-6 ms!
        let mut v = ZERO;
        let mut tail_early = 0.;
        let mut tail_mid = 0.;
        for t in 0..600 {
            field.passage.background(&mut v);
            if t == 24 {
                tail_early = field.passage.burst_tail_smooth;
            }
            if t == 480 {
                tail_mid = field.passage.burst_tail_smooth;
            }
        }
        assert!(
            tail_early < 0.15 && tail_mid > tail_early * 2.5,
            "aspiration tail must rise sequentially after initial stop release: early={tail_early:.3} mid={tail_mid:.3}"
        );
    }
}

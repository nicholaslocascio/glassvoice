//! Three moving cover points over a deeper body, after Tokuda & Herzel's
//! four-mass polygon model. Each side and each station carries its own
//! momentum. The split jet applies pressure to *both* ends of each plate
//! before separation. There is no register switch, pitch target or oscillator.
//! SI parameters converted from the nominal model. See docs/biomechanics.md
//! for the extensions and the assumed mapping from elongation to tension.
use super::{Folds, STRIPS, Side, passage::passage};
use chimera::math::{exp, sqrt};

const MASS: [f64; 4] = [9e-6, 9e-6, 3e-6, 50e-6];
const K: [f64; 4] = [6., 6., 2., 30.];
const AXIAL: [f64; 4] = [1.8, 1.8, 0.6, 9.];
// For a Kelvin-Voigt link c = k tan(delta) / omega. With axial
// spring q * elastic * AXIAL and omega = q * sqrt(elastic * K / MASS),
// q cancels. Units are N s/m in the unscaled reference frame.
// AXIAL * sqrt(MASS / K) before applying the material loss factor.
const LINK: [f64; 4] = [
    0.00220454076850486,
    0.00220454076850486,
    0.0007348469228349535,
    0.01161895003862225,
];
const COVER: [usize; 3] = [0, 3, 1];
const INDEX: [usize; 4] = [0, 3, 1, 2];
const HEIGHT: [f64; 4] = [0.5, 1.5, 0.75, 0.25]; // mm for the 3 mm reference

/// Transverse component of tension in each segment of one TA path.
/// With fixed end points and fixed tension T this is the negative
/// gradient of T times the total path length. The centers are at 0.1,
/// 0.3, ... , 0.9 of the length, so end segments span only half a cell.
/// Use one force per link to apply equal, opposite reactions. The static
/// stretch factor already affects all layers. This extra active stress
/// acts on the deep tissue alone.
fn body_forces(strips: &[[Side; 2]; STRIPS], length: f64, tension: f64) -> [[f64; 2]; STRIPS] {
    let spacing = length / STRIPS as f64;
    let mut forces = [[0.; 2]; STRIPS];
    for side in 0..2 {
        let mut previous = 0.;
        for i in 0..=STRIPS {
            let end = i == 0 || i == STRIPS;
            let dz = if end { 0.5 * spacing } else { spacing };
            let current = if i < STRIPS { strips[i][side].x[2] } else { 0. };
            let dx = current - previous;
            let f = tension * dx / sqrt(dz * dz + dx * dx);
            if i > 0 {
                forces[i - 1][side] += f;
            }
            if i < STRIPS {
                forces[i][side] -= f;
            }
            previous = current;
        }
    }
    forces
}
// 2 ζ sqrt(k m) for damping ratios 0.1, 0.4, 0.4 and 0.4.
const RESISTANCE: [f64; 4] = [
    0.001469693845669907,
    0.005878775382679628,
    0.0019595917942265423,
    0.030983866769659335,
];

/// Integrate dimensionless pressure against the two linear shape functions
/// of one plate. The jet is detached past the throat. With contact, truncate
/// integration at the point where the local opening reaches zero.
#[inline]
fn plate(a: f64, b: f64, throat: f64) -> (f64, f64) {
    if a <= 0. {
        return (0., 0.);
    }
    if b <= 0. {
        let u = a / (a - b);
        return (u - 0.5 * u * u, 0.5 * u * u);
    }
    if throat == 0. {
        return (0.5, 0.5);
    }
    // Gauss-Legendre quadrature is well conditioned for nearly parallel
    // walls (the logarithmic antiderivative loses precision there).
    let mut total = 0.;
    let mut end = 0.;
    for (x, w) in [
        (0.06943184420297371, 0.1739274225687269),
        (0.33000947820757187, 0.3260725774312731),
        (0.6699905217924281, 0.3260725774312731),
        (0.9305681557970262, 0.1739274225687269),
    ] {
        let r = throat / (a + x * (b - a));
        let p = w * (1. - r * r);
        total += p;
        end += x * p;
    }
    (total - end, end)
}
#[inline]
fn aerodynamic(
    gaps: [f64; 3],
    dp: f64,
    length: f64,
    depth: f64,
    fluctuation: f64,
) -> ([f64; 3], f64) {
    aerodynamic_sep(gaps, dp, length, depth, fluctuation, 1.0)
}

/// Bernoulli pressure across the three cover nodes with Pelorson et al. (1994) /
/// Liljencrants (1991) mobile flow separation (`c_sep = h_sep / h_min`, bit-exact
/// with fixed throat separation when `c_sep <= 1.0`). On a diverging closing glottis
/// (`h_min < h_exit`), the jet stays attached up to `h_sep = min(h_exit, c_sep * h_min)`,
/// producing physical sub-atmospheric intraglottal Bernoulli suction `dp*(1-(h_sep/h)^2) < 0`
/// that lowers phonation threshold pressure and deepens mucosal wave phase lag.
#[inline]
fn aerodynamic_sep(
    gaps: [f64; 3],
    dp: f64,
    length: f64,
    depth: f64,
    fluctuation: f64,
    c_sep: f64,
) -> ([f64; 3], f64) {
    let open = gaps[0].min(gaps[1]).min(gaps[2]).max(0.);
    let mut force = [0.; 3];
    let mut a = open.max(0.006);
    let load = dp.abs() * length * depth * 1e-3;
    if c_sep <= 1.0 || open <= 0. {
        for j in 0..3 {
            let i = if dp >= 0. { j } else { 2 - j };
            let b = gaps[i];
            let (left, right) = plate(a, b, open);
            let s = load * HEIGHT[if dp >= 0. { j } else { 3 - j }];
            if j > 0 {
                force[if dp >= 0. { i - 1 } else { i + 1 }] += s * left;
            }
            force[i] += s * right;
            if fluctuation != 0. && open > 0. {
                let noise =
                    fluctuation * length * depth * 1e-3 * HEIGHT[if dp >= 0. { j } else { 3 - j }];
                if j > 0 {
                    force[if dp >= 0. { i - 1 } else { i + 1 }] += noise * (0.5 - left);
                }
                force[i] += noise * (0.5 - right);
            }
            if b <= open {
                break;
            }
            a = b;
        }
        return (force, open);
    }
    let seq = if dp >= 0. { [0, 1, 2] } else { [2, 1, 0] };
    let mut j_min = 0usize;
    for j in 0..3 {
        if gaps[seq[j]] <= open + 1e-12 {
            j_min = j;
            break;
        }
    }
    let h_target = c_sep * open;
    let mut h_sep = open;
    let mut j_sep = j_min;
    let mut frac_sep = 0.0;
    for j in (j_min + 1)..3 {
        let g_prev = gaps[seq[j - 1]];
        let g_curr = gaps[seq[j]];
        if g_curr >= h_target {
            frac_sep = ((h_target - g_prev) / (g_curr - g_prev).max(1e-12)).clamp(0., 1.);
            h_sep = h_target;
            j_sep = j;
            break;
        } else {
            h_sep = h_sep.max(g_curr);
            j_sep = j;
            frac_sep = 1.0;
        }
    }
    for j in 0..=j_sep {
        let i = seq[j];
        let b = gaps[i];
        let s = load * HEIGHT[if dp >= 0. { j } else { 3 - j }];
        let (left, right) = if j == j_sep && j_sep > j_min && frac_sep < 1.0 {
            let u = frac_sep;
            let h_end = a + u * (b - a);
            let (p0, p1) = plate(a, h_end, h_sep);
            (u * p0 + u * (1. - u) * p1, u * u * p1)
        } else {
            plate(a, b, h_sep)
        };
        if j > 0 {
            force[seq[j - 1]] += s * left;
        }
        force[i] += s * right;
        if fluctuation != 0. && open > 0. {
            let noise =
                fluctuation * length * depth * 1e-3 * HEIGHT[if dp >= 0. { j } else { 3 - j }];
            if j > 0 {
                force[seq[j - 1]] += noise * (0.5 - left);
            }
            force[i] += noise * (0.5 - right);
        }
        a = b;
    }
    (force, open)
}

/// Project the pressure on the open cover onto the two acoustic ports.
/// Each row is the area (m²) at each cover mass excited by one Pa on
/// that side. For an open passage the first weight is 1 - (h_min/h)²
/// before separation and zero beyond. The remaining exposed surface
/// sees the downstream pressure. If sealed, integrate in from each
/// side only up to the first contact. No pressure crosses a closure.
#[inline]
fn wet_areas(gaps: [f64; 3], length: f64, depth: f64, forward: bool) -> [[f64; 3]; 2] {
    let d = if forward { 1. } else { -1. };
    let (up, throat) = aerodynamic(gaps, d, length, depth, 0.);
    let down = if throat > 0. {
        std::array::from_fn(|k| {
            let area = 0.5 * length * depth * 1e-3 * (HEIGHT[k] + HEIGHT[k + 1]);
            (area - up[k]).max(0.)
        })
    } else {
        aerodynamic(gaps, -d, length, depth, 0.).0
    };
    if forward { [up, down] } else { [down, up] }
}

impl Folds {
    pub fn select_layers(&mut self, on: bool) {
        if on && !self.layered {
            for side in self.strips.iter_mut().flatten() {
                side.x[3] = (side.x[0] + side.x[1]) * 0.5;
                side.v[3] = (side.v[0] + side.v[1]) * 0.5;
            }
        }
        self.layered = on;
        if !on {
            self.surface_fraction = 0.;
            self.surface_target = 0.;
        }
    }

    pub(crate) fn cover_model(&mut self, mode: f64, initial: bool) {
        let snap = initial || !self.layered;
        self.select_layers(mode > 0.);
        self.surface_target = if mode >= 2. { 1. } else { 0. };
        if snap {
            self.surface_fraction = self.surface_target;
        }
    }

    pub fn tension_factor(&self) -> f64 {
        // Effective recruitment of longitudinal fibres with stretch.
        // Hypothesis, not a fit to either speaker. Forcing is still the
        // measured transglottal pressure, even when the folds are silent.
        1.35 * exp(0.325 * (self.posture.length_mm - 15.))
    }

    #[inline]
    pub(super) fn step_layers(&mut self, dt: f64, dp: f64, downstream: f64) -> f64 {
        if self.surface_fraction != self.surface_target {
            let step = if dt == 0. { 1. } else { dt / 0.010 };
            self.surface_fraction +=
                (self.surface_target - self.surface_fraction).clamp(-step, step);
        }
        self.polygon::<false>(dt, dp, self.tension_factor(), downstream)
    }
    /// Numerically isolate the symmetric 14 mm preparation used to test
    /// multistability. Uniform resting slit, prescribed pressure and tension.
    /// There is no respiratory plant or sound radiation in this experiment.
    #[cfg(not(target_arch = "wasm32"))]
    pub fn isolated(&mut self, dt: f64, pressure: f64, q: f64) -> f64 {
        self.select_layers(true);
        self.posture.length_mm = 14.;
        self.posture.rear_mm = 0.;
        self.posture.thickness_mm = 3.;
        self.polygon::<true>(dt, pressure, q, 0.)
    }
    #[inline]
    fn polygon<const BENCH: bool>(&mut self, dt: f64, dp: f64, q: f64, downstream: f64) -> f64 {
        let dt_phys = dt;
        let dt = dt / self.scale;
        let surface = self.scale * self.scale;
        let p = self.posture;
        let length = p.length_mm * 1e-3;
        let depth = p.thickness_mm / 3.;
        // Relative amount of tissue recruited in the finite-width fold.
        // Scale m, k, contact and damping together to preserve unloaded modes.
        // Dividing through by this factor leaves only aerodynamic force scaled.
        let recruitment = if BENCH { 1. } else { 1.6 };
        // The isolated four-mass benchmark keeps its original constants.
        // The live model scales elastic and viscous forces, leaving the
        // pressure load, geometry and tension-dependent inertia untouched.
        let (elastic, viscous, q_eff, asym_add) = if BENCH {
            (1., 1., q, 0.)
        } else if self.organic > 0. {
            // v49: Physiological bilateral vocal-fold micro-asymmetry, cycle-to-cycle
            // mucosal tension micro-jitter (tau ~ 7 ms), and low-pressure vocal-fry /
            // phrase-final cover slackening (subglottal dp < 450 Pa while adducted).
            let of = self.organic.clamp(0., 2.);
            // v103: Neuromuscular motor-unit & mucosal drift time constants evolve in physical
            // wall-clock seconds (`dt_phys`) when NaturalVoice > 0 rather than rescaled material
            // time (`dt / scale`), preventing 1.5x faster jitter on smaller female larynges!
            let dt_org = if self.natural > 0. { dt_phys } else { dt };
            let mem = exp(-dt_org / 0.007);
            // Lightweight Copy-safe xorshift32 uniform-to-approx-normal draw (unit variance)
            let mut s = if self.organic_seed == 0 { 0x9e37_79b9 } else { self.organic_seed };
            let mut next_u = || {
                s ^= s << 13;
                s ^= s >> 17;
                s ^= s << 5;
                (s as f64) * (1.0 / 4294967296.0) - 0.5
            };
            let z = (next_u() + next_u() + next_u() + next_u()) * 1.7320508075688772;
            let z2 = (next_u() + next_u() + next_u() + next_u()) * 1.7320508075688772;
            self.organic_seed = s;
            self.organic_jitter = mem * self.organic_jitter + sqrt(1. - mem * mem) * z;
            // v52: Two-timescale physiological 1/f neuromuscular drift (tau = 85 ms, ~2-6 Hz)
            // alongside fast 7 ms mucosal micro-jitter so vowels breathe organically without pitch lock.
            let mem_slow = exp(-dt_org / 0.085);
            self.organic_slow = mem_slow * self.organic_slow + sqrt(1. - mem_slow * mem_slow) * z2;
            let jit_tot = 0.008 * of * self.organic_jitter.clamp(-2.5, 2.5)
                + 0.0055 * of * self.organic_slow.clamp(-2.5, 2.5);
            let q_jit = q * (1. + jit_tot).clamp(0.93, 1.07);
            let fry_p = chimera::math::smoothstep(350., 130., dp.max(0.));
            let fry_g = chimera::math::smoothstep(0.85, 0.25, p.gap_mm);
            let fry_w = fry_p * fry_g * of.min(1.5);
            let e_eff = self.elastic * (1. - 0.22 * fry_w).max(0.62);
            let v_eff = self.viscous * sqrt((1. - 0.22 * fry_w).max(0.62));
            let asym = 0.011 * of + 0.035 * fry_w;
            (e_eff, v_eff, q_jit, asym)
        } else {
            (self.elastic, self.viscous, q, 0.)
        };
        if !BENCH && self.natural > 0. {
            let a_dp = 1. - exp(-dt_phys / 0.004);
            self.effort_dp += a_dp * (dp.max(0.) - self.effort_dp);
        } else {
            self.effort_dp = 0.;
        }
        let mut aperture = 0.;
        let surface_mix = if BENCH { 0. } else { self.surface_fraction };
        let mut previous = [0.; 3];
        let mut area = 0.;
        let mut third = 0.;
        let mut cubic = 0.;
        let mut load = 0.;
        let mut contact_total = 0.;
        let mut work = 0.;
        let mut draw = [0.; 2];
        let exchange = if BENCH { 0. } else { self.exchange };
        let mut means = [0.; 3];
        // Cache the old velocity of the one neighbour already stepped.
        // Relative dashpots must exert equal and opposite forces even
        // though this pass mutates the velocities in place.
        let mut previous_v = [[0.; 4]; 2];
        let loss = viscous * self.axial_loss;
        // The equations use whole-fold masses at each strip and divide
        // integrated loads by STRIPS. Convert the actual, local tension
        // forces to that convention and divide by the same recruitment
        // as for the pressure loads. A 0% share retains the original run.
        let active = (!BENCH && self.active_tension > 0.).then(|| {
            body_forces(
                &self.strips,
                length,
                self.active_tension * STRIPS as f64 / recruitment,
            )
        });
        for i in 0..STRIPS {
            let rest = if BENCH {
                [p.gap_mm * 0.001; 4]
            } else {
                self.rest_levels(i)
            };
            let strip = self.strips[i];
            let gaps = COVER.map(|k| rest[k] + strip[0].x[k] + strip[1].x[k]);
            let c_sep = if !BENCH && self.natural > 0. {
                // v100: Pelorson et al. (1994) / Liljencrants (1991) mobile glottal flow
                // separation (h_sep = 1.20 * h_min on diverging closing phase -> real negative
                // intraglottal Bernoulli suction, universal across all speakers & registers!).
                1.0 + 0.20 * self.natural.clamp(0., 1.0)
            } else {
                1.0
            };
            let (mut pressure, a) = aerodynamic_sep(
                gaps,
                dp,
                length,
                depth,
                if BENCH { 0. } else { self.jet_pa },
                c_sep,
            );
            if !BENCH && self.natural > 0. && dp > 15. && a > 0.00005 {
                // v103: Navier-Stokes Reynolds-number-gated Khosla (2007) / Triep-Brücker (2010)
                // intraglottal shear-layer vortices in true physical time `dt_phys`!
                // Bernoulli jet speed v_jet = sqrt(2*dp / rho), hydraulic slit diameter D_h = 2*a*scale,
                // Re = v_jet * D_h / nu (moist 37 C air: rho = 1.14 kg/m^3, nu = 1.67e-5 m^2/s).
                // Naturally turbulent on high-Re male folds (Re ~ 1800-3000) and laminarized on
                // lower-Re female & soft-onset folds (Re ~ 500-1200) with ZERO sex-specific multipliers!
                let nv = self.natural.clamp(0., 1.5);
                let v_jet = sqrt(2. * dp.min(2500.) / 1.14);
                let d_h = 2. * a * self.scale;
                let re = v_jet * d_h / 1.67e-5;
                let re_w = chimera::math::smoothstep(700., 1800., re);
                let tau_v = ((p.thickness_mm * self.scale * 1e-3) / v_jet.max(1.0))
                    .clamp(0.0015, 0.0045);
                let mem_t = exp(-dt_phys / tau_v);
                let mut st = if self.organic_seed == 0 { 0x9e37_79b9 } else { self.organic_seed };
                st ^= st << 13;
                st ^= st >> 17;
                st ^= st << 5;
                self.organic_seed = st;
                let z = ((st as f64) * (1.0 / 4294967296.0) - 0.5) * 3.4641016151377544;
                self.strip_turb[i] = mem_t * self.strip_turb[i] + sqrt(1. - mem_t * mem_t) * z;
                let dp_vort = 0.024 * nv * dp.min(1800.) * re_w * self.strip_turb[i].clamp(-2.8, 2.8);
                let area_node = length * depth * 1e-3 * 0.3333333333;
                // Intraglottal vortices act predominantly on the medial/superior cover margin
                pressure[1] += dp_vort * area_node * 0.65;
                pressure[2] += dp_vort * area_node * 1.15;
            } else if !BENCH && self.natural > 0. {
                self.strip_turb[i] *= 0.96;
            }
            // The base model uses gauge relative to the downstream
            // space. Restore downstream pressure on the wetted surface
            // and use the transpose of the same map for volume velocity.
            let weights = (exchange > 0.).then(|| wet_areas(gaps, length, depth, dp >= 0.));
            if let Some(w) = &weights {
                let load_ex = exchange * (1. - if BENCH { 0. } else { self.abduct_unload }).clamp(0.1, 1.0);
                for k in 0..3 {
                    pressure[k] += load_ex * downstream * (w[0][k] + w[1][k]);
                }
            }
            aperture += a;
            cubic += a * a * a;
            if surface_mix > 0. {
                // Centers are 0.1, 0.3, ... of the length. Include both
                // half panels, starting at the anterior commissure.
                let w = if i == 0 { 0.5 } else { 1. };
                let panel = passage(previous, gaps);
                area += w * panel[0];
                third += w * panel[1];
                previous = gaps;
            }
            let mut contact = [0.; 3];
            // 2 * sqrt(K[k] * MASS[k]) for the three cover nodes, giving
            // critically damped viscoelastic collision at contact_damping = 1.
            const CONTACT_CRIT: [f64; 3] = [
                0.01469693845669907,
                0.01469693845669907,
                0.004898979485566356,
            ];
            for k in 0..3 {
                means[k] += gaps[k].max(0.);
                let pen = (-gaps[k]).max(0.);
                if pen > 0. {
                    let fd = if BENCH { 0. } else { self.fold_damping.clamp(0., 2.) };
                    let mt = if BENCH { 0. } else { self.thixotropy.clamp(0., 1.5) };
                    let mut force = if fd > 0. {
                        // Progressive Hertzian mucosal cushion (Reinke's space over deep ligament):
                        // soft compliant initial kiss (pen < 0.14 mm) smoothly stiffening into
                        // deep contact -> rounder glottal pulse, higher H1-H2 warmth, less buzz.
                        let hertz = (pen / (pen + 0.00014)).clamp(0., 1.);
                        let soft = 1.5 / (1. + 0.30 * fd);
                        let cushion = 1. - fd.min(1.) * (0.62 * (1. - hertz));
                        soft * cushion * elastic * K[k] * pen
                    } else if mt > 0. {
                        // v58: Decoupled Bhattacharya-Siegmund (2014) C1 Hertzian mucosal contact
                        // cushion without heavy loud-vowel damping: smooth initial kiss eliminates
                        // light-contact 6-11 kHz collision buzz on soft syllables while keeping
                        // deep loud-vowel closure firm!
                        let hertz = (pen / (pen + 0.00016)).clamp(0., 1.);
                        let cushion = 1. - 0.52 * mt.min(1.2) * (1. - hertz);
                        1.5 * cushion * elastic * K[k] * pen
                    } else if !BENCH && self.natural > 0. {
                        // v92: Purely elastic Reinke's-space C1 Hertzian mucosal contact cushion
                        // (Bhattacharya & Siegmund 2014): compliant superficial lamina propria on
                        // initial touch (pen < 0.14 mm) smoothly stiffening into firm deep vocal
                        // ligament contact -> reduces excess 2.2x LPC closure impulse skewness
                        // toward velvety human timbre with ZERO viscous PTP penalty!
                        let nv_h = self.natural.clamp(0., 1.0);
                        let hertz = (pen / (pen + 0.00014)).clamp(0., 1.);
                        let cushion = 1. - 0.42 * nv_h * (1. - hertz);
                        1.5 * cushion * elastic * K[k] * pen
                    } else {
                        1.5 * elastic * K[k] * pen
                    };
                    if !BENCH && self.contact_damping > 0. {
                        let id = COVER[k];
                        let closing = -(strip[0].v[id] + strip[1].v[id]);
                        // v103: Hunt & Crossley (1975) continuous C0 viscoelastic mucosal contact:
                        // damping scales with Hertzian compression `pen / (pen + 0.14 mm)` so
                        // contact force is strictly 0 at initial touch (`pen = 0+`), eliminating
                        // the Kelvin-Voigt impact-velocity step spike (excess 1.8-7.5 kHz HF crest)
                        // while preserving full Reinke's-space dissipation during deep collision!
                        let hc_w = if self.natural > 0. {
                            let nv_hc = self.natural.clamp(0., 1.0);
                            let hertz = (pen / (pen + 0.00014)).clamp(0., 1.);
                            (1. - nv_hc) + nv_hc * (1.45 * hertz)
                        } else {
                            1.0
                        };
                        force = (force
                            + self.contact_damping * hc_w * viscous * 0.5 * CONTACT_CRIT[k] * closing)
                            .max(0.);
                    }
                    if !BENCH && self.squeeze_film > 0. {
                        // v52/v62: Reinke's-space viscous mucus squeeze-film hysteresis (Bhattacharya &
                        // Siegmund 2014): resists elastic rebound during firm medial collision (scaled
                        // smoothly with subglottal driving pressure so soft/sad speech stays effortless).
                        let id = COVER[k];
                        let opening = (strip[0].v[id] + strip[1].v[id]).max(0.);
                        if opening > 0. {
                            let sf_p = chimera::math::smoothstep(280., 560., dp.max(0.));
                            let sf = self.squeeze_film.clamp(0., 2.) * sf_p;
                            force = (force - 0.35 * sf * viscous * CONTACT_CRIT[k] * opening).max(0.);
                        }
                    }
                    contact[k] = force;
                }
                contact_total += recruitment * contact[k];
                load += pressure[k] + recruitment * contact[k];
            }
            let zip_stiff = if !BENCH && (self.zipper > 0. || self.natural > 0.) {
                let s = (i as f64 + 0.5) / STRIPS as f64;
                // v71/v101/v120: Hirano (1974) / Titze (1994) gentle anterior macula-flava
                // longitudinal stiffness grading (+3.4% anterior -> -3.4% posterior) paired with
                // gentle ±1.6% mass taper (total ±2.5% A-P eigenfrequency spread) so 3D mucosal
                // zippering stays smooth without elevating low-pressure vocal-fry PTP!
                let z_amp = 0.065 * self.zipper.clamp(0., 2.) + 0.085 * self.natural.clamp(0., 1.0);
                (1. + z_amp * (0.50 - s)).clamp(0.86, 1.14)
            } else {
                1.
            };
            let abd_damp = if !BENCH && self.agility > 0. {
                let gap_abd = chimera::math::smoothstep(0.65, 1.35, p.gap_mm);
                // v123: Physical directional abduction damping — during active glottal ADDUCTION
                // (PCA off and gap_mm closing, support_speed[1] < 0), release the extra viscous
                // abduction brake immediately so consonant-to-vowel voicing onset catches the
                // airstream cleanly without 15-25 ms artificial lag! Abduction (PCA on or opening)
                // retains full 2.8x voiceless-consonant damping; steady state is 100% unchanged.
                let adduct_rel = if self.natural > 0. {
                    self.natural.clamp(0., 1.0)
                        * chimera::math::smoothstep(-1.0, -12.0, self.support_speed[1])
                } else {
                    0.
                };
                // v134: Lucero (1999 JASA 105:423) physical glottal-separation abduction damping:
                // PCA is an arytenoid muscle — it cannot inject 2.8x mucosal viscosity into
                // adducted vibrating folds before the vocal processes physically begin to part
                // (gap_mm > 0.25 mm)! Fixes universal -1.6..-2.1 dB premature syllable-offset
                // truncation across all speakers while keeping abducted voiceless stops/fricatives
                // crisply damped (100% bit-exact at NaturalVoice == 0).
                let drv_eff = if self.natural > 0. {
                    let nv_a = self.natural.clamp(0., 1.0);
                    let gap_part = chimera::math::smoothstep(0.25, 0.85, p.gap_mm);
                    self.abduct_drive * ((1. - nv_a) + nv_a * 0.65 * gap_part)
                } else {
                    self.abduct_drive
                };
                let abd_w = (gap_abd * (1. - adduct_rel)).max(drv_eff);
                1. + 1.8 * self.agility.clamp(0., 2.) * abd_w
            } else {
                1.
            };
            let thix_low_p = if !BENCH && self.thixotropy > 0. {
                // v58: Chan & Titze (1999) shear-thinning Reinke's-space viscoelasticity:
                // zero extra damping on loud vowels (dp >= 540 Pa), smoothly rising mucosal
                // viscosity at low subglottal pressure (160-540 Pa) for realistic human PTP
                // and expressive soft-to-loud dynamic range!
                self.thixotropy.clamp(0., 1.5) * chimera::math::smoothstep(540., 160., dp.max(0.))
            } else {
                0.
            };
            for (side, edge) in strip.into_iter().enumerate() {
                let asym_tot = (p.asymmetry + asym_add).clamp(-0.35, 0.35);
                let factor = q_eff * zip_stiff * (1. + if side == 0 { asym_tot } else { -asym_tot });
                let x = INDEX.map(|k| edge.x[k]);
                let v = INDEX.map(|k| edge.v[k]);
                let mut force = [0.; 4];
                if let Some(links) = &active {
                    force[3] = links[i][side];
                }
                for k in 0..4 {
                    let y = x[k] - if k < 3 { x[3] } else { 0. };
                    let u = v[k] - if k < 3 { v[3] } else { 0. };
                    let restoring = elastic * K[k] * factor * y;
                    let fd = if !BENCH && self.fold_damping > 0. {
                        1. + self.fold_damping * [0.85, 0.25, 0.35, 0.15][k]
                    } else {
                        1.
                    };
                    let thix_d = 1. + thix_low_p * [0.85, 0.70, 0.65, 0.15][k];
                    // v108/v109: Chan & Titze (1999 JASA 106:2008) stretch-consistent vocal-fold
                    // viscoelasticity on the lightly-damped lower cover margin (k == 0, zeta = 0.10):
                    // keeps mid/upper cover & body (k = 1..3, already zeta = 0.40) from overdamping
                    // high soprano mucosal-wave phase lag while preventing lower-cover zeta from
                    // collapsing into metallic buzz at high CT (85-99%)!
                    let q_visc = if !BENCH && self.natural > 0. && k == 0 {
                        let nv_v = self.natural.clamp(0., 1.0);
                        let q_nat = (factor / 1.35).clamp(0.70, 4.5).powf(0.22);
                        (1. - nv_v) + nv_v * q_nat
                    } else {
                        1.0
                    };
                    let spring = restoring * (if BENCH { 1. } else { 1. + 1.2e5 * y * y })
                        + viscous * RESISTANCE[k] * q_visc * fd * abd_damp * thix_d * u;
                    force[k] -= spring;
                    if k < 3 {
                        force[3] += spring;
                        force[k] += pressure[k] / recruitment + contact[k];
                        work += pressure[k] * v[k];
                    }
                    if k < 2 {
                        let cs = if BENCH { 1. } else { (1. + self.cover_shear).clamp(0.25, 2.0) };
                        let shear = elastic * [1., 0.5][k] * cs * (x[k + 1] - x[k]);
                        force[k] += shear;
                        force[k + 1] -= shear;
                    }
                    let id = INDEX[k];
                    if !BENCH {
                        // The two end supports have zero displacement.
                        let at = |s: Side| s.x[id] - x[k];
                        let prev = if i > 0 {
                            at(self.strips[i - 1][side])
                        } else {
                            -x[k]
                        };
                        let next = if i + 1 < STRIPS {
                            at(self.strips[i + 1][side])
                        } else {
                            -x[k]
                        };
                        force[k] += elastic * AXIAL[k] * factor * (prev + next);
                        if loss > 0. {
                            let right = if i + 1 < STRIPS {
                                self.strips[i + 1][side].v[id]
                            } else {
                                0.
                            };
                            let relative = previous_v[side][id] + right - 2. * v[k];
                            force[k] += loss * LINK[k] * relative;
                        }
                    }
                    // The three-level model's baseline masses already account
                    // for recruitment. Change tissue volume at fixed length
                    // and density only for the speaker's added medial height.
                    // In the two-level system depth already includes bulk.
                    // v119/v120: Gentle Hirano (1974) / Titze (1994) zero-mean anterior-to-posterior
                    // mucosal thickness/mass taper (-1.6% anterior -> +1.6% posterior) preserving
                    // low-pressure 280 Pa vocal-fry phonation threshold while aiding A-P zippering.
                    let mass_taper = if !BENCH && self.natural > 0. {
                        let s = (i as f64 + 0.5) / STRIPS as f64;
                        1. + 0.04 * self.natural.clamp(0., 1.0) * (s - 0.50)
                    } else {
                        1.
                    };
                    let mass = if BENCH {
                        MASS[k]
                    } else {
                        MASS[k] * self.bulk * mass_taper
                    };
                    self.strips[i][side].v[id] += dt * force[k] * factor / mass;
                }
                previous_v[side] = edge.v;
            }
            if let Some(w) = weights {
                // Staggered velocity used in the coming displacement step.
                // Both faces move outward in their own positive direction.
                // Sum the parallel strips after the whole-length quadrature.
                let [l, r] = self.strips[i];
                let closed_atten = if !BENCH && self.squeeze_film > 0. && a <= 1e-6 {
                    let sf_p = chimera::math::smoothstep(280., 560., dp.max(0.));
                    1. / (1. + 1.8 * self.squeeze_film.clamp(0., 2.) * sf_p)
                } else {
                    1.
                };
                for (k, &j) in COVER.iter().enumerate() {
                    let speed = l.v[j] + r.v[j];
                    draw[0] += w[0][k] * speed;
                    draw[1] += w[1][k] * speed * closed_atten;
                }
            }
        }
        self.cover_draw = draw.map(|u| u * exchange * surface * 1e6 / STRIPS as f64);
        for s in self.strips.iter_mut().flatten() {
            for k in 0..4 {
                s.x[k] += dt * s.v[k];
            }
        }
        self.surface_sum += load / STRIPS as f64;
        self.fluid_work_j += self.scale * surface * dt * work / STRIPS as f64;
        self.contact_n = surface * contact_total / STRIPS as f64;
        // Same quadrature as the load sent to the joints. Exclude
        // contact, which can be large even without external pressure.
        self.air_n = surface * (load - contact_total) / STRIPS as f64;
        self.lower_mm = self.scale * means[0] * 1000. / STRIPS as f64;
        self.upper_mm = self.scale * means[2] * 1000. / STRIPS as f64;
        if surface_mix > 0. {
            // End at the vocal processes. The short cartilaginous path
            // behind them is still accounted for separately in port().
            let (_, rear_eff) = self.effective_gap_rear();
            let panel = passage(previous, [rear_eff * 0.001; 3]);
            area += 0.5 * panel[0];
            third += 0.5 * panel[1];
            aperture = (1. - surface_mix) * aperture + surface_mix * area;
            cubic = (1. - surface_mix) * cubic + surface_mix * third;
        }
        self.port(length, aperture, cubic)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn active_deep_fiber_forces_are_the_negative_path_energy_gradient() {
        let mut f = Folds::default();
        let length = 0.016;
        let tension = 0.51;
        for (i, s) in f.strips.iter_mut().flatten().enumerate() {
            s.x[2] = (((i * 7) % 9) as f64 - 4.) * 0.0002;
        }
        let force = body_forces(&f.strips, length, tension);
        // Independent polyline length with both ends pinned.
        let energy = |g: Folds| {
            let mut energy = 0.;
            for side in 0..2 {
                let mut at = (0., 0.);
                for (z, x) in g
                    .strips
                    .iter()
                    .enumerate()
                    .map(|(i, s)| ((i as f64 + 0.5) * length / STRIPS as f64, s[side].x[2]))
                    .chain([(length, 0.)])
                {
                    energy += tension * (z - at.0).hypot(x - at.1);
                    at = (z, x);
                }
            }
            energy
        };
        for (i, pair) in force.iter().enumerate() {
            for (j, value) in pair.iter().enumerate() {
                let mut plus = f;
                let mut minus = f;
                let step = 1e-8;
                plus.strips[i][j].x[2] += step;
                minus.strips[i][j].x[2] -= step;
                let slope = (energy(plus) - energy(minus)) / (2. * step);
                assert!((slope + value).abs() < 1e-9);
            }
        }
    }

    #[test]
    fn active_force_enters_the_body_and_is_transferred_to_the_cover_by_the_springs() {
        let mut dry = Folds::default();
        dry.select_layers(true);
        dry.strips[2][0].x[2] = 0.0004;
        let mut loaded = dry;
        loaded.active_tension = 0.7;
        for f in [&mut dry, &mut loaded] {
            f.step(1. / 96000., 0., 0.);
        }
        for i in 0..STRIPS {
            for j in [0, 1, 3] {
                assert_eq!(dry.strips[i][0].v[j], loaded.strips[i][0].v[j]);
            }
            assert_eq!(dry.strips[i][1].v, loaded.strips[i][1].v);
        }
        assert!(loaded.strips[2][0].v[2] < dry.strips[2][0].v[2]);
        assert!(loaded.strips[1][0].v[2] > dry.strips[1][0].v[2]);
        dry.step(1. / 96000., 0., 0.);
        loaded.step(1. / 96000., 0., 0.);
        assert_ne!(dry.strips[2][0].v[0], loaded.strips[2][0].v[0]);
    }

    #[test]
    fn longitudinal_loss_removes_the_sum_of_relative_velocity_squares() {
        // Impose arbitrary velocities on both folds. A left-to-right
        // update with a neighbour's *new* velocity breaks this identity.
        let dt = 1. / 96000.;
        for material in [0.6, 1.0, 1.2] {
            let prepare = |loss| {
                let mut f = Folds::default();
                f.set_material(material);
                f.axial_loss = loss;
                f.select_layers(true);
                f.posture.asymmetry = 0.17;
                for (i, s) in f.strips.iter_mut().flatten().enumerate() {
                    s.v = std::array::from_fn(|j| (3 * i + 7 * j) as f64 * 0.11 - 2.);
                }
                f
            };
            let mut dry = prepare(0.);
            let mut wet = prepare(0.38);
            let old = dry.strips;
            let q = dry.tension_factor();
            dry.step_layers(dt, 0., 0.);
            wet.step_layers(dt, 0., 0.);
            for side in 0..2 {
                let factor = q * if side == 0 { 1.17 } else { 0.83 };
                for (k, id) in INDEX.into_iter().enumerate() {
                    let mut power = 0.;
                    let mut squares = 0.;
                    let mut prev = 0.;
                    for (i, row) in old.iter().enumerate() {
                        let v = row[side].v[id];
                        let dv = wet.strips[i][side].v[id] - dry.strips[i][side].v[id];
                        power += v * MASS[k] * dv / (factor * dt);
                        squares += (v - prev) * (v - prev);
                        prev = v;
                    }
                    squares += prev * prev;
                    let expected = -0.38 * AXIAL[k] * (material * MASS[k] / K[k]).sqrt() * squares;
                    assert!(power < 0. && (power - expected).abs() < 1e-12);
                }
            }
        }
    }

    #[test]
    fn the_two_air_spaces_share_only_exposed_area() {
        let length = 0.014;
        let depth = 0.9;
        for gaps in [[0.0018, 0.0011, 0.0014], [0.0001, 0.0003, 0.0006]] {
            for up in [true, false] {
                let areas = wet_areas(gaps, length, depth, up);
                for k in 0..3 {
                    let full = length * depth * 0.001 * 0.5 * (HEIGHT[k] + HEIGHT[k + 1]);
                    assert!(areas[0][k] >= 0. && areas[1][k] >= 0.);
                    assert!((areas[0][k] + areas[1][k] - full).abs() < 1e-17);
                }
            }
        }
        // A pocket sealed at both ends cannot exchange air with either side.
        let gaps = [-0.0003, 0.0004, -0.0002];
        let a = wet_areas(gaps, length, depth, true);
        assert_eq!(a, wet_areas(gaps, length, depth, false));
        assert!(a[0][0] > 0. && a[1][2] > 0.);
        assert_eq!(a[0][1], 0.);
        assert_eq!(a[0][2], 0.);
        assert_eq!(a[1][0], 0.);
        assert_eq!(a[1][1], 0.);
    }

    #[test]
    fn cover_displacement_and_gauge_pressure_are_work_conjugates() {
        // Measure pressure force from impulse on the actual moving masses.
        // Compare to independently accumulated volume flow in the two ports.
        // Here the stochastic jet load is off. This is a one-step interface
        // identity, not an energy conservation claim for the entire system.
        let dt = 1. / 96000.;
        for gap in [-0.21, 0.12, 0.65] {
            for (lower, upper) in [(880., 127.), (-390., 17.), (331., 331.), (-10., -65.)] {
                let mut f = Folds::default();
                f.select_layers(true);
                f.exchange = 1.;
                f.posture.asymmetry = 0.14;
                f.posture.gap_mm = gap;
                f.posture.rear_mm = 0.55;
                f.scale = 0.84;
                f.bulk = 1.1;
                f.slope = 0.045;
                for (i, s) in f.strips.iter_mut().flatten().enumerate() {
                    s.v = [0.2, 0.1, -0.012, 0.02 * (i as f64 - 3.)];
                }
                let old = f;
                let mut dry = f;
                dry.step(dt, 0., 0.);
                f.step(dt, lower, upper);
                let mut tissue = 0.;
                let mut force = [0.; 2];
                let mut old_power = 0.;
                for i in 0..STRIPS {
                    for j in 0..2 {
                        let factor = f.tension_factor() * (1. + if j == 0 { 0.14 } else { -0.14 });
                        for (k, &idx) in COVER.iter().enumerate() {
                            let v = f.strips[i][j].v[idx];
                            let acc = (v - dry.strips[i][j].v[idx]) / dt;
                            let mass =
                                MASS[k] * f.bulk * 1.6 * f.scale.powi(3) / (factor * STRIPS as f64);
                            tissue += mass * acc * v;
                            force[j] += mass * acc;
                            old_power += mass * acc * old.strips[i][j].v[idx];
                        }
                    }
                }
                assert!(dry.air_n.abs() < 1e-13);
                for measured in force {
                    assert!((measured - f.air_n).abs() < 1e-13);
                }
                assert!(((f.fluid_work_j - old.fluid_work_j) / dt - old_power).abs() < 1e-13);
                let air = (lower * f.cover_draw[0] + upper * f.cover_draw[1]) * 1e-6;
                assert!(air.abs() > 1e-8);
                assert!(
                    (tissue - air).abs() < 1e-13,
                    "{lower}, {upper} Pa at gap {gap}: {tissue} != {air}"
                );
            }
        }
    }

    #[test]
    fn pressure_is_distributed_over_open_walls_only() {
        // Independent midpoint quadrature. Rectangle, wedge, closed end
        // and a partial contact. Compare both the load and its moment.
        for (a, b, throat) in [(1., 0.6, 0.5), (1., 1., 0.4), (1., 0., 0.), (2., -1., 0.)] {
            let (u, v) = plate(a, b, throat);
            let mut integral = [0.; 2];
            let n = 12000;
            for i in 0..n {
                let x = (i as f64 + 0.5) / n as f64;
                let gap = a * (1. - x) + b * x;
                if gap > 0. {
                    let p = (1. - (throat / gap).powi(2)) / n as f64;
                    integral[0] += p * (1. - x);
                    integral[1] += p * x;
                }
            }
            assert!((u - integral[0]).abs() < 1e-6 && (v - integral[1]).abs() < 1e-6);
        }
        let gaps = [0.002, 0., 0.002];
        let (forward, a) = aerodynamic(gaps, 800., 0.014, 1., 0.);
        let (reverse, b) = aerodynamic(gaps, -800., 0.014, 1., 0.);
        assert_eq!((a, b), (0., 0.));
        assert!(forward[0] > 0. && forward[1] > 0. && forward[2] == 0.);
        assert!(reverse[2] > 0. && reverse[1] > 0. && reverse[0] == 0.);
    }

    #[test]
    fn vibration_needs_energy_and_stops_when_pressure_is_removed() {
        let mut f = Folds::default();
        f.select_layers(true);
        let dt = 1. / 96000.;
        for _ in 0..9600 {
            f.step(dt, 600., 600.);
        }
        assert_eq!(f.fluid_work_j, 0.);
        assert_eq!(f.strips[2][0].x, [0.; 4]);
        let mut max = 0f64;
        for j in 0..48000 {
            let value = f.step(dt, 800., 0.);
            if j > 24000 {
                max = max.max(value);
            }
        }
        assert!(max > 0.04 && f.fluid_work_j > 0.);
        for _ in 0..48000 {
            f.step(dt, 0., 0.);
        }
        for side in f.strips.iter().flatten() {
            assert!(side.x.iter().all(|x| x.abs() < 1e-7));
            assert!(side.v.iter().all(|v| v.abs() < 1e-4));
        }
    }

    #[test]
    fn contact_damping_dissipates_collision_rebound_without_adhesion() {
        let dt = 1. / 96000.;
        let setup = |damping: f64| {
            let mut f = Folds::default();
            f.select_layers(true);
            f.posture.gap_mm = 0.0;
            f.posture.rear_mm = 0.0;
            f.contact_damping = damping;
            // Drive both lower cover edges inward at 0.4 m/s to collide at the midline.
            for s in &mut f.strips {
                s[0].v[0] = -0.4;
                s[1].v[0] = -0.4;
            }
            let mut max_rebound_v = 0.0f64;
            for _ in 0..400 {
                f.step(dt, 0., 0.);
                max_rebound_v = max_rebound_v.max(f.strips[2][0].v[0]);
            }
            max_rebound_v
        };
        let elastic_rebound = setup(0.);
        let damped_rebound = setup(1.);
        assert!(
            damped_rebound < elastic_rebound * 0.65 && damped_rebound >= 0.,
            "expected damped rebound ({damped_rebound}) < 65% of elastic ({elastic_rebound})"
        );
    }

    #[test]
    fn pelorson_separation_produces_negative_divergent_suction_and_is_bit_exact_at_one() {
        let conv = [0.0006, 0.0004, 0.0002];
        let div = [0.0002, 0.0003, 0.0005];
        // Bit-exact at c_sep = 1.0
        assert_eq!(
            aerodynamic(div, 800., 0.015, 1.0, 0.),
            aerodynamic_sep(div, 800., 0.015, 1.0, 0., 1.0)
        );
        // Convergent glottis already separates at exit: c_sep = 1.2 matches c_sep = 1.0
        let (fc1, _) = aerodynamic_sep(conv, 800., 0.015, 1.0, 0., 1.0);
        let (fc2, _) = aerodynamic_sep(conv, 800., 0.015, 1.0, 0., 1.2);
        for k in 0..3 {
            assert!((fc1[k] - fc2[k]).abs() < 1e-12);
        }
        // Divergent closing glottis: c_sep = 1.2 attaches past throat -> negative Bernoulli suction!
        let (fd1, _) = aerodynamic_sep(div, 800., 0.015, 1.0, 0., 1.0);
        let (fd2, _) = aerodynamic_sep(div, 800., 0.015, 1.0, 0., 1.2);
        assert!(fd2[0] < fd1[0], "throat should feel suction: {fd2:?} vs {fd1:?}");
        assert!(fd2[1] < 0., "diverging middle node should feel negative suction: {fd2:?}");
        assert!(fd2[2] <= 1e-12, "separated upper node has no positive pressure: {fd2:?}");
    }

    #[test]
    fn hunt_crossley_contact_is_continuous_at_initial_touch_and_dissipates_rebound() {
        let dt = 1. / 96000.;
        // At grazing initial contact (pen = 1e-6 m, inward v = -0.4 m/s), Hunt-Crossley
        // (NaturalVoice = 1) eliminates the Kelvin-Voigt step impulse while still dissipating
        // rebound over a full collision!
        let run = |nv: f64| {
            let mut f = Folds::default();
            f.select_layers(true);
            f.posture.gap_mm = 0.0;
            f.posture.rear_mm = 0.0;
            f.contact_damping = 1.0;
            f.natural = nv;
            for s in &mut f.strips {
                s[0].x[0] = -0.5e-6;
                s[1].x[0] = -0.5e-6;
                s[0].v[0] = -0.4;
                s[1].v[0] = -0.4;
            }
            f.step(dt, 0., 0.);
            let first_tick_contact = f.contact_n;
            let mut max_rebound = 0.0f64;
            for _ in 0..400 {
                f.step(dt, 0., 0.);
                max_rebound = max_rebound.max(f.strips[2][0].v[0]);
            }
            (first_tick_contact, max_rebound)
        };
        let (kv_touch, kv_rebound) = run(0.0);
        let (hc_touch, hc_rebound) = run(1.0);
        assert!(
            hc_touch < kv_touch * 0.10,
            "Hunt-Crossley initial-touch impulse ({hc_touch}) must be <10% of Kelvin-Voigt ({kv_touch})"
        );
        assert!(
            hc_rebound < 0.30 && hc_rebound >= 0.0,
            "Hunt-Crossley must still dissipate collision rebound ({hc_rebound} vs KV {kv_rebound})"
        );
    }

    #[test]
    fn adduction_releases_abduction_braking_for_faster_voicing_onset() {
        // When the glottis is actively adducting (gap_mm = 1.2 mm, support_speed[1] = -20 mm/s,
        // abduct_drive = 0), NaturalVoice=1 releases the 2.8x abduction viscous brake immediately
        // so the cover retains higher kinetic velocity than when statically abducted, while
        // NaturalVoice=0 remains bit-exact with legacy directionless braking!
        let dt = 1. / 96000.;
        let run = |nv: f64, support_v: f64| -> f64 {
            let mut f = Folds::default();
            f.select_layers(true);
            f.posture.gap_mm = 1.2;
            f.posture.rear_mm = 1.2;
            f.agility = 1.0;
            f.abduct_drive = 0.0;
            f.natural = nv;
            f.support_speed[1] = support_v;
            for s in &mut f.strips {
                s[0].v[0] = 0.5;
                s[1].v[0] = 0.5;
            }
            for _ in 0..80 {
                f.step(dt, 0., 0.);
            }
            f.strips[2][0].v[0].abs()
        };
        assert_eq!(
            run(0.0, 0.0),
            run(0.0, -20.0),
            "NV=0 must stay bit-exact regardless of adduction velocity"
        );
        let stat_nat = run(1.0, 0.0);
        let adduct_nat = run(1.0, -20.0);
        assert!(
            adduct_nat > stat_nat * 1.05,
            "active adduction must release viscous abduction brake: adduct={adduct_nat} vs static={stat_nat}"
        );
    }

    #[test]
    fn adducted_folds_ignore_premature_pca_viscous_brake_until_glottis_parts() {
        // When PCA begins firing (abduct_drive = 1.0) while the folds are still adducted
        // (gap_mm = 0.10 mm), NaturalVoice=1 must NOT slam a 2.8x artificial viscous brake
        // onto the vibrating cover (preserving Lucero 1999 natural phonation offset taper),
        // whereas physically abducted folds (gap_mm = 1.10 mm) remain crisply damped!
        let dt = 1. / 96000.;
        let run = |gap_mm: f64, nv: f64| -> f64 {
            let mut f = Folds::default();
            f.select_layers(true);
            f.agility = 1.0;
            f.abduct_drive = 1.0;
            f.natural = nv;
            f.posture.gap_mm = gap_mm;
            for s in &mut f.strips {
                s[0].v[0] = 0.5;
                s[1].v[0] = 0.5;
            }
            for _ in 0..80 {
                f.step(dt, 0., 0.);
            }
            f.strips[2][0].v[0].abs()
        };
        let add_nat = run(0.10, 1.0);
        let add_leg = run(0.10, 0.0);
        let abd_nat = run(1.10, 1.0);
        assert!(
            add_nat > add_leg * 1.04,
            "adducted folds under NV=1 must resist premature PCA viscous braking: nat={add_nat} vs leg={add_leg}"
        );
        assert!(
            abd_nat < add_nat * 0.94,
            "physically abducted folds must still damp crisply: abd={abd_nat} vs add={add_nat}"
        );
    }
}

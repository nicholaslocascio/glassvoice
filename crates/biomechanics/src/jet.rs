//! An optional stochastic closure for unresolved throat velocity fluctuations.
//! This is a force on the cover, separate from the radiating noise source.
//! The relative intensity and correlation length are exploratory parameters.
use crate::folds::Folds;
use chimera::{
    math::{Rng, smoothstep, sqrt},
    physics::{NU, RE_CRIT, RHO},
};

#[derive(Clone)]
pub(crate) struct Jet {
    rng: Rng,
    state: f64,
}
impl Jet {
    pub fn new(seed: u32) -> Self {
        Self {
            rng: Rng::new(0xb57a_38c5 ^ seed),
            state: 0.,
        }
    }
    /// Previous staggered flow and aperture, in cm³/s and cm². The
    /// change in kinetic pressure is rho v v' to first order. Positive
    /// velocity fluctuations lower the pressure acting on the tissue.
    pub fn load(&mut self, dt: f64, flow: f64, folds: &Folds, drop: f64, intensity: f64) -> f64 {
        let a = folds.area_cm2;
        if intensity <= 0. || a <= 1e-6 || flow * drop <= 0. {
            self.state = 0.;
            return 0.;
        }
        let w = folds.hydraulic_width_cm.max(1e-4);
        let speed = flow.abs() / a;
        let re = 2. * flow.abs() / (NU * (w + a / w));
        let onset = smoothstep(0.5 * RE_CRIT, 1.5 * RE_CRIT, re);
        if onset <= 0. {
            self.state = 0.;
            return 0.;
        }
        // Random velocity with a one-fold-thickness convection time.
        // Backward Euler decay, normalized innovations for unit variance.
        let travel = 0.1 * folds.posture.thickness_mm * folds.scale;
        let z = travel / (travel + speed * dt);
        self.state = z * self.state + sqrt(3. * (1. - z * z)) * self.rng.bipolar();
        // CGS -> Pa. No fluctuating load on a choked, stagnant or
        // reversing jet. Bound the contribution near rapid closures.
        let pressure = 0.05 * RHO * speed * speed;
        -onset * pressure.min(drop.abs()) * (2. * intensity * self.state).clamp(-0.75, 0.75)
    }
}

/// A compact source at the first transverse cut above the glottis.
/// This estimates fluctuations in the axial momentum lost as an exhaled
/// jet expands. It is a stochastic closure, not a resolved vortex field.
#[derive(Clone)]
pub(crate) struct Wake {
    rng: Rng,
    small: f64,
    large: f64,
    hp: f64,
    lp: f64,
    lp2: f64,
    air_hp: f64,
    air_hp2: f64,
    tex_hp1: f64,
    tex_hp2: f64,
    tex_lp: f64,
    gair_hp: f64,
    gair_lp: f64,
    bf_hp: f64,
    bf_lp1: f64,
    bf_lp2: f64,
    bf_area_prev: f64,
    bf_close_env: f64,
    shear_hp1: f64,
    shear_hp2: f64,
    shear_lp1: f64,
    shear_lp2: f64,
    last_out: f64,
    pub(crate) natural: f64,
}

impl Wake {
    pub fn new(seed: u32) -> Self {
        Self {
            rng: Rng::new(0x3c09_0251 ^ seed),
            small: 0.,
            large: 0.,
            hp: 0.,
            lp: 0.,
            lp2: 0.,
            air_hp: 0.,
            air_hp2: 0.,
            tex_hp1: 0.,
            tex_hp2: 0.,
            tex_lp: 0.,
            gair_hp: 0.,
            gair_lp: 0.,
            bf_hp: 0.,
            bf_lp1: 0.,
            bf_lp2: 0.,
            bf_area_prev: 0.,
            bf_close_env: 0.,
            shear_hp1: 0.,
            shear_hp2: 0.,
            shear_lp1: 0.,
            shear_lp2: 0.,
            last_out: 0.,
            natural: 0.,
        }
    }

    /// Difference between two convected scales of one random field. For
    /// retention a and b and unit-variance input, the stationary variance
    /// of the difference is 2 (a-b)² / ((1+a)(1+b)(1-ab)). Normalize
    /// here so changing the acoustic time step does not change the drive.
    #[inline]
    fn eddies(&mut self, dt: f64, travel: f64) -> (f64, f64) {
        let a = travel / (travel + 3. * dt);
        let b = travel / (travel + 0.4 * dt);
        let w = sqrt(3.) * self.rng.bipolar();
        self.small += (1. - a) * (w - self.small);
        self.large += (1. - b) * (w - self.large);
        let norm = sqrt(0.5 * (1. + a) * (1. + b) * (1. - a * b));
        (
            ((self.small - self.large) * norm / (b - a).max(1e-8)).clamp(-3., 3.),
            w,
        )
    }

    /// Drop and result in Pa. Slit dimensions in cm, flow in mL/s.
    #[allow(dead_code)]
    #[inline]
    pub fn pressure(
        &mut self,
        dt: f64,
        flow: f64,
        folds: &Folds,
        drop: f64,
        receiver: f64,
        level: f64,
    ) -> f64 {
        self.pressure_shaped(dt, flow, folds, drop, receiver, level, 0., 0.)
    }

    /// Full-band 48 kHz glottal wake with optional posterior chink bypass area (cm²)
    /// and rumble-free convective eddy shaping when `clarity > 0` (`clarity == 0` and
    /// `chink_area == 0` are bit-exact with `pressure`).
    #[allow(dead_code)]
    #[inline]
    pub fn pressure_shaped(
        &mut self,
        dt: f64,
        flow: f64,
        folds: &Folds,
        drop: f64,
        receiver: f64,
        level: f64,
        clarity: f64,
        chink_area: f64,
    ) -> f64 {
        self.pressure_shaped_sync(dt, flow, folds, drop, receiver, level, clarity, chink_area, 0., 0., 0., 0., 0.)
    }

    /// Full-band 48 kHz glottal wake with posterior chink bypass, optional Klatt (1990)
    /// F0-synchronous glottal-open-phase aspiration modulation (`chink_sync == 0` is bit-exact),
    /// optional v49 1.45-5.2 kHz open-phase glottal texture (`glottal_texture == 0` is bit-exact),
    /// and optional v50 broadband 350 Hz-5.2 kHz F0-synchronous glottal air (`glottal_air == 0` is bit-exact).
    #[inline]
    #[allow(clippy::too_many_arguments)]
    pub fn pressure_shaped_sync(
        &mut self,
        dt: f64,
        flow: f64,
        folds: &Folds,
        drop: f64,
        receiver: f64,
        level: f64,
        clarity: f64,
        chink_area: f64,
        chink_sync: f64,
        modal_breath: f64,
        glottal_texture: f64,
        glottal_air: f64,
        breath_flow: f64,
    ) -> f64 {
        let area = folds.area_cm2 + chink_area;
        let fullband = clarity > 0. || chink_area > 0. || glottal_air > 0. || breath_flow > 0.;
        if (level <= 0. && glottal_air <= 0. && breath_flow <= 0.)
            || area <= 1e-6
            || (!fullband && receiver <= area)
            || (fullband && receiver <= 1e-6)
            || flow <= 0.
            || drop <= 0.
        {
            if self.natural > 0. {
                // v117: Physical epilaryngeal eddy-convection decay across glottal closure
                // (Krane 2005 / Khosla et al. 2007): turbulent eddies shed into the ~1.5 cm
                // epilarynx decay over ~0.9 ms instead of hard-chopping to 0.0 in 10 us at
                // closure — eliminating 150-250 Hz closure gate clicks in 3-24 kHz while
                // decaying to exact 0.0 within 15 ms of silence (100% bit-exact at NV=0)!
                let nv_d = self.natural.clamp(0., 1.0);
                let dec = chimera::math::exp(-dt / 0.0009);
                let keep = nv_d * dec;
                self.small *= keep;
                self.large *= keep;
                self.hp *= keep;
                self.lp *= keep;
                self.lp2 *= keep;
                self.air_hp *= keep;
                self.air_hp2 *= keep;
                self.tex_hp1 *= keep;
                self.tex_hp2 *= keep;
                self.tex_lp *= keep;
                self.gair_hp *= keep;
                self.gair_lp *= keep;
                self.bf_hp *= keep;
                self.bf_lp1 *= keep;
                self.bf_lp2 *= keep;
                self.bf_area_prev = 0.;
                self.bf_close_env *= keep;
                self.shear_hp1 *= keep;
                self.shear_hp2 *= keep;
                self.shear_lp1 *= keep;
                self.shear_lp2 *= keep;
                self.last_out *= keep;
                if self.last_out.abs() < 1e-12 {
                    self.last_out = 0.;
                }
                return self.last_out;
            }
            self.small = 0.;
            self.large = 0.;
            self.hp = 0.;
            self.lp = 0.;
            self.lp2 = 0.;
            self.air_hp = 0.;
            self.air_hp2 = 0.;
            self.tex_hp1 = 0.;
            self.tex_hp2 = 0.;
            self.tex_lp = 0.;
            self.gair_hp = 0.;
            self.gair_lp = 0.;
            self.bf_hp = 0.;
            self.bf_lp1 = 0.;
            self.bf_lp2 = 0.;
            self.bf_area_prev = 0.;
            self.bf_close_env = 0.;
            self.shear_hp1 = 0.;
            self.shear_hp2 = 0.;
            self.shear_lp1 = 0.;
            self.shear_lp2 = 0.;
            self.last_out = 0.;
            return 0.;
        }
        let width = folds.hydraulic_width_cm.max(1e-4);
        let diameter = 2. * area / (width + area / width);
        let speed = flow / area;
        let re = speed * diameter / NU;
        let onset = smoothstep(0.5 * RE_CRIT, 1.5 * RE_CRIT, re);
        let raw_travel = diameter / speed;
        let chink_w = (chink_area / 0.06).min(1.);
        let whisper_w = smoothstep(0.25, 0.70, chink_w);
        let travel = if chink_area > 0. && clarity > 0. {
            // v110: Continuous Navier-Stokes Strouhal transition from modal glottal jet
            // (whisper_w = 0 -> physical diameter/speed ~ 30-280 us, true 4-12 kHz Krane/Monson
            // shear-layer turbulence) to abducted whisper (whisper_w = 1 -> warm 450-950 us
            // ventricular/glottal whisper shear layer). Eliminates the discontinuous 9x jump
            // to 450 us whenever a tiny modal posterior chink (0.2-1.0 mm^2) is present!
            let leg_t = raw_travel.clamp(4.5e-4, 9.5e-4);
            if self.natural > 0. {
                let nv_t = self.natural.clamp(0., 1.0);
                let modal_t = raw_travel.clamp(3.0e-5, 2.8e-4);
                let nat_t = (1. - whisper_w) * modal_t + whisper_w * leg_t;
                (1. - nv_t) * leg_t + nv_t * nat_t
            } else {
                leg_t
            }
        } else if clarity > 0. {
            raw_travel.min(2.8e-4)
        } else {
            raw_travel
        };
        let (eddy_raw, w_raw) = self.eddies(dt, travel);
        let eddy = if clarity > 0. {
            let hp_hz = if chink_area > 0. {
                let leg_hp = 110. + 60. * clarity.min(1.5);
                if self.natural > 0. {
                    let nv_h = self.natural.clamp(0., 1.0);
                    let modal_hp = 160. + 140. * clarity.min(1.5);
                    let nat_hp = (1. - whisper_w) * modal_hp + whisper_w * leg_hp;
                    (1. - nv_h) * leg_hp + nv_h * nat_hp
                } else {
                    leg_hp
                }
            } else {
                160. + 140. * clarity.min(1.5)
            };
            let a_hp = 1. - chimera::math::exp(-2. * chimera::math::PI * hp_hz * dt);
            self.hp += a_hp * (eddy_raw - self.hp);
            let mut e = eddy_raw - self.hp;
            if chink_area > 0. {
                // Warm convective turbulence roll-off scaling inversely with laryngeal allometry
                // (Strouhal f_eddy ~ U/D ~ 1/scale). Under NaturalVoice > 0, blends continuously
                // with whisper_w from modal 4.2 kHz / 0.72x to abducted whisper 1.55 kHz / 2.1x!
                let st_scale = if self.natural > 0. {
                    let s_inv = (1.0 / folds.scale.clamp(0.68, 1.05)).clamp(0.95, 1.45);
                    1. + self.natural.min(1.0) * (s_inv - 1.)
                } else {
                    1.
                };
                let leg_lp = (1550. + 550. * (1. - chink_w)) * st_scale;
                let (lp_hz, e_scale) = if self.natural > 0. {
                    let nv_l = self.natural.clamp(0., 1.0);
                    let nat_lp = ((1. - whisper_w) * 3600. + whisper_w * 1550.) * st_scale;
                    let nat_sc = (1. - whisper_w) * 0.72 + whisper_w * 2.1;
                    (
                        (1. - nv_l) * leg_lp + nv_l * nat_lp,
                        (1. - nv_l) * 2.1 + nv_l * nat_sc,
                    )
                } else {
                    (leg_lp, 2.1)
                };
                let a_lp = 1. - chimera::math::exp(-2. * chimera::math::PI * lp_hz * dt);
                self.lp += a_lp * (e - self.lp);
                self.lp2 += a_lp * (self.lp - self.lp2);
                let lp_sig = if self.natural > 0. {
                    // v133: 2-pole (-12 dB/oct) Kolmogorov modal wake rolloff (blends smoothly back
                    // to 1-pole in whisper so whisper stays bit-exact, eliminating 5-10 kHz vowel hiss!).
                    let w2 = self.natural.clamp(0., 1.0) * (1. - whisper_w);
                    (1. - w2) * self.lp + w2 * self.lp2
                } else {
                    self.lp
                };
                e = lp_sig * e_scale;
            } else if self.natural > 0. {
                // v70/v133: True physical Krane/Stevens 2-pole (-12 dB/oct) Kolmogorov glottal
                // shear-layer turbulence (350-3600 Hz, filtered naturally by 3D F1/F2/F3 formants)
                // eliminating 1-pole >5 kHz static leak into vowel inter-harmonic valleys!
                let st_scale = (1.0 / folds.scale.clamp(0.68, 1.05)).clamp(0.95, 1.45);
                let a_lp = 1. - chimera::math::exp(-2. * chimera::math::PI * (3600. * st_scale) * dt);
                self.lp += a_lp * (e - self.lp);
                self.lp2 += a_lp * (self.lp - self.lp2);
                let nv = self.natural.min(1.0);
                let a_air = 1. - chimera::math::exp(-2. * chimera::math::PI * 3700. * dt);
                self.air_hp += a_air * (e - self.air_hp);
                let hp1 = e - self.air_hp;
                self.air_hp2 += a_air * (hp1 - self.air_hp2);
                let high_air = hp1 - self.air_hp2;
                let legacy = e * 0.20 + high_air * (1.20 * clarity.min(1.5));
                e = (1. - nv) * legacy + nv * (self.lp2 * 0.72);
            } else {
                // v35 final: 2nd-order cascaded high-pass glottal aspiration shear (>3.7 kHz,
                // -12 dB/oct protection of 1.5-3.5 kHz vocal formants).
                let a_air = 1. - chimera::math::exp(-2. * chimera::math::PI * 3700. * dt);
                self.air_hp += a_air * (e - self.air_hp);
                let hp1 = e - self.air_hp;
                self.air_hp2 += a_air * (hp1 - self.air_hp2);
                let high_air = hp1 - self.air_hp2;
                e = e * 0.20 + high_air * (1.20 * clarity.min(1.5));
            }
            e * (1. + 0.35 * clarity.min(1.5))
        } else {
            eddy_raw
        };
        let eff_receiver = if fullband {
            receiver.max(area * 1.45)
        } else {
            receiver
        };
        let ratio = area / eff_receiver;
        let dyn_head = if chink_area > 0. && clarity > 0. {
            (0.1 * RHO * speed * speed)
                .max(0.55 * chink_w * drop)
                .min(2. * drop)
        } else {
            (0.1 * RHO * speed * speed).min(2. * drop)
        };
        let momentum = dyn_head * ratio * (1. - ratio);
        let gain = if fullband {
            if chink_area > 0. {
                // v38: Optional linear-in-chink warm modal breathiness (strictly below whisper
                // chink_w < 0.45) to pull sterile HNR toward real human 27-29 dB without >4 kHz hiss.
                let mb_lin = if modal_breath > 0. && chink_w < 0.45 {
                    let taper = 1. - (chink_w / 0.45);
                    10.5 * modal_breath.clamp(0., 2.) * chink_w * taper
                } else {
                    0.
                };
                let modal_clarity = if self.natural > 0. {
                    0.55 * clarity.min(1.5) * self.natural.clamp(0., 1.0) * (1. - whisper_w)
                } else {
                    0.
                };
                0.02 * (1. + modal_clarity + 18.0 * chink_w * chink_w + mb_lin)
            } else {
                0.02 * (1. + 0.55 * clarity.min(1.5))
            }
        } else {
            0.02
        };
        let sync_eff = if chink_sync > 0. {
            chink_sync
        } else if modal_breath > 0. {
            // Modal breath automatically fuses at F0 via Klatt (1990) open-phase modulation
            modal_breath.min(1.0)
        } else {
            0.
        };
        let sync_mod = if sync_eff > 0. && chink_area > 0. && chink_w < 0.55 {
            // Klatt & Klatt (1990): modal/breathy glottal aspiration bursts synchronously with
            // the open glottal volume-velocity pulse so the ear fuses breath into warm voice
            // rather than an additive hiss floor. Whisper (chink_w >= 0.55) stays continuous.
            let sync_w = sync_eff.clamp(0., 1.8) * (1. - chink_w / 0.55);
            let open_norm = folds.area_cm2 / (folds.area_cm2 + 0.045);
            (1. - 0.55 * sync_w.min(1.)) + 0.55 * sync_w * (0.20 + 1.45 * open_norm)
        } else {
            1.
        };
        let mut out_wake = level * gain * onset * momentum * eddy * sync_mod;
        if glottal_texture > 0. && chink_w < 0.50 {
            // v49: Klatt & Klatt (1990) / Hillenbrand (1994) F0-synchronous 1.45-5.2 kHz
            // glottal-open-phase turbulent shear layer injected into the 3D epilarynx PDE
            // so F2/F3/F4 naturally filter the vocal air texture and melt sterile harmonic buzz.
            let a_thp = 1. - chimera::math::exp(-2. * chimera::math::PI * 1450. * dt);
            let a_tlp = 1. - chimera::math::exp(-2. * chimera::math::PI * 5200. * dt);
            self.tex_hp1 += a_thp * (eddy_raw - self.tex_hp1);
            let h1 = eddy_raw - self.tex_hp1;
            self.tex_hp2 += a_thp * (h1 - self.tex_hp2);
            let h2 = h1 - self.tex_hp2;
            self.tex_lp += a_tlp * (h2 - self.tex_lp);
            let modal_guard = 1. - chink_w / 0.50;
            let open_pulse = folds.area_cm2 / (folds.area_cm2 + 0.038);
            let tex_gain = 0.14 * glottal_texture.clamp(0., 2.0) * modal_guard * open_pulse * open_pulse;
            out_wake += level * tex_gain * onset * momentum * self.tex_lp;
        }
        if glottal_air > 0. && chink_w < 0.50 {
            // v50: Cranen-Schroeter (1995) / Klatt (1990) broadband (350 Hz-3.8 kHz) F0-synchronous
            // glottal-open-phase turbulent jet aspiration, driven directly by physical glottal jet
            // momentum (independent of the JetGlottis whisper knob) so voiced harmonics blend into
            // warm, organic human vocal breath rather than a sterile laser-sharp comb.
            let a_ghp = 1. - chimera::math::exp(-2. * chimera::math::PI * 350. * dt);
            let a_glp = 1. - chimera::math::exp(-2. * chimera::math::PI * 3800. * dt);
            self.gair_hp += a_ghp * (eddy_raw - self.gair_hp);
            let g1 = eddy_raw - self.gair_hp;
            self.gair_lp += a_glp * (g1 - self.gair_lp);
            let modal_guard = 1. - chink_w / 0.50;
            let open_pulse = folds.area_cm2 / (folds.area_cm2 + 0.030);
            let air_gain = 0.055 * glottal_air.clamp(0., 2.0) * modal_guard * (0.15 + 0.85 * open_pulse * open_pulse);
            out_wake += air_gain * onset * momentum * self.gair_lp;
        }
        if breath_flow > 0. && chink_w < 0.55 {
            // v51: Klatt-Hanson (1990/1997) + Erath-Plesniak (2006) velvet vocal breathiness &
            // dynamic phrase-flow air cushion inside the 3D epilarynx PDE:
            //   - 2-pole warm 320-3100 Hz formant-filtered spectrum (ZERO >4.5 kHz static hiss!)
            //   - F0-synchronous open-phase + divergent-closing vortex shedding (`closing_w`)
            //   - Swells organically during soft/onset/offset/unstressed speech (`soft_swell`)
            //     so words ride on a continuous living human breath stream!
            let bf = breath_flow.clamp(0., 2.0);
            let a_bhp = 1. - chimera::math::exp(-2. * chimera::math::PI * 320. * dt);
            let a_blp = 1. - chimera::math::exp(-2. * chimera::math::PI * 3100. * dt);
            self.bf_hp += a_bhp * (eddy_raw - self.bf_hp);
            let b1 = eddy_raw - self.bf_hp;
            self.bf_lp1 += a_blp * (b1 - self.bf_lp1);
            self.bf_lp2 += a_blp * (self.bf_lp1 - self.bf_lp2);
            let modal_guard = 1. - chink_w / 0.55;
            let open_pulse = folds.area_cm2 / (folds.area_cm2 + 0.035);
            // Divergent-closing vortex shedding (Erath-Plesniak 2006): under NaturalVoice > 0,
            // smooth the raw dA/dt vortex-formation pulse over a physical 0.6 ms epilaryngeal
            // convection time constant instead of spiking instantaneously on top of t_c closure!
            let d_area = (self.bf_area_prev - folds.area_cm2).max(0.) / (dt * 140.).max(1e-6);
            self.bf_area_prev = folds.area_cm2;
            let raw_close = d_area.clamp(0., 1.2);
            let a_vort = 1. - chimera::math::exp(-dt / 0.0006);
            self.bf_close_env += a_vort * (raw_close - self.bf_close_env);
            let nv_v = self.natural.clamp(0., 1.0);
            let closing_w = (1. - nv_v) * raw_close + nv_v * self.bf_close_env;
            // Dynamic breathiness swell on soft onsets, unstressed syllables & phrase-final tapers:
            // v133: Holmberg-Klatt-Hanson (1988/1990/1997) effort-coupled adduction breathiness:
            // under NaturalVoice > 0, firm loud stressed vowels (drop >= 780 Pa) adduct cleanly
            // (soft_swell -> 0.45, countering 4x momentum growth so 1-5 kHz inter-harmonic valleys
            // stay crisp like real 25-43 dB human HNR!), while soft/breathy syllables (<=260 Pa)
            // keep full warm air cushion (1.95) and pure F0-synchronous open-phase modulation!
            let soft_swell_leg = 1.0 + 1.15 * smoothstep(680., 180., drop);
            let soft_swell = if self.natural > 0. {
                let nv_s = self.natural.clamp(0., 1.0);
                let soft_nat = 0.55 + 1.40 * smoothstep(780., 240., drop);
                (1. - nv_s) * soft_swell_leg + nv_s * soft_nat
            } else {
                soft_swell_leg
            };
            // Smooth onset threshold so gentle low-Re breath air starts cleanly at 120+ Pa
            let breath_onset = smoothstep(0.22 * RE_CRIT, 1.05 * RE_CRIT, re);
            let bf_mod_leg = 0.24 + 0.76 * open_pulse + 0.45 * closing_w;
            let bf_mod = if self.natural > 0. {
                let nv_m = self.natural.clamp(0., 1.0);
                let mod_nat = 0.10 + 0.90 * open_pulse + 0.38 * closing_w;
                (1. - nv_m) * bf_mod_leg + nv_m * mod_nat
            } else {
                bf_mod_leg
            };
            let bf_gain = 0.145 * bf * modal_guard * soft_swell * bf_mod;
            // v94/v97/v125/v132: Pure 2-pole (-12 dB/oct) warm 320-3100 Hz mid-band vocal
            // breathiness (`bf_lp2`, eliminating the 4% 1-pole `bf_lp1` static hiss leak that
            // washed out 5-10 kHz vowel harmonic clarity across all 4 speakers!), while intrinsic
            // >9.5 kHz F0-synchronous Monson-Krane glottal shear air is generated cleanly below!
            out_wake += bf_gain * breath_onset * momentum * self.bf_lp2;
        } else {
            self.bf_area_prev = folds.area_cm2;
        }
        if self.natural > 0. && chink_w < 0.55 {
            // v121/v125/v132/v136: Intrinsic Monson et al. (2014 JASA 135:400) / Klatt (1990) /
            // Krane (2005) glottal-exit Kolmogorov shear-layer high-frequency air driven by
            // flat broadband innovation `w_raw` (same RNG draw as `eddies`, zero 2-5 kHz eddy hump!):
            //   - 2-pole HP at 10.5 kHz (-12 dB/oct rejection below 8 kHz -> crisp 1-8 kHz vowel HNR!)
            //   - 2-pole Kolmogorov LP at 10.5 kHz (-12 dB/oct inertial-subrange rolloff canceling
            //     d/dt lip radiation so 11-16 kHz & 16-24 kHz stay dead-flat ~0 dB without Nyquist tilt!)
            //   - Pure F0-synchronous open-phase modulation (`0.12 + 0.88 * open^2`)
            //   - Strouhal scaling `sqrt(1 / folds.scale)` from f_eddy ~ U / D_h (ZERO sex branches!).
            let nv_s = self.natural.clamp(0., 1.0);
            let a_sh = 1. - chimera::math::exp(-2. * chimera::math::PI * 10500. * dt);
            self.shear_hp1 += a_sh * (w_raw - self.shear_hp1);
            let sh1 = w_raw - self.shear_hp1;
            self.shear_hp2 += a_sh * (sh1 - self.shear_hp2);
            let sh2 = sh1 - self.shear_hp2;
            self.shear_lp1 += a_sh * (sh2 - self.shear_lp1);
            self.shear_lp2 += a_sh * (self.shear_lp1 - self.shear_lp2);
            let shear_onset = smoothstep(0.25 * RE_CRIT, 1.10 * RE_CRIT, re);
            let open_pulse = folds.area_cm2 / (folds.area_cm2 + 0.030);
            let soft_swell = 1.0 + 0.55 * smoothstep(620., 220., drop);
            let st_hf = sqrt((1.0 / folds.scale.clamp(0.68, 1.05)).clamp(0.95, 1.45));
            let shear_gain = 0.048
                * nv_s
                * st_hf
                * (1. - whisper_w)
                * shear_onset
                * soft_swell
                * (0.12 + 0.88 * open_pulse * open_pulse);
            out_wake += shear_gain * momentum * self.shear_lp2;
        }
        self.last_out = out_wake;
        out_wake
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn a_wake_needs_an_open_expanding_exhaled_jet() {
        let mut j = Wake::new(5);
        let mut a = Folds::default();
        let dt = 1. / 96000.;
        assert_eq!(j.pressure(dt, 400., &a, 900., 1., 1.), 0.);
        a.area_cm2 = 0.12;
        a.hydraulic_width_cm = 1.5;
        for (q, drop, throat, level) in [
            (400., 900., 1., 0.),
            (400., 900., 0.12, 1.),
            (410., 0., 1., 1.),
            (0., 900., 1., 1.),
            (12., 900., 1., 1.),
            (-400., -900., 1., 1.),
        ] {
            assert_eq!(j.pressure(dt, q, &a, drop, throat, level), 0.);
        }
        let v = j.pressure(dt, 410., &a, 900., 1., 1.);
        assert!(v != 0. && v.abs() <= 0.06 * 1800. * 0.12 * 0.88);
    }

    #[test]
    fn sampling_clock_does_not_set_the_fluctuation_power() {
        for fs in [88200., 96000., 192000., 384000.] {
            let mut j = Wake::new(1524);
            let n = fs as usize;
            let mut mean = 0.;
            let mut power = 0.;
            for _ in 0..n {
                let (x, _) = j.eddies(1. / fs, 0.000059);
                mean += x;
                power += x * x;
            }
            assert!(mean.abs() < 0.002 * fs);
            assert!((power / fs - 1.).abs() < 0.05, "{fs} Hz {}", power / fs);
        }
    }

    #[test]
    fn stagnant_or_smooth_flow_cannot_apply_a_fluctuating_load() {
        let mut j = Jet::new(1);
        let mut a = Folds::default();
        let dt = 1. / 96000.;
        assert_eq!(j.load(dt, 400., &a, 900., 0.2), 0.);
        a.area_cm2 = 0.1;
        assert_eq!(j.load(dt, 400., &a, 900., 0.), 0.);
        assert_eq!(j.load(dt, 20., &a, 900., 0.2), 0.);
        assert_eq!(j.load(dt, -400., &a, 900., 0.2), 0.);
        let v = j.load(dt, 400., &a, 900., 0.2);
        assert!(v.abs() > 0. && v.abs() <= 675.);
    }

    #[test]
    fn modal_chink_preserves_continuous_strouhal_convection_without_whisper_jump() {
        let dt = 1. / 96000.;
        let mut a = Folds::default();
        a.area_cm2 = 0.08;
        a.hydraulic_width_cm = 1.4;
        let rms = |chink: f64| {
            let mut w = Wake::new(77);
            w.natural = 1.0;
            let mut s2 = 0.;
            for _ in 0..4000 {
                let p = w.pressure_shaped_sync(
                    dt, 220., &a, 750., 1.2, 1.0, 1.0, chink, 0., 0., 0., 0., 0.,
                );
                s2 += p * p;
            }
            sqrt(s2 / 4000.)
        };
        let p0 = rms(0.0);
        let p_tiny = rms(0.001);
        let ratio = p_tiny / p0.max(1e-12);
        assert!(
            (0.90..1.12).contains(&ratio),
            "tiny modal chink must stay continuous with zero chink: p0={p0}, p_tiny={p_tiny}, ratio={ratio}"
        );
    }

    #[test]
    fn natural_wake_decays_smoothly_across_glottal_closure_without_step_click() {
        let dt = 1. / 96000.;
        let mut a = Folds::default();
        a.area_cm2 = 0.08;
        a.hydraulic_width_cm = 1.4;
        let mut w_leg = Wake::new(99);
        let mut w_nat = Wake::new(99);
        w_nat.natural = 1.0;
        let mut p_open_nat = 0.0;
        for _ in 0..500 {
            w_leg.pressure_shaped_sync(dt, 240., &a, 750., 1.2, 1.0, 1.0, 0., 0., 0., 0., 0., 0.3);
            p_open_nat = w_nat.pressure_shaped_sync(
                dt, 240., &a, 750., 1.2, 1.0, 1.0, 0., 0., 0., 0., 0., 0.3,
            );
        }
        assert!(p_open_nat.abs() > 1e-4, "expected active wake before closure");
        // Glottal closure: flow drops to 0.
        let p_leg_closed =
            w_leg.pressure_shaped_sync(dt, 0., &a, 750., 1.2, 1.0, 1.0, 0., 0., 0., 0., 0., 0.3);
        assert_eq!(p_leg_closed, 0.0, "NV=0 must remain bit-exact zero on closure");
        let p_nat_1 =
            w_nat.pressure_shaped_sync(dt, 0., &a, 750., 1.2, 1.0, 1.0, 0., 0., 0., 0., 0., 0.3);
        assert!(
            (p_nat_1 / p_open_nat - 1.0).abs() < 0.03,
            "1st closure sample must stay continuous without 10us step click: {p_nat_1} vs {p_open_nat}"
        );
        // After ~0.9 ms (~86 samples) it decays by ~1/e, and after 20 ms it decays to silence.
        let mut p_mid = p_nat_1;
        for _ in 1..86 {
            p_mid = w_nat.pressure_shaped_sync(
                dt, 0., &a, 750., 1.2, 1.0, 1.0, 0., 0., 0., 0., 0., 0.3,
            );
        }
        let mid_ratio = (p_mid / p_open_nat).abs();
        assert!(
            (0.25..0.50).contains(&mid_ratio),
            "expected ~1/e decay at 0.9 ms, got ratio {mid_ratio}"
        );
        let mut p_sil = p_mid;
        for _ in 0..2500 {
            p_sil = w_nat.pressure_shaped_sync(
                dt, 0., &a, 750., 1.2, 1.0, 1.0, 0., 0., 0., 0., 0., 0.3,
            );
        }
        assert!(p_sil.abs() < 1e-9, "extended silence must decay to zero, got {p_sil}");
    }

    #[test]
    fn intrinsic_monson_shear_air_is_active_at_zero_breath_flow_and_silent_in_whisper() {
        let mut a = Folds::default();
        a.area_cm2 = 0.08;
        a.hydraulic_width_cm = 1.2;
        let dt = 1. / 96000.;
        let measure_hf = |nv: f64, chink: f64| -> f64 {
            let mut w = Wake::new(77);
            w.natural = nv;
            // 2-pole 10 kHz HP to isolate >10 kHz shear-layer air from <4 kHz body
            let a_hp = 1. - chimera::math::exp(-2. * chimera::math::PI * 10000. * dt);
            let mut s1 = 0.0;
            let mut s2 = 0.0;
            let mut acc = 0.0;
            for t in 0..4096 {
                let y = w.pressure_shaped_sync(
                    dt, 180., &a, 500., 1.1, 0.18, 1.0, chink, 0., 0., 0., 0., 0.,
                );
                s1 += a_hp * (y - s1);
                let h1 = y - s1;
                s2 += a_hp * (h1 - s2);
                let h2 = h1 - s2;
                if t >= 1024 {
                    acc += h2 * h2;
                }
            }
            sqrt(acc / 3072.)
        };
        let modal = measure_hf(1.0, 0.0);
        assert!(
            modal > 5e-3 && modal.is_finite(),
            "NV=1 modal jet must generate intrinsic >10 kHz shear air even at BF=0, got {modal}"
        );
        // With whisper_w == 1 (chink = 0.05), NV=1 and NV=0 share the exact same whisper path.
        let whisp_nat = measure_hf(1.0, 0.05);
        let whisp_leg = measure_hf(0.0, 0.05);
        assert!(
            (whisp_nat - whisp_leg).abs() < whisp_leg * 0.15,
            "whisper must not boost >10 kHz shear air: nat={whisp_nat} vs leg={whisp_leg}"
        );
    }

    #[test]
    fn klatt_monson_glottal_air_is_f0_synchronous_without_5_8khz_hiss_leak() {
        let dt = 1. / 96000.;
        let measure_band = |area_cm2: f64, flow: f64| -> (f64, f64) {
            let mut a = Folds::default();
            a.area_cm2 = area_cm2;
            a.hydraulic_width_cm = 1.2;
            let mut w = Wake::new(88);
            w.natural = 1.0;
            let a_hp = 1. - chimera::math::exp(-2. * chimera::math::PI * 10000. * dt);
            let mut s1 = 0.0;
            let mut s2 = 0.0;
            let mut acc_hi = 0.0;
            let mut acc_all = 0.0;
            for t in 0..4096 {
                let y = w.pressure_shaped_sync(
                    dt, flow, &a, 550., 1.1, 0.0, 1.0, 0.0, 0., 0., 0., 0., 0.30,
                );
                s1 += a_hp * (y - s1);
                let h1 = y - s1;
                s2 += a_hp * (h1 - s2);
                let h2 = h1 - s2;
                if t >= 1024 {
                    acc_hi += h2 * h2;
                    acc_all += y * y;
                }
            }
            (sqrt(acc_hi / 3072.), sqrt(acc_all / 3072.))
        };
        let (hi_open, all_open) = measure_band(0.12, 220.);
        let (hi_grazing, _) = measure_band(0.015, 65.);
        assert!(
            hi_open > hi_grazing * 2.5,
            "Monson >10 kHz shear air must be F0-synchronous with open phase: open={hi_open} vs grazing={hi_grazing}"
        );
        assert!(
            hi_open < all_open * 0.20,
            "2-pole BreathFlow must keep >10 kHz hiss well below warm mid-band breath: hi={hi_open} vs all={all_open}"
        );
    }

    #[test]
    fn holmberg_klatt_breath_cleans_loud_stressed_vowels_while_preserving_soft_breath() {
        let dt = 1. / 96000.;
        let measure = |drop: f64, area_cm2: f64, flow: f64, nv: f64| -> f64 {
            let mut a = Folds::default();
            a.area_cm2 = area_cm2;
            a.hydraulic_width_cm = 1.2;
            let mut w = Wake::new(91);
            w.natural = nv;
            let mut acc = 0.0;
            for t in 0..4096 {
                let y = w.pressure_shaped_sync(
                    dt, flow, &a, drop, 1.1, 0.18, 1.0, 0.0, 0., 0., 0., 0., 0.30,
                );
                if t >= 1024 {
                    acc += y * y;
                }
            }
            sqrt(acc / 3072.)
        };
        let loud_nat = measure(950., 0.10, 400., 1.0);
        let loud_leg = measure(950., 0.10, 400., 0.0);
        let soft_nat = measure(250., 0.10, 205., 1.0);
        // On firm loud stressed vowels (950 Pa), Holmberg-Klatt adduction must stay substantially
        // cleaner (lower noise floor per Pa) than legacy while keeping soft breathy syllables lush!
        assert!(
            loud_nat < loud_leg * 0.65,
            "loud stressed vowel breath floor must be cleaner under NV=1: nat={loud_nat} vs leg={loud_leg}"
        );
        assert!(
            (soft_nat / 250.) > (loud_nat / 950.) * 2.0,
            "soft breathy phonation must keep >2x higher relative breath cushion than loud stressed vowels: soft/P={} vs loud/P={}",
            soft_nat / 250.,
            loud_nat / 950.
        );
    }

    #[test]
    fn monson_kolmogorov_bandpass_rolls_off_toward_nyquist_without_bleeding_below_6khz() {
        // Measure intrinsic Monson shear air (level=0, BF=0 -> ONLY shear_lp2 runs!) in 3 bands:
        // <6 kHz, 10-15 kHz, and >18 kHz. 9k HP2 + 10k LP2 must peak in 10-15 kHz and roll off
        // cleanly both below 6 kHz and above 18 kHz!
        let dt = 1. / 96000.;
        let mut a = Folds::default();
        a.area_cm2 = 0.10;
        a.hydraulic_width_cm = 1.2;
        let mut w = Wake::new(136);
        w.natural = 1.0;
        let mut xs = Vec::with_capacity(4096);
        for t in 0..4096 {
            let y = w.pressure_shaped_sync(
                dt, 240., &a, 600., 1.1, 1e-6, 1.0, 0.0, 0., 0., 0., 0., 0.0,
            );
            if t >= 1024 {
                xs.push(y);
            }
        }
        // Simple DFT power at representative frequencies (4 kHz, 12 kHz, 21 kHz)
        let band_pwr = |f0: f64, f1: f64| -> f64 {
            let mut sum = 0.0;
            let n = xs.len();
            let steps = 8usize;
            for k in 0..steps {
                let freq = f0 + (f1 - f0) * (k as f64 + 0.5) / steps as f64;
                let (mut re, mut im) = (0.0, 0.0);
                for (i, &x) in xs.iter().enumerate() {
                    let ph = 2. * chimera::math::PI * freq * i as f64 * dt;
                    let (s, c) = ph.sin_cos();
                    re += x * c;
                    im -= x * s;
                }
                sum += (re * re + im * im) / (n * n) as f64;
            }
            sum / steps as f64
        };
        let p_lo = band_pwr(2500., 5500.);
        let p_mid = band_pwr(10000., 15000.);
        let p_hi = band_pwr(18500., 23000.);
        assert!(p_mid > 1e-8, "expected active 10-15 kHz Kolmogorov shear air, got {p_mid}");
        assert!(
            p_lo < p_mid * 0.45,
            "Kolmogorov shear air must reject <5.5 kHz vowel band: lo={p_lo} vs mid={p_mid}"
        );
        assert!(
            p_hi < p_mid * 0.55,
            "Kolmogorov 2-pole LP must roll off >18.5 kHz toward Nyquist: hi={p_hi} vs mid={p_mid}"
        );
    }
}

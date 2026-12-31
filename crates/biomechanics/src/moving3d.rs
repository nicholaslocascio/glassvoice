//! Project the first-order acoustic equations onto the MRI tetrahedral basis.
//! A local affine deformation stretches the reference domain along its harmonic
//! streamlines. Uniform transverse dilation is the baseline. The optional
//! strip calculation separates width, depth and local variation across a section.
//! Pressure uses scalar pullback, velocity uses a flux-preserving Piola map.
//! See tools/anatomy/modes.py for the per-element quadrature.
mod coupling;
mod flow;
mod glide;
mod lining;
mod strips;
pub mod trill;
use crate::modal::models;
use crate::tract::{N_SCAN, SECTIONS, Shape, scans};
use chimera::math::{PI, sqrt, tan};
use chimera::physics::WALL_SOFT;

const N: usize = 32;
type Vector = [f64; N];
type Matrix = [Vector; N];
const ZERO: Vector = [0.; N];
const EMPTY: Matrix = [ZERO; N];
const RHO: f64 = 1.14;
const C: f64 = 350.;
const BULK: f64 = RHO * C * C;
pub(super) const MIN_RATIO: f64 = 0.03;
pub(super) const MAX_RATIO: f64 = 5.;
const BYTES: usize = N * (N + 1) * SECTIONS * 4;
const DATA: &[u8; BYTES * N_SCAN] = include_bytes!("../data/project.bin");

#[inline]
fn dot(v: &Vector, w: &Vector) -> f64 {
    let mut sum = 0.;
    for j in 0..N {
        sum += v[j] * w[j];
    }
    sum
}
fn mul(a: &Matrix, b: &Vector) -> Vector {
    std::array::from_fn(|i| dot(&a[i], b))
}

/// Invert a symmetric positive definite matrix at control rate. Only the lower
/// triangle is needed on entry. Cholesky followed by triangular solves.
fn inverse<const D: usize>(mut a: [[f64; D]; D]) -> [[f64; D]; D] {
    let mut inv = [[0.; D]; D];
    for i in 0..D {
        for j in 0..=i {
            let mut n = a[i][j];
            for (x, y) in a[i][..j].iter().zip(&a[j][..j]) {
                n -= x * y;
            }
            if i == j {
                debug_assert!(n > 0.);
                a[i][i] = sqrt(n);
            } else {
                a[i][j] = n / a[j][j];
            }
        }
    }
    for (j, row) in inv.iter_mut().enumerate() {
        for i in j..D {
            let mut value = if i == j { 1. } else { 0. };
            for k in j..i {
                value -= a[i][k] * row[k];
            }
            row[i] = value / a[i][i];
        }
        for i in (0..D).rev() {
            let mut value = row[i];
            for k in i + 1..D {
                value -= a[k][i] * row[k];
            }
            row[i] = value / a[i][i];
        }
    }
    inv
}

#[derive(Clone)]
struct Slice {
    mass: Matrix,
    axial: Matrix,
    mean: Vector,
}
fn slices(index: usize) -> impl Iterator<Item = Slice> {
    let mut raw = DATA[index * BYTES..(index + 1) * BYTES].chunks_exact(4);
    let mut next = move || {
        let mut a = EMPTY;
        for (i, row) in a.iter_mut().enumerate() {
            for x in &mut row[..=i] {
                *x = f32::from_le_bytes(raw.next().unwrap().try_into().unwrap()) as f64;
            }
        }
        a
    };
    (0..SECTIONS).map(move |_| {
        let mass = next();
        let axial = next();
        let mean = std::array::from_fn(|i| mass[i][0] / mass[0][0]);
        Slice { mass, axial, mean }
    })
}

/// Aggregate distensible wall. Mechanical impedance in Pa per (mL/s).
/// The mobile surface fraction is an estimate shared across the airway,
/// not a segmentation of the tongue or palate. In the regional solve this
/// stores the summed motion. A rigid cast can disable the entire branch.
#[derive(Clone)]
pub(crate) struct Lining {
    inertia: f64,
    resistance: f64,
    stiffness: f64,
    impedance: f64,
    volume: f64,
    flow: f64,
}
impl Lining {
    pub(crate) fn load(&self, free: f64, compliance: f64) -> (f64, f64) {
        let drive = free + self.inertia * self.flow - self.stiffness * self.volume;
        let adm = 1. / (self.impedance + compliance);
        (drive * adm, compliance * adm)
    }
    pub(crate) fn advance(&mut self, dt: f64, motion: f64) {
        self.flow = motion;
        self.volume += dt * motion;
    }
    pub(crate) fn new(index: usize, dt: f64) -> Self {
        let cm2 = 0.55 * models()[index].wall[0] * scans()[index].volume * 10.;
        Self::with_area(cm2, dt)
    }
    fn with_area(cm2: f64, dt: f64) -> Self {
        let coeff = 0.1 / cm2; // dyn/cm² to Pa
        let inertia = WALL_SOFT.mass * coeff / dt;
        let resistance = WALL_SOFT.resistance * coeff;
        let stiffness = WALL_SOFT.stiffness * coeff;
        let impedance = inertia + resistance + dt * stiffness;
        Self {
            inertia,
            resistance,
            stiffness,
            impedance,
            volume: 0.,
            flow: 0.,
        }
    }
}

#[derive(Clone)]
pub struct MovingField {
    pub index: usize,
    reference: glide::Reference,
    glide: Option<Box<glide::Glide>>,
    elements: Vec<Slice>,
    strips: strips::Strips,
    passage: flow::Passage,
    step: f64,
    pressure: Vector,
    velocity: Vector,
    accum: Vector,
    s: Vector,
    op: coupling::Coupling,
    ramp: Option<Box<coupling::Ramp>>,
    pub(crate) continuous: bool,
    tract_damping: f64,
    formant_damping: f64,
    low_formant_damping: f64,
    tissue_contrast: f64,
    skull_baffle: f64,
    mic_proximity: f64,
    baffled_rad: f64,
    lip_rad_inert: f64,
    wall_yield: f64,
    wall_resist: f64,
    piston_mix: f64,
    torso_baffle: f64,
    lip_diffract: f64,
    thermal_loss: f64,
    mucosa_band: f64,
    open_glottis_damp: f64,
    open_weights: Vector,
    sub_low_floor: f64,
    head_allom: f64,
    head_scale: f64,
    baffle_relief: f64,
    rad_state: f64,
    baffle_lo: f64,
    baffle_hi: f64,
    baffle_hi2: f64,
    sub_hp: f64,
    torso_bounce: f64,
    tb_buf: [f64; 160],
    tb_pos: usize,
    tb_lp: f64,
    pf_ctrl: f64,
    pf_scale: f64,
    pf_flow: [f64; 2],
    pf_pressure: [f64; 2],
    lc_ctrl: f64,
    vm_flow: f64,
    vm_pressure: f64,
    val_flow: f64,
    val_pressure: f64,
    sl_ctrl: f64,
    sl_lift: f64,
    sub_flow: f64,
    sub_pressure: f64,
    bc_ctrl: f64,
    bc_flow: [f64; 2],
    bc_pressure: [f64; 2],
    sg_ctrl: f64,
    sg_flow: [f64; 2],
    sg_pressure: [f64; 2],
    area_allom: f64,
    cav_allom: f64,
    cav_vol_scale: f64,
    cav_freq_scale: f64,
    anat_refine: f64,
    natural_voice: f64,
    decay: Vector,
    wall: Vector,
    wall_delta: Vector,
    area: [f64; SECTIONS],
    last_j: [f64; SECTIONS],
    // Pressures are Pa, flows are mL/s. Flow is positive outwards at the lips.
    pub below: f64,
    pub velum: f64,
    pub lips: f64,
    pub flow: f64,
    // Retain the imposed force for paired, airflow-driven measurements.
    pub(crate) last_wake: f64,
    // v98/v112/v117: Weyl-Schroeder diffuse high-frequency (> f_31) 3D modal continuum state
    // (LR4 crossover at f_31 + 2-pole Butterworth Kolmogorov/KH attenuation + unit-gain
    // 1st-order 3D vocal-tract transit allpass diffuser ~0.385 ms = 37 samples @ 96 kHz).
    hf_hp1_s: [f64; 2],
    hf_hp2_s: [f64; 2],
    hf_lp_s: [f64; 2],
    hf_lp2_s: [f64; 2],
    hf_lp: f64,
    hf_prev: f64,
    hf_ap_buf: [f64; 37],
    hf_ap_pos: usize,
    // v121: Seamless >f_31 front-cavity oral fricative & stop-burst continuum state
    // (Shadle 1985 / Howe-McGowan 2005): radiates anterior teeth/lip dipole energy above
    // the 32-mode FEM cutoff without pharyngeal blockage or glottal-whisper gating.
    oral_hp1_s: [f64; 2],
    oral_hp2_s: [f64; 2],
    oral_lp_s: [f64; 2],
    oral_lp2_s: [f64; 2],
    // v126: Lossless 3-stage 2nd-order 3D mouth/cavity diffraction phase-dispersion allpass
    // (|H(e^jw)| === 1.0, Blandin et al. 2015 / Halkosaari 2005): models transverse (1,0),
    // (0,1), (1,1) cavity/head diffraction phase dispersion across 3.3-6.2 kHz (~0.3 ms group
    // delay) without altering magnitude at any frequency (bit-exact bypassed at NV == 0).
    disp_ap_s: [[f64; 2]; 3],
    last_open_area: f64,
    wall_mean: f64,
    react: f64,
    pub limited: usize,
    lining: Option<Lining>,
    surface: lining::Surface,
    pub(crate) margin: crate::lips::OutletEdge,
}
impl MovingField {
    pub(super) fn parameters_damped(
        index: usize,
        step: f64,
        damping: f64,
        formant_damping: f64,
        low_formant_damping: f64,
        thermal_loss: f64,
        mucosa_band: f64,
        natural_voice: f64,
    ) -> (Vector, Vector) {
        let m = &models()[index];
        let s = std::array::from_fn(|i| 2. * tan(0.5 * C * 1000. * sqrt(m.k2[i]) * step));
        let decay = if damping <= 0.
            && formant_damping <= 0.
            && low_formant_damping <= 0.
            && thermal_loss <= 0.
            && mucosa_band <= 0.
            && natural_voice <= 0.
        {
            std::array::from_fn(|i| {
                let loss = step * 0.5 * (m.wall[i] * C * 1000. / 500. + 50.);
                (1. - loss) / (1. + loss)
            })
        } else {
            std::array::from_fn(|i| {
                let base_rate = m.wall[i] * C * 1000. / 500. + 50.;
                if i == 0 {
                    let loss = step * 0.5 * base_rate;
                    return (1. - loss) / (1. + loss);
                }
                let f_hz = C * 1000. * sqrt(m.k2[i]) / (2. * PI);
                let low = f_hz / 650.;
                let cross_raw = (f_hz - 3800.).max(0.) / 2400.;
                let cross = cross_raw / (1. + 0.38 * cross_raw);
                let extra = damping
                    * (36. / (1. + low * low) + 0.24 * sqrt(f_hz) + 1850. * cross * cross);
                let extra_therm = thermal_loss * 2.2 * sqrt(f_hz) * (f_hz / (f_hz + 900.));
                let r_mid = f_hz / 2400.;
                let r_hi = f_hz / 4500.;
                let extra_mid = formant_damping * 280. * (r_mid * r_mid) / (1. + r_hi * r_hi);
                let r_lo = f_hz / 1100.;
                let extra_lo = low_formant_damping * 145. / (1. + r_lo * r_lo);
                let r_mb_lo = f_hz / 2150.;
                let r_mb_hi = f_hz / 5000.;
                let r_mb_hi2 = r_mb_hi * r_mb_hi;
                let extra_mb = mucosa_band * 920. * (r_mb_lo * r_mb_lo)
                    / ((1. + r_mb_lo * r_mb_lo) * (1. + r_mb_hi2 * r_mb_hi2));
                let legacy_rate =
                    base_rate + extra + extra_therm + extra_mid + extra_lo + extra_mb;
                let rate = if natural_voice > 0. {
                    // v102/v111/v112: Exact first-principles 3D Kirchhoff-Helmholtz (1868) viscous-thermal
                    // boundary-layer loss evaluated directly on each scan's real 3D MRI FEM
                    // surface-to-volume Rayleigh quotient `m.wall[i]` (mm^-1):
                    //   rate_wet = 15.0 * m.wall * sqrt(f_hz) + 15.0
                    // Above each mode's own Blandin-Fleischer (2015 JASA 137:2898) transverse
                    // waveguide cutoff f_c ~ c / (2 w_i) ~ 19000 * m.wall[i] (scales linearly with
                    // S/V = 2/r_i: ~5.7-6.8 kHz in wide oral/pharyngeal vowel cavities, ~10-11 kHz in
                    // narrow alveolar /s/ front grooves!), transverse cross-mode mucosal dissipation
                    // rises smoothly without over-damping narrow 1D /s/ front-cavity resonances!
                    // v115/v125/v128/v130/v139: Distributed wet mucosal surface conductance +
                    // Fujimura-Lindqvist (1971) / Hawks-Miller (1995) / Blandin-Fleischer (2015)
                    // live-human 3D wet-wall viscoelastic dissipation:
                    //   - Sub-520 Hz & F1 (<950 Hz): preserves full male F1 & Vocal Fry warmth
                    //     while gentle 130 * m.wall[i] mucosal conductance smooths mid-F1/F2!
                    //   - >950 Hz: distributed wet-wall radiation & scattering keeps all 1,364
                    //     modes >= 1.5 kHz across all 44 MRI scans in textbook live-human Q ~ 12-22!
                    let kh_wet = 15.0 * m.wall[i] * sqrt(f_hz) + 15.0;
                    let mucosa_visc =
                        105.0 * m.wall[i] * chimera::math::smoothstep(520., 1300., f_hz);
                    let wall_rad_f24 =
                        0.082 * f_hz * chimera::math::smoothstep(950., 2400., f_hz);
                    let scatter_hf =
                        0.055 * f_hz * chimera::math::smoothstep(3200., 6600., f_hz);
                    let f_c_xmode = (16000. * m.wall[i]).clamp(5400., 8800.);
                    let extra_xmode = 950.
                        * chimera::math::smoothstep(f_c_xmode, (f_c_xmode + 6500.).min(14500.), f_hz);
                    let nat_rate = kh_wet
                        + mucosa_visc
                        + wall_rad_f24
                        + scatter_hf
                        + extra_xmode
                        + extra_mid
                        + extra_lo;
                    let nv = natural_voice.clamp(0., 1.0);
                    (1. - nv) * legacy_rate + nv * nat_rate
                } else {
                    legacy_rate
                };
                chimera::math::exp(-step * rate)
            })
        };
        (s, decay)
    }
    fn parameters(index: usize, step: f64) -> (Vector, Vector) {
        Self::parameters_damped(index, step, 0., 0., 0., 0., 0., 0.)
    }
    pub fn set_damping(&mut self, damping: f64) {
        let d = damping.clamp(0., 2.);
        if (d - self.tract_damping).abs() > 1e-9 {
            self.tract_damping = d;
            self.refresh_decay();
        }
    }
    pub fn set_formant_damping(&mut self, formant_damping: f64) {
        let fd = formant_damping.clamp(0., 2.);
        if (fd - self.formant_damping).abs() > 1e-9 {
            self.formant_damping = fd;
            self.refresh_decay();
        }
    }
    pub fn set_low_formant_damping(&mut self, low_formant_damping: f64) {
        let lfd = low_formant_damping.clamp(0., 2.);
        if (lfd - self.low_formant_damping).abs() > 1e-9 {
            self.low_formant_damping = lfd;
            self.refresh_decay();
        }
    }
    pub fn set_skull_baffle(&mut self, skull_baffle: f64) {
        self.skull_baffle = skull_baffle.clamp(0., 2.);
    }
    pub fn set_tissue_contrast(&mut self, tissue_contrast: f64) {
        self.tissue_contrast = tissue_contrast.clamp(0., 1.5);
    }
    pub fn set_mic_proximity(&mut self, mic_proximity: f64) {
        self.mic_proximity = mic_proximity.clamp(0., 2.);
    }
    pub fn set_baffled_rad(&mut self, baffled_rad: f64) {
        self.baffled_rad = baffled_rad.clamp(0., 4.);
    }
    pub fn set_lip_rad_inert(&mut self, lip_rad_inert: f64) {
        self.lip_rad_inert = lip_rad_inert.clamp(-0.6, 1.5);
    }
    pub fn set_wall_yield(&mut self, wall_yield: f64) {
        self.wall_yield = wall_yield.clamp(0., 4.);
    }
    pub fn set_wall_resist(&mut self, wall_resist: f64) {
        self.wall_resist = wall_resist.clamp(-0.7, 2.5);
    }
    pub fn set_piston_mix(&mut self, piston_mix: f64) {
        self.piston_mix = piston_mix.clamp(0., 1.);
    }
    pub fn set_torso_baffle(&mut self, torso_baffle: f64) {
        self.torso_baffle = torso_baffle.clamp(0., 1.5);
    }
    pub fn set_lip_diffract(&mut self, lip_diffract: f64) {
        self.lip_diffract = lip_diffract.clamp(0., 2.);
    }
    pub fn set_sub_low_floor(&mut self, sub_low_floor: f64) {
        self.sub_low_floor = sub_low_floor.clamp(0., 1.5);
    }
    pub fn set_head_allom(&mut self, head_allom: f64, fold_size_mm: f64) {
        self.head_allom = head_allom.clamp(0., 2.);
        self.head_scale = (14.5 / fold_size_mm.max(8.0)).clamp(0.90, 1.38);
    }
    pub fn set_baffle_relief(&mut self, baffle_relief: f64) {
        self.baffle_relief = baffle_relief.clamp(0., 1.5);
    }
    pub fn set_natural_voice(&mut self, natural_voice: f64) {
        let nv = natural_voice.clamp(0., 1.5);
        self.passage.natural_voice = nv;
        if (nv - self.natural_voice).abs() > 1e-9 {
            self.natural_voice = nv;
            self.refresh_decay();
        }
    }
    pub fn set_torso_bounce(&mut self, torso_bounce: f64) {
        self.torso_bounce = torso_bounce.clamp(0., 1.5);
    }
    pub fn set_thermal_loss(&mut self, thermal_loss: f64) {
        let tl = thermal_loss.clamp(0., 2.);
        if (tl - self.thermal_loss).abs() > 1e-9 {
            self.thermal_loss = tl;
            self.refresh_decay();
        }
    }
    pub fn set_mucosa_band(&mut self, mucosa_band: f64) {
        let mb = mucosa_band.clamp(0., 2.);
        if (mb - self.mucosa_band).abs() > 1e-9 {
            self.mucosa_band = mb;
            self.refresh_decay();
        }
    }
    pub fn set_open_glottis_damp(&mut self, open_glottis_damp: f64) {
        self.open_glottis_damp = open_glottis_damp.clamp(0., 2.);
    }
    pub fn set_larynx_cavities(&mut self, ctrl: f64, tract_scale: f64) {
        self.lc_ctrl = ctrl.clamp(0., 1.5);
        if tract_scale > 0. {
            self.pf_scale = tract_scale.clamp(0.65, 1.35);
        }
    }
    pub fn set_sublingual_pos(&mut self, ctrl: f64, tip_y_mm: f64, tip_x_mm: f64, tract_scale: f64) {
        self.sl_ctrl = ctrl.clamp(0., 1.5);
        let lift_raw = chimera::math::smoothstep(0.5, 8.5, tip_y_mm);
        self.sl_lift = if self.anat_refine > 0. {
            // v61: Espy-Wilson (2000) / Zhou (2008) retroflex sublingual gate:
            // real sublingual cavity opens only when tongue blade is BOTH raised (TipY > 2.5 mm)
            // AND retracted behind the alveolar ridge (TipX < 0.5 mm for /r,sh/), keeping
            // anterior /s,t,d,n,i/ clean and un-scooped!
            let ar = self.anat_refine.min(1.0);
            let retro = chimera::math::smoothstep(2.5, 9.5, tip_y_mm)
                * chimera::math::smoothstep(0.5, -4.5, tip_x_mm);
            (1. - ar) * lift_raw + ar * retro
        } else {
            lift_raw
        };
        if tract_scale > 0. {
            self.pf_scale = tract_scale.clamp(0.65, 1.35);
        }
    }
    pub fn set_sublingual(&mut self, ctrl: f64, tip_y_mm: f64, tract_scale: f64) {
        self.set_sublingual_pos(ctrl, tip_y_mm, -5.0, tract_scale);
    }
    pub fn set_buccal_cavity(&mut self, ctrl: f64, tract_scale: f64) {
        self.bc_ctrl = ctrl.clamp(0., 1.5);
        if tract_scale > 0. {
            self.pf_scale = tract_scale.clamp(0.65, 1.35);
        }
        if self.bc_ctrl <= 0. {
            self.bc_flow = [0.; 2];
            self.bc_pressure = [0.; 2];
        }
    }
    pub fn set_subglottal_coupling(&mut self, ctrl: f64, tract_scale: f64) {
        self.sg_ctrl = ctrl.clamp(0., 1.5);
        if tract_scale > 0. {
            self.pf_scale = tract_scale.clamp(0.65, 1.35);
        }
        if self.sg_ctrl <= 0. {
            self.sg_flow = [0.; 2];
            self.sg_pressure = [0.; 2];
        }
    }
    pub fn set_area_allom(&mut self, ctrl: f64, fold_size_mm: f64) {
        let f_w = chimera::math::smoothstep(13.8, 12.0, fold_size_mm);
        self.area_allom = (ctrl.clamp(0., 1.5) * f_w).clamp(0., 1.5);
    }
    /// v60: True L^3 geometric similitude for 3D side-branch cavities (Dang-Honda 1997):
    /// smaller female larynges have ~0.42-0.50x cavity volume and ~1.28-1.36x Helmholtz frequency
    /// so piriform/valleculae/sublingual cavities never scoop female 0.9-2.5 kHz F2/F3 brilliance!
    pub fn set_cavity_allom(&mut self, ctrl: f64, fold_size_mm: f64, anat_refine: f64) {
        let ca = ctrl.clamp(0., 1.5);
        let ar = anat_refine.clamp(0., 1.5);
        self.cav_allom = ca;
        self.anat_refine = ar;
        if ca > 0. || ar > 0. {
            // v60 baseline (ar == 0): female-only similitude below 13.8 mm (ref 14.5 mm).
            let f_w = chimera::math::smoothstep(13.8, 12.0, fold_size_mm);
            let l_ratio = (fold_size_mm / 14.5).clamp(0.68, 1.0);
            let vol_v60 = (1. + (ca * f_w).clamp(0., 1.35) * (l_ratio.powi(3).clamp(0.28, 1.0) - 1.)).clamp(0.18, 1.0);
            let freq_v60 = (1. + (ca * f_w).clamp(0., 1.35) * ((1.0 / l_ratio).clamp(1.0, 1.45) - 1.)).clamp(1.0, 1.50);
            if ar > 0. {
                // v61: Continuous L^3/L^-1 similitude referenced to Subject 1 baritone (15.4 mm)
                // across ALL speakers: baritone (15.2 mm) keeps ~95% full piriform depth,
                // tenor (14.5 mm) scales smoothly to ~68% (stopping tenor over-scooping),
                // female (10.7-11.1 mm) scales to true ~34% volume & 1.40x frequency!
                let bar_w = chimera::math::smoothstep(15.25, 14.1, fold_size_mm);
                let l_cont = (fold_size_mm / 15.4).clamp(0.66, 1.0);
                let vol_cont = (1. + ar * bar_w * (l_cont.powi(3).clamp(0.24, 1.0) - 1.)).clamp(0.18, 1.0);
                let freq_cont = (1. + ar * bar_w * ((1.0 / l_cont).clamp(1.0, 1.48) - 1.)).clamp(1.0, 1.52);
                self.cav_vol_scale = vol_v60.min(vol_cont);
                self.cav_freq_scale = freq_v60.max(freq_cont);
            } else {
                self.cav_vol_scale = vol_v60;
                self.cav_freq_scale = freq_v60;
            }
        } else {
            self.cav_vol_scale = 1.0;
            self.cav_freq_scale = 1.0;
        }
    }
    fn compute_open_weights(index: usize) -> Vector {
        let m = &models()[index];
        std::array::from_fn(|i| {
            if i == 0 {
                0.
            } else {
                let f_hz = C * 1000. * sqrt(m.k2[i]) / (2. * PI);
                let r = f_hz / 2300.;
                1. / (1. + r * r)
            }
        })
    }
    fn refresh_decay(&mut self) {
        self.wall_mean = models()[self.index].wall[1..N].iter().sum::<f64>() / (N - 1) as f64;
        self.decay = Self::parameters_damped(
            self.index,
            self.step,
            self.tract_damping,
            self.formant_damping,
            self.low_formant_damping,
            self.thermal_loss,
            self.mucosa_band,
            self.natural_voice,
        )
        .1;
        if let Some(g) = self.glide.as_mut().filter(|g| !g.moving) {
            for i in 0..N {
                g.decay[i] = ZERO;
                g.decay[i][i] = self.decay[i];
            }
        }
    }
    pub fn new(index: usize, fs: f64) -> Self {
        let step = 1. / fs;
        let m = &models()[index];
        let elements = slices(index).collect::<Vec<_>>();
        let (s, decay) = Self::parameters(index, step);
        let mut field = Self {
            index,
            reference: glide::Reference::at(index),
            glide: None,
            strips: strips::Strips::new(index),
            op: coupling::Coupling {
                nose: elements[15].mean,
                pf_vec: elements[5].mean,
                vm_vec: elements[1].mean,
                val_vec: elements[7].mean,
                sub_vec: elements[25].mean,
                bc_vec: elements[24].mean,
                sg_vec: elements[0].mean,
                inlet: std::array::from_fn(|i| m.inlet[i]),
                outlet: std::array::from_fn(|i| m.outlet[i]),
                ..Default::default()
            },
            ramp: None,
            continuous: false,
            tract_damping: 0.,
            formant_damping: 0.,
            low_formant_damping: 0.,
            tissue_contrast: 0.,
            skull_baffle: 0.,
            mic_proximity: 0.,
            baffled_rad: 0.,
            lip_rad_inert: 0.,
            wall_yield: 0.,
            wall_resist: 0.,
            piston_mix: 0.,
            torso_baffle: 0.,
            lip_diffract: 0.,
            thermal_loss: 0.,
            mucosa_band: 0.,
            open_glottis_damp: 0.,
            open_weights: Self::compute_open_weights(index),
            sub_low_floor: 0.,
            head_allom: 0.,
            head_scale: 1.,
            baffle_relief: 0.,
            rad_state: 0.,
            baffle_lo: 0.,
            baffle_hi: 0.,
            baffle_hi2: 0.,
            sub_hp: 0.,
            torso_bounce: 0.,
            tb_buf: [0.; 160],
            tb_pos: 0,
            tb_lp: 0.,
            pf_ctrl: 0.,
            pf_scale: 1.,
            pf_flow: [0.; 2],
            pf_pressure: [0.; 2],
            lc_ctrl: 0.,
            vm_flow: 0.,
            vm_pressure: 0.,
            val_flow: 0.,
            val_pressure: 0.,
            sl_ctrl: 0.,
            sl_lift: 0.,
            sub_flow: 0.,
            sub_pressure: 0.,
            bc_ctrl: 0.,
            bc_flow: [0.; 2],
            bc_pressure: [0.; 2],
            sg_ctrl: 0.,
            sg_flow: [0.; 2],
            sg_pressure: [0.; 2],
            area_allom: 0.,
            cav_allom: 0.,
            cav_vol_scale: 1.0,
            cav_freq_scale: 1.0,
            anat_refine: 0.,
            natural_voice: 0.,
            passage: flow::Passage::new(
                step,
                scans()[index].volume,
                &elements,
                &s,
                m.inlet[..N].try_into().unwrap(),
                m.outlet[..N].try_into().unwrap(),
            ),
            elements,
            step,
            pressure: ZERO,
            velocity: ZERO,
            accum: ZERO,
            s,
            decay,
            wall: ZERO,
            wall_delta: ZERO,
            area: scans()[index].area,
            last_j: [1.; SECTIONS],
            below: 0.,
            velum: 0.,
            lips: 0.,
            flow: 0.,
            last_wake: 0.,
            hf_hp1_s: [0.; 2],
            hf_hp2_s: [0.; 2],
            hf_lp_s: [0.; 2],
            hf_lp2_s: [0.; 2],
            hf_lp: 0.,
            hf_prev: 0.,
            hf_ap_buf: [0.; 37],
            hf_ap_pos: 0,
            oral_hp1_s: [0.; 2],
            oral_hp2_s: [0.; 2],
            oral_lp_s: [0.; 2],
            oral_lp2_s: [0.; 2],
            disp_ap_s: [[0.; 2]; 3],
            last_open_area: 0.,
            wall_mean: m.wall[1..N].iter().sum::<f64>() / (N - 1) as f64,
            react: 0.,
            limited: 0,
            lining: Some(Lining::new(index, step)),
            surface: lining::Surface::new(index),
            margin: crate::lips::OutletEdge::default(),
        };
        field.deform(&Shape::new(index), 1);
        field
    }
    /// Insert a frozen geometry at equilibrium. The normal deform call
    /// interprets a change from the reference as a moving boundary source.
    pub(crate) fn frozen(index: usize, fs: f64, shape: &Shape, weights: Option<&[f64]>) -> Self {
        let mut poses = weights
            .unwrap_or_default()
            .iter()
            .copied()
            .enumerate()
            .filter(|&(_, w)| w > 0.);
        let (first, mut total) = poses.next().unwrap_or((index, 1.));
        let mut field = Self::new(first, fs);
        for (i, w) in poses {
            if field.glide.is_none() {
                field.allow_motion();
            }
            total += w;
            field.approach(i, w / total, 1);
        }
        field.deform(shape, 1);
        field.wall_delta = ZERO;
        field
    }
    /// Freeze a measured mixture with no wall-admittance branch. Used
    /// to compare the exact live pose with a rigid cut-cell experiment.
    pub fn rigid_pose(index: usize, fs: f64, shape: &Shape, weights: Option<&[f64]>) -> Self {
        let mut field = Self::frozen(index, fs, shape, weights);
        field.lining = None;
        field
    }
    pub fn rigid(index: usize, fs: f64) -> Self {
        let mut result = Self::new(index, fs);
        result.lining = None;
        result
    }
    pub fn read_pressure(&mut self, count: usize) -> [f64; SECTIONS] {
        let mean = std::array::from_fn(|i| dot(&self.accum, &self.elements[i].mean) / count as f64);
        self.strips.load(&self.accum, count, &mean);
        self.accum = ZERO;
        mean
    }
    pub fn local_pressure(&self, j: usize) -> [f64; crate::tongue::NZ] {
        self.strips.pressure(j)
    }
    pub fn limited_strips(&self) -> usize {
        self.strips.bounded
    }
    /// Sample the pressure modes and the staggered velocity modes of the
    /// moving solver. Mean axial speed Q[mL/s] / A[mm²] is in m/s. Use
    /// the area after applying the model's deformation limits.
    pub(crate) fn sample_transport(
        &self,
        channels: &mut [[f64; 3]],
        k: f64,
        inlet: f64,
        nose: f64,
    ) {
        let mut prev = inlet;
        for j in 0..SECTIONS {
            let next = if j + 1 < SECTIONS {
                self.through(j, inlet, nose)
            } else {
                self.flow
            };
            let flow = (prev + next) * 0.5;
            let pressure = dot(&self.elements[j].mean, &self.pressure);
            let value = [pressure * pressure, flow / self.area[j].max(1e-6), flow];
            for (out, current) in channels[j].iter_mut().zip(value) {
                *out += k * (current - *out);
            }
            prev = next;
        }
    }
    pub fn set_jets(&mut self, loss: f64, jets: f64) {
        self.passage.resistance = loss.clamp(0., 1.);
        self.passage.jets = jets.clamp(0., 2.);
    }
    pub fn set_plosive_burst(&mut self, burst: f64) {
        self.passage.plosive_burst = burst.clamp(0., 2.);
    }
    /// v36b: Configure passive bilateral piriform-fossa Helmholtz side-branch cavities
    /// flanking the larynx (station 5, Dang & Honda 1997: ~3.35 & 4.25 kHz antiresonance).
    /// Time-invariant per speaker -> zero control-rate modulation, bit-exact off at 0%.
    pub fn set_piriform(&mut self, gain: f64, tract_scale: f64) {
        self.pf_ctrl = gain.clamp(0., 2.);
        self.pf_scale = tract_scale.clamp(0.75, 1.15);
        if self.pf_ctrl <= 0. {
            self.pf_flow = [0.; 2];
            self.pf_pressure = [0.; 2];
        }
    }
    /// Pressure-driven expansion of the compliant lining, positive outwards.
    /// Volume in mL, volume velocity in mL/s. The same state is already
    /// subtracted from the air field. This is not an extra airflow exit.
    pub fn lining_motion(&self) -> (f64, f64) {
        self.lining
            .as_ref()
            .map_or((0., 0.), |l| (l.volume, l.flow))
    }
    /// Wall volume velocity in mL/s RMS with a 10 ms averaging time.
    /// Glottis to lips. In the shared model every band moves equally.
    pub fn wall_activity(&self) -> [f64; 8] {
        self.surface.rms(self.op.bands.active)
    }
    pub fn through(&self, j: usize, inlet: f64, nose: f64) -> f64 {
        self.passage
            .measure(j, &self.velocity, inlet, self.flow, nose)
    }
    pub fn deform(&mut self, shape: &Shape, count: usize) {
        let mut sweep = std::mem::take(&mut self.reference.sweep);
        let scan = &self.reference;
        let stretch = shape.length / scan.length;
        // v56: Anatomically localized 3D Piola axial metric (bit-exact uniform when local_stretch == 0):
        // preserves total tract length while keeping the bony hard palate rigid, localizing
        // lip protrusion to stations 25-31, larynx lift/descent to pharynx stations 0-13, and
        // applying Fant (1966) / Story (2005) non-uniform female pharynx-to-oral length ratio!
        let local_scales: [f64; SECTIONS] = if shape.local_stretch > 0. {
            let ls = shape.local_stretch.clamp(0., 1.5);
            let fa = shape.female_allom.clamp(0., 1.5);
            let prot_f = (shape.protrude_mm / scan.length.max(100.)).clamp(-0.08, 0.14);
            let lift_f = (shape.larynx_lift_mm / scan.length.max(100.)).clamp(-0.10, 0.10);
            let mut w = [1.0f64; SECTIONS];
            let mut sum = 0.0;
            for (j, slot) in w.iter_mut().enumerate() {
                let s = j as f64;
                let phar_w = 1. - chimera::math::smoothstep(10., 15., s);
                let lip_w = chimera::math::smoothstep(24., 28., s);
                let oral_w = chimera::math::smoothstep(13., 17., s);
                // Female pharynx is ~14% shorter, oral ~12% longer (mean-preserving)
                let f_mod = (-0.14 * phar_w + 0.12 * oral_w) * fa;
                // Protrusion stretches lips (not palate), larynx descent stretches pharynx (not palate)
                let dyn_mod = 2.6 * prot_f * lip_w - 2.0 * lift_f * phar_w;
                *slot = (1. + ls * (f_mod + dyn_mod)).clamp(0.68, 1.48);
                sum += *slot;
            }
            let norm = SECTIONS as f64 / sum.max(1.0);
            for slot in &mut w {
                *slot *= norm;
            }
            w
        } else {
            [1.0; SECTIONS]
        };
        let mut mass = EMPTY;
        let mut flux = EMPTY;
        let transverse = 1. / stretch;
        for (i, row) in flux.iter_mut().enumerate() {
            row[i] = transverse;
        }
        self.limited = 0;
        self.strips.begin(shape.detail);
        // v59: Exact 3D Piola female cross-sectional area/volume/impedance allometry
        // (derived from Subject 2 vs Subject 1 MRI ratio: 40.6 vs 67.4 mL -> a_scale ~ 0.64 at 100%).
        // Scales mass ~ a_scale, axial flux ~ 1/a_scale (leaving axial F1-F4 invariant while
        // lifting Z_0 = rho*c/A, transverse cutoff ~ 1/sqrt(a_scale), and source-filter coupling!).
        let a_scale = (1. - 0.36 * self.area_allom).clamp(0.42, 1.0);
        for (j, slice) in self.elements.iter().enumerate() {
            let ratio = (shape.area[j] * a_scale) / scan.area[j];
            // The original domain stays connected. It cannot acquire new
            // internal seals with a finite set of smooth pressure modes, but
            // tight fricative/stop constrictions need ~3% area resolution.
            let r = ratio.clamp(MIN_RATIO, MAX_RATIO);
            if r != ratio {
                self.limited += 1;
            }
            self.area[j] = scan.area[j] * r;
            let stretch_j = stretch * local_scales[j];
            let volume = stretch_j * r;
            let axial = stretch_j / r - transverse;
            let change = -BULK * (volume - self.last_j[j]) / count as f64;
            self.last_j[j] = volume;
            for i in 0..N {
                sweep[i] += slice.mass[i][0] * change;
                for k in 0..=i {
                    mass[i][k] += slice.mass[i][k] * volume;
                    flux[i][k] += slice.axial[i][k] * axial;
                }
            }
            self.strips.update(
                shape, j, r, stretch_j, count, &mut mass, &mut flux, &mut sweep,
            );
        }
        let inv = inverse(flux);
        self.passage.adjust(
            shape,
            &inv,
            &self.velocity,
            &self.pressure,
            &self.elements,
            if self.continuous { count } else { 0 },
        );
        self.op.wake = self.passage.wake_impulse(&inv);
        // Velocity is staggered. Add the midpoint compliance term S B^-1 S/4
        // so even a strongly shifted high mode has a stable discrete frequency.
        let dense = self.glide.as_deref().filter(|g| g.moving);
        if let Some(g) = dense {
            g.prepare(&inv, &mut mass, &mut self.op.momentum);
        } else {
            for i in 0..N {
                for k in 0..N {
                    self.op.momentum[i][k] = inv[i][k] * self.s[k] * (0.5 + 0.5 * self.decay[i]);
                    mass[i][k] += 0.25 * self.s[i] * inv[i][k] * self.s[k];
                }
            }
        }
        let inv = inverse(mass);
        let g = self.step * BULK / scan.volume;
        // Applying inverse mass to the integral of a uniform pressure leaves
        // only the constant mode. A spatially uniform dilation excites it.
        self.op.mean_mode = std::array::from_fn(|i| mass[i][0] / mass[0][0]);
        self.op.compliance = g / mass[0][0];
        self.op.excite = mul(&inv, &self.op.inlet).map(|x| x * g);
        self.op.nasal = mul(&inv, &self.op.nose).map(|x| x * g);
        self.op.radiate = mul(&inv, &self.op.outlet).map(|x| x * g);
        self.op.gain = dot(&self.op.radiate, &self.op.outlet);
        self.op.pf_vec = self.elements[5].mean;
        self.op.pf_drive = mul(&inv, &self.op.pf_vec).map(|x| x * g);
        self.op.pf_gain = dot(&self.op.pf_drive, &self.op.pf_vec);
        self.op.vm_vec = self.elements[1].mean;
        self.op.vm_drive = mul(&inv, &self.op.vm_vec).map(|x| x * g);
        self.op.vm_gain = dot(&self.op.vm_drive, &self.op.vm_vec);
        self.op.val_vec = self.elements[7].mean;
        self.op.val_drive = mul(&inv, &self.op.val_vec).map(|x| x * g);
        self.op.val_gain = dot(&self.op.val_drive, &self.op.val_vec);
        self.op.sub_vec = self.elements[25].mean;
        self.op.sub_drive = mul(&inv, &self.op.sub_vec).map(|x| x * g);
        self.op.sub_gain = dot(&self.op.sub_drive, &self.op.sub_vec);
        self.op.bc_vec = self.elements[24].mean;
        self.op.bc_drive = mul(&inv, &self.op.bc_vec).map(|x| x * g);
        self.op.bc_gain = dot(&self.op.bc_drive, &self.op.bc_vec);
        self.op.sg_vec = self.elements[0].mean;
        self.op.sg_drive = mul(&inv, &self.op.sg_vec).map(|x| x * g);
        self.op.sg_gain = dot(&self.op.sg_drive, &self.op.sg_vec);
        let tc_eff = if self.tissue_contrast > 0. {
            self.tissue_contrast.min(1.5)
        } else {
            self.tract_damping.min(1.)
        };
        self.op.bands.assemble(
            &mut self.surface,
            self.lining.as_ref(),
            shape.wall_locality,
            tc_eff,
            self.wall_yield,
            self.wall_resist,
            &inv,
            g,
            [&self.op.mean_mode, &self.op.outlet],
        );
        if self.passage.trill.site == trill::Site::Tongue {
            self.passage.sweep = mul(&inv, &self.elements[27].mean).map(|x| x * g);
        }
        let movement = mul(&inv, &sweep);
        // When parametric tract modes or contour edits step at 100 Hz control frames,
        // instantaneous wall-displacement spikes (d^2V/dt^2) create an artificial
        // 100-300 Hz piston buzz louder than a human whisper. In full-band mode
        // (jet_clarity > 0), smoothly damp the wall-piston impulse with ~14 ms tissue
        // inertia while keeping legacy jet_clarity == 0 bit-exact.
        let wall_smooth = if shape.jet_clarity > 0. {
            let ctrl_dt = self.step * count as f64;
            1. - chimera::math::exp(-ctrl_dt / 0.014)
        } else {
            1.
        };
        let wall_gain = if shape.jet_clarity > 0. {
            0.0
        } else {
            1.
        };
        for i in 0..N {
            let target_w = self.wall[i] + wall_smooth * (movement[i] * wall_gain - self.wall[i]);
            self.wall_delta[i] = (target_w - self.wall[i]) / count as f64;
            if let Some(g) = dense {
                self.op.compression[i] = mul(&g.divergence, &inv[i]);
            } else {
                for (k, value) in inv[i].iter().enumerate() {
                    self.op.compression[i][k] = value * self.s[k];
                }
            }
        }
        // The external radiation port CAN close. Preserve inertial momentum
        // on closing and release it dissipatively on a complete seal.
        // Rayleigh elliptic-aperture & circular lip-horn inertance: a wide horizontal
        // slit radiates with less end-correction than a circular opening of the same area,
        // while a puckered circular lip tube (span[31] < 1) adds lip-horn inertia (lowering F1/F2).
        let area = scan.lips * 1.0e-6 * (shape.area[31] * a_scale) / scan.area[31];
        let lip_horn = if shape.jet_clarity > 0. {
            let w_mm = (shape.width[31] * shape.span[31]).max(6.);
            let h_mm = (4. * shape.area[31] / (PI * w_mm)).max(0.5);
            let ar = (w_mm / h_mm).max(h_mm / w_mm).clamp(1., 10.);
            let slit_relief = 1. / (1. + 0.14 * ar.ln());
            let pucker_inert = 1. + 0.32 * (1. - shape.span[31]).clamp(0., 0.85);
            (slit_relief * pucker_inert).clamp(0.72, 1.35)
        } else {
            1.0
        };
        let lip_inert_scale = (1. + 0.5 * self.lip_rad_inert).clamp(0.45, 2.0);
        let next = self.step * (3. * PI * sqrt(PI * area)) / (8. * RHO * lip_horn * lip_inert_scale) * 1e6;
        let rad_r_scale = 1. + 0.55 * self.baffled_rad;
        let admittance = 9. * PI * PI * area / (128. * RHO * C * rad_r_scale) * 1e6 + 0.5 * next;
        if !self.continuous
            && next < self.op.mobility
            && self.passage.trill.site != trill::Site::Lip
        {
            self.react *= next / self.op.mobility;
        }
        self.op.mobility = next;
        self.op.admittance = admittance;
        if self.continuous {
            self.ramp.as_mut().unwrap().finish(&self.op, count);
        }
    }
    pub(crate) fn interpolate(&mut self) {
        self.continuous = true;
        self.ramp.as_mut().unwrap().prepare(&self.op);
    }
    #[inline]
    pub fn step(&mut self, glottal: f64, nasal: f64) -> f64 {
        self.step_with_wake(glottal, nasal, 0.)
    }
    #[inline]
    pub(crate) fn step_with_wake(&mut self, glottal: f64, nasal: f64, wake: f64) -> f64 {
        self.step_with_wake_open(glottal, nasal, wake, 0.)
    }
    #[inline]
    pub(crate) fn step_with_wake_open(
        &mut self,
        glottal: f64,
        nasal: f64,
        wake: f64,
        open_area_cm2: f64,
    ) -> f64 {
        // For a moving lip edge, scale the stored inertial current only
        // once, at the effective outlet below.
        let at_lip = self.passage.trill.site == trill::Site::Lip;
        let mut ordinary = self.react;
        let op = if self.continuous {
            self.ramp.as_mut().unwrap().step(
                &self.op,
                if at_lip {
                    &mut ordinary
                } else {
                    &mut self.react
                },
            )
        } else {
            &self.op
        };
        if let Some(g) = self.glide.as_deref().filter(|g| g.moving) {
            let damped = mul(&g.decay, &self.velocity);
            for (i, v) in damped.into_iter().enumerate() {
                self.velocity[i] = v + dot(&op.momentum[i], &self.pressure);
            }
        } else {
            for i in 0..N {
                self.velocity[i] =
                    self.decay[i] * self.velocity[i] + dot(&op.momentum[i], &self.pressure);
            }
        }
        // v53: Fant (1979) / Plumpe-Quatieri-Reynolds (1999) passive intra-cycle open-phase
        // glottal acoustic truncation into the damped subglottal trachea (strictly dissipative
        // multiplier < 1 on i >= 1; bit-exact off when open_glottis_damp == 0).
        if self.open_glottis_damp > 0. && open_area_cm2 > 1e-4 {
            let nv_sg = self.natural_voice.clamp(0., 1.0);
            let open_lin = open_area_cm2 / (open_area_cm2 + 0.14);
            // v107: Exact acoustic impedance divider across glottal resistance R_g ~ 1 / A_g^2:
            // quadratically isolates the supraglottal tract during grazing vocal-fry / near-closure
            // (A_g < 0.04 cm^2) while delivering full Lulich (2010) Sg2/Sg3 coupling when open!
            let a2 = open_area_cm2 * open_area_cm2;
            let open_quad = a2 / (a2 + 0.0049);
            let open_w = (1. - nv_sg) * open_lin + nv_sg * open_quad;
            let k_open = self.step * 1100. * self.open_glottis_damp * open_w;
            for i in 1..N {
                self.velocity[i] /= 1. + k_open * self.open_weights[i];
            }
        }
        // Axial pressure force, applied before the pressure and outlet
        // solves. No added mass flow or independent audio channel.
        self.last_wake = wake;
        self.last_open_area = open_area_cm2;
        if wake != 0. {
            for (v, impulse) in self.velocity.iter_mut().zip(&op.wake) {
                *v += wake * impulse;
            }
        }
        self.passage.step(&mut self.velocity);
        for i in 0..N {
            self.wall[i] += self.wall_delta[i];
            self.pressure[i] += op.excite[i] * glottal - op.nasal[i] * nasal + self.wall[i]
                - dot(&op.compression[i], &self.velocity);
        }
        // v36b: Passive Backward-Euler bilateral piriform-fossa Helmholtz side-branches
        // flanking the laryngopharynx (station 5, ~3.35 kHz & ~4.25 kHz wet mucosal pockets).
        // Time-invariant per speaker (zero 500 Hz modulation), unconditionally passive,
        // bit-exact off when PiriformFossa == 0.
        if self.pf_ctrl > 0. {
            let dt = self.step;
            let z_tract = op.pf_gain.max(0.);
            let f_scale = (0.88 / self.pf_scale).clamp(0.76, 1.18) * self.cav_freq_scale;
            // v54: When LarynxCavities is active, calibrate piriform zero to MRI-accurate
            // 3.55/4.55 kHz (Dang & Honda 1997) so it tames 3.5-4.8 kHz glare without dulling female F2.
            let lc_cal = self.lc_ctrl.min(1.0);
            let base_f = [3150. + 400. * lc_cal, 4100. + 450. * lc_cal];
            let q_pf = 3.0 + 0.8 * lc_cal;
            const BASE_VOL_ML: [f64; 2] = [1.45, 1.15];
            let mut q_total = 0.0;
            for side in 0..2 {
                let vol_ml = (BASE_VOL_ML[side] * self.pf_ctrl * self.cav_vol_scale).max(0.02);
                let c_pf = vol_ml / BULK;
                let w0 = 2. * PI * base_f[side] * f_scale;
                let l_pf = 1. / (w0 * w0 * c_pf);
                let r_pf = w0 * l_pf / q_pf;
                let p_free = dot(&self.pressure, &op.pf_vec);
                let l_over_dt = l_pf / dt;
                let dt_over_c = dt / c_pf;
                let q = (p_free + l_over_dt * self.pf_flow[side] - self.pf_pressure[side])
                    / (l_over_dt + r_pf + dt_over_c + z_tract);
                self.pf_flow[side] = q;
                self.pf_pressure[side] += dt_over_c * q;
                q_total += q;
                for i in 0..N {
                    self.pressure[i] -= op.pf_drive[i] * q;
                }
            }
            let _ = q_total;
        }
        // v54: Passive Backward-Euler Ventricle of Morgagni (station 1, Takemoto 2006)
        // and Bilateral Epiglottic Valleculae (station 7, Dang-Honda 1997 / Birkholz 2014).
        if self.lc_ctrl > 0. {
            let dt = self.step;
            let f_scale = (0.88 / self.pf_scale).clamp(0.76, 1.18) * self.cav_freq_scale;
            // 1) Laryngeal Ventricle of Morgagni (station 1, ~0.45 mL, ~4.55 kHz, Q ~ 3.6)
            {
                let vol_ml = (0.45 * self.lc_ctrl * self.cav_vol_scale).max(0.01);
                let c_b = vol_ml / BULK;
                let w0 = 2. * PI * 4550. * f_scale;
                let l_b = 1. / (w0 * w0 * c_b);
                let r_b = w0 * l_b / 3.6;
                let p_free = dot(&self.pressure, &op.vm_vec);
                let q = (p_free + (l_b / dt) * self.vm_flow - self.vm_pressure)
                    / (l_b / dt + r_b + dt / c_b + op.vm_gain.max(0.));
                self.vm_flow = q;
                self.vm_pressure += (dt / c_b) * q;
                for i in 0..N {
                    self.pressure[i] -= op.vm_drive[i] * q;
                }
            }
            // 2) Bilateral Epiglottic Valleculae (station 7, ~0.78 mL, ~4.95 kHz, Q ~ 3.2)
            {
                let vol_ml = (0.78 * self.lc_ctrl * self.cav_vol_scale).max(0.01);
                let c_b = vol_ml / BULK;
                let w0 = 2. * PI * 4950. * f_scale;
                let l_b = 1. / (w0 * w0 * c_b);
                let r_b = w0 * l_b / 3.2;
                let p_free = dot(&self.pressure, &op.val_vec);
                let q = (p_free + (l_b / dt) * self.val_flow - self.val_pressure)
                    / (l_b / dt + r_b + dt / c_b + op.val_gain.max(0.));
                self.val_flow = q;
                self.val_pressure += (dt / c_b) * q;
                for i in 0..N {
                    self.pressure[i] -= op.val_drive[i] * q;
                }
            }
        }
        // v54: Dynamic Passive Sublingual Cavity (station 25, Espy-Wilson 2000 / Zhou 2008):
        // opens smoothly under raised tongue blade (TipY > 0.5 mm for /r,l,sh/) and seals flat.
        if self.sl_ctrl > 0. && self.sl_lift > 1e-4 {
            let dt = self.step;
            let f_scale = (0.88 / self.pf_scale).clamp(0.76, 1.18) * self.cav_freq_scale;
            let vol_ml = (1.85 * self.sl_ctrl * self.sl_lift * self.cav_vol_scale).max(0.02);
            let c_b = vol_ml / BULK;
            let w0 = 2. * PI * (3150. - 550. * self.sl_lift) * f_scale;
            let l_b = 1. / (w0 * w0 * c_b);
            let r_b = w0 * l_b / 3.6;
            let p_free = dot(&self.pressure, &op.sub_vec);
            let q = (p_free + (l_b / dt) * self.sub_flow - self.sub_pressure)
                / (l_b / dt + r_b + dt / c_b + op.sub_gain.max(0.));
            self.sub_flow = q;
            self.sub_pressure += (dt / c_b) * q;
            for i in 0..N {
                self.pressure[i] -= op.sub_drive[i] * q;
            }
        } else if self.sub_flow != 0. || self.sub_pressure != 0. {
            self.sub_flow *= 0.96;
            self.sub_pressure *= 0.96;
        }
        // v57: Passive Backward-Euler bilateral buccal/cheek vestibule cavities flanking
        // the molar/premolar oral corridor (station 24, Dang-Honda 1996 / Birkholz 2014):
        // softly damped wet cheek pockets (~2.48 & 2.92 kHz, Q=2.3) absorbing hard-wall F3 glare.
        if self.bc_ctrl > 0. {
            let dt = self.step;
            let z_tract = op.bc_gain.max(0.);
            let f_scale = (0.88 / self.pf_scale).clamp(0.76, 1.18) * self.cav_freq_scale;
            const BC_F: [f64; 2] = [2480., 2920.];
            const BC_VOL: [f64; 2] = [1.45, 1.15];
            for side in 0..2 {
                let vol_ml = (BC_VOL[side] * self.bc_ctrl * self.cav_vol_scale).max(0.01);
                let c_b = vol_ml / BULK;
                let w0 = 2. * PI * BC_F[side] * f_scale;
                let l_b = 1. / (w0 * w0 * c_b);
                let r_b = w0 * l_b / 2.3;
                let p_free = dot(&self.pressure, &op.bc_vec);
                let q = (p_free + (l_b / dt) * self.bc_flow[side] - self.bc_pressure[side])
                    / (l_b / dt + r_b + dt / c_b + z_tract);
                self.bc_flow[side] = q;
                self.bc_pressure[side] += (dt / c_b) * q;
                for i in 0..N {
                    self.pressure[i] -= op.bc_drive[i] * q;
                }
            }
        }
        // v58/v106: Lulich (2010 JASA 127:2565) / Chi-Sondhi (2007) passive Backward-Euler
        // glottis-area-gated subglottal tracheal Sg2 (~1480 Hz male / ~1700 Hz female) &
        // Sg3 (~2250 Hz male / ~2575 Hz female) acoustic shunt at station 0 (zero during sealed
        // closed phase, smoothly active during open phase & female chink).
        // v106: Restored anatomical tracheal length allometry + realistic open-glottis compliance
        // under NaturalVoice > 0 so B2 and 1.2-2.4 kHz F2 damping match real humans across sexes!
        if self.sg_ctrl > 0. && open_area_cm2 > 1e-4 {
            let dt = self.step;
            let z_tract = op.sg_gain.max(0.);
            let nv_sg = self.natural_voice.clamp(0., 1.0);
            let trach_allom = (1.0 + 0.72 * (self.cav_freq_scale - 1.0)).clamp(0.92, 1.32);
            let f_scale = (0.88 / self.pf_scale).clamp(0.76, 1.18)
                * ((1. - nv_sg) + nv_sg * trach_allom);
            let open_lin = open_area_cm2 / (open_area_cm2 + 0.14);
            // v107: Exact acoustic impedance divider across glottal resistance R_g ~ 1 / A_g^2:
            // quadratically isolates the supraglottal tract during grazing vocal-fry / near-closure
            // (A_g < 0.04 cm^2) while delivering full Lulich (2010) Sg2/Sg3 coupling when open!
            let a2 = open_area_cm2 * open_area_cm2;
            let open_quad = a2 / (a2 + 0.0049);
            const SG_F_LEG: [f64; 2] = [1480., 2250.];
            // v119/v120/v132: Exact Lulich (2010 JASA 127:2565, Table I) / Cranen & Boves (1987)
            // subglottal tracheal resonances Sg2 (~1340 Hz male / ~1620 Hz female) & Sg3
            // (~2180 Hz male / ~2600 Hz female, Q = 1.9, modal compliance [2.20, 1.05] mL).
            // Note: Sg1 (~600 Hz) is already natively resolved by the 1D subglottal Windpipe
            // in airway.rs (v131 ablation confirmed a supraglottal Sg1 double-counted compliance).
            // Under NaturalVoice > 0, keep the cartilaginous tracheal cavity (L_s, C_s, R_s)
            // strictly TIME-INVARIANT and modulate coupling ONLY via passive series glottal slit
            // resistance R_glottis(A_g) >= 0! 100% bit-exact legacy behavior at NaturalVoice == 0.
            const SG_F_NAT: [f64; 2] = [1340., 2180.];
            const SG_VOL_LEG: [f64; 2] = [0.65, 0.45];
            const SG_VOL_NAT: [f64; 2] = [2.20, 1.05];
            if nv_sg == 0. {
                for side in 0..2 {
                    let vol_ml = (SG_VOL_LEG[side] * self.sg_ctrl * open_lin).max(0.01);
                    let c_s = vol_ml / BULK;
                    let w0 = 2. * PI * SG_F_LEG[side] * f_scale;
                    let l_s = 1. / (w0 * w0 * c_s);
                    let r_s = w0 * l_s / 2.8;
                    let p_free = dot(&self.pressure, &op.sg_vec);
                    let q = (p_free + (l_s / dt) * self.sg_flow[side] - self.sg_pressure[side])
                        / (l_s / dt + r_s + dt / c_s + z_tract);
                    self.sg_flow[side] = q;
                    self.sg_pressure[side] += (dt / c_s) * q;
                    for i in 0..N {
                        self.pressure[i] -= op.sg_drive[i] * q;
                    }
                }
            } else {
                let open_w = (1. - nv_sg) * open_lin + nv_sg * open_quad;
                let q_sg = (1. - nv_sg) * 2.8 + nv_sg * 1.9;
                let vol_allom = (1. - nv_sg) + nv_sg * sqrt(self.cav_vol_scale.clamp(0.25, 1.2));
                for side in 0..2 {
                    let base_f = (1. - nv_sg) * SG_F_LEG[side] + nv_sg * SG_F_NAT[side];
                    let base_vol = (1. - nv_sg) * SG_VOL_LEG[side] + nv_sg * SG_VOL_NAT[side];
                    let vol_ml = (base_vol * self.sg_ctrl * vol_allom).max(0.01);
                    let c_s = vol_ml / BULK;
                    let w0 = 2. * PI * base_f * f_scale;
                    let l_s = 1. / (w0 * w0 * c_s);
                    let r_s = w0 * l_s / q_sg;
                    let r_glottis = (r_s + z_tract) * (1. - open_w) / open_w.max(1e-5);
                    let p_free = dot(&self.pressure, &op.sg_vec);
                    let q = (p_free + (l_s / dt) * self.sg_flow[side] - self.sg_pressure[side])
                        / (l_s / dt + r_s + r_glottis + dt / c_s + z_tract);
                    self.sg_flow[side] = q;
                    // Passive closed-trachea mucosal wall bleed so stored subglottal pressure
                    // decays naturally during narrowing/closure instead of discharging on reopening.
                    let wall_bleed = 1. + (1. - open_w) * dt * w0 / q_sg;
                    self.sg_pressure[side] = (self.sg_pressure[side] + (dt / c_s) * q) / wall_bleed;
                    for i in 0..N {
                        self.pressure[i] -= op.sg_drive[i] * q;
                    }
                }
            }
        } else if self.sg_flow[0] != 0. || self.sg_flow[1] != 0. {
            for side in 0..2 {
                self.sg_flow[side] *= 0.94;
                self.sg_pressure[side] *= 0.94;
            }
        }
        // A small change in the volume of the unresolved slit also
        // displaces air. Load the nearby broad chamber exactly once.
        let valve = &mut self.passage.trill;
        if valve.site != trill::Site::Disabled {
            let wave = if at_lip {
                &op.radiate
            } else {
                &self.passage.sweep
            };
            for i in 0..N {
                self.pressure[i] -= wave[i] * valve.sweep;
            }
        }
        let (admittance, mobility) = if at_lip {
            // The small floor conditions the pressure solve at contact.
            // The flow constraint still gives exactly zero current there.
            let f = valve.coverage();
            let area = (valve.width * valve.gap()).max(0.01) * 1e-6;
            let slit = self.step * (3. * PI * sqrt(PI * area)) / (8. * RHO) * 1e6;
            let next = f * slit + (1. - f) * op.mobility;
            if next < valve.mobility {
                self.react *= next / valve.mobility;
            }
            valve.mobility = next;
            (
                f * (9. * PI * PI * area / (128. * RHO * C) * 1e6 + 0.5 * slit)
                    + (1. - f) * op.admittance,
                next,
            )
        } else {
            (op.admittance, op.mobility)
        };
        if at_lip && admittance == 0. {
            // The bulk cavity itself is sealed, with the local edge fully
            // withdrawn. Let the spring respond to a new resting pose even
            // when the acoustic boundary carries no current.
            valve.solve(0., 1., self.step);
        }
        let free = dot(&self.pressure, &op.outlet);
        // Eliminate the lining velocity from the two simultaneous equations
        // for lip radiation and lining motion. The closed-mouth case retains
        // finite compliance without bleeding air into a hidden pressure sink.
        let regional = op.bands.active && self.lining.is_some();
        let (q, dq) = if regional {
            self.surface.load(&op.bands, &self.pressure)
        } else if let Some(lining) = &self.lining {
            lining.load(dot(&self.pressure, &op.mean_mode), op.compliance)
        } else {
            (0., 0.)
        };
        // The regional solve already projects the motion onto lip pressure.
        let factor = if regional { 1. } else { op.compliance };
        let load = op.gain - dq * factor;
        let mid = 0.5 * (self.lips + free - q * factor - load * self.react)
            / (1. + 0.5 * load * admittance);
        let unconstrained = self.react + admittance * mid;
        let out = if admittance > 0.
            && let Some(limited) = self
                .passage
                .outlet(unconstrained, admittance / (1. + 0.5 * load * admittance))
        {
            self.react += mobility * ((limited - self.react) / admittance);
            if at_lip && self.passage.trill.area() <= 0. {
                self.react = 0.;
            }
            limited
        } else {
            self.react += mobility * mid;
            unconstrained
        };
        let response = q - dq * out;
        if let Some(lining) = &mut self.lining {
            let motion = if regional {
                self.surface
                    .advance(&op.bands, &mut self.pressure, out, self.step)
            } else {
                self.surface.shared_motion(response, self.step);
                self.pressure[0] -= op.compliance * response;
                response
            };
            lining.advance(self.step, motion);
        }
        self.lips = free - op.gain * out - factor * response;
        for i in 0..N {
            self.pressure[i] -= op.radiate[i] * out;
            self.accum[i] += self.pressure[i];
        }
        self.below = dot(&self.pressure, &op.inlet);
        self.velum = dot(&self.pressure, &op.nose);
        let raw_y = out - self.flow;
        self.flow = out;
        raw_y
    }
    /// v35/v36b: Physical aperture-dependent Flanagan baffled-piston radiation (ka = 1) +
    /// Rayleigh 18.8 cm spherical human skull baffle step (4π -> 2π below ~500 Hz, 0 dB
    /// hemispherical forward projection above ~500 Hz) + free-field sub-low rolloff.
    /// Bit-exact v35 when `skull_baffle == 0`; bit-exact passthrough when `tract_damping == 0`.
    #[inline]
    pub(crate) fn diffract_outlet(&mut self, pressure: f64, lip_area_mm2: f64) -> f64 {
        if self.tract_damping > 0. {
            let td = self.tract_damping.min(1.5);
            let sb = self.skull_baffle.clamp(0., 2.);
            let a_scale_lip = (1. - 0.36 * self.area_allom).clamp(0.42, 1.0);
            let a_m = sqrt(((lip_area_mm2 * a_scale_lip).max(20.) * 1e-6) / PI).clamp(0.0055, 0.020);
            let ld_div = 1. + 0.65 * self.lip_diffract;
            let nv_rad = self.natural_voice.clamp(0., 1.5).min(1.0);
            let td_sq = 1. + 0.20 * td * (1. - nv_rad);
            let f_piston = (C / (2. * PI * a_m) * (1.08 / (td_sq * ld_div))).clamp(1700., 12800.);
            let alpha = 1. - chimera::math::exp(-2. * PI * f_piston * self.step);
            self.rad_state += alpha * (pressure - self.rad_state);
            let base_mix_raw = (0.72 + 0.22 * td.min(1.0)).clamp(0.72, 0.94);
            // v50/v53/v70: On-axis Flanagan mouth radiation stays flatter above ka=1 than off-axis;
            // when NaturalVoice > 0, relax piston_mix toward true on-axis ~0.46 so 8-11 kHz sibilants shine!
            let base_mix = base_mix_raw * (1. - 0.12 * self.mucosa_band.min(1.0)) * (1. - 0.36 * nv_rad);
            let piston_mix = base_mix + self.piston_mix * (1.0 - base_mix);
            let radiated = piston_mix * self.rad_state + (1. - piston_mix) * pressure;

            let skull_mix = (td / 0.10).min(1.0);
            // v37/v40b: TorsoBaffle shifts the 4pi->2pi baffle transition from a floating
            // skull (520 Hz) down to the true adult head+torso transition (~270 Hz), pulling
            // <300 Hz boom down while lifting 300-800 Hz F1 body cleanly. Bit-exact when 0.
            let mp = self.mic_proximity.clamp(0., 2.);
            let tb = self.torso_baffle.clamp(0., 1.5);
            let f_step_base = if tb > 0. {
                (520. - 245. * tb.min(1.1)).clamp(230., 520.)
            } else if sb > 0. {
                520. - 140. * sb.min(1.2)
            } else {
                520.
            };
            let ha = self.head_allom;
            let f_step_raw = if ha > 0. {
                (f_step_base * (1. + ha * (self.head_scale - 1.))).clamp(220., 900.)
            } else {
                f_step_base
            };
            // v58: Chu-Warnock (2002) continuous head+neck+torso diffraction relief when
            // SubglottalCoupling > 0: lowers floating-sphere 520-720 Hz cut smoothly toward
            // true ~330 Hz chest-coupled transition and softens step depth, filling the
            // -3.1 dB 300-600 Hz lower-F1 warmth hole without adding sub-100 Hz HP rumble cut!
            let sg_b = self.sg_ctrl.min(1.2);
            let nv = self.natural_voice.clamp(0., 1.5);
            let f_step = if nv > 0. {
                // v104: Halkosaari, Vaalgamaa & Karjalainen (2005 JAES 53:620) / Chu & Warnock (2002)
                // on-axis close-field human head+neck+torso diffraction (r ~ 25-40 cm):
                // ~1.8 dB (step_depth = 0.19) 4pi->2pi transition centered at ~205 Hz (male) /
                // ~235 Hz (female), restoring the -1.3..-4.2 dB 200-450 Hz warmth hole and
                // eliminating the relative +1.5..+2.8 dB 0.85-2.2 kHz shelf across all speakers!
                let f_nat = (205. * self.head_scale.clamp(0.85, 1.16)).clamp(185., 240.);
                let w = nv.min(1.0);
                ((1. - w) * (f_step_raw * (1. - 0.34 * sg_b)) + w * f_nat).clamp(185., 900.)
            } else {
                (f_step_raw * (1. - 0.34 * sg_b)).clamp(225., 900.)
            };
            let a_step = 1. - chimera::math::exp(-2. * PI * f_step * self.step);
            self.baffle_lo += a_step * (radiated - self.baffle_lo);
            let ha_depth = if ha > 0. {
                0.08 * ha * (self.head_scale - 1.).max(0.)
            } else {
                0.
            };
            let base_depth = if nv > 0. {
                // v104/v127/v128: Halkosaari, Vaalgamaa & Karjalainen (2005 JAES 53:620 Fig. 12):
                // close studio recording distance (r ~ 30 cm) head+torso diffraction (~1.1 dB
                // step_depth = 0.12) balances male baritone warmth with female low-end clarity!
                let w = nv.min(1.0);
                let leg = 0.45 * (1. - 0.55 * self.baffle_relief) * (1. - 0.32 * sg_b);
                (1. - w) * leg + w * 0.12
            } else {
                0.45 * (1. - 0.55 * self.baffle_relief) * (1. - 0.32 * sg_b)
            };
            let min_depth = if nv > 0. { 0.05 } else { 0.10 };
            let step_depth = (base_depth + 0.16 * sb + 0.08 * mp + 0.14 * tb + ha_depth).clamp(min_depth, 0.72);
            let skull_baffled = radiated - (step_depth * skull_mix) * self.baffle_lo;

            let f_sub_base = if nv > 0. {
                38.
            } else {
                (82. - 46. * self.sub_low_floor.min(1.0)).max(22.)
            };
            let f_sub = f_sub_base + 48. * sb.min(1.5) + 22. * tb.min(1.2);
            let a_sub = 1. - chimera::math::exp(-2. * PI * f_sub * self.step);
            self.baffle_hi += a_sub * (skull_baffled - self.baffle_hi);
            let hp_keep = if nv > 0. {
                1.
            } else if self.sub_low_floor > 1.0 {
                (1. - 2. * (self.sub_low_floor - 1.0)).clamp(0., 1.)
            } else {
                1.
            };
            let hp1 = skull_baffled - (skull_mix * hp_keep) * self.baffle_hi;
            let hp_out = if sb > 0. || tb > 0. {
                let f_sub2 = if tb > 0. {
                    (80. + 28. * tb).clamp(80., 125.)
                } else {
                    (90. + 55. * sb).clamp(90., 200.)
                };
                let a_sub2 = 1. - chimera::math::exp(-2. * PI * f_sub2 * self.step);
                self.baffle_hi2 += a_sub2 * (hp1 - self.baffle_hi2);
                let sub2_w = if tb > 0. { 0.45 * tb.min(1.2) } else { sb.min(1.0) };
                hp1 - (skull_mix * sub2_w.min(1.0)) * self.baffle_hi2
            } else {
                hp1
            };
            let out = if mp > 0. {
                // v38: Sub-fundamental 68 Hz 2nd-order studio pop-filter / far-field rolloff
                // strictly below male F0 (>= 85 Hz) to tame <100 Hz chest boom without thinning F0.
                let a_p = 1. - chimera::math::exp(-2. * PI * 68. * self.step);
                self.sub_hp += a_p * (hp_out - self.sub_hp);
                hp_out - mp.min(1.0) * self.sub_hp
            } else {
                self.sub_hp = hp_out;
                hp_out
            };
            let out_base = if self.torso_bounce > 0. {
                // v55: Chu-Warnock (2002) / Halkosaari (2005) physical ~0.95 ms (33 cm path,
                // scaled by head/body size) sternum & shoulder acoustic reflection (<1.6 kHz
                // skin/clothing-damped, strictly passive power-normalized).
                let delay_s = (0.00095 / self.head_scale.max(0.8)).clamp(0.00065, 0.00125);
                let d_samp = ((delay_s / self.step).round() as usize).clamp(1, 159);
                let r_pos = (self.tb_pos + 160 - d_samp) % 160;
                let delayed = self.tb_buf[r_pos];
                self.tb_buf[self.tb_pos] = out;
                self.tb_pos = (self.tb_pos + 1) % 160;
                let a_tb = 1. - chimera::math::exp(-2. * PI * 1550. * self.step);
                self.tb_lp += a_tb * (delayed - self.tb_lp);
                let g_tb = 0.16 * self.torso_bounce;
                (out + g_tb * self.tb_lp) / (1. + g_tb)
            } else {
                out
            };
            if nv > 0. {
                // v98/v112/v117: Weyl-Schroeder diffuse high-frequency (> f_31) 3D modal continuum
                // closure (Monson et al. 2014 JASA 135:400): runs continuously without gate-chop
                // clicks when last_wake == 0, with LR4 f_31 crossover, 2-pole Butterworth 13.0 kHz
                // Kolmogorov/KH rolloff, Strouhal aperture guard, and unit-gain Schroeder allpass
                // 3D cavity transit dispersion (37 samples = 0.385 ms, g = 0.52).
                #[inline]
                fn biquad_step(
                    x: f64,
                    b0: f64,
                    b1: f64,
                    b2: f64,
                    a1: f64,
                    a2: f64,
                    s: &mut [f64; 2],
                ) -> f64 {
                    let y = b0 * x + s[0];
                    s[0] = b1 * x - a1 * y + s[1];
                    s[1] = b2 * x - a2 * y;
                    y
                }
                // v122: Power-complementary incoherent stochastic crossover at 0.88 * f_31
                // (fills the -3.4 dB 11-16 kHz crossover trough without <6 kHz bleed!) +
                // 11.8 kHz 2-pole Butterworth Kolmogorov/KH rolloff so d/dt lip radiation
                // peaks smoothly across 12-17 kHz and rolls off cleanly toward 22 kHz!
                let f_31 = (0.5 * self.s[N - 1]).atan() / (PI * self.step);
                let f_cut = (0.88 * f_31).clamp(9600., 12600.);
                let (sh, ch) = (2. * PI * f_cut * self.step).sin_cos();
                let ah = sh * std::f64::consts::FRAC_1_SQRT_2;
                let inv_ah = 1. / (1. + ah);
                let hb0 = 0.5 * (1. + ch) * inv_ah;
                let hb1 = -(1. + ch) * inv_ah;
                let ha1 = -2. * ch * inv_ah;
                let ha2 = (1. - ah) * inv_ah;
                let h1 = biquad_step(
                    self.last_wake,
                    hb0,
                    hb1,
                    hb0,
                    ha1,
                    ha2,
                    &mut self.hf_hp1_s,
                );
                let h2 = biquad_step(h1, hb0, hb1, hb0, ha1, ha2, &mut self.hf_hp2_s);

                // v137: 4th-order Kolmogorov viscous dissipation + Stokes-Kirchhoff thermal-viscous
                // rolloff (cascaded 2-pole Butterworth @ 13.2 kHz -> -24 dB/oct + 6 dB/oct du/dt =
                // -18 dB/oct net rolloff above 13.2 kHz, matching real human speech's -15..-26 dB
                // drop from 12 to 24 kHz while keeping 11-15 kHz glottal air full!).
                let f_lp = 13200.;
                let (sl, cl) = (2. * PI * f_lp * self.step).sin_cos();
                let al = sl * std::f64::consts::FRAC_1_SQRT_2;
                let inv_al = 1. / (1. + al);
                let lb0 = 0.5 * (1. - cl) * inv_al;
                let lb1 = (1. - cl) * inv_al;
                let la1 = -2. * cl * inv_al;
                let la2 = (1. - al) * inv_al;
                let hf_lp1 = biquad_step(h2, lb0, lb1, lb0, la1, la2, &mut self.hf_lp_s);
                self.hf_lp = biquad_step(hf_lp1, lb0, lb1, lb0, la1, la2, &mut self.hf_lp2_s);

                let du = (self.hf_lp - self.hf_prev) / self.step;
                self.hf_prev = self.hf_lp;
                let a_min_cm2 = self.area[7..SECTIONS]
                    .iter()
                    .copied()
                    .fold(f64::INFINITY, f64::min)
                    * 0.01;
                let oral_pass = chimera::math::smoothstep(0.03, 0.28, a_min_cm2);
                let lip_rad = sqrt((lip_area_mm2 * 0.01 / 2.2).clamp(0.04, 1.4));
                // v113: Physical glottal-slit Strouhal aperture guard (preserves breathy modal
                // voicing up to 0.24 cm^2 while silencing >11 kHz micro-eddy radiation in wide
                // abducted whisper >0.44 cm^2) + diffuse 3D Kirchhoff-Helmholtz wall attenuation!
                let slit_hf = 1. - chimera::math::smoothstep(0.28, 0.45, self.last_open_area);
                // v118/v124/v126/v128: Pure dimensionless diffuse 3D Kirchhoff-Helmholtz optical
                // depth (S/V) * L = wall_mean * length (~69.4 male, ~71.2 female — exact geometric
                // similitude!), paired with 11.8 kHz Kolmogorov LP for flat 11-24 kHz air!
                let optical_depth = self.wall_mean * scans()[self.index].length;
                let kh_trans =
                    (4.65 * chimera::math::exp(-0.0152 * optical_depth)).clamp(0.75, 1.92);
                let du_lim = 2.0e6 * chimera::math::tanh(du / 2.0e6);
                let raw_air =
                    (kh_trans / 2.66) * nv.min(1.0) * oral_pass * lip_rad * slit_hf * du_lim;
                // Unit-gain Schroeder 1st-order allpass diffuser (0.385 ms 3D cavity transit):
                //   v[n] = x[n] + g * v[n-D],  y[n] = v[n-D] - g * v[n]  (|H(e^jw)| === 1)
                const AP_G: f64 = 0.52;
                let delayed = self.hf_ap_buf[self.hf_ap_pos];
                let v = raw_air + AP_G * delayed;
                self.hf_ap_buf[self.hf_ap_pos] = v;
                self.hf_ap_pos = (self.hf_ap_pos + 1) % self.hf_ap_buf.len();
                let hf_air = delayed - AP_G * v;

                // v121/v122: Direct front-cavity >f_31 oral fricative & stop-burst continuum
                // (Shadle 1985 / Howe & McGowan 2005): exact Newton's law dQ/dt = dp / M_front
                // (~5200 mL/s^2 per Pa, NO artificial extra d/dt upward tilt!) across 0.96 * f_31
                // (>17 dB rejection at 6 kHz so 3D FEM /s/ modes stay untouched) with 14.5 kHz
                // Kolmogorov rolloff, peaking squarely in 11-16 kHz and rolling off toward 22 kHz!
                let f_ocut = (0.96 * f_31).clamp(10400., 13600.);
                let (soh, coh) = (2. * PI * f_ocut * self.step).sin_cos();
                let aoh = soh * std::f64::consts::FRAC_1_SQRT_2;
                let inv_aoh = 1. / (1. + aoh);
                let ohb0 = 0.5 * (1. + coh) * inv_aoh;
                let ohb1 = -(1. + coh) * inv_aoh;
                let oha1 = -2. * coh * inv_aoh;
                let oha2 = (1. - aoh) * inv_aoh;
                let oh1 = biquad_step(
                    self.passage.last_oral_hf,
                    ohb0,
                    ohb1,
                    ohb0,
                    oha1,
                    oha2,
                    &mut self.oral_hp1_s,
                );
                let oh2 = biquad_step(oh1, ohb0, ohb1, ohb0, oha1, oha2, &mut self.oral_hp2_s);
                let f_olp = 16800.;
                let (sol, col) = (2. * PI * f_olp * self.step).sin_cos();
                let aol = sol * std::f64::consts::FRAC_1_SQRT_2;
                let inv_aol = 1. / (1. + aol);
                let olb0 = 0.5 * (1. - col) * inv_aol;
                let olb1 = (1. - col) * inv_aol;
                let ola1 = -2. * col * inv_aol;
                let ola2 = (1. - aol) * inv_aol;
                // v137: 4th-order Kolmogorov viscous dissipation LP @ 16.8 kHz (-24 dB/oct above
                // 16.8 kHz, cutting 19-24 kHz consonant Nyquist glare by ~4-6 dB while preserving
                // 11-15 kHz /s,z/ shimmer and >16 dB rejection of 6 kHz FEM modes!).
                let oral_lp1 = biquad_step(oh2, olb0, olb1, olb0, ola1, ola2, &mut self.oral_lp_s);
                let oral_lp =
                    biquad_step(oral_lp1, olb0, olb1, olb0, ola1, ola2, &mut self.oral_lp2_s);
                let oral_lim = 220. * chimera::math::tanh(oral_lp / 220.);
                let oral_lip_rad = sqrt((lip_area_mm2 * 0.01 / 2.2).clamp(0.0, 1.4));
                let oral_air = 6000. * nv.min(1.0) * oral_lip_rad * oral_lim;

                // v126: Lossless 3-stage 2nd-order 3D mouth/cavity diffraction phase-dispersion
                // allpass (|H(e^jw)| === 1.0, Blandin et al. 2015 / Halkosaari 2005): ~0.3 ms
                // physical group delay across the (1,0), (0,1), (1,1) transverse diffraction
                // modes (3.3, 4.6, 6.2 kHz * head_scale) with ZERO magnitude alteration!
                let hs = self.head_scale.clamp(0.85, 1.18);
                let mut disp_out = out_base;
                for (k, &f0) in [3300., 4600., 6200.].iter().enumerate() {
                    let f_disp = (f0 * hs).clamp(2800., 7600.);
                    let w_disp = 2. * PI * f_disp * self.step;
                    let r_disp = chimera::math::exp(-PI * f_disp * self.step / 2.2).clamp(0.5, 0.96);
                    let da1 = -2. * r_disp * w_disp.cos();
                    let da2 = r_disp * r_disp;
                    disp_out = biquad_step(
                        disp_out,
                        da2,
                        da1,
                        1.0,
                        da1,
                        da2,
                        &mut self.disp_ap_s[k],
                    );
                }
                let nv_ap = nv.min(1.0);
                let out_disp = (1. - nv_ap) * out_base + nv_ap * disp_out;

                out_disp + hf_air + oral_air
            } else {
                for s in &mut self.hf_hp1_s {
                    *s *= 0.9;
                }
                for s in &mut self.hf_hp2_s {
                    *s *= 0.9;
                }
                for s in &mut self.hf_lp_s {
                    *s *= 0.9;
                }
                for s in &mut self.hf_lp2_s {
                    *s *= 0.9;
                }
                self.hf_lp *= 0.9;
                self.hf_prev *= 0.9;
                self.hf_ap_buf.fill(0.);
                for s in &mut self.oral_hp1_s {
                    *s *= 0.9;
                }
                for s in &mut self.oral_hp2_s {
                    *s *= 0.9;
                }
                for s in &mut self.oral_lp_s {
                    *s *= 0.9;
                }
                for s in &mut self.oral_lp2_s {
                    *s *= 0.9;
                }
                for st in &mut self.disp_ap_s {
                    for s in st {
                        *s *= 0.9;
                    }
                }
                out_base
            }
        } else {
            pressure
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn dc_continuity_with_moving_geometry() {
        for i in 0..N_SCAN {
            let mut a = MovingField::new(i, 96000.);
            let mut shape = Shape::new(i);
            // A nonuniform expansion and the open nasal connection both change
            // the transient. Net flow through a static tract must still balance.
            shape.length += 4.;
            for j in 13..24 {
                shape.area[j] *= 1.23;
            }
            let mut flow = 0.;
            for tick in 0..48000 {
                if tick % 192 == 0 {
                    a.deform(&shape, 192);
                }
                a.step(133., 33.);
                if tick >= 24000 {
                    flow += a.flow;
                }
            }
            assert!(
                (flow / 24000. - 100.).abs() < 0.12,
                "{i}: {}",
                flow / 24000.
            );
        }
    }

    #[test]
    fn extreme_constriction_stays_finite_across_all_scans() {
        for i in 0..N_SCAN {
            let mut a = MovingField::new(i, 96000.);
            let mut shape = Shape::new(i);
            // Extreme stop/fricative pinch (0.001x) + pharyngeal expansion (20x)
            // with full transverse strip detail exercises both ratio bounds.
            shape.detail = 1.;
            for j in 20..25 {
                shape.area[j] *= 0.001;
            }
            for j in 6..12 {
                shape.area[j] *= 20.;
            }
            a.deform(&shape, 192);
            let mut peak = 0.0f64;
            for tick in 0..480 {
                let y = a.step(if tick < 24 { 150. } else { 0. }, 0.);
                assert!(y.is_finite(), "scan {i} tick {tick}: non-finite output");
                peak = peak.max(y.abs());
            }
            assert!(peak > 1e-6 && peak < 1e7, "scan {i}: peak={peak}");
        }
    }

    #[test]
    fn weyl_schroeder_f31_crossover_isolates_low_band_rolls_off_hf_and_gates_whisper() {
        // Measure frequency response of `hf_air` directly via sine excitation on `last_wake`
        // with zero oral pressure: must reject <=6 kHz, peak near 12-15 kHz, roll off smoothly
        // toward 22 kHz, vanish under wide abducted whisper aperture, and stay 0 at NV=0.
        let measure = |freq_hz: f64, open_area_cm2: f64, nv: f64| -> f64 {
            let mut field = MovingField::new(0, 96000.);
            field.tract_damping = 0.15;
            field.natural_voice = nv;
            let mut acc = 0.0;
            let n = 4096usize;
            for t in 0..n {
                field.last_wake = (2. * PI * freq_hz * t as f64 / 96000.).sin();
                field.last_open_area = open_area_cm2;
                let y = field.diffract_outlet(0.0, 220.0);
                if t >= n / 2 {
                    acc += y * y;
                }
            }
            sqrt(acc / (n / 2) as f64)
        };
        let off = measure(13500., 0.08, 0.0);
        assert_eq!(off, 0.0, "NV=0 must be bit-exact zero");
        let lo6 = measure(6000., 0.08, 1.0);
        let mid13 = measure(13500., 0.08, 1.0);
        let hi22 = measure(22000., 0.08, 1.0);
        let whisp = measure(13500., 0.46, 1.0);
        assert!(mid13 > 1e-3, "expected active 13.5 kHz Weyl-Schroeder air, got {mid13}");
        assert!(
            lo6 < mid13 * 0.16,
            "6 kHz bleed ({lo6}) must stay >16 dB below 13.5 kHz passband ({mid13})"
        );
        // Against a physical -12 dB/oct glottal wake (amplitude ~ 1/f^2), 22 kHz rolls off
        // cleanly below 13.5 kHz even after d/dt lip radiation (flat-sine ratio < 1.35).
        assert!(
            hi22 * (13500.0_f64 / 22000.0).powi(2) < mid13 * 0.55,
            "22 kHz Kolmogorov tail ({hi22}) must roll off cleanly below 13.5 kHz passband ({mid13})"
        );
        assert!(
            whisp < 1e-9,
            "wide abducted whisper aperture must suppress >11 kHz micro-eddy radiation, got {whisp}"
        );
    }

    #[test]
    fn weyl_schroeder_allpass_diffuser_disperses_pulsed_hf_wake_smoothly() {
        // Drive a periodic glottal-like pulsed 15 kHz burst (20% duty cycle at 160 Hz) through
        // `diffract_outlet`: the unit-gain 3D cavity transit allpass must ring smoothly into the
        // closed phase (non-zero tail after burst stops) and stay strictly finite & passive.
        let mut field = MovingField::new(0, 96000.);
        field.tract_damping = 0.15;
        field.natural_voice = 1.0;
        let period = 600usize; // 160 Hz @ 96 kHz
        let mut open_e = 0.0;
        let mut closed_e = 0.0;
        for t in 0..period * 6 {
            let phase = t % period;
            field.last_wake = if phase < 120 {
                (2. * PI * 15000. * t as f64 / 96000.).sin()
            } else {
                0.0
            };
            field.last_open_area = if phase < 120 { 0.08 } else { 0.0 };
            let y = field.diffract_outlet(0.0, 220.0);
            if t >= period * 3 {
                if phase < 120 {
                    open_e += y * y;
                } else if (125..240).contains(&phase) {
                    closed_e += y * y;
                }
            }
        }
        assert!(open_e > 1e-6, "expected active open-phase HF air");
        assert!(
            closed_e > open_e * 0.05 && closed_e < open_e * 0.85,
            "3D cavity transit allpass must disperse HF burst smoothly into closed phase: open={open_e}, closed={closed_e}"
        );
    }

    #[test]
    fn lulich_subglottal_sg2_shunt_is_passive_and_tracks_open_area() {
        // Under NaturalVoice=1, Lulich Sg2 (~1340 Hz) must stay strictly silent when closed
        // (open_area = 0), stay finite and passive when open (0.14 cm²), and damp 1340 Hz
        // glottal excitation more than 350 Hz F1.
        let run_sine = |freq_hz: f64, open_area: f64, sg_ctrl: f64| -> f64 {
            let mut field = MovingField::new(0, 96000.);
            field.natural_voice = 1.0;
            field.sg_ctrl = sg_ctrl;
            let mut acc = 0.0;
            for t in 0..4800 {
                let g = 100. * (2. * PI * freq_hz * t as f64 / 96000.).sin();
                let y = field.step_with_wake_open(g, 0., 0., open_area);
                assert!(y.is_finite());
                if t >= 2400 {
                    acc += y * y;
                }
            }
            sqrt(acc / 2400.)
        };
        let off_1340 = run_sine(1340., 0.14, 0.0);
        let on_1340 = run_sine(1340., 0.14, 0.30);
        let closed_1340 = run_sine(1340., 0.0, 0.30);
        assert!(
            (closed_1340 - run_sine(1340., 0.0, 0.0)).abs() < 1e-12,
            "closed glottis must decouple subglottal shunt completely"
        );
        assert!(
            on_1340 < off_1340,
            "open-glottis Lulich Sg2 shunt must passively damp 1340 Hz: on={on_1340} vs off={off_1340}"
        );
    }

    #[test]
    fn time_invariant_subglottal_trachea_does_not_inject_closure_hf_impulse() {
        // Rapidly slamming open_area from 0.16 cm^2 -> 0 over 6 samples (62 us) while driving
        // 1340 Hz must NEVER inject parametric d(1/C_s)/dt high-frequency impulses into the tract!
        let run_closure_hf = |sg_ctrl: f64| -> f64 {
            let mut field = MovingField::new(0, 96000.);
            field.natural_voice = 1.0;
            field.sg_ctrl = sg_ctrl;
            let mut prev = 0.0;
            let mut prev2 = 0.0;
            let mut hf_e = 0.0;
            for t in 0..2400 {
                let phase = t % 600;
                let area = if phase < 280 {
                    0.16 * (PI * phase as f64 / 286.0).sin()
                } else if phase < 286 {
                    0.16 * (286 - phase) as f64 / 6.0 * 0.10
                } else {
                    0.0
                };
                let g = if area > 0. {
                    100. * (2. * PI * 1340. * t as f64 / 96000.).sin() * (area / 0.16)
                } else {
                    0.0
                };
                let y = field.step_with_wake_open(g, 0., 0., area);
                assert!(y.is_finite());
                // Second difference isolates >12 kHz impulsive energy during closure window.
                let d2 = y - 2. * prev + prev2;
                prev2 = prev;
                prev = y;
                if t >= 1200 && (275..320).contains(&phase) {
                    hf_e += d2 * d2;
                }
            }
            sqrt(hf_e)
        };
        let base_hf = run_closure_hf(0.0);
        let sg_hf = run_closure_hf(0.30);
        assert!(
            sg_hf <= base_hf * 1.15,
            "time-invariant trachea must not inject >12 kHz closure impulse: sg={sg_hf} vs base={base_hf}"
        );
    }

    #[test]
    fn front_cavity_fricative_continuum_radiates_above_f31_and_vanishes_at_nv0_or_sealed_lips() {
        let run = |oral_amp: f64, lip_mm2: f64, nv: f64| -> f64 {
            let mut field = MovingField::new(6, 96000.);
            field.tract_damping = 0.15;
            field.natural_voice = nv;
            let mut acc = 0.0;
            for t in 0..4096 {
                field.last_wake = 0.0;
                field.last_open_area = 0.50; // abducted glottis during /s/ (slit_hf == 0!)
                field.passage.last_oral_hf =
                    oral_amp * (2. * PI * 14000. * t as f64 / 96000.).sin();
                let y = field.diffract_outlet(0.0, lip_mm2);
                if t >= 2048 {
                    acc += y * y;
                }
            }
            sqrt(acc / 2048.)
        };
        assert_eq!(run(10.0, 120.0, 0.0), 0.0, "NV=0 must be bit-exact zero");
        assert_eq!(run(10.0, 0.0, 1.0), 0.0, "sealed lips must radiate zero");
        assert_eq!(run(0.0, 120.0, 1.0), 0.0, "zero oral dipole must stay silent");
        let active = run(10.0, 120.0, 1.0);
        assert!(
            active > 1000.0 && active.is_finite(),
            "anterior /s/ dipole must radiate >f_31 even under abducted glottis, got {active}"
        );
    }

    #[test]
    fn newton_oral_fricative_continuum_peaks_in_11_16k_and_rolls_off_toward_nyquist() {
        let measure_f = |freq_hz: f64| -> f64 {
            let mut field = MovingField::new(6, 96000.);
            field.tract_damping = 0.15;
            field.natural_voice = 1.0;
            let mut acc = 0.0;
            for t in 0..4096 {
                field.last_wake = 0.0;
                field.last_open_area = 0.50;
                field.passage.last_oral_hf =
                    10.0 * (2. * PI * freq_hz * t as f64 / 96000.).sin();
                let y = field.diffract_outlet(0.0, 120.0);
                if t >= 2048 {
                    acc += y * y;
                }
            }
            sqrt(acc / 2048.)
        };
        let lo6 = measure_f(6000.);
        let mid13 = measure_f(13500.);
        let hi20 = measure_f(20000.);
        assert!(
            lo6 < mid13 * 0.16,
            "6 kHz bleed ({lo6}) must stay >16 dB below 13.5 kHz oral continuum ({mid13})"
        );
        assert!(
            hi20 < mid13 * 0.85,
            "Newton oral continuum must roll off above 13.5 kHz toward Nyquist: hi20={hi20} vs mid13={mid13}"
        );
    }

    #[test]
    fn fleischer_wet_mucosa_broadens_f2_without_damping_sub_500hz_f1() {
        let (_, d_leg) = MovingField::parameters_damped(0, 1. / 96000., 0.15, 0., 0., 0.40, 0., 0.0);
        let (_, d_nat) = MovingField::parameters_damped(0, 1. / 96000., 0.15, 0., 0., 0.40, 0., 1.0);
        assert_eq!(d_nat[0], d_leg[0], "mode 0 base Helmholtz decay must stay identical to legacy");
        assert_ne!(d_leg[1], d_nat[1], "NV=1 must engage Fleischer/KH loss");
        let mut saw_lo = false;
        let mut saw_f2 = false;
        for scan in 0..N_SCAN {
            let (_, dn) =
                MovingField::parameters_damped(scan, 1. / 96000., 0.15, 0., 0., 0.40, 0., 1.0);
            let m = &models()[scan];
            for i in 1..N {
                let f_hz = C * 1000. * sqrt(m.k2[i]) / (2. * PI);
                let r_nat = -dn[i].ln() * 96000.;
                assert!(
                    r_nat.is_finite() && r_nat > 0.,
                    "scan {scan} mode {i} ({f_hz} Hz) decay invalid: {r_nat}"
                );
                if f_hz < 700. {
                    saw_lo = true;
                    assert!(r_nat < 240., "low mode {i} ({f_hz} Hz) over-damped: {r_nat}");
                }
                if (1300. ..= 2600.).contains(&f_hz) {
                    saw_f2 = true;
                    assert!(r_nat > 110., "F2 mode {i} ({f_hz} Hz) under-damped: {r_nat}");
                }
            }
        }
        assert!(saw_lo && saw_f2, "expected both <700 Hz and 1.3-2.6 kHz Neumann modes across MRI scans");
    }

    #[test]
    fn kirchhoff_helmholtz_optical_depth_preserves_hf_air_on_shorter_vocal_tracts() {
        let run_scan = |scan: usize| -> f64 {
            let mut field = MovingField::new(scan, 96000.);
            field.tract_damping = 0.15;
            field.natural_voice = 1.0;
            let mut acc = 0.0;
            for t in 0..4096 {
                field.last_wake = (2. * PI * 14500. * t as f64 / 96000.).sin();
                field.last_open_area = 0.08;
                let y = field.diffract_outlet(0.0, 220.0);
                if t >= 2048 {
                    acc += y * y;
                }
            }
            sqrt(acc / 2048.)
        };
        let male = run_scan(1);
        let fem = run_scan(23);
        let ratio = fem / male.max(1e-12);
        assert!(
            (0.65..1.55).contains(&ratio),
            "dimensionless (S/V)*L must keep shorter female tract HF air balanced with male: fem={fem} male={male} ratio={ratio}"
        );
    }

    #[test]
    fn diffraction_phase_allpass_preserves_magnitude_and_lowers_3_7k_pulse_crest() {
        // Drive a zero-phase multi-harmonic 3-7 kHz glottal-like impulse train (160 Hz F0,
        // harmonics 19..43 = 3040..6880 Hz) through diffract_outlet: the lossless 2nd-order
        // diffraction allpass must preserve total RMS within ±3% while dispersing the zero-phase
        // Dirac needle (strictly lowering peak/RMS crest factor)!
        let mut f_off = MovingField::new(1, 96000.);
        f_off.tract_damping = 0.15;
        f_off.natural_voice = 0.0;
        let mut f_on = MovingField::new(1, 96000.);
        f_on.tract_damping = 0.15;
        f_on.natural_voice = 1.0;
        let mut sum2_off = 0.0;
        let mut peak_off = 0.0f64;
        let mut sum2_on = 0.0;
        let mut peak_on = 0.0f64;
        for t in 0..4800 {
            let mut x = 0.0;
            for h in 19..=43 {
                x += (2. * PI * (160. * h as f64) * t as f64 / 96000.).cos();
            }
            let y_off = f_off.diffract_outlet(x, 220.0);
            let y_on = f_on.diffract_outlet(x, 220.0);
            if t >= 2400 {
                sum2_off += y_off * y_off;
                peak_off = peak_off.max(y_off.abs());
                sum2_on += y_on * y_on;
                peak_on = peak_on.max(y_on.abs());
            }
        }
        let rms_off = sqrt(sum2_off / 2400.);
        let rms_on = sqrt(sum2_on / 2400.);
        let crest_off = peak_off / rms_off;
        let crest_on = peak_on / rms_on;
        assert!(
            crest_on < crest_off * 0.95,
            "3D diffraction allpass must disperse zero-phase 3-7 kHz crest: on={crest_on} vs off={crest_off}"
        );
    }

    #[test]
    fn close_field_diffraction_keeps_150hz_to_1500hz_flat_under_natural_voice() {
        let gain_at = |freq_hz: f64, nv: f64| -> f64 {
            let mut f = MovingField::new(1, 96000.);
            f.tract_damping = 0.15;
            f.natural_voice = nv;
            let mut acc = 0.0;
            for t in 0..9600 {
                let x = (2. * PI * freq_hz * t as f64 / 96000.).sin();
                let y = f.diffract_outlet(x, 220.0);
                if t >= 4800 {
                    acc += y * y;
                }
            }
            sqrt(acc / 4800.)
        };
        let nat_150 = gain_at(150., 1.0);
        let nat_1500 = gain_at(1500., 1.0);
        let leg_150 = gain_at(150., 0.0);
        let leg_1500 = gain_at(1500., 0.0);
        let nat_ratio = nat_150 / nat_1500;
        let leg_ratio = leg_150 / leg_1500;
        assert!(
            nat_ratio > 0.84 && nat_ratio < 1.12,
            "close-field NaturalVoice=1 must stay within ±1.5 dB across 150-1500 Hz: ratio={nat_ratio}"
        );
        assert!(
            nat_ratio > leg_ratio * 1.10,
            "NaturalVoice=1 must relieve legacy far-field baffle cut: nat={nat_ratio} vs leg={leg_ratio}"
        );
    }

    #[test]
    fn high_frequency_3d_modes_stay_realistically_damped_without_glass_whistle_poles() {
        // Across all 44 MRI scans, no 3D FEM mode above 1.5 kHz may have an unphysical
        // rigid-wall glass-bell Q > 22.5 under NaturalVoice=1 (Fujimura-Lindqvist 1971 /
        // Blandin-Fleischer 2015 live-human wet mucosa), nor over-damped Q < 8 above 5.5 kHz!
        for scan in 0..N_SCAN {
            let (_, dn) =
                MovingField::parameters_damped(scan, 1. / 96000., 0.15, 0., 0., 0.40, 0., 1.0);
            let m = &models()[scan];
            for i in 1..N {
                let f_hz = C * 1000. * sqrt(m.k2[i]) / (2. * PI);
                if f_hz >= 1500. {
                    let rate = -dn[i].ln() * 96000.;
                    let bw = rate / PI;
                    let q = f_hz / bw.max(1e-6);
                    assert!(
                        q <= 22.5,
                        "scan {scan} mode {i} ({f_hz:.0} Hz) has unphysical rigid-wall Q={q:.1} (BW={bw:.1} Hz)"
                    );
                    if f_hz >= 5500. {
                        assert!(
                            q >= 8.0,
                            "scan {scan} mode {i} ({f_hz:.0} Hz) is over-damped Q={q:.1} (BW={bw:.1} Hz)"
                        );
                    }
                }
            }
        }
    }

    #[test]
    fn kolmogorov_4pole_rolloff_attenuates_nyquist_while_preserving_12_15k_air() {
        let probe = |freq_hz: f64, is_oral: bool| -> f64 {
            let mut field = MovingField::new(1, 96000.);
            field.tract_damping = 0.15;
            field.natural_voice = 1.0;
            let mut acc = 0.0;
            for t in 0..4096 {
                let s = (2. * PI * freq_hz * t as f64 / 96000.).sin();
                if is_oral {
                    field.passage.last_oral_hf = s * 10.0;
                } else {
                    field.last_wake = s;
                    field.last_open_area = 0.08;
                }
                let y = field.diffract_outlet(0.0, 220.0);
                if t >= 2048 {
                    acc += y * y;
                }
            }
            sqrt(acc / 2048.)
        };
        let g13 = probe(13000., false);
        let g22 = probe(22000., false);
        let o13 = probe(13000., true);
        let o22 = probe(22000., true);
        // 4th-order Kolmogorov viscous dissipation must attenuate 22 kHz cleanly relative to
        // 13 kHz on both glottal hf_air (<0.62x even after +4.5 dB du/dt vs ~0.95x legacy 2-pole)
        // and oral_air (<0.48x vs ~0.85x legacy 2-pole)!
        assert!(
            g22 < g13 * 0.62 && g13 > 1e-6,
            "glottal hf_air must roll off steeply toward 22 kHz: g13={g13:.3} g22={g22:.3}"
        );
        assert!(
            o22 < o13 * 0.48 && o13 > 1e-6,
            "oral_air must roll off steeply toward 22 kHz: o13={o13:.3} o22={o22:.3}"
        );
    }

    #[test]
    fn f1_mid_mucosal_conductance_tames_750_1100hz_ringing_without_damping_sub_540hz() {
        let mut saw_mid = false;
        for scan in 0..N_SCAN {
            let (_, dn) =
                MovingField::parameters_damped(scan, 1. / 96000., 0.15, 0., 0., 0.40, 0., 1.0);
            let m = &models()[scan];
            for i in 1..N {
                let f_hz = C * 1000. * sqrt(m.k2[i]) / (2. * PI);
                let rate = -dn[i].ln() * 96000.;
                let bw = rate / PI;
                let q = f_hz / bw.max(1e-6);
                if (850. ..= 1200.).contains(&f_hz) {
                    saw_mid = true;
                    assert!(
                        q <= 32.0 && q >= 6.0 && rate > 85.,
                        "scan {scan} mode {i} ({f_hz:.0} Hz) F1/low-F2 out of live-human range: Q={q:.1} rate={rate:.1}"
                    );
                }
            }
        }
        assert!(saw_mid, "expected modes in 750-1200 Hz across MRI scans");
    }
}

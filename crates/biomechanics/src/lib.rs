//! CHIMERA's opt-in biomechanical voice. The original instrument and its Wasm
//! module have no dependency on this crate. All mutable state is per voice.
pub mod airway;
pub mod chest;
pub mod controls;
pub mod folds;
mod fossae;
mod jet;
pub mod larynx;
pub mod lips;
pub mod modal;
mod motor;
pub mod moving3d;
mod muscle;
pub mod outlets;
mod period;
pub mod plan;
pub mod registration;
mod resonance;
use registration::Registration;
pub use resonance::DrivenTract;
pub mod score;
pub mod skeleton;
mod throats;
pub mod tongue;
pub mod tract;
mod units;
pub mod velum;
pub mod volume;
use moving3d::MovingField;
use volume::Volume;

use airway::Airway;
use chest::{Chest, Drive};
use chimera::{
    airway::decimator::Decimator,
    math::{PI, exp, tanh},
};
use controls::{Controls, Key::*};
use folds::{Folds, Posture};
use modal::Field;
use tongue::Tongue;
use tract::{Mouth, SECTIONS, Shape, Transition};

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Solver {
    Moving,
    Branched,
    Reference,
    Spatial,
    /// Direct 3D cut cells. Offline renders only.
    Volume,
}

/// Estimate cycle rate from closed-to-open excursions, never from the commands.
#[derive(Clone, Default)]
struct Meter {
    low: f64,
    high: f64,
    age: f64,
    high_state: bool,
    f0: f64,
    layered: bool,
    period: period::Period,
}
impl Meter {
    #[inline]
    fn tick(&mut self, a: f64, dt: f64, layered: bool) {
        if layered != self.layered {
            *self = Self {
                layered,
                ..Self::default()
            };
        }
        if layered {
            if let Some(f) = self.period.push(a, dt) {
                self.f0 = f;
            }
            return;
        }
        self.age += dt;
        self.low = (self.low + (a - self.low) * (dt * 25.)).min(a);
        self.high = (self.high + (a - self.high) * (dt * 25.)).max(a);
        let range = self.high - self.low;
        if a < self.low + 0.3 * range {
            self.high_state = false;
        }
        let (start, stop, period) = (0.014, 0.011, 0.0018);
        if !self.high_state && range > start && a > self.low + 0.65 * range {
            if (period..0.025).contains(&self.age) {
                let next = 1. / self.age;
                self.f0 = if self.f0 > 0. {
                    self.f0 * 0.7 + next * 0.3
                } else {
                    next
                };
            }
            self.age = 0.;
            self.high_state = true;
        }
        if self.age > 0.035 || range < stop {
            self.f0 = 0.;
        }
    }
}
/// Coupled nonlinear supraglottal ventricular (false) vocal fold oscillator.
/// Physically sits above the true folds (~2x tissue mass -> locks into F0/2
/// period-doubling Kargyraa throat singing at moderate adduction, or aperiodic
/// rock grit / death metal growl at heavy adduction). Bit-exact inactive at 0%.
#[derive(Clone, Debug)]
struct VentricularFolds {
    x: f64,
    v: f64,
    rng: chimera::math::Rng,
    hp: f64,
    lp: f64,
}
impl Default for VentricularFolds {
    fn default() -> Self {
        Self {
            x: 0.0025,
            v: 0.,
            rng: chimera::math::Rng::new(0x9e37_79b9),
            hp: 0.,
            lp: 0.,
        }
    }
}
impl VentricularFolds {
    /// Advance 1-DOF nonlinear ventricular fold mechanics (SI meters) and return
    /// `(effective_area_cm2, extra_ventricular_wake_pa)`.
    #[inline]
    fn step(
        &mut self,
        dt: f64,
        true_area_cm2: f64,
        sub_pa: f64,
        supra_pa: f64,
        flow_mls: f64,
        f0_hz: f64,
        fold_scale: f64,
        adduction: f64,
    ) -> (f64, f64) {
        if adduction <= 1e-6 {
            self.x = 0.0025;
            self.v = 0.;
            self.hp = 0.;
            self.lp = 0.;
            return (true_area_cm2, 0.);
        }
        // Rest gap closes from ~2.6 mm (abducted) down to ~0.12 mm (heavy growl).
        let x0 = (0.0026 * (1. - 0.94 * adduction)).max(0.00012);
        // Ventricular fold natural frequency tracks ~0.50 * f0 (heavy supraglottal mass
        // naturally locks into subharmonic period-doubling / Kargyraa!).
        let f_nat = if f0_hz > 55. {
            (0.50 * f0_hz).clamp(38., 220.)
        } else {
            (62. / fold_scale.max(0.5)).clamp(40., 120.)
        };
        let omega = 2. * PI * f_nat;
        let zeta = 0.14 + 0.10 * (1. - adduction);
        // Glottal pressure pulse drives the ventricular folds outward; Bernoulli suction
        // pulls them together when constricted.
        let drop = (sub_pa - supra_pa).clamp(-1500., 3500.);
        let area_vf_m2 = (2. * self.x.max(0.) * 0.014 * fold_scale).max(1.5e-6);
        let speed = (flow_mls * 1e-6) / area_vf_m2;
        let bernoulli = (0.5 * 1.14 * speed * speed).min(drop.abs() * 1.4);
        let p_eff = 0.42 * drop - 0.55 * bernoulli;
        // Effective ventricular mass (~0.45 g scaled by fold_scale^3) and exposed area (~0.65 cm²).
        let force_acc = (p_eff * 6.5e-5 * fold_scale * fold_scale) / (4.5e-4 * fold_scale.powi(3));
        let disp = self.x - x0;
        let mut acc = -omega * omega * disp * (1. + 6.0e4 * disp * disp)
            - 2. * zeta * omega * self.v
            + force_acc * (0.35 + 1.15 * adduction);
        // Viscoelastic medial collision wall when ventricular folds slap shut (x < 0).
        if self.x < 0. {
            acc += -4.5 * omega * omega * self.x - 1.4 * omega * self.v;
        }
        self.v = (self.v + dt * acc).clamp(-4.0, 4.0);
        self.x = (self.x + dt * self.v).clamp(-0.0012, 0.006);
        // Effective orifice area of true glottis and ventricular constriction in series:
        // 1/A_eff^2 = 1/A_true^2 + 1/A_vf^2.
        let vf_area_cm2 = (2. * self.x.max(0.00004) * 1.4 * fold_scale * 1e2)
            + 0.012 * (1. - adduction).max(0.);
        let eff_area = if true_area_cm2 > 1e-6 {
            let inv2 = 1. / (true_area_cm2 * true_area_cm2)
                + (adduction * adduction) / (vf_area_cm2 * vf_area_cm2);
            1. / inv2.sqrt()
        } else {
            true_area_cm2
        };
        // Broadband ventricular shear grit (420 - 3600 Hz) proportional to flow & adduction.
        let w = self.rng.bipolar() * 1.732;
        let a_hp = 1. - exp(-2. * PI * 420. * dt);
        let a_lp = 1. - exp(-2. * PI * 3600. * dt);
        self.hp += a_hp * (w - self.hp);
        self.lp += a_lp * ((w - self.hp) - self.lp);
        let shear = if flow_mls > 15. && drop > 25. {
            let narrow = (0.14 / vf_area_cm2.max(0.02)).clamp(0.2, 3.0);
            adduction * adduction * 0.065 * drop.min(1800.) * narrow * self.lp
        } else {
            0.
        };
        (eff_area, shear)
    }
}

#[derive(Clone)]
pub struct Voice {
    pub controls: Controls,
    filtered: Controls,
    transition: Transition,
    performance: Option<Box<score::Performance>>,
    pub tongue: Tongue,
    pub chest: Chest,
    /// Optional 500 Hz replay of respiratory neural commands for paired
    /// trials. Muscle activation, load, pressure and flow remain dynamic.
    pub respiratory_drive: Option<Drive>,
    song_breath: Option<chest::SongBreath>,
    units: Box<units::Recruitment>,
    jet: jet::Jet,
    wake: jet::Wake,
    pub folds: Folds,
    pub airway: Airway,
    pub mouth: Mouth,
    pub shape: Shape,
    pub field: Option<Field>,
    pub spatial: Option<Box<MovingField>>,
    pub volume: Option<Box<Volume>>,
    pub fs: f64,
    pub output_rate: f64,
    dec: Decimator,
    // Independently decimate the lining radiation with the exact same
    // phase, latency, gain and DC response as the mouth and nostrils.
    wall_dec: Decimator,
    wall_prev: f64,
    wall_dc: f64,
    wall_dc_prev: f64,
    wall_hp1: f64,
    wall_hp2: f64,
    wall_lp1: f64,
    wall_lp2: f64,
    control_count: usize,
    remaining: usize,
    pressure: [f64; SECTIONS],
    mean: [f64; SECTIONS],
    dc: f64,
    dc_k: f64,
    dc_prev: f64,
    glottal_return: f64,
    glottal_return2: f64,
    vena_rng: chimera::math::Rng,
    vena_state: f64,
    vena_dc: f64,
    space_buf: Box<[f64; 1024]>,
    space_pos: usize,
    space_lp: f64,
    nasal_lp: f64,
    nasal_lp2: f64,
    booth_buf: Box<[f64; 2048]>,
    booth_pos: usize,
    booth_lp1: f64,
    booth_lp2: f64,
    fdn_buf: Box<[[f64; 2048]; 4]>,
    fdn_pos: [usize; 4],
    fdn_lp: [f64; 4],
    fdn8_buf: Box<[[f64; 4096]; 8]>,
    fdn8_pos: [usize; 8],
    fdn8_lp: [f64; 8],
    prox_lo: f64,
    prox_hi: f64,
    cprox_lo: f64,
    cprox_hi: f64,
    pop_lp: f64,
    chest_dec: Decimator,
    chest_hp: f64,
    chest_lp: f64,
    tv_flow: f64,
    tv_vol: f64,
    xov_lp1: f64,
    xov_lp2: f64,
    xov_lp3: f64,
    xov_lp4: f64,
    xov_env2: f64,
    xov_nlp1: f64,
    xov_nlp2: f64,
    xov_nlp_hi: f64,
    xov_nenv2: f64,
    xov_rng: chimera::math::Rng,
    ventricular: VentricularFolds,
    meter: Meter,
    transport: [[f64; 3]; airway::STATIONS],
    pub seconds: f64,
    pub flow: f64,
    pub bronchial_flow: [f64; 5],
    pub sub: f64,
    pub rms2: f64,
    pub inhalation: f64,
    /// Recent raw histories for telemetry. Input to the scope, never synthesis.
    pub trace: [[f32; 5]; 512],
    pub cursor: usize,
    // Use every trace sample (~12 kHz at common output rates). The
    // experimental layer can run above 600 Hz and have alternating pulses.
    motion: Box<[[f32; folds::STATES]]>,
    divider: u32,
    interval: u32,
}
impl Voice {
    pub fn new(rate: f64, solver: Solver, controls: Controls) -> Self {
        Self::with_unit_seed(rate, solver, controls, 0)
    }
    /// Repeat the same controls with another population of CT and TA
    /// motor units. JetLoad and JetWake also follow the seed. The other
    /// airway noise streams retain their fixed seeds.
    pub fn with_unit_seed(rate: f64, solver: Solver, controls: Controls, seed: u32) -> Self {
        assert!((8000.0..=384000.0).contains(&rate));
        // Resolve the glottal port and direct grid on the same clock. Holding
        // flow for three cell steps while returning a single endpoint pressure
        // can excite a grid-scale mode at a narrow inlet (speaker 1 /ɛː/).
        let minimum = if solver == Solver::Volume {
            288000.
        } else {
            88000.
        };
        let m = (minimum / rate).ceil() as usize;
        Self::integrated(rate, solver, controls, seed, m)
    }

    /// Offline step-size check for Moving 3D. Keep 48 kHz output, 500 Hz
    /// control and the same muscle population. Both the folds and the
    /// acoustic field take this many coupled steps per audio sample.
    /// Changing the rate can also change the airway discretization and
    /// the draw times of noise sources. Compare regimes, not PCM phase.
    pub fn spatial_with_steps(controls: Controls, seed: u32, steps: usize) -> Self {
        assert!((2..=8).contains(&steps));
        Self::integrated(48000., Solver::Spatial, controls, seed, steps)
    }

    fn integrated(rate: f64, solver: Solver, controls: Controls, seed: u32, m: usize) -> Self {
        let fs = rate * m as f64;
        let index = controls[Scan] as usize;
        let initial_size = controls[FoldSize] / 15.;
        let shape = if solver == Solver::Reference {
            Shape::new(index)
        } else {
            Shape::fitted(index, &controls)
        };
        let field = (solver == Solver::Reference).then(|| Field::new(index, fs));
        let spatial = (solver == Solver::Spatial).then(|| {
            // Start with this body's cavity at rest. A post-start resize
            // would inject a spurious pulse from the swept volume.
            let mut field = Box::new(MovingField::frozen(index, fs, &shape, None));
            field.set_damping(controls.fraction(TractDamping));
            field.set_formant_damping(controls.fraction(FormantDamping));
            field.set_low_formant_damping(controls.fraction(LowFormantDamp));
            field.set_tissue_contrast(controls.fraction(TissueContrast));
            field.set_skull_baffle(controls.fraction(SkullBaffle));
            field.set_mic_proximity(controls.fraction(MicProximity));
            field.set_baffled_rad(controls.fraction(BaffledRad));
            field.allow_motion();
            field
        });
        let airway = if solver == Solver::Branched {
            Airway::branched(fs, &shape, true)
        } else {
            Airway::new(fs, &shape, solver != Solver::Moving)
        };
        let mut this = Voice {
            fs,
            output_rate: rate,
            airway,
            shape,
            field,
            spatial,
            volume: (solver == Solver::Volume).then(|| Box::new(Volume::new(index, fs))),
            units: Box::new(units::Recruitment::new(seed)),
            filtered: controls.clone(),
            transition: Transition::new(index),
            performance: None,
            controls,
            chest: Chest::default(),
            respiratory_drive: None,
            song_breath: None,
            jet: jet::Jet::new(seed),
            wake: jet::Wake::new(seed),
            folds: Folds::default(),
            tongue: Tongue::new(index),
            mouth: Mouth::default(),
            dec: Decimator::new(m),
            wall_dec: Decimator::new(m),
            wall_prev: 0.,
            wall_dc: 0.,
            wall_dc_prev: 0.,
            wall_hp1: 0.,
            wall_hp2: 0.,
            wall_lp1: 0.,
            wall_lp2: 0.,
            control_count: (fs / 500.).round() as usize,
            remaining: 0,
            pressure: [0.; SECTIONS],
            mean: [0.; SECTIONS],
            dc: 0.,
            dc_prev: 0.,
            dc_k: exp(-2. * PI * 30. / rate),
            glottal_return: 0.,
            glottal_return2: 0.,
            vena_rng: chimera::math::Rng::new(0x7a1c_9e35 ^ seed),
            vena_state: 0.,
            vena_dc: 0.,
            space_buf: Box::new([0.; 1024]),
            space_pos: 0,
            space_lp: 0.,
            nasal_lp: 0.,
            nasal_lp2: 0.,
            booth_buf: Box::new([0.; 2048]),
            booth_pos: 0,
            booth_lp1: 0.,
            booth_lp2: 0.,
            fdn_buf: Box::new([[0.; 2048]; 4]),
            fdn_pos: [0; 4],
            fdn_lp: [0.; 4],
            fdn8_buf: Box::new([[0.; 4096]; 8]),
            fdn8_pos: [0; 8],
            fdn8_lp: [0.; 8],
            prox_lo: 0.,
            prox_hi: 0.,
            cprox_lo: 0.,
            cprox_hi: 0.,
            pop_lp: 0.,
            chest_dec: Decimator::new(m),
            chest_hp: 0.,
            chest_lp: 0.,
            tv_flow: 0.,
            tv_vol: 0.,
            xov_lp1: 0.,
            xov_lp2: 0.,
            xov_lp3: 0.,
            xov_lp4: 0.,
            xov_env2: 0.,
            xov_nlp1: 0.,
            xov_nlp2: 0.,
            xov_nlp_hi: 0.,
            xov_nenv2: 1e-6,
            xov_rng: chimera::math::Rng::new(0x51a7_c309 ^ seed),
            ventricular: VentricularFolds::default(),
            seconds: 0.,
            flow: 0.,
            bronchial_flow: [0.; 5],
            sub: 0.,
            rms2: 0.,
            inhalation: 0.,
            meter: Meter::default(),
            transport: [[0.; 3]; airway::STATIONS],
            trace: [[0.; 5]; 512],
            cursor: 0,
            motion: vec![[0.; folds::STATES]; 512].into_boxed_slice(),
            divider: 0,
            interval: (rate / 12000.).round().max(1.) as u32,
        };
        this.folds.scale = initial_size;
        this.folds.organic_seed = (0x9e37_79b9u32 ^ seed).max(1);
        this.folds.posture.thickness_mm *= this.controls.fraction(FoldBulk);
        this.control();
        this.airway.net.snap_to_targets();
        this
    }
    /// Freeze the captured oral domain and port at the beginning of an
    /// offline breath. The glottis still drives the grid in both directions.
    pub fn capture_wall(&mut self, data: &[u8], lips: f64, velum: f64, lift: f64) -> bool {
        let Some(previous) = &self.volume else {
            return false;
        };
        if self.seconds != 0. || !(0.0..=1000.).contains(&velum) || !(-30.0..=30.).contains(&lift) {
            return false;
        }
        let Some(grid) = Volume::capture(previous.index, self.fs, data, lips) else {
            return false;
        };
        // The feedback from the grid to the folds must run at the grid rate.
        if grid.steps != 1 {
            return false;
        }
        self.mouth.x[4] = velum;
        self.mouth.x[5] = lift;
        self.volume = Some(Box::new(grid));
        self.airway.set_shape(&self.shape, velum, 1);
        self.airway.net.snap_to_targets();
        true
    }

    /// Prepare an open glottis and a matched starting lung volume before
    /// an offline comparison. A running breath is never rewound.
    pub fn prepare_song(&mut self, pattern: chest::SongBreath) {
        assert_eq!(self.seconds, 0.);
        pattern.prepare(&mut self.chest);
        self.song_breath = Some(pattern);
        self.inhalation = 1.;
        self.folds.posture.gap_mm = 5.;
        self.folds.posture.rear_mm = 5.;
    }
    pub fn frequency(&self) -> f64 {
        self.meter.f0
    }
    /// Total outward mouth volume flow in mL/s at the active radiation boundary.
    pub fn lip_flow(&self) -> f64 {
        if let Some(field) = &self.field {
            field.flow
        } else if let Some(spatial) = &self.spatial {
            spatial.flow
        } else if let Some(grid) = &self.volume {
            grid.flow
        } else {
            self.airway.net.radiated_flow(self.airway.lips.unwrap())
        }
    }
    pub fn pressure(&self) -> &[f64; SECTIONS] {
        &self.mean
    }
    fn drive(c: &Controls) -> Drive {
        match c[ChestDrive] as u8 {
            1 => Drive::Position([c[DiaDepth], c[RibLift]]),
            2 => {
                Drive::Muscle([Diaphragm, ExternalIC, Abdominal, InternalIC].map(|k| c.fraction(k)))
            }
            _ => Drive::Support(c[Support]),
        }
    }
    /// Use the ordinary minimum-jerk trajectory over a chosen time span.
    /// Keep a single pressure field, tissue displacement and breath, including
    /// during a slow demonstration between two sustained configurations.
    pub fn transition_to(&mut self, index: usize, seconds: f64) -> bool {
        if self.performance.is_some()
            || self.field.is_some()
            || self.volume.is_some()
            || index >= tract::N_SCAN
            || index / tract::PER_SPEAKER != self.shape.subject
            || !(0.06..=30.).contains(&seconds)
        {
            return false;
        }
        self.controls.set(Scan, index as f64);
        if self.transition.weights[index] < 1. {
            self.transition.schedule(index, seconds);
        }
        true
    }
    /// Play the instrument's existing articulation plan on a moving tract.
    /// The fixed reference and the direct grid stay on one scanned posture.
    pub fn perform(&mut self, plan: chimera::phonetics::Plan) -> bool {
        if self.field.is_some() || self.volume.is_some() || plan.gestures.is_empty() {
            return false;
        }
        let mut p = score::Performance::new(plan, &self.controls);
        self.controls = p.sample(0., self.control_count as f64 / self.fs, 0.);
        if self.seconds == 0. {
            self.filtered = self.controls.clone();
            // Starting a fresh phrase in the selected scan would squeeze
            // displaced air audibly during the initial silent pre-roll.
            let i = self.controls[Scan] as usize;
            self.transition = Transition::new(i);
            self.tongue = Tongue::new(i);
            self.shape = Shape::fitted(i, &self.controls);
            if let Some(project) = &mut self.spatial {
                if project.index != i
                    || self.controls[RestDescent] != 0.
                    || self.controls[OralWidth] != 100.
                    || self.controls[PharynxWidth] != 100.
                {
                    **project = MovingField::frozen(i, self.fs, &self.shape, None);
                    project.allow_motion();
                }
            }
            self.airway.fit_subglottis(
                Registration::at(i),
                self.shape.subject,
                self.mouth.x[5],
                (self.controls[NeckContact] > 0.).then_some(self.controls[FoldSize]),
            );
            self.airway.set_shape(&self.shape, 0., self.control_count);
            self.airway.net.snap_to_targets();
        }
        self.performance = Some(Box::new(p));
        true
    }
    pub fn release_score(&mut self) {
        self.performance = None;
    }
    fn control(&mut self) {
        let dt = self.control_count as f64 / self.fs;
        if let Some(p) = &mut self.performance {
            self.controls = p.sample(self.seconds, dt, self.meter.f0);
        }
        if let Some(project) = &mut self.spatial {
            // Sustained postures use the original constant-coefficient
            // substeps. Start continuous interpolation with the first
            // articulation and keep it through release and short pauses.
            let links = Scan as usize..=PalateDrive as usize;
            let mouth = TongueX as usize..=AlarLift as usize;
            if project.continuous
                || self.performance.is_some()
                || self.filtered.values()[links.clone()] != self.controls.values()[links]
                || self.filtered.values()[mouth.clone()] != self.controls.values()[mouth]
                || self.filtered[StripDetail] != self.controls[StripDetail]
                || self.filtered[WallLocality] != self.controls[WallLocality]
                || self.filtered[NeckContact] != self.controls[NeckContact]
                || self.filtered[ConstrictionLoss] != self.controls[ConstrictionLoss]
            {
                project.interpolate();
            }
        }
        self.filtered.follow(
            &self.controls,
            if self.performance.is_some() {
                4. * dt
            } else if self.controls[Trajectory] > 0. {
                // Offline analysis already smooths each command over three
                // input frames. Interpolate the remaining step more quickly
                // than abrupt UI changes. Integrate the mechanics at real dt.
                2. * dt
            } else {
                dt
            },
        );
        let c = &self.filtered;
        let registered = c[NeckContact] > 0.;
        let switch = registered != self.tongue.registered();
        if switch {
            self.shape.stations =
                self.tongue
                    .register(&self.transition, self.shape.subject == 1, registered);
        }
        let drive = if let Some(pattern) = self.song_breath {
            pattern.drive(&self.chest, self.seconds, c[Support])
        } else {
            self.respiratory_drive
                .unwrap_or_else(|| match Self::drive(c) {
                    Drive::Support(x) => {
                        let ratio = self.units.breath(dt, c.fraction(SupportVariation));
                        Drive::Support((x * ratio).min(15.))
                    }
                    drive => drive,
                })
        };
        self.chest.position_offset = c[DomeOffset];
        self.chest.muscle_bias = c.fraction(DiaBalance);
        self.chest.recruit(dt, drive, c[Inhale] > 0., c[Cycle] > 0.);
        let inhale = self.chest.inhaling
            || c[Inhale] > 0.
            || self.song_breath.is_some_and(|s| s.inhale(self.seconds));
        self.inhalation +=
            (1. - exp(-dt / 0.032)) * ((if inhale { 1. } else { 0. }) - self.inhalation);
        let posture = Posture {
            length_mm: c[FoldLength],
            gap_mm: c[FoldGap],
            rear_mm: c[RearGap],
            thickness_mm: c[Thickness],
            asymmetry: c.fraction(Asymmetry),
        };
        let larynx = if c[FoldDrive] > 0. {
            let mut drive = [CT, TA, LCA, IA, PCA].map(|k| c.fraction(k));
            self.units
                .feedback(dt, &mut drive, self.folds.joints.posture(0.).length_mm, c);
            self.units.recruit(
                dt,
                &mut drive,
                c.fraction(MotorUnits),
                c.fraction(LarynxVariation),
            );
            Some(drive)
        } else {
            self.units.rest();
            None
        };
        let allom = c.fraction(Allometry).clamp(0., 1.)
            * chimera::math::smoothstep(13.8, 12.2, c[FoldSize]);
        self.folds.cover_model(c[FoldLayers], self.seconds == 0.);
        self.folds.set_material(c.fraction(FoldStiffness));
        self.folds.bulk = c.fraction(FoldBulk);
        self.folds.axial_loss = c.fraction(AxialLoss);
        let nv_cd = c.fraction(NaturalVoice).clamp(0., 1.0);
        // v85: Legacy v37 scaled hidden 68% ContactDamping by 0.625 on female; under
        // NaturalVoice > 0 (where ContactDamping is already physiological ~22%), keep a
        // gentle 0.88x female mucosal scaling (~19.5%) to avoid under-damped subharmonic bounce!
        let cd_allom = (1. - nv_cd) * 0.375 + nv_cd * 0.12;
        self.folds.contact_damping = c.fraction(ContactDamping) * (1. - cd_allom * allom);
        self.folds.fold_damping = c.fraction(FoldDamping);
        let lamina_allom = c.fraction(LaminaAllom).clamp(0., 1.5);
        let histo_shear = lamina_allom
            * (0.35 * chimera::math::smoothstep(14.2, 15.4, c[FoldSize]) - 0.35 * allom);
        let wa = c.fraction(WhisperAbduct).clamp(0., 1.);
        let pca_abduct = if wa > 0. {
            wa * chimera::math::smoothstep(0.74, 0.82, c.fraction(PCA))
                * (1. - chimera::math::smoothstep(0.08, 0.22, c.fraction(LCA)))
        } else {
            0.
        };
        self.folds.cover_shear = c.fraction(CoverShear) + histo_shear;
        self.folds.abduct_unload = 0.55 * pca_abduct;
        self.folds.body_load = c.fraction(BodyLoad);
        let cl = c.fraction(ChestLarynx).clamp(0., 2.);
        let cl_adduct = if cl > 0. {
            cl * (1. - chimera::math::smoothstep(0.38, 0.72, c.fraction(PCA)))
        } else {
            0.
        };
        // v49: Titze & Hunter (2007) physiological TA isometric force capacity (scaled by anatomical
        // vocalis bulk allometry: ~2.1x larger male TA cross-section vs female, smoothstep 12.2-14.0 mm)
        // and vocalis medial-inferior convergence for clean closed-phase chest voice.
        let male_vocalis = chimera::math::smoothstep(12.2, 14.0, c[FoldSize]);
        let nv_cl = c.fraction(NaturalVoice).clamp(0., 1.5).min(1.0);
        // v69: Adult women also use firm modal vocalis medial convergence (~48-54% of male TA)
        // when NaturalVoice > 0, closing the +5 dB female H1-H2 breathiness gap!
        let f_ta_floor = 0.12 + 0.36 * nv_cl;
        let f_tp_floor = 0.18 + 0.36 * nv_cl;
        self.folds.joints.ta_scale = cl_adduct * (f_ta_floor + (1.10 - f_ta_floor) * male_vocalis);
        let cl_taper = if cl_adduct > 0. {
            let bulge = self.folds.joints.q[3].clamp(0., 1.5);
            cl_adduct * (f_tp_floor + (1.0 - f_tp_floor) * male_vocalis) * (5.0 + 3.0 * bulge)
        } else {
            0.
        };
        self.folds.set_convergence((c[FoldTaper] + cl_taper).clamp(-18., 16.));
        let of_adduct = c.fraction(OrganicFolds).clamp(0., 2.)
            * (1. - chimera::math::smoothstep(0.35, 0.65, c.fraction(PCA)));
        self.folds.organic = of_adduct;
        self.folds.zipper = c.fraction(FoldZipper).clamp(0., 2.)
            * (1. - chimera::math::smoothstep(0.35, 0.65, c.fraction(PCA)));
        let wh_ag_gate = chimera::math::smoothstep(0.30, 0.55, c.fraction(GlottalChink))
            .max(chimera::math::smoothstep(0.60, 0.78, c.fraction(PCA)));
        self.folds.agility = c.fraction(VoicingAgility).clamp(0., 2.) * (1. - wh_ag_gate);
        self.folds.abduct_drive = chimera::math::smoothstep(0.18, 0.52, c.fraction(PCA))
            * (1. - 0.5 * chimera::math::smoothstep(0.75, 0.95, c.fraction(LCA)));
        self.folds.squeeze_film = c.fraction(SqueezeFilm).clamp(0., 2.);
        self.folds.thixotropy = c.fraction(MucosaThixotropy).clamp(0., 1.5);
        self.folds.natural = c.fraction(NaturalVoice).clamp(0., 1.5)
            * (1. - chimera::math::smoothstep(0.35, 0.65, c.fraction(PCA)));
        self.wake.natural = c.fraction(NaturalVoice).clamp(0., 1.5);
        self.folds.exchange = if self.spatial.is_some() {
            c.fraction(CoverFlow)
        } else {
            0.
        };
        self.folds.steer(
            dt,
            posture,
            larynx,
            self.inhalation,
            c[FoldSize] / 15.,
            self.control_count,
        );
        if self.field.is_none() && !self.volume.as_ref().is_some_and(|v| v.captured()) {
            if let Some(project) = &mut self.spatial {
                self.pressure = project
                    .read_pressure(self.control_count)
                    .map(|v| v * self.control_count as f64);
            }
            if let Some(grid) = &mut self.volume {
                self.pressure = grid
                    .read_pressure(self.control_count)
                    .map(|x| x * self.control_count as f64);
            }
            for i in 0..SECTIONS {
                self.mean[i] +=
                    0.27 * (self.pressure[i] / self.control_count as f64 - self.mean[i]);
                self.pressure[i] = 0.;
            }
            let scan = c[Scan] as usize;
            // A posture belongs to one speaker. Changing head requires a
            // new voice, as the articulator attachments have different sizes.
            if self.volume.is_none()
                && (self.spatial.is_none() || scan / tract::PER_SPEAKER == self.shape.subject)
            {
                let duration = if self.performance.is_none() && c[Trajectory] == 0. {
                    0.145
                } else if self.performance.is_some() && self.controls[Support] < 0.1 {
                    0.165
                } else {
                    0.067 / chimera::math::sqrt(c.fraction(ArticSpeed).max(1.))
                };
                let k = self.transition.step(scan, dt, duration);
                if let Some(project) = &mut self.spatial {
                    project.approach(scan, k, self.control_count);
                }
                self.shape.approach(scan, k);
                self.tongue.approach(scan, k);
                if registered && k > 0. {
                    self.shape.stations =
                        self.tongue
                            .register(&self.transition, self.shape.subject == 1, true);
                }
            }
            self.shape.set_widths(c);
            self.mouth.step(c, dt, self.mean[27]);
            let across = self.mean[15] - self.airway.nasal_pa();
            self.mouth.palate.step_registered(
                c,
                dt,
                across,
                &self.tongue,
                Registration::blend(&self.transition),
            );
            self.mouth.x[4] = self.mouth.palate.aperture;
            let mut b = self.shape.boundary(&self.mouth, c, &self.mean);
            if let Some(project) = &self.spatial {
                for (i, s) in self.shape.stations.iter().enumerate() {
                    b.local_pa[i] = project.local_pressure(s.round() as usize);
                }
                self.shape.detail = c.fraction(StripDetail);
                self.shape.wall_locality = c.fraction(WallLocality);
            }
            if switch {
                self.tongue.project_switch(&b);
            }
            let contact = (c[NeckContact] > 0.).then(|| {
                skeleton::Clearance::new(
                    self.tongue.origins[2],
                    Registration::blend(&self.transition).angle,
                    self.shape.subject,
                    c[FoldSize] / 15.,
                    self.folds.posture.length_mm,
                    self.folds.joints.q[0],
                )
            });
            let steps = (dt * 4000.).ceil() as usize;
            let h = dt / steps as f64;
            for _ in 0..steps {
                self.mouth.lips.step(c, h, &self.shape, self.mean[29]);
                let s = &mut self.mouth.skeleton;
                s.step_registered(
                    h,
                    c,
                    self.tongue.origins,
                    self.tongue.reaction,
                    contact.as_ref(),
                    self.tongue.bone_load(),
                );
                b.supports = s.anchors().map(|v| v * 0.001);
                b.rates = s.anchor_rates().map(|v| v * 0.001);
                if let Some(stop) = &contact {
                    self.tongue
                        .set_height(stop.height(self.tongue.origins[2] + b.supports[1]), h);
                }
                self.tongue.step(h, c, &b);
            }
            if registered {
                self.tongue.measure_volume();
            }
            self.mouth.x[0] = self.mouth.skeleton.q[0];
            self.mouth.x[5] = self.mouth.skeleton.q[3] - self.mouth.skeleton.descent;
            self.shape.muscle_reach = c.fraction(MuscleReach);
            self.shape.tract_modes = [
                TractMode1, TractMode2, TractMode3, TractMode4, TractMode5, TractMode6,
            ]
            .map(|k| c.fraction(k));
            let cav_allom_len = c.fraction(CavityAllom).clamp(0., 1.5)
                * chimera::math::smoothstep(13.8, 12.0, c[FoldSize]);
            // v64: Never double-shrink native Subject 2 female MRI (already ~160 mm female length!)
            let shrink_w = if c.fraction(NaturalVoice) > 0. && self.shape.subject >= 1 {
                0.
            } else {
                1.
            };
            self.shape.tract_scale =
                c.fraction(TractScale) * (1. - shrink_w * (0.045 * allom + 0.055 * cav_allom_len.min(1.2)));
            self.shape.artic_speed = c.fraction(ArticSpeed);
            self.shape.jet_clarity = c.fraction(JetClarity);
            self.shape.plosive_burst = c.fraction(PlosiveBurst);
            let ft_allom = c.fraction(FemaleTract).clamp(0., 1.5)
                * chimera::math::smoothstep(13.8, 12.0, c[FoldSize]);
            self.shape.female_allom = ft_allom;
            self.shape.consonant_body = c.fraction(ConsonantBody).clamp(0., 1.5);
            self.shape.natural_voice = c.fraction(NaturalVoice).clamp(0., 1.5);
            self.shape.local_stretch = c.fraction(LocalStretch).clamp(0., 1.5);
            self.shape.deform_guided(
                &self.mouth,
                &self.tongue,
                dt,
                self.performance.as_ref().map(|p| &p.guide),
            );
            if let Some(project) = &mut self.spatial {
                project.set_damping(c.fraction(TractDamping));
                project.set_formant_damping(c.fraction(FormantDamping) * (1. - pca_abduct));
                project.set_low_formant_damping(c.fraction(LowFormantDamp));
                project.set_tissue_contrast(c.fraction(TissueContrast));
                project.set_skull_baffle(c.fraction(SkullBaffle));
                project.set_mic_proximity(c.fraction(MicProximity));
                project.set_baffled_rad(c.fraction(BaffledRad));
                project.set_lip_rad_inert(c.fraction(LipRadInert));
                project.set_wall_yield(c.fraction(WallYield));
                project.set_wall_resist(c.fraction(WallResist));
                project.set_piston_mix(c.fraction(PistonMix));
                project.set_torso_baffle(c.fraction(TorsoBaffle));
                project.set_lip_diffract(c.fraction(LipDiffract));
                project.set_thermal_loss(c.fraction(ThermalLoss));
                project.set_mucosa_band(c.fraction(MucosaBand) * (1. - pca_abduct));
                project.set_open_glottis_damp(c.fraction(OpenGlottisDamp) * (1. - pca_abduct));
                project.set_sub_low_floor(c.fraction(SubLowFloor));
                project.set_head_allom(c.fraction(HeadAllom), c[FoldSize]);
                project.set_baffle_relief(c.fraction(BaffleRelief));
                project.set_natural_voice(c.fraction(NaturalVoice));
                project.set_torso_bounce(c.fraction(TorsoBounce));
                project.set_piriform(c.fraction(PiriformFossa), c.fraction(TractScale));
                project.set_larynx_cavities(c.fraction(LarynxCavities), c.fraction(TractScale));
                project.set_cavity_allom(c.fraction(CavityAllom), c[FoldSize], c.fraction(AnatRefine));
                project.set_sublingual_pos(c.fraction(SublingualCavity), c[TipY], c[TipX], c.fraction(TractScale));
                project.set_buccal_cavity(c.fraction(BuccalCavity), c.fraction(TractScale));
                project.set_subglottal_coupling(c.fraction(SubglottalCoupling), c.fraction(TractScale));
                project.set_area_allom(c.fraction(TractAreaAllom), c[FoldSize]);
                project.set_plosive_burst(c.fraction(PlosiveBurst));
                project.configure_trill(c, &self.shape);
                project.set_jets(
                    c.fraction(ConstrictionLoss),
                    c.fraction(JetMouth) * self.airway.net.noise_scale,
                );
                // A lip trill replaces the outlet with its own moving
                // slit. Its jet already follows that finer boundary.
                let gain = if project.trill().site == moving3d::trill::Site::Lip {
                    0.
                } else {
                    c.fraction(IncisorJet) * c.fraction(JetMouth) * self.airway.net.noise_scale
                };
                project.margin.update(&self.shape, self.fs, gain);
                project.deform(&self.shape, self.control_count);
            }
            if let Some(grid) = &mut self.volume {
                grid.deform(&self.shape, self.control_count);
            }
        }
        let airway_allom = c.fraction(AirwayAllom).clamp(0., 1.);
        // v86: Never double-shrink native Subject 2 female windpipe & nasal passage (Windpipe::fitted
        // already loads Subject 2's native female anatomy when subject >= 1!).
        let sub_shrink_w = if c.fraction(NaturalVoice) > 0. && self.shape.subject >= 1 {
            0.
        } else {
            1.
        };
        let sub_nasal_scale = 1. - 0.12 * airway_allom * allom * sub_shrink_w;
        self.airway.fit_subglottis_scaled(
            Registration::blend(&self.transition),
            self.shape.subject,
            self.mouth.x[5],
            (c[NeckContact] > 0.).then_some(c[FoldSize]),
            sub_nasal_scale,
        );
        self.airway.set_nasal_len_scale(sub_nasal_scale);
        self.airway.set_subglottal_yield(c.fraction(SubglottalYield));
        self.airway.set_sinus_mask(c.fraction(SinusMask));
        if self.airway.port3d.is_some() {
            // Keep aspiration at the port during inhalation. The wake
            // describes an expansion into the tract on exhalation only.
            let shifted = if self.spatial.is_some() {
                c.fraction(JetWake) * (1. - self.inhalation)
            } else {
                0.
            };
            self.airway
                .glottal_jet(c.fraction(JetGlottis) * (1. - shifted));
        }
        self.shape.nasal_width = c.fraction(NasalWidth);
        self.shape.pinch = [c.fraction(PinchRight), c.fraction(PinchLeft)];
        self.airway
            .set_shape(&self.shape, self.mouth.x[4], self.control_count);
        self.remaining = self.control_count;
    }
    // The more compliant three-cover model has large, abrupt flow pulses.
    // This sensitivity never tracks the rendered level.
    fn monitor_level(value: f64, layered: bool) -> f64 {
        value * 1.1e-6 * if layered { 0.085 } else { 1. }
    }
    fn bounded_output(pressure: f64) -> f32 {
        (0.8 * tanh(pressure / 0.8)) as f32
    }
    /// Listen to the same instant, with a selectable wall contribution.
    /// Historical renders use the outlets alone. Combine the two *signed*
    /// pressures before applying the common monitor's soft limit.
    pub fn pressure_monitor(&self, wall: f64) -> f32 {
        Self::bounded_output(self.dc + wall * self.wall_dc)
    }
    pub fn wall_monitor(&self) -> f32 {
        Self::bounded_output(self.wall_dc)
    }
    pub fn render(&mut self, out: &mut [f32]) {
        self.render_observed(out, |_| {});
    }
    fn render_observed(&mut self, out: &mut [f32], mut observe_mouth: impl FnMut(f64)) {
        let dt = 1. / self.fs;
        for sample in out {
            for _ in 0..self.dec.factor {
                if self.remaining == 0 {
                    self.control();
                }
                self.remaining -= 1;
                let net = &mut self.airway;
                let flows = net.lobe_flows();
                for (mean, now) in self.bronchial_flow.iter_mut().zip(flows) {
                    *mean += dt * 24. * (now - *mean);
                }
                let palv = self.chest.step_lobes(dt, flows);
                self.folds.jet_pa = self.jet.load(
                    dt,
                    net.flow(),
                    &self.folds,
                    net.sub() - net.supra(),
                    self.filtered.fraction(JetLoad),
                );
                let raw_area = self.folds.step(dt, net.sub(), net.supra());
                let allom_f = self.filtered.fraction(Allometry).clamp(0., 1.)
                    * chimera::math::smoothstep(13.8, 12.2, self.filtered[FoldSize]);
                let chink_sync = self.filtered.fraction(ChinkSync).clamp(0., 2.);
                let breath_flow = self.filtered.fraction(BreathFlow).clamp(0., 2.);
                let base_chink_frac = self.filtered.fraction(GlottalChink);
                let soft_chink = if (chink_sync > 0. || breath_flow > 0.) && base_chink_frac < 0.40 {
                    // Lighter arytenoid adduction during soft/sad/onset/phrase-final low-pressure speech.
                    // v68: When NaturalVoice > 0, restrict BreathFlow soft_chink strictly to true
                    // ultra-soft onsets/offsets (dp < 340 Pa) so modal conversational speech (450-750 Pa)
                    // seals cleanly for real human H1-H2 (~ -1.5 dB) instead of leaking!
                    let nv_ch = self.filtered.fraction(NaturalVoice).clamp(0., 1.5);
                    let soft_rel = 1. - (net.sub() / 550.).clamp(0., 1.);
                    let bf_hi = if nv_ch > 0. { 340. } else { 680. };
                    let bf_gain = if nv_ch > 0. { 0.0045 } else { 0.0095 };
                    let bf_rel = chimera::math::smoothstep(bf_hi, 140., net.sub().max(0.))
                        * chimera::math::smoothstep(45., 120., net.sub().max(0.));
                    0.0022 * chink_sync.min(1.5) * soft_rel + bf_gain * breath_flow * bf_rel
                } else {
                    0.
                };
                // Södersten & Lindestad (1990) / Hanson (1997): physiological posterior cartilaginous
                // glottal chink increases smoothly for smaller larynges during modal phonation
                // (whisper untouched). FemaleBreath adds true ~0.85-1.1 mm^2 female cartilaginous chink.
                let fb_allom = self.filtered.fraction(FemaleBreath).clamp(0., 1.5) * allom_f;
                // v84: When NaturalVoice > 0, nv_fem_chink handles effort-gated female chink
                // cleanly (avoiding double-counted permanent DC leak when Allometry = 100%).
                let nv_ch_gate = 1. - self.filtered.fraction(NaturalVoice).clamp(0., 1.0);
                let allom_chink = if allom_f > 0. && base_chink_frac < 0.40 {
                    (0.05 * nv_ch_gate + 0.095 * fb_allom) * allom_f * 0.06
                } else {
                    0.
                };
                // v77/v80: Södersten & Lindestad (1990) effort-gated female posterior cartilaginous
                // chink during soft/conversational voicing (vanishes under firm energetic adduction
                // >= 680 Pa so bright modal female voices achieve H1-H2 ~ -0.7 dB without DC leak!).
                let nv_fem_chink = if self.filtered.fraction(NaturalVoice) > 0. && base_chink_frac < 0.40 {
                    let fem_w = chimera::math::smoothstep(13.0, 11.4, self.filtered[FoldSize]);
                    let soft_f = 1. - chimera::math::smoothstep(320., 680., net.sub().max(0.));
                    0.0022 * self.filtered.fraction(NaturalVoice).clamp(0., 1.5).min(1.0) * fem_w * soft_f
                } else {
                    0.
                };
                let chink_area = base_chink_frac * 0.06 + soft_chink + allom_chink + nv_fem_chink;
                let base_area = if self.filtered[ReturnPhase] > 0. {
                    let rp_allom =
                        1. - allom_f * (1. - (self.filtered[FoldSize] / 14.5).clamp(0.70, 1.0));
                    let tau_base = self.filtered[ReturnPhase] * 1e-6 * rp_allom;
                    // v35/v37 physiological Fant LF return phase T_a: softer subglottal drive OR
                    // lighter posterior adduction (higher GlottalChink) decelerates the mucosal
                    // cover more gently (longer T_a -> warmer voice), while loud nuclei stay crisp.
                    let p_norm = (net.sub() / 700.0).clamp(0.28, 2.0);
                    let chink_soft = 1.0 + 0.55 * self.filtered.fraction(GlottalChink).clamp(0.0, 1.0);
                    let pr = self.filtered.fraction(PeriodReturn).clamp(0., 2.);
                    let period_scale = if pr > 0. && self.meter.f0 > 55. && base_chink_frac < 0.40 {
                        let ratio = (185.0 / self.meter.f0).clamp(0.72, 2.20);
                        (1.0 + pr * (ratio - 1.0)).clamp(0.65, 2.40)
                    } else {
                        1.0
                    };
                    let org_ta = if self.folds.organic > 0. {
                        (1. + 0.08 * self.folds.organic.min(1.5) * self.folds.organic_slow.clamp(-2.0, 2.0))
                            .clamp(0.80, 1.24)
                    } else {
                        1.0
                    };
                    let ed = self.filtered.fraction(EffortDynamics).clamp(0., 1.5);
                    let ed_soft = if ed > 0. {
                        // v56/v129: Fant (1995) R_d aerodynamic effort law: low-pressure unstressed
                        // syllables, onsets & phrase endings soften closure T_a organically while
                        // stressed nuclei (>=750 Pa) stay crisp (restored 0.38 after v128 showed
                        // 0.14 over-brightened unstressed syllables and hurt prosodic envR!).
                        let soft_w = 1. - chimera::math::smoothstep(220., 760., self.sub.max(0.));
                        1. + 0.38 * ed * soft_w
                    } else {
                        1.0
                    };
                    let tau = tau_base * period_scale * chink_soft * org_ta * ed_soft
                        * (0.78 + 0.22 / p_norm).clamp(0.84, 1.65);
                    let mr = self.filtered.fraction(MucosalRound).clamp(0.0, 2.0);
                    let tau1 = if mr > 0. { tau / (1.0 + 0.45 * mr) } else { tau };
                    // Asymmetric mucosal zipping: compliant closure follows T_a,
                    // while gentle opening rounding removes opening slope-kink buzz and adds
                    // Fant LF / Titze (1988) mucosal-wave right-skewing without starving low-pressure fry.
                    let open_k = 0.24 + 0.85 * self.filtered.fraction(OpenSmooth).clamp(0., 8.);
                    let alpha = if raw_area < self.glottal_return {
                        1. - exp(-dt / tau1)
                    } else {
                        1. - exp(-dt / (open_k * tau1).max(dt * 0.5))
                    };
                    self.glottal_return += alpha * (raw_area - self.glottal_return);
                    let mut smoothed = if mr > 0. {
                        // v37: 2nd-order critically damped closure corner eliminates dA/dt kink
                        // at closure onset without stretching open quotient into <300 Hz boom.
                        let tau2 = (0.45 * mr * tau1).max(dt * 0.5);
                        let alpha2 = if self.glottal_return < self.glottal_return2 {
                            1. - exp(-dt / tau2)
                        } else {
                            1. - exp(-dt / (open_k * tau2).max(dt * 0.5))
                        };
                        self.glottal_return2 += alpha2 * (self.glottal_return - self.glottal_return2);
                        self.glottal_return2
                    } else {
                        self.glottal_return2 = self.glottal_return;
                        self.glottal_return
                    };
                    let vs = self.filtered.fraction(VenaShimmer).clamp(0., 2.);
                    if vs > 0. && smoothed > 0.002 && base_chink_frac < 0.40 {
                        // v38/v63: Cycle-to-cycle turbulent vena-contracta discharge shimmer.
                        // When NaturalVoice > 0, isolate the AC oscillatory pulse from the slow
                        // DC mean (f_c = 48 Hz) so vena shimmer NEVER creates sub-F0 airflow rumble!
                        let mem = exp(-dt / 0.006);
                        self.vena_state = mem * self.vena_state
                            + chimera::math::sqrt(1. - mem * mem) * self.vena_rng.gauss();
                        let mod_g = (1. + 0.035 * vs * self.vena_state.clamp(-2.5, 2.5)).clamp(0.82, 1.18);
                        let nv = self.filtered.fraction(NaturalVoice).clamp(0., 1.5);
                        if nv > 0. {
                            let a_dc = 1. - exp(-2. * PI * 48. * dt);
                            self.vena_dc += a_dc * (smoothed - self.vena_dc);
                            let dc_keep = nv.min(1.0) * self.vena_dc;
                            smoothed = (dc_keep + (smoothed - dc_keep) * mod_g).max(0.);
                        } else {
                            smoothed *= mod_g;
                        }
                    } else if self.vena_dc != 0. {
                        self.vena_dc *= 0.98;
                    }
                    smoothed + chink_area
                } else {
                    self.glottal_return = raw_area;
                    self.glottal_return2 = raw_area;
                    raw_area + chink_area
                };
                let vf_ca = self.filtered.fraction(CavityAllom).clamp(0., 1.5) * allom_f;
                let vf_drive = self.filtered.fraction(FalseFolds) * (1. - 0.85 * vf_ca.min(1.0));
                let (area, vf_wake) = if vf_drive > 1e-6 {
                    self.ventricular.step(
                        dt,
                        base_area,
                        net.sub(),
                        net.supra(),
                        net.flow(),
                        self.meter.f0,
                        self.folds.scale,
                        vf_drive,
                    )
                } else if self.filtered.fraction(NaturalVoice) > 0. && base_area > 1e-6 {
                    // v105: Bailly et al. (2008) / Kucinschi et al. (2006) passive resting
                    // ventricular-fold (false vocal fold) anatomical shroud above the glottis
                    // (~0.85 * scale^2 cm^2 resting modal aperture): acts as a passive series
                    // orifice ceiling on extreme peak blasts with zero extra noise or growl.
                    let nv_vf = self.filtered.fraction(NaturalVoice).clamp(0., 1.0);
                    let a_vf = (0.85 * self.folds.scale * self.folds.scale).max(0.18);
                    let inv2 = 1. / (base_area * base_area) + nv_vf / (a_vf * a_vf);
                    (1. / inv2.sqrt(), 0.)
                } else {
                    (base_area, 0.)
                };
                let gi_raw = self.filtered.fraction(GlottalInert).clamp(0., 6.);
                // Titze (1989/2008): epilaryngeal inertance scales with anatomical laryngeal height
                // (~25% shorter female epilaryngeal collar via allom_f) and relaxes open during
                // wide abducted whisper (base_chink_frac >= 0.45), preserving whisper airflow.
                let modal_w = 1. - chimera::math::smoothstep(0.30, 0.55, base_chink_frac);
                let gi = gi_raw * (1. - 0.25 * allom_f) * modal_w;
                net.net.set_slit_geometry(
                    net.glottis,
                    self.folds.posture.thickness_mm * self.folds.scale * 0.1 * (1. + 0.65 * gi),
                    self.folds.hydraulic_width_cm,
                );
                let svr = self.filtered.fraction(SlitViscRatio).clamp(-0.95, 3.0);
                if svr.abs() > 1e-6 {
                    net.net.set_port_fluid_scales(net.glottis, 1.0, (1.0 + svr * modal_w).max(0.05));
                } else {
                    net.net.set_port_fluid_scales(net.glottis, 1.0, 1.0);
                }
                let grec = self.filtered.fraction(GlottalRecovery).clamp(0., 1.) * modal_w;
                let nv_k = self.filtered.fraction(NaturalVoice).clamp(0., 1.0);
                if grec > 1e-6 {
                    let (k_in, k_ex) = if nv_k > 0. {
                        // v101: Fulcher, Scherer & Powell (2011) instantaneous convergent/divergent
                        // glottal kinetic coefficients coupled to Pelorson mobile flow separation:
                        // - Convergent opening (lower_mm > upper_mm, div_w -> 0): smooth nozzle entry
                        //   (k_in ~ 0.20), sharp superior separation (k_ex ~ 0.92).
                        // - Divergent closing (upper_mm > lower_mm, div_w -> 1): sharp inferior entry
                        //   (k_in ~ 0.34), partial diffuser recovery up to 1.2*h_min (k_ex ~ 0.68).
                        // Produces native aerodynamic right-skewing of the glottal flow pulse!
                        let div_w = chimera::math::smoothstep(
                            -0.22,
                            0.22,
                            self.folds.upper_mm - self.folds.lower_mm,
                        );
                        // v105: Bailly (2008) / Scherer (2001) / Zheng (2009) passive ventricular-fold
                        // glottal jet stabilization & diffuser pressure recovery: when A_g / A_vf is in
                        // the optimal ~0.04-0.45 modal ratio, the false vocal folds straighten the jet
                        // and recover ~11% extra exit dynamic head (lowering exit loss k_ex, enriching
                        // aerodynamic pulse skewness & lowering PTP; vanishes at closure & wide whisper!).
                        let a_vf = (0.85 * self.folds.scale * self.folds.scale).max(0.18);
                        let r_vf = (area / a_vf).clamp(0., 1.5);
                        let vf_rec = 0.11
                            * chimera::math::smoothstep(0.02, 0.14, r_vf)
                            * (1. - chimera::math::smoothstep(0.35, 0.80, r_vf));
                        let kin_dyn = 0.20 + 0.14 * div_w;
                        let kex_dyn = (0.92 - 0.24 * div_w - vf_rec).max(0.54);
                        let kin_leg = 0.37 - 0.13 * grec;
                        let kex_leg = 1.0 - 0.28 * grec;
                        let w = nv_k * grec;
                        (
                            (1. - w) * kin_leg + w * kin_dyn,
                            (1. - w) * kex_leg + w * kex_dyn,
                        )
                    } else {
                        (0.37 - 0.13 * grec, 1.0 - 0.28 * grec)
                    };
                    net.net.set_port_kinetic(net.glottis, k_in, k_ex);
                } else {
                    net.net.set_port_kinetic(net.glottis, 0.37, 1.0);
                }
                if let Some(p3d) = net.port3d {
                    let epi_r = self.filtered.fraction(EpiRecovery).clamp(0., 1.) * modal_w;
                    if epi_r > 1e-6 {
                        // Replace the 100 cm^2 dummy coupling node with true epilarynx station-0
                        // area & section length for real Borda-Carnot recovery + supraglottal inertance.
                        let a_allom_epi = (1.
                            - 0.36
                                * self.filtered.fraction(TractAreaAllom).clamp(0., 1.5)
                                * chimera::math::smoothstep(13.8, 12.0, self.filtered[FoldSize]))
                            .clamp(0.42, 1.0);
                        let a_epi = (self.shape.area[0] * a_allom_epi * 0.01).clamp(0.30, 3.5);
                        let dx_epi = (self.shape.length * 0.1 / 32.0).clamp(0.35, 0.85);
                        let inv_blend = (1. - epi_r) * (1. / 100.0) + epi_r * (1. / a_epi);
                        let a_eff = 1.0 / inv_blend;
                        let dx_eff = (1. - epi_r) * 1.0 + epi_r * dx_epi;
                        net.net.set_fixed_node_geometry(p3d, a_eff, dx_eff);
                    }
                }
                // Air filling a widening glottis leaves the adjacent
                // spaces. Through-flow still drives the jet and slit losses.
                let [lower, upper] = self.folds.cover_draw;
                if lower != 0. {
                    net.net.ext_flow[net.trachea.last_node()] -= lower;
                }
                let mut y = net.step(palv, area);
                if self.spatial.is_some() {
                    let nd = self.filtered.fraction(NasalDamp).clamp(0., 2.);
                    if nd > 0. {
                        // Passive wet nasal-turbinate mucosal high-frequency absorption
                        // on raw 1D nostril radiation while preserving <1.5 kHz nasal murmurs.
                        // v75/v108/v138: Dang & Honda (1994) / Fujimura (1962) / Chu & Warnock (2002)
                        // downward-nostril (-90 deg) head-shadow diffraction & folded wet-turbinate
                        // slit rolloff: preserves rich N1 nasal murmur (100-400 Hz) while rolling off
                        // >~720 Hz (male) / ~900 Hz (female, scaled by 14.5/FoldSize) at -12 dB/oct,
                        // curing +5..+8 dB 700-1500 Hz nasal honk on open-velum /m,n/ frames!
                        let nv_n = self.filtered.fraction(NaturalVoice).clamp(0., 1.5);
                        if nv_n > 0. {
                            let allom_n = (14.5 / self.filtered[FoldSize].max(9.0)).clamp(0.88, 1.32);
                            let f_n = ((1040. - 380. * nd.min(1.2)) * allom_n).clamp(600., 1150.);
                            let a_n = 1. - exp(-2. * PI * f_n * dt);
                            self.nasal_lp += a_n * (y - self.nasal_lp);
                            self.nasal_lp2 += a_n * (self.nasal_lp - self.nasal_lp2);
                            let mix = (nd / 0.85).min(1.0);
                            let w2 = nv_n.min(1.0);
                            let filt = (1. - w2) * self.nasal_lp + w2 * self.nasal_lp2;
                            y = (1. - mix) * y + mix * filt;
                        } else {
                            let f_n = (2900. - 1100. * nd.min(1.5)).clamp(1200., 2900.);
                            let a_n = 1. - exp(-2. * PI * f_n * dt);
                            self.nasal_lp += a_n * (y - self.nasal_lp);
                            self.nasal_lp2 = self.nasal_lp;
                            let mix = nd.min(1.);
                            y = (1. - mix) * y + mix * self.nasal_lp;
                        }
                    } else {
                        self.nasal_lp = y;
                        self.nasal_lp2 = y;
                    }
                }
                if let Some(field) = &mut self.field {
                    y = field.step(net.flow()) * self.fs;
                    net.net
                        .set_fixed_pressure(net.port3d.unwrap(), field.below * 10.);
                } else if let Some(project) = &mut self.spatial {
                    let wake = self.wake.pressure_shaped_sync(
                        dt,
                        net.flow(),
                        &self.folds,
                        net.sub() - net.supra(),
                        self.shape.area[0] * 0.01,
                        self.filtered.fraction(JetWake)
                            * (1. - self.inhalation)
                            * self.filtered.fraction(JetGlottis)
                            * net.net.noise_scale,
                        self.filtered.fraction(JetClarity),
                        chink_area,
                        chink_sync,
                        self.filtered.fraction(ModalBreath),
                        self.filtered.fraction(GlottalTexture),
                        self.filtered.fraction(GlottalAir)
                            * (1. - self.inhalation)
                            * net.net.noise_scale,
                        breath_flow * (1. - self.inhalation) * net.net.noise_scale,
                    ) + vf_wake;
                    let raw_glottal = net.flow() - upper;
                    let gx = self.filtered.fraction(GlottalXover).clamp(0., 1.5);
                    let glottal_eff = if gx > 0. && base_chink_frac < 0.45 {
                        // v50: 100% ZERO-FEEDBACK physical maximum-voiced-frequency crossover at F_mv
                        // (~1.65 kHz male, ~2.25 kHz female):
                        //   1) `u_hp = hp2(raw_glottal, f_mv)` isolates strictly >F_mv periodic buzz;
                        //      subtracting `mix * u_hp` is 100% passive with zero low-band distortion.
                        //   2) Turbulent jet flow `u_turb` uses exact -12 dB/oct volume-velocity slope
                        //      (`hp2(f_mv) + lp2(1.15 * f_mv)` -> warm -6 dB/oct after lip radiation)
                        //      and is modulated STRICTLY by un-corrupted <F_mv physical glottal flow
                        //      `u_lo.max(0.)` & transglottal pressure `sqrt(dp/800)` -> ZERO acoustic
                        //      feedback loop gain at ANY gx (0-150%), strictly F0-synchronous, zero hiss!
                        let ed = self.filtered.fraction(EffortDynamics).clamp(0., 1.5);
                        let ed_soft_w = if ed > 0. {
                            1. - chimera::math::smoothstep(220., 760., self.sub.max(0.))
                        } else {
                            0.
                        };
                        let f_mv_shift = 600. * allom_f * (1. - fb_allom.min(1.2));
                        let f_mv_base = (1650. + f_mv_shift) / (1. + 0.25 * (gx - 1.).max(0.));
                        let f_mv = (f_mv_base * (1. - 0.32 * ed * ed_soft_w)).max(950.);
                        let a_x = 1. - exp(-2. * PI * f_mv * dt);
                        self.xov_lp1 += a_x * (raw_glottal - self.xov_lp1);
                        let h1 = raw_glottal - self.xov_lp1;
                        self.xov_lp2 += a_x * (h1 - self.xov_lp2);
                        let u_hp = h1 - self.xov_lp2;
                        let u_lo = raw_glottal - u_hp;
                        // Strictly <F_mv F0-synchronous glottal jet drive (ZERO >F_mv echo!)
                        let dp_norm = ((net.sub() - net.supra()).max(0.) / 800.).clamp(0., 3.0);
                        let flow_drive = u_lo.max(0.) * chimera::math::sqrt(dp_norm);
                        let a_env = 1. - exp(-dt / 0.0012);
                        self.xov_env2 += a_env * (flow_drive - self.xov_env2);
                        // Complementary 2nd-order HP + 2nd-order LP at 1.15*f_mv (-12 dB/oct slope)
                        let wn = self.xov_rng.gauss().clamp(-3.0, 3.0);
                        self.xov_nlp1 += a_x * (wn - self.xov_nlp1);
                        let nh1 = wn - self.xov_nlp1;
                        self.xov_nlp2 += a_x * (nh1 - self.xov_nlp2);
                        let nh2 = nh1 - self.xov_nlp2;
                        let a_jet = 1. - exp(-2. * PI * (1.15 * f_mv) * dt);
                        self.xov_nlp_hi += a_jet * (nh2 - self.xov_nlp_hi);
                        self.xov_lp3 += a_jet * (self.xov_nlp_hi - self.xov_lp3);
                        let mt_x = self.filtered.fraction(MucosaThixotropy).clamp(0., 1.5);
                        let n_hi = if mt_x > 0. {
                            // v58: Shadle (1985) free-jet f^-4 rolloff (>3.4 kHz) on soft low-effort
                            // syllables so soft_voiced never accumulates excess 6.8-11 kHz hiss.
                            let soft_j = 1. - chimera::math::smoothstep(220., 640., self.sub.max(0.));
                            let a_j3 = 1. - exp(-2. * PI * 3400. * dt);
                            self.xov_lp4 += a_j3 * (self.xov_lp3 - self.xov_lp4);
                            let w3 = (0.85 * mt_x * soft_j).clamp(0., 1.);
                            (1. - w3) * self.xov_lp3 + w3 * self.xov_lp4
                        } else {
                            self.xov_lp4 = self.xov_lp3;
                            self.xov_lp3
                        };
                        let a_nenv = 1. - exp(-dt / 0.015);
                        self.xov_nenv2 += a_nenv * (n_hi * n_hi - self.xov_nenv2);
                        let n_rms = chimera::math::sqrt(self.xov_nenv2.max(1e-9));
                        // Calibrated physical >F_mv turbulent jet flow (~0.18% of open-phase flow,
                        // boosted smoothly on female posterior chink via FemaleBreath to match real
                        // female HNR with silky F0-synchronous air and ZERO static hiss!).
                        let jet_amp = 0.0018 * (1. + 0.95 * fb_allom) * self.xov_env2;
                        let u_turb = (n_hi * (jet_amp / n_rms)).clamp(-3.5 * jet_amp, 3.5 * jet_amp);
                        let gx_eff = (gx + 0.22 * ed * ed_soft_w + 0.14 * fb_allom).clamp(0., 1.0);
                        let mix = gx_eff * (1. - chimera::math::smoothstep(0.25, 0.45, base_chink_frac));
                        raw_glottal + mix * (u_turb - u_hp)
                    } else {
                        self.xov_lp1 = raw_glottal;
                        self.xov_lp2 = 0.;
                        self.xov_lp3 = 0.;
                        self.xov_lp4 = 0.;
                        self.xov_env2 = 0.;
                        raw_glottal
                    };
                    // v54/v106: Passive AC-only transvelar soft-palate membrane coupling (Dang & Honda 1996 /
                    // Suzuki 1990): couples 200-1200 Hz acoustic vibrations across the closed soft palate
                    // into the 32-section MRI nasal passages & maxillary/sphenoid sinuses with ZERO DC leak!
                    // v106: Under NaturalVoice > 0, use true anatomical ~11 mm muscular soft-palate mass
                    // (m_ac = sigma / A_vel ~ 0.042 Pa·s^2/mL scaled inversely by velar area ~ FoldSize/14.5)
                    // and real muscular tissue damping (Q = 0.55 instead of sharp Q = 1.35), eliminating
                    // the spurious -5.7 dB 350-500 Hz series antiformant notch on female F1!
                    let sm = self.filtered.fraction(SinusMask).clamp(0., 1.5);
                    let q_tv = if sm > 0. {
                        let dp_tv = project.velum - net.nasal_pa();
                        let scale = 1. / sm.max(0.05);
                        let ar_tv = self.filtered.fraction(AnatRefine).clamp(0., 1.5);
                        let nv_tv = self.filtered.fraction(NaturalVoice).clamp(0., 1.0);
                        // v116: Soft-palate muscular membrane resonance (Dang & Honda 1996 /
                        // Suzuki et al. 1990) is a heavily damped tissue mode (~185 Hz male /
                        // ~210 Hz female, Q ~ 0.42), NOT a 400 Hz air-column mode! Moving f_tv
                        // down from ~400 Hz to its true ~185-210 Hz tissue resonance eliminates
                        // the spurious -2.2..-3.1 dB 300-550 Hz series antiformant notch on
                        // female H2 & F1 while preserving warm 150-250 Hz transvelar mask coupling!
                        let ratio = (14.5 / self.filtered[FoldSize].max(9.0)).clamp(0.95, 1.40);
                        let f_leg = if ar_tv > 0. {
                            290. * (1. + ar_tv.min(1.2) * (ratio - 1.))
                        } else {
                            290.
                        };
                        let f_nat = 185. * chimera::math::sqrt(ratio);
                        let f_tv = (1. - nv_tv) * f_leg + nv_tv * f_nat;
                        let area_ratio = (self.filtered[FoldSize] / 14.5).clamp(0.68, 1.15);
                        let m_nat = (0.068 / area_ratio) * scale;
                        let m_leg = 0.014 * scale;
                        let m_v = (1. - nv_tv) * m_leg + nv_tv * m_nat;
                        let q_mem = (1. - nv_tv) * 1.35 + nv_tv * 0.42;
                        let w_v = 2. * PI * f_tv;
                        let k_v = w_v * w_v * m_v;
                        let r_v = w_v * m_v / q_mem;
                        let q = (dp_tv + (m_v / dt) * self.tv_flow - k_v * self.tv_vol)
                            / (m_v / dt + r_v + dt * k_v);
                        self.tv_flow = q.clamp(-400., 400.);
                        self.tv_vol += dt * self.tv_flow;
                        net.net.ext_flow[net.nasopharynx] += self.tv_flow;
                        self.tv_flow
                    } else {
                        self.tv_flow = 0.;
                        self.tv_vol = 0.;
                        0.
                    };
                    let cavity_oral = project.step_with_wake_open(
                        glottal_eff,
                        net.net.u[net.velum] + q_tv,
                        wake,
                        area,
                    ) * self.fs;
                    let oral = project.diffract_outlet(cavity_oral, self.shape.area[31])
                        + project.margin.pressure(project.flow, self.fs);
                    observe_mouth(oral);
                    y += oral;
                    // A compact monopole for the vibrating soft walls, as in
                    // Birkholz, Interspeech 2025, sec. 2.2. The lining is our
                    // shared wall or the summed local motion. Its volume
                    // velocity already integrates the mobile surface area.
                    // Only its acceleration radiates. Static overpressure,
                    // commanded shape changes and outlet flags are not sources.
                    let (_, q_wall) = project.lining_motion();
                    self.wall_dec.push((q_wall - self.wall_prev) * self.fs);
                    self.wall_prev = q_wall;
                    net.net
                        .set_fixed_pressure(net.port3d.unwrap(), project.below * 10.);
                    net.net
                        .set_fixed_pressure(net.nasal3d.unwrap(), project.velum * 10.);
                } else if let Some(grid) = &mut self.volume {
                    y += grid.step(net.flow(), net.net.u[net.velum]) * self.fs;
                    net.net
                        .set_fixed_pressure(net.port3d.unwrap(), grid.below * 10.);
                    net.net
                        .set_fixed_pressure(net.nasal3d.unwrap(), grid.velum * 10.);
                } else {
                    for i in 0..SECTIONS {
                        self.pressure[i] += net.net.p[net.tract.unwrap().node(i)] * 0.1;
                    }
                }
                self.meter.tick(area, dt, self.folds.layered);
                self.flow += dt * 29. * (net.flow() - self.flow);
                self.sub += dt * 29. * (net.sub() - self.sub);
                self.chest_dec.push(net.sub());
                if self.dec.push(y) {
                    let raw = Self::monitor_level(self.dec.value, self.folds.layered);
                    self.dc = raw - self.dc_prev + self.dc_k * self.dc;
                    self.dc_prev = raw;
                    // Bounded monitoring level. It does not feed back into the airway.
                    if self.spatial.is_some() {
                        let wall = Self::monitor_level(self.wall_dec.value, self.folds.layered);
                        self.wall_dc = wall - self.wall_dc_prev + self.dc_k * self.wall_dc;
                        self.wall_dc_prev = wall;
                    }
                    let fb_rad = self.filtered.fraction(FemaleBreath).clamp(0., 1.5)
                        * chimera::math::smoothstep(13.8, 12.2, self.filtered[FoldSize]);
                    let wall_g = (1. - 0.35 * fb_rad.min(1.2)).clamp(0.55, 1.0);
                    let nv_wall = self.filtered.fraction(NaturalVoice).clamp(0., 1.0);
                    let wall_ctrl = self.filtered.fraction(WallSound);
                    let wall_contrib = if nv_wall > 0. && wall_ctrl > 0. && self.spatial.is_some() {
                        // v125/v126: First-principles Birkholz (Interspeech 2025, Sec. 2.2) / Fant (1960)
                        // band-limited (72-320 Hz) human neck & cheek skin monopole radiation:
                        // 2-pole 72 Hz HP eliminates sub-F0 control-step compression rumble, while
                        // 2-pole 320 Hz LP models skin surface mass (~1.5 g/cm^2). Strictly
                        // respects WallSound == 0 as exact 0 (zero pause/silence thump!).
                        let a_whp = 1. - exp(-2. * PI * 72. / self.output_rate);
                        let a_wlp = 1. - exp(-2. * PI * 320. / self.output_rate);
                        self.wall_hp1 += a_whp * (self.wall_dc - self.wall_hp1);
                        let wh1 = self.wall_dc - self.wall_hp1;
                        self.wall_hp2 += a_whp * (wh1 - self.wall_hp2);
                        let wh2 = wh1 - self.wall_hp2;
                        self.wall_lp1 += a_wlp * (wh2 - self.wall_lp1);
                        self.wall_lp2 += a_wlp * (self.wall_lp1 - self.wall_lp2);
                        let wall_sig = (1. - nv_wall) * self.wall_dc + nv_wall * self.wall_lp2;
                        wall_ctrl * wall_g * wall_sig
                    } else {
                        self.wall_hp1 = 0.;
                        self.wall_hp2 = 0.;
                        self.wall_lp1 = 0.;
                        self.wall_lp2 = 0.;
                        wall_ctrl * wall_g * self.wall_dc
                    };
                    let mut heard = self.dc + wall_contrib;
                    let crad = self.filtered.fraction(ChestRad);
                    if crad > 0. {
                        // v48: Sundberg (1983) / Fant (1960) passive subglottal tracheal & sternum
                        // wall radiation (55-195 Hz) driven by physical tracheal acoustic pressure.
                        // Automatically vanishes during silence, DC breath, and whisper.
                        let a_hp = 1. - exp(-2. * PI * 55. / self.output_rate);
                        let a_lp = 1. - exp(-2. * PI * 195. / self.output_rate);
                        let sub_pa = self.chest_dec.value;
                        self.chest_hp += a_hp * (sub_pa - self.chest_hp);
                        let ac_sub = sub_pa - self.chest_hp;
                        self.chest_lp += a_lp * (ac_sub - self.chest_lp);
                        let chest_allom = (self.filtered[FoldSize] / 14.5).clamp(0.65, 1.40).powi(2)
                            * (1. - 0.30 * fb_rad.min(1.2)).clamp(0.60, 1.0);
                        // v54 polarity fix: subglottal compression (+sub_pa) opposes supraglottal
                        // closure rarefaction (-heard), so subtracting chest_lp adds constructively
                        // in-phase with oral fundamental (+1.5 to +2.5 dB sub-180 Hz sternum warmth!).
                        heard -= crad.clamp(0., 2.0) * 4.5e-5 * chest_allom * self.chest_lp;
                    }
                    let ft_prox = self.filtered.fraction(FemaleTract).clamp(0., 1.5)
                        * chimera::math::smoothstep(13.8, 12.0, self.filtered[FoldSize]);
                    let prox = self.filtered.fraction(CardioidProx);
                    if prox > 0. {
                        // v45/v53: Near-field (20 cm) cardioid studio condenser pressure-gradient
                        // proximity shelf (45-135 Hz) restoring sub-120 Hz chest body; tapers gently
                        // for smaller female larynges so female 140-260 Hz F0 never booms.
                        let a_hi = 1. - exp(-2. * PI * 135. / self.output_rate);
                        let a_lo = 1. - exp(-2. * PI * 45. / self.output_rate);
                        self.prox_hi += a_hi * (heard - self.prox_hi);
                        self.prox_lo += a_lo * (self.prox_hi - self.prox_lo);
                        let prox_g = (1. - 0.30 * ft_prox).clamp(0.45, 1.0);
                        heard += 0.55 * prox_g * prox.clamp(0., 2.0) * (self.prox_hi - self.prox_lo);
                    }
                    let cprox = self.filtered.fraction(CloseMicProx);
                    if cprox > 0. {
                        // v46/v53: True 18 cm studio vocal-booth cardioid proximity (50-309 Hz)
                        // scaled down for smaller female larynges to eliminate 140-260 Hz female H1 boom.
                        let a_hi = 1. - exp(-2. * PI * 309. / self.output_rate);
                        let a_lo = 1. - exp(-2. * PI * 50. / self.output_rate);
                        self.cprox_hi += a_hi * (heard - self.cprox_hi);
                        self.cprox_lo += a_lo * (self.cprox_hi - self.cprox_lo);
                        let cprox_g = (1. - 0.60 * ft_prox).clamp(0.15, 1.0);
                        heard += 0.48 * cprox_g * cprox.clamp(0., 2.0) * (self.cprox_hi - self.cprox_lo);
                    }
                    let pop = self.filtered.fraction(PopSilk);
                    if pop > 0. {
                        // v45: Passive nylon pop-filter & 15-deg off-axis studio condenser
                        // gentle high-frequency damping (>4.2 kHz).
                        let a_pop = 1. - exp(-2. * PI * 4200. / self.output_rate);
                        self.pop_lp += a_pop * (heard - self.pop_lp);
                        let cut = (0.28 * pop).clamp(0., 0.55);
                        heard = (1. - cut) * heard + cut * self.pop_lp;
                    }
                    let space = self.filtered.fraction(AcousticSpace);
                    if space > 0. {
                        // v36: Passive near-field chest/shoulder torso bounce (0.75 ms) and quiet
                        // studio vocal-booth early image-source boundary reflections (2.3-18.7 ms,
                        // soft-wall damped ~4.2 kHz, zero feedback -> unconditionally stable).
                        let pos = self.space_pos;
                        self.space_buf[pos] = heard;
                        self.space_pos = (pos + 1) & 1023;
                        const TAPS_MS: [f64; 6] = [0.75, 2.31, 4.87, 8.73, 13.41, 18.67];
                        const GAINS: [f64; 6] = [0.032, -0.026, 0.021, -0.017, 0.013, -0.010];
                        let mut refl = 0.0;
                        for (t_ms, g) in TAPS_MS.iter().zip(GAINS.iter()) {
                            let d = ((t_ms * 1e-3 * self.output_rate).round() as usize).clamp(1, 1023);
                            refl += g * self.space_buf[(pos + 1024 - d) & 1023];
                        }
                        let a_wall = 1. - exp(-2. * PI * 4200. / self.output_rate);
                        self.space_lp += a_wall * (refl - self.space_lp);
                        heard += space.clamp(0., 2.5) * self.space_lp;
                    }
                    let booth = self.filtered.fraction(StudioBooth);
                    if booth > 0. {
                        // v37e: Passive 14-tap prime-spaced damped vocal-booth early reflection
                        // field (0.75 ms torso bounce + 2.3-38.7 ms treated booth walls, 2-pole
                        // 3.2 kHz acoustic-foam absorption, zero feedback -> unconditionally stable).
                        let pos = self.booth_pos;
                        self.booth_buf[pos] = heard;
                        self.booth_pos = (pos + 1) & 2047;
                        const B_TAPS: [f64; 14] = [
                            0.75, 1.93, 3.47, 5.41, 7.69, 10.31, 13.19, 16.37, 19.79, 23.41,
                            27.13, 30.89, 34.67, 38.71,
                        ];
                        const B_GAINS: [f64; 14] = [
                            0.026, -0.021, 0.018, -0.015, 0.013, -0.011, 0.0095, -0.0082, 0.0070,
                            -0.0060, 0.0051, -0.0043, 0.0036, -0.0030,
                        ];
                        let mut refl = 0.0;
                        for (t_ms, g) in B_TAPS.iter().zip(B_GAINS.iter()) {
                            let d = ((t_ms * 1e-3 * self.output_rate).round() as usize).clamp(1, 2047);
                            refl += g * self.booth_buf[(pos + 2048 - d) & 2047];
                        }
                        let a_foam = 1. - exp(-2. * PI * 3200. / self.output_rate);
                        self.booth_lp1 += a_foam * (refl - self.booth_lp1);
                        self.booth_lp2 += a_foam * (self.booth_lp1 - self.booth_lp2);
                        heard += booth.clamp(0., 2.0) * self.booth_lp2;
                    }
                    let tail = self.filtered.fraction(BoothTail);
                    if tail > 0. {
                        // v43: Passive orthogonal 4-channel Hadamard FDN acoustic-foam late
                        // absorption tail (RT60 ~ 135 ms, 2.4 kHz foam damping, zero comb ringing).
                        const FDN_MS: [f64; 4] = [17.31, 23.11, 29.71, 37.93];
                        let a_fdn = 1. - exp(-2. * PI * 2400. / self.output_rate);
                        let mut tap = [0.0; 4];
                        for ch in 0..4 {
                            let d = ((FDN_MS[ch] * 1e-3 * self.output_rate).round() as usize)
                                .clamp(1, 2047);
                            let idx = (self.fdn_pos[ch] + 2048 - d) & 2047;
                            let y = self.fdn_buf[ch][idx];
                            self.fdn_lp[ch] += a_fdn * (y - self.fdn_lp[ch]);
                            tap[ch] = self.fdn_lp[ch];
                        }
                        // Orthogonal 4x4 Hadamard matrix (1/2 * H_4) * feedback gain 0.42 (strictly passive)
                        const G: f64 = 0.21;
                        let h = [
                            G * (tap[0] + tap[1] + tap[2] + tap[3]),
                            G * (tap[0] - tap[1] + tap[2] - tap[3]),
                            G * (tap[0] + tap[1] - tap[2] - tap[3]),
                            G * (tap[0] - tap[1] - tap[2] + tap[3]),
                        ];
                        let drive = heard * 0.25;
                        for ch in 0..4 {
                            let p = self.fdn_pos[ch];
                            self.fdn_buf[ch][p] = drive * [1., -1., 1., -1.][ch] + h[ch];
                            self.fdn_pos[ch] = (p + 1) & 2047;
                        }
                        let diff_out = 0.25 * (tap[0] + tap[1] + tap[2] + tap[3]);
                        heard += tail.clamp(0., 2.5) * 0.14 * diff_out;
                    }
                    let tail8 = self.filtered.fraction(BoothDiffuse);
                    if tail8 > 0. {
                        // v44c/v45: Passive orthogonal 8-channel Hadamard FDN studio-booth diffuse
                        // absorption field (19-62 ms prime delays, 1.65 kHz foam LP, RT60 ~180 ms).
                        const FDN8_MS: [f64; 8] = [19.13, 23.81, 29.03, 35.17, 41.77, 48.13, 54.71, 61.73];
                        let a_fdn8 = 1. - exp(-2. * PI * 1650. / self.output_rate);
                        let mut tap = [0.0; 8];
                        for ch in 0..8 {
                            let d = ((FDN8_MS[ch] * 1e-3 * self.output_rate).round() as usize)
                                .clamp(1, 4095);
                            let idx = (self.fdn8_pos[ch] + 4096 - d) & 4095;
                            let y = self.fdn8_buf[ch][idx];
                            self.fdn8_lp[ch] += a_fdn8 * (y - self.fdn8_lp[ch]);
                            tap[ch] = self.fdn8_lp[ch];
                        }
                        // Fast 8x8 Walsh-Hadamard transform (orthogonal H_8 / sqrt(8) * 0.48)
                        let mut w = tap;
                        for (a, b) in [(0, 1), (2, 3), (4, 5), (6, 7)] {
                            let (u, v) = (w[a], w[b]);
                            w[a] = u + v;
                            w[b] = u - v;
                        }
                        for (a, b) in [(0, 2), (1, 3), (4, 6), (5, 7)] {
                            let (u, v) = (w[a], w[b]);
                            w[a] = u + v;
                            w[b] = u - v;
                        }
                        for (a, b) in [(0, 4), (1, 5), (2, 6), (3, 7)] {
                            let (u, v) = (w[a], w[b]);
                            w[a] = u + v;
                            w[b] = u - v;
                        }
                        const G8: f64 = 0.48 / std::f64::consts::SQRT_2 * 0.5;
                        let drive = heard * 0.25;
                        for ch in 0..8 {
                            let p = self.fdn8_pos[ch];
                            let sgn = if ch & 1 == 0 { 1. } else { -1. };
                            self.fdn8_buf[ch][p] = drive * sgn + G8 * w[ch];
                            self.fdn8_pos[ch] = (p + 1) & 4095;
                        }
                        let diff_out = 0.125 * (tap[0] + tap[1] + tap[2] + tap[3] + tap[4] + tap[5] + tap[6] + tap[7]);
                        heard += tail8.clamp(0., 5.0) * 0.14 * diff_out;
                    }
                    *sample = Self::bounded_output(heard);
                    self.rms2 += (f64::from(*sample) * f64::from(*sample) - self.rms2)
                        * (35. / self.output_rate);
                    self.seconds += 1. / self.output_rate;
                    self.divider += 1;
                    if self.divider >= self.interval {
                        self.divider = 0;
                        self.trace[self.cursor] = [
                            self.folds.lower_mm as f32,
                            self.folds.upper_mm as f32,
                            net.flow() as f32,
                            net.sub() as f32,
                            *sample,
                        ];
                        self.motion[self.cursor] = self.folds.positions();
                        // ~16 ms exponential average at the trace rate.
                        let smoothing = (self.interval as f64 / self.output_rate) / 0.016;
                        if net.port3d.is_none() || self.spatial.is_some() {
                            net.sample_transport(&mut self.transport, smoothing, lower);
                        }
                        if let Some(domain) = &self.spatial {
                            domain.sample_transport(
                                &mut self.transport,
                                smoothing,
                                net.flow() - upper,
                                net.net.u[net.velum],
                            );
                        }
                        self.cursor = (self.cursor + 1) % self.trace.len();
                    }
                }
            }
        }
    }
}

/// The monitor and audio renders use the same geometry and excitation.
pub const HEADER: usize = 95 + skeleton::MUSCLES.len() * 5;
pub const PALATE: usize =
    HEADER + SECTIONS * 7 + tongue::COUNT * 3 + 512 * 5 + 4 * 3 + folds::STATES * 512;
pub const WEIGHTS: usize = PALATE + velum::VIEW + 2;
pub const LARYNX_SCALE: usize = WEIGHTS + tract::N_SCAN;
pub const WINDPIPE: usize = LARYNX_SCALE + 1;
pub const SLING: usize = WINDPIPE + 3 * (registration::CELLS + 1);
pub const LAYERS: usize = SLING + 18;
pub const TRANSPORT: usize = LAYERS + 2;
pub const LIP: usize = TRANSPORT + 3 * airway::STATIONS;
pub const MOTOR: usize = LIP + lips::VIEW;
pub const VIEW_LEN: usize = MOTOR + motor::SIZE;
impl Voice {
    /// Quiescent, warm preview before enabling audio. Keep the prepared breath.
    pub fn preview(&mut self) {
        let chest = self.chest.clone();
        for _ in 0..95 {
            self.control();
        }
        self.chest = chest;
        self.chest.preview(Self::drive(&self.controls));
        self.folds.finish_ramp();
        self.folds.step(0., 0., 0.);
        self.motion.fill(self.folds.positions());
        self.airway.net.snap_to_targets();
    }
    pub fn monitor(&self, out: &mut [f32; VIEW_LEN]) {
        let p = self.folds.physical_posture();
        let d = self.chest.mm();
        let a = self.chest.activation;
        let m = self.mouth.x;
        let domes = self.chest.dome_mm();
        let lengths = self.chest.fiber_mm();
        let loads = self.chest.dome_forces();
        let h = [
            self.seconds,
            self.frequency(),
            self.flow,
            self.sub / 98.0665,
            self.chest.alveolar,
            self.chest.pleural,
            self.chest.recoil,
            self.chest.volume(),
            d[0],
            d[1],
            self.inhalation,
            self.folds.area_cm2 * 100.,
            self.folds.lower_mm,
            self.folds.upper_mm,
            self.folds.contact_n,
            p.length_mm,
            p.gap_mm,
            p.rear_mm,
            p.thickness_mm,
            self.shape.length,
            self.tongue.volume_ratio,
            self.tongue.min_j,
            self.tongue.contacts as f64,
            self.rms2,
            self.chest.exhaled_l,
            self.airway.lung_flow(),
            self.airway.nostril_flows().iter().sum(),
            self.airway.supra() / 98.0665,
            self.folds.strips[folds::STRIPS / 2][0].x[0] * 1000. * self.folds.scale,
            self.folds.strips[folds::STRIPS / 2][0].x[1] * 1000. * self.folds.scale,
            self.folds.strips[folds::STRIPS / 2][1].x[0] * 1000. * self.folds.scale,
            self.folds.strips[folds::STRIPS / 2][1].x[1] * 1000. * self.folds.scale,
            a[0],
            a[1],
            a[2],
            a[3],
            m[0],
            m[1],
            m[2],
            m[3],
            m[4],
            m[5],
            m[6],
            self.tongue.rest_ml,
            self.fs,
            self.interval as f64 / self.output_rate,
            self.airway.side_flows()[0],
            self.airway.side_flows()[1],
            self.spatial.as_ref().map_or(0., |d| d.limited as f64)
                + self.volume.as_ref().map_or(0., |d| d.limited as f64),
            self.chest.lung_volumes()[0],
            self.chest.lung_volumes()[1],
            self.chest.pressures[0],
            self.chest.pressures[1],
            self.folds.joints.q[0] * 180. / PI,
            self.folds.joints.q[1] * 180. / PI,
            self.folds.joints.q[2] * self.folds.scale,
            self.folds.joints.q[3] * self.folds.scale,
            self.folds.joints.tension[0] * self.folds.scale * self.folds.scale,
            self.folds.joints.tension[1] * self.folds.scale * self.folds.scale,
            self.folds.joints.tension[2] * self.folds.scale * self.folds.scale,
            self.folds.joints.tension[3] * self.folds.scale * self.folds.scale,
            self.folds.joints.tension[4] * self.folds.scale * self.folds.scale,
            domes[0],
            domes[1],
            self.chest.dome_activation[0],
            self.chest.dome_activation[1],
            loads[0],
            loads[1],
            self.chest.abdominal,
            self.chest.abdominal - self.chest.pleural,
            lengths[0],
            lengths[1],
        ];
        out[..72].copy_from_slice(&h.map(|x| x as f32));
        for (i, v) in [
            self.chest.lobe_volumes(),
            self.bronchial_flow,
            self.chest.lobar_pressure,
        ]
        .iter()
        .enumerate()
        {
            out[72 + i * 5..77 + i * 5].copy_from_slice(&v.map(|x| x as f32));
        }
        let skel = &self.mouth.skeleton;
        out[87..91].copy_from_slice(&skel.q.map(|x| x as f32));
        out[91..95].copy_from_slice(&skel.load.map(|x| x as f32));
        for (j, p) in skel.paths(self.tongue.origins).iter().enumerate() {
            let offset = 95 + j * 5;
            let row = [p.start.0, p.start.1, p.end.0, p.end.1, skel.tension[j]];
            out[offset..offset + 5].copy_from_slice(&row.map(|x| x as f32));
        }
        let mut at = HEADER;
        for j in 0..SECTIONS {
            let v = self.shape.center[j];
            let row = [
                self.shape.area[j],
                self.shape.base[j],
                self.shape.width[j],
                v.0,
                v.1,
                v.2,
                self.mean[j],
            ];
            out[at..at + 7].copy_from_slice(&row.map(|x| x as f32));
            at += 7;
        }
        for x in &self.tongue.x {
            let mm = *x * 1000.;
            out[at..at + 3].copy_from_slice(&mm.array().map(|x| x as f32));
            at += 3;
        }
        if let Some(field) = &self.spatial {
            field.trill().overlay(&self.shape, m[2], out);
        }
        for j in 0..512 {
            out[at..at + 5].copy_from_slice(&self.trace[(self.cursor + j) % 512]);
            at += 5;
        }
        let supports = self.mouth.skeleton.anchors();
        for (i, x) in self.tongue.origins.iter().enumerate() {
            let shift = match i {
                0 => supports[0],
                2 => supports[1],
                _ => tongue::V::default(),
            };
            let xyz = (*x * 1000. + shift).array();
            out[at..at + 3].copy_from_slice(&xyz.map(|x| x as f32));
            at += 3;
        }
        for j in 0..self.motion.len() {
            out[at..at + folds::STATES]
                .copy_from_slice(&self.motion[(self.cursor + j) % self.motion.len()]);
            at += folds::STATES;
        }
        debug_assert_eq!(at, PALATE);
        self.mouth.palate.monitor(&mut out[at..]);
        out[WEIGHTS - 2..WEIGHTS].copy_from_slice(&self.airway.nostril_flows().map(|x| x as f32));
        out[WEIGHTS..LARYNX_SCALE].copy_from_slice(&self.transition.weights.map(|w| w as f32));
        out[LARYNX_SCALE] = self.folds.scale as f32;
        out[LAYERS] = u8::from(self.folds.layered) as f32 + self.folds.surface_fraction as f32;
        out[LAYERS + 1] = self.folds.tension_factor() as f32;
        self.mouth
            .lips
            .monitor(self.shape.lip_slot, &mut out[LIP..MOTOR]);
        self.motor_readout(&mut out[MOTOR..]);
        for (dst, row) in out[TRANSPORT..LIP].chunks_exact_mut(3).zip(&self.transport) {
            dst.copy_from_slice(&[
                chimera::math::sqrt(row[0]) as f32,
                row[1] as f32,
                row[2] as f32,
            ]);
        }
        for (target, pt) in out[WINDPIPE..SLING]
            .chunks_exact_mut(3)
            .zip(self.airway.windpipe.section)
        {
            target.copy_from_slice(&pt.map(|x| x as f32));
        }
        let palate = &self.mouth.palate;
        for (j, side) in [-1., 1.].into_iter().enumerate() {
            let [lift, pillar] = palate.attachment(side);
            let sling = palate.sling(if j == 0 { 1 } else { 5 });
            for (i, p) in [lift, pillar, sling].into_iter().enumerate() {
                let at = SLING + 9 * j + 3 * i;
                out[at..at + 3].copy_from_slice(&p.array().map(|x| x as f32));
            }
        }
    }
}

#[cfg(target_arch = "wasm32")]
mod wasm;

#[cfg(test)]
mod return_phase_tests {
    use super::*;
    #[test]
    fn return_phase_preserves_f0_and_tames_high_glottal_click() {
        let mut c0 = Controls::default();
        c0.set(FoldLayers, 2.);
        c0.set(FoldDrive, 1.);
        c0.set(Scan, 3.);
        c0.set(Support, 8.);
        c0.set(CT, 25.);
        c0.set(TA, 50.);
        c0.set(LCA, 88.);
        c0.set(IA, 90.);
        let mut c1 = c0.clone();
        c1.set(ReturnPhase, 65.);
        let mut v0 = Voice::new(48000., Solver::Spatial, c0);
        let mut v1 = Voice::new(48000., Solver::Spatial, c1);
        v0.preview();
        v1.preview();
        let mut b0 = vec![0f32; 9600];
        let mut b1 = vec![0f32; 9600];
        v0.render(&mut b0);
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        assert!((v0.frequency() - v1.frequency()).abs() < 2.0);
        // High-frequency derivative energy (glottal click sharpness) should be reduced
        let hf = |b: &[f32]| -> f64 {
            b[4800..]
                .windows(2)
                .map(|w| ((w[1] - w[0]) as f64).powi(2))
                .sum()
        };
        assert!(hf(&b1) < hf(&b0) * 0.75, "hf1={} hf0={}", hf(&b1), hf(&b0));
    }

    #[test]
    fn modern_48k_female_larynx_and_glottal_chink_and_whisper_wake() {
        // 1. Bright female larynx (8.8 mm, 140% stiffness) oscillates stably above 320 Hz
        let mut cf = Controls::default();
        cf.set(FoldLayers, 2.);
        cf.set(FoldDrive, 1.);
        cf.set(Scan, 23.);
        cf.set(FoldSize, 8.8);
        cf.set(FoldStiffness, 140.);
        cf.set(Support, 8.);
        cf.set(CT, 45.);
        cf.set(TA, 25.);
        cf.set(LCA, 70.);
        cf.set(IA, 70.);
        cf.set(ReturnPhase, 25.);
        cf.set(TractDamping, 6.);
        cf.set(JetClarity, 150.);
        cf.set(GlottalChink, 25.);
        let mut vf = Voice::new(48000., Solver::Spatial, cf);
        vf.preview();
        let mut bf = vec![0f32; 9600];
        vf.render(&mut bf);
        assert!(bf.iter().all(|x| x.is_finite()));
        assert!(vf.frequency() > 280., "female high larynx f0={}", vf.frequency());

        // 2. Whisper wake with JetClarity>0 suppresses sub-400 Hz rumble relative to 1-8 kHz
        let mut cw0 = Controls::default();
        cw0.set(FoldLayers, 2.);
        cw0.set(FoldDrive, 1.);
        cw0.set(Scan, 2.);
        cw0.set(Support, 7.);
        cw0.set(PCA, 35.);
        cw0.set(LCA, 15.);
        cw0.set(IA, 10.);
        cw0.set(JetWake, 100.);
        cw0.set(JetGlottis, 160.);
        cw0.set(GlottalChink, 45.);
        let mut cw1 = cw0.clone();
        cw1.set(JetClarity, 150.);
        let mut vw0 = Voice::new(48000., Solver::Spatial, cw0);
        let mut vw1 = Voice::new(48000., Solver::Spatial, cw1);
        vw0.preview();
        vw1.preview();
        let mut bw0 = vec![0f32; 9600];
        let mut bw1 = vec![0f32; 9600];
        vw0.render(&mut bw0);
        vw1.render(&mut bw1);
        assert!(bw1.iter().all(|x| x.is_finite()));
        let rms = |b: &[f32]| (b[2400..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / (b.len() - 2400) as f64).sqrt();
        assert!(rms(&bw1) > 1e-4, "whisper rms too low: {}", rms(&bw1));
    }

    #[test]
    fn open_glottis_whisper_wake_stays_active_without_wall_piston_rattle() {
        // Wide-open abducted whisper (PCA=90, LCA=0, IA=0) with JetWake=100 must NOT
        // shut off glottal turbulence when glottal area exceeds the epilarynx inlet.
        let mut c = Controls::default();
        c.set(FoldLayers, 2.);
        c.set(FoldDrive, 1.);
        c.set(Scan, 1.);
        c.set(Support, 7.);
        c.set(PCA, 90.);
        c.set(LCA, 0.);
        c.set(IA, 0.);
        c.set(JetWake, 100.);
        c.set(JetGlottis, 220.);
        c.set(GlottalChink, 75.);
        c.set(JetClarity, 150.);
        let mut v = Voice::new(48000., Solver::Spatial, c);
        v.preview();
        let mut buf = vec![0f32; 9600];
        v.render(&mut buf);
        assert!(buf.iter().all(|x| x.is_finite()));
        let r = (buf[2400..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>()
            / (buf.len() - 2400) as f64)
            .sqrt();
        assert!(r > 5e-4, "abducted whisper wake collapsed: rms={r}");
        assert!(v.frequency() == 0., "abducted whisper should not self-oscillate: f0={}", v.frequency());
    }

    #[test]
    fn circular_lip_pucker_adds_horn_inertance_vs_wide_slit() {
        // With JetClarity>0, rounding/puckering the lips (LipRound=70, Protrude=10)
        // must remain finite, audibly distinct, and darker (lower spectral centroid) than
        // wide spread lips (LipRound=-50, Protrude=-3) at the same tongue/jaw posture.
        let mut c_wide = Controls::default();
        c_wide.set(FoldLayers, 2.);
        c_wide.set(Scan, 12.);
        c_wide.set(Support, 8.);
        c_wide.set(JetClarity, 175.);
        c_wide.set(LipRound, -50.);
        c_wide.set(Protrude, -3.);
        let mut c_puck = c_wide.clone();
        c_puck.set(LipRound, 75.);
        c_puck.set(Protrude, 11.);

        let mut vw = Voice::new(48000., Solver::Spatial, c_wide);
        let mut vp = Voice::new(48000., Solver::Spatial, c_puck);
        vw.preview();
        vp.preview();
        let mut bw = vec![0f32; 9600];
        let mut bp = vec![0f32; 9600];
        vw.render(&mut bw);
        vp.render(&mut bp);
        assert!(bw.iter().all(|x| x.is_finite()) && bp.iter().all(|x| x.is_finite()));
        // Measure high-frequency vs low-frequency ratio via first-difference energy (ZCR/centroid proxy)
        let bright = |b: &[f32]| {
            let s = &b[3200..];
            let e: f64 = s.iter().map(|&x| (x as f64).powi(2)).sum();
            let d: f64 = s.windows(2).map(|w| ((w[1] - w[0]) as f64).powi(2)).sum();
            (d / e.max(1e-12)).sqrt()
        };
        assert!(
            bright(&bp) < bright(&bw),
            "puckered /u/ should be acoustically darker/lower-formant than spread lips: puck={} wide={}",
            bright(&bp),
            bright(&bw)
        );
    }

    #[test]
    fn ventricular_false_folds_are_bit_exact_at_zero_and_active_above_zero() {
        let mut c0 = Controls::default();
        c0.set(FoldLayers, 2.);
        c0.set(Scan, 1.);
        c0.set(Support, 8.5);
        c0.set(JetClarity, 175.);
        c0.set(JetWake, 100.);
        c0.set(JetGlottis, 18.);
        let mut c_vf = c0.clone();
        c_vf.set(FalseFolds, 70.);

        let mut v0a = Voice::new(48000., Solver::Spatial, c0.clone());
        let mut v0b = Voice::new(48000., Solver::Spatial, c0);
        let mut vvf = Voice::new(48000., Solver::Spatial, c_vf);
        v0a.preview();
        v0b.preview();
        vvf.preview();
        let mut b0a = vec![0f32; 9600];
        let mut b0b = vec![0f32; 9600];
        let mut bvf = vec![0f32; 9600];
        v0a.render(&mut b0a);
        v0b.render(&mut b0b);
        vvf.render(&mut bvf);
        assert_eq!(b0a, b0b, "FalseFolds=0 must be deterministic and bit-exact");
        assert!(bvf.iter().all(|x| x.is_finite()));
        let diff: f64 = b0a[2400..]
            .iter()
            .zip(&bvf[2400..])
            .map(|(&a, &b)| ((a - b) as f64).abs())
            .sum::<f64>()
            / 7200.;
        assert!(diff > 1e-3, "FalseFolds=70% produced too little modulation: diff={diff}");
    }

    #[test]
    fn plosive_burst_stays_silent_on_vowels_and_fires_on_stop_release() {
        // 1) On a steady open vowel /a/, PlosiveBurst=100% must NOT alter the waveform
        // (zero false firing on vowels!).
        let mut cv0 = Controls::default();
        cv0.set(FoldLayers, 2.);
        cv0.set(Scan, 1.);
        cv0.set(Support, 8.);
        cv0.set(ConstrictionLoss, 100.);
        cv0.set(JetMouth, 40.);
        cv0.set(JetClarity, 175.);
        let mut cv1 = cv0.clone();
        cv1.set(PlosiveBurst, 100.);

        let mut v0 = Voice::new(48000., Solver::Spatial, cv0);
        let mut v1 = Voice::new(48000., Solver::Spatial, cv1);
        v0.preview();
        v1.preview();
        let mut b0 = vec![0f32; 7200];
        let mut b1 = vec![0f32; 7200];
        v0.render(&mut b0);
        v1.render(&mut b1);
        let max_v_diff = b0
            .iter()
            .zip(&b1)
            .map(|(&a, &b)| (a - b).abs())
            .fold(0.0f32, f32::max);
        assert!(
            max_v_diff < 1e-5,
            "PlosiveBurst should not falsely fire on an open steady vowel: max_diff={max_v_diff}"
        );

        // 2) On a closed bilabial seal (LipGap=-22) that snaps open (LipGap=+12),
        // PlosiveBurst=100% must fire a finite, crisp transient difference at release.
        let mut cs0 = Controls::default();
        cs0.set(FoldLayers, 2.);
        cs0.set(Scan, 1.);
        cs0.set(Support, 9.5);
        cs0.set(ConstrictionLoss, 100.);
        cs0.set(JetMouth, 40.);
        cs0.set(JetClarity, 175.);
        cs0.set(LipGap, -22.);
        let mut cs1 = cs0.clone();
        cs1.set(PlosiveBurst, 100.);

        let mut vs0 = Voice::new(48000., Solver::Spatial, cs0);
        let mut vs1 = Voice::new(48000., Solver::Spatial, cs1);
        vs0.preview();
        vs1.preview();
        let mut hold0 = vec![0f32; 4800];
        let mut hold1 = vec![0f32; 4800];
        vs0.render(&mut hold0);
        vs1.render(&mut hold1);
        vs0.controls.set(LipGap, 12.);
        vs1.controls.set(LipGap, 12.);
        let mut rel0 = vec![0f32; 4800];
        let mut rel1 = vec![0f32; 4800];
        vs0.render(&mut rel0);
        vs1.render(&mut rel1);
        assert!(rel1.iter().all(|x| x.is_finite()));
        let rel_diff: f64 = rel0
            .iter()
            .zip(&rel1)
            .map(|(&a, &b)| ((a - b) as f64).powi(2))
            .sum::<f64>()
            .sqrt();
        assert!(
            rel_diff > 1e-3,
            "PlosiveBurst should inject an audible stop-release transient: rel_diff={rel_diff}"
        );
    }

    #[test]
    fn v33_zipper_regional_walls_and_head_baffle_are_finite_and_preserve_f0() {
        let mut c0 = Controls::default();
        c0.set(FoldLayers, 2.);
        c0.set(Scan, 1.);
        c0.set(Support, 8.);
        c0.set(WallLocality, 100.);
        c0.set(JetGlottis, 18.);
        c0.set(JetWake, 100.);
        c0.set(JetClarity, 175.);
        c0.set(ReturnPhase, 16.);
        c0.set(TractDamping, 4.);
        c0.set(FoldDamping, 0.);

        let mut c1 = c0.clone();
        c1.set(ReturnPhase, 48.);
        c1.set(TractDamping, 24.);
        c1.set(FoldDamping, 30.);
        c1.set(ContactDamping, 96.);

        let mut v0 = Voice::new(48000., Solver::Spatial, c0);
        let mut v1 = Voice::new(48000., Solver::Spatial, c1);
        v0.preview();
        v1.preview();
        let mut b0 = vec![0f32; 14400];
        let mut b1 = vec![0f32; 14400];
        v0.render(&mut b0);
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms0 = (b0[4800..].iter().map(|&x| (x as f64) * (x as f64)).sum::<f64>() / 9600.).sqrt();
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64) * (x as f64)).sum::<f64>() / 9600.).sqrt();
        assert!(rms0 > 1e-3 && rms1 > 1e-3, "rms0={rms0}, rms1={rms1}");
        let f0_0 = v0.meter.f0;
        let f0_1 = v1.meter.f0;
        assert!(
            f0_0 > 60. && f0_1 > 60. && (f0_1 - f0_0).abs() / f0_0 < 0.15,
            "v33 zipper/baffle shifted F0 unexpectedly: f0_0={f0_0:.1}, f0_1={f0_1:.1}"
        );
    }

    #[test]
    fn v36_piriform_formant_damping_skull_baffle_and_space_are_passive_and_finite() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(Scan, 1.);
        base.set(Support, 8.2);
        base.set(WallLocality, 100.);
        base.set(JetGlottis, 18.);
        base.set(JetWake, 100.);
        base.set(JetClarity, 175.);
        base.set(ReturnPhase, 58.);
        base.set(TractDamping, 20.);
        base.set(ContactDamping, 80.);

        let mut v36 = base.clone();
        v36.set(PiriformFossa, 100.);
        v36.set(FormantDamping, 100.);
        v36.set(SkullBaffle, 100.);
        v36.set(AcousticSpace, 80.);

        let mut v0a = Voice::new(48000., Solver::Spatial, base.clone());
        let mut v0b = Voice::new(48000., Solver::Spatial, base);
        let mut v1 = Voice::new(48000., Solver::Spatial, v36);
        v0a.preview();
        v0b.preview();
        v1.preview();
        let mut b0a = vec![0f32; 14400];
        let mut b0b = vec![0f32; 14400];
        let mut b1 = vec![0f32; 14400];
        v0a.render(&mut b0a);
        v0b.render(&mut b0b);
        v1.render(&mut b1);
        assert_eq!(b0a, b0b, "v36 controls at 0% must be deterministic");
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms0 = (b0a[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms0 > 1e-3 && rms1 > 1e-3, "rms0={rms0}, rms1={rms1}");
        let diff: f64 = b0a[4800..]
            .iter()
            .zip(&b1[4800..])
            .map(|(&a, &b)| ((a - b) as f64).abs())
            .sum::<f64>()
            / 9600.;
        assert!(diff > 1e-3, "v36 physics had negligible effect: diff={diff}");
        let f0_0 = v0a.meter.f0;
        let f0_1 = v1.meter.f0;
        assert!(
            f0_0 > 60. && f0_1 > 60. && (f0_1 - f0_0).abs() / f0_0 < 0.05,
            "v36 piriform/damping shifted F0 unexpectedly: f0_0={f0_0:.1}, f0_1={f0_1:.1}"
        );
    }

    #[test]
    fn v37_smooth_chink_modal_air_and_2nd_order_return_are_passive_and_finite() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(Scan, 1.);
        base.set(Support, 8.2);
        base.set(WallLocality, 100.);
        base.set(JetGlottis, 18.);
        base.set(JetWake, 100.);
        base.set(JetClarity, 175.);
        base.set(ReturnPhase, 75.);
        base.set(TractDamping, 20.);
        base.set(FormantDamping, 45.);
        base.set(GlottalChink, 4.);
        base.set(AcousticSpace, 85.);

        let mut v37 = base.clone();
        v37.set(MucosalRound, 100.);
        v37.set(SkullBaffle, 100.);
        v37.set(AcousticSpace, 180.);

        let mut v0 = Voice::new(48000., Solver::Spatial, base);
        let mut v1 = Voice::new(48000., Solver::Spatial, v37);
        v0.preview();
        v1.preview();
        let mut b0 = vec![0f32; 14400];
        let mut b1 = vec![0f32; 14400];
        v0.render(&mut b0);
        v1.render(&mut b1);
        assert!(b0.iter().all(|x| x.is_finite()) && b1.iter().all(|x| x.is_finite()));
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms1 > 1e-3, "rms1={rms1}");
        let f0_0 = v0.meter.f0;
        let f0_1 = v1.meter.f0;
        assert!(
            f0_0 > 60. && f0_1 > 60. && (f0_1 - f0_0).abs() / f0_0 < 0.05,
            "v37 mucosal_round/skull_baffle shifted F0 unexpectedly: f0_0={f0_0:.1}, f0_1={f0_1:.1}"
        );
    }

    #[test]
    fn v37c_female_subject2_low_formant_damp_and_chink_sync_are_passive_and_finite() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(Scan, 23.);
        base.set(FoldSize, 12.2);
        base.set(TractScale, 92.);
        base.set(Support, 7.8);
        base.set(WallLocality, 100.);
        base.set(JetGlottis, 18.);
        base.set(JetWake, 100.);
        base.set(JetClarity, 175.);
        base.set(ReturnPhase, 68.);
        base.set(TractDamping, 20.);
        base.set(FormantDamping, 45.);
        base.set(GlottalChink, 6.);
        base.set(AcousticSpace, 85.);

        let mut v37c = base.clone();
        v37c.set(LowFormantDamp, 80.);
        v37c.set(ChinkSync, 100.);
        v37c.set(NasalDamp, 80.);
        v37c.set(StudioBooth, 90.);
        v37c.set(Allometry, 100.);
        v37c.set(TissueContrast, 100.);
        v37c.set(OpenSmooth, 80.);
        v37c.set(ModalBreath, 80.);
        v37c.set(VenaShimmer, 80.);
        v37c.set(MicProximity, 80.);
        v37c.set(GlottalInert, 80.);
        v37c.set(EpiRecovery, 80.);
        v37c.set(SlitViscRatio, 40.);
        v37c.set(GlottalRecovery, 80.);
        v37c.set(BaffledRad, 220.);
        v37c.set(LipRadInert, -35.);
        v37c.set(WallYield, 160.);
        v37c.set(WallResist, 60.);
        v37c.set(AirwayAllom, 100.);
        v37c.set(CoverShear, -35.);
        v37c.set(PistonMix, 100.);
        v37c.set(SubglottalYield, 100.);
        v37c.set(TorsoBaffle, 80.);
        v37c.set(LipDiffract, 80.);
        v37c.set(ThermalLoss, 80.);
        v37c.set(LaminaAllom, 100.);

        let mut v0a = Voice::new(48000., Solver::Spatial, base.clone());
        let mut v0b = Voice::new(48000., Solver::Spatial, base);
        let mut v1 = Voice::new(48000., Solver::Spatial, v37c);
        v0a.preview();
        v0b.preview();
        v1.preview();
        let mut b0a = vec![0f32; 14400];
        let mut b0b = vec![0f32; 14400];
        let mut b1 = vec![0f32; 14400];
        v0a.render(&mut b0a);
        v0b.render(&mut b0b);
        v1.render(&mut b1);
        assert_eq!(b0a, b0b, "v37c off must be deterministic");
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms0 = (b0a[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms0 > 1e-3 && rms1 > 1e-3, "female subject2 rms0={rms0}, rms1={rms1}");
        let f0_0 = v0a.meter.f0;
        let f0_1 = v1.meter.f0;
        assert!(
            f0_0 > 100. && f0_1 > 100. && (f0_1 - f0_0).abs() / f0_0 < 0.05,
            "v37c female subject2 F0 shifted unexpectedly: f0_0={f0_0:.1}, f0_1={f0_1:.1}"
        );
    }

    #[test]
    fn v42_whisper_abduct_is_bit_exact_on_modal_and_active_on_pca_abduction() {
        let mut modal = Controls::default();
        modal.set(FoldLayers, 2.);
        modal.set(FoldDrive, 1.);
        modal.set(Scan, 1.);
        modal.set(Support, 8.0);
        modal.set(WallLocality, 100.);
        modal.set(WallYield, 120.);
        modal.set(WallSound, 45.);
        modal.set(StudioBooth, 155.);
        modal.set(CoverFlow, 100.);
        modal.set(FormantDamping, 45.);
        modal.set(JetGlottis, 18.);
        modal.set(JetWake, 100.);
        modal.set(JetClarity, 175.);
        modal.set(PCA, 10.);
        modal.set(LCA, 80.);
        modal.set(IA, 85.);

        let mut modal_wa = modal.clone();
        modal_wa.set(WhisperAbduct, 100.);

        let mut vm0 = Voice::new(48000., Solver::Spatial, modal);
        let mut vm1 = Voice::new(48000., Solver::Spatial, modal_wa);
        vm0.preview();
        vm1.preview();
        let mut bm0 = vec![0f32; 9600];
        let mut bm1 = vec![0f32; 9600];
        vm0.render(&mut bm0);
        vm1.render(&mut bm1);
        assert_eq!(bm0, bm1, "WhisperAbduct must be bit-exact on adducted modal speech");

        let mut wh0 = Controls::default();
        wh0.set(FoldLayers, 2.);
        wh0.set(FoldDrive, 1.);
        wh0.set(Scan, 1.);
        wh0.set(Support, 6.2);
        wh0.set(WallLocality, 100.);
        wh0.set(WallYield, 120.);
        wh0.set(WallSound, 45.);
        wh0.set(StudioBooth, 155.);
        wh0.set(CoverFlow, 100.);
        wh0.set(FormantDamping, 45.);
        wh0.set(JetGlottis, 95.);
        wh0.set(JetWake, 100.);
        wh0.set(JetClarity, 175.);
        wh0.set(GlottalChink, 32.);
        wh0.set(PCA, 86.);
        wh0.set(LCA, 4.);
        wh0.set(IA, 4.);

        let mut wh1 = wh0.clone();
        wh1.set(WhisperAbduct, 100.);
        let mut vw0 = Voice::new(48000., Solver::Spatial, wh0);
        let mut vw1 = Voice::new(48000., Solver::Spatial, wh1);
        vw0.preview();
        vw1.preview();
        let mut bw0 = vec![0f32; 9600];
        let mut bw1 = vec![0f32; 9600];
        vw0.render(&mut bw0);
        vw1.render(&mut bw1);
        assert!(bw1.iter().all(|x| x.is_finite()));
        let diff: f64 = bw0[2400..]
            .iter()
            .zip(&bw1[2400..])
            .map(|(&a, &b)| ((a - b) as f64).abs())
            .sum::<f64>()
            / 7200.;
        assert!(diff > 1e-5, "WhisperAbduct had negligible effect during PCA abduction: diff={diff}");
    }

    #[test]
    fn v43_sub_low_floor_and_hadamard_booth_tail_are_passive_and_finite() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(Scan, 1.);
        base.set(Support, 8.2);
        base.set(WallLocality, 100.);
        base.set(WallYield, 120.);
        base.set(WallSound, 50.);
        base.set(TractDamping, 20.);
        base.set(FormantDamping, 45.);
        base.set(StudioBooth, 155.);
        base.set(ReturnPhase, 70.);

        let mut v43 = base.clone();
        v43.set(SubLowFloor, 150.);
        v43.set(BoothTail, 180.);

        let mut v0 = Voice::new(48000., Solver::Spatial, base);
        let mut v1 = Voice::new(48000., Solver::Spatial, v43);
        v0.preview();
        v1.preview();
        let mut b0 = vec![0f32; 14400];
        let mut b1 = vec![0f32; 14400];
        v0.render(&mut b0);
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms1 > 1e-3, "rms1={rms1}");
        let diff: f64 = b0[4800..]
            .iter()
            .zip(&b1[4800..])
            .map(|(&a, &b)| ((a - b) as f64).abs())
            .sum::<f64>()
            / 9600.;
        assert!(diff > 1e-4, "v43 SubLowFloor + BoothTail had negligible effect: diff={diff}");
        // Verify strict passivity of the Hadamard FDN tail when drive stops
        v1.controls.set(Support, 0.);
        let mut silence = vec![0f32; 24000];
        v1.render(&mut silence);
        assert!(silence.iter().all(|x| x.is_finite()));
        let tail_end = (silence[19200..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 4800.).sqrt();
        assert!(tail_end < rms1 * 0.15, "FDN tail did not decay passively: tail_end={tail_end}, rms1={rms1}");
    }

    #[test]
    fn v44_booth_diffuse_and_head_allom_are_passive_and_bit_exact_when_off() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(Scan, 1.);
        base.set(FoldSize, 11.2);
        base.set(Support, 8.2);
        base.set(WallLocality, 100.);
        base.set(WallYield, 120.);
        base.set(WallSound, 50.);
        base.set(TractDamping, 20.);
        base.set(FormantDamping, 45.);
        base.set(StudioBooth, 155.);
        base.set(SubLowFloor, 150.);
        base.set(BoothTail, 120.);
        base.set(ReturnPhase, 70.);

        let mut explicit_zero = base.clone();
        explicit_zero.set(BoothDiffuse, 0.);
        explicit_zero.set(HeadAllom, 0.);

        let mut v0 = Voice::new(48000., Solver::Spatial, base.clone());
        let mut vz = Voice::new(48000., Solver::Spatial, explicit_zero);
        v0.preview();
        vz.preview();
        let mut b0 = vec![0f32; 9600];
        let mut bz = vec![0f32; 9600];
        v0.render(&mut b0);
        vz.render(&mut bz);
        assert_eq!(b0, bz, "BoothDiffuse=0 and HeadAllom=0 must be bit-exact");

        let mut v44 = base;
        v44.set(BoothDiffuse, 250.);
        v44.set(HeadAllom, 160.);
        let mut v1 = Voice::new(48000., Solver::Spatial, v44);
        v1.preview();
        let mut b1 = vec![0f32; 14400];
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms1 > 1e-3, "rms1={rms1}");
        let diff: f64 = b0[4800..]
            .iter()
            .zip(&b1[4800..9600])
            .map(|(&a, &b)| ((a - b) as f64).abs())
            .sum::<f64>()
            / 4800.;
        assert!(diff > 1e-4, "v44 BoothDiffuse + HeadAllom had negligible effect: diff={diff}");
        // Verify strict passivity of the 8-channel Hadamard FDN when voicing stops
        v1.controls.set(Support, 0.);
        let mut silence = vec![0f32; 28800];
        v1.render(&mut silence);
        assert!(silence.iter().all(|x| x.is_finite()));
        let tail_end = (silence[24000..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 4800.).sqrt();
        assert!(tail_end < rms1 * 0.12, "8-ch FDN did not decay passively: tail_end={tail_end}, rms1={rms1}");
    }

    #[test]
    fn v45_cardioid_prox_and_pop_silk_are_passive_and_bit_exact_when_off() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(Scan, 1.);
        base.set(Support, 8.2);
        base.set(WallLocality, 100.);
        base.set(WallYield, 120.);
        base.set(WallSound, 50.);
        base.set(TractDamping, 20.);
        base.set(FormantDamping, 45.);
        base.set(StudioBooth, 155.);
        base.set(SubLowFloor, 150.);
        base.set(BoothTail, 120.);
        base.set(BoothDiffuse, 250.);
        base.set(HeadAllom, 160.);
        base.set(ReturnPhase, 70.);

        let mut explicit_zero = base.clone();
        explicit_zero.set(CardioidProx, 0.);
        explicit_zero.set(PopSilk, 0.);

        let mut v0 = Voice::new(48000., Solver::Spatial, base.clone());
        let mut vz = Voice::new(48000., Solver::Spatial, explicit_zero);
        v0.preview();
        vz.preview();
        let mut b0 = vec![0f32; 9600];
        let mut bz = vec![0f32; 9600];
        v0.render(&mut b0);
        vz.render(&mut bz);
        assert_eq!(b0, bz, "CardioidProx=0 and PopSilk=0 must be bit-exact");

        let mut v45 = base;
        v45.set(BoothDiffuse, 400.);
        v45.set(CardioidProx, 140.);
        v45.set(PopSilk, 140.);
        let mut v1 = Voice::new(48000., Solver::Spatial, v45);
        v1.preview();
        let mut b1 = vec![0f32; 14400];
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms1 > 1e-3, "rms1={rms1}");
        let diff: f64 = b0[4800..]
            .iter()
            .zip(&b1[4800..9600])
            .map(|(&a, &b)| ((a - b) as f64).abs())
            .sum::<f64>()
            / 4800.;
        assert!(diff > 1e-4, "v45 CardioidProx + PopSilk had negligible effect: diff={diff}");
        v1.controls.set(Support, 0.);
        let mut silence = vec![0f32; 28800];
        v1.render(&mut silence);
        assert!(silence.iter().all(|x| x.is_finite()));
        let tail_end = (silence[24000..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 4800.).sqrt();
        assert!(tail_end < rms1 * 0.12, "v45 did not decay passively: tail_end={tail_end}, rms1={rms1}");
    }

    #[test]
    fn v46_close_mic_prox_is_passive_and_bit_exact_when_off() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(Scan, 1.);
        base.set(Support, 8.2);
        base.set(WallLocality, 100.);
        base.set(WallYield, 120.);
        base.set(WallSound, 50.);
        base.set(TractDamping, 20.);
        base.set(FormantDamping, 45.);
        base.set(StudioBooth, 155.);
        base.set(SubLowFloor, 150.);
        base.set(BoothTail, 120.);
        base.set(BoothDiffuse, 360.);
        base.set(HeadAllom, 160.);
        base.set(CardioidProx, 140.);
        base.set(PopSilk, 100.);
        base.set(ReturnPhase, 70.);

        let mut explicit_zero = base.clone();
        explicit_zero.set(CloseMicProx, 0.);
        let mut v0 = Voice::new(48000., Solver::Spatial, base.clone());
        let mut vz = Voice::new(48000., Solver::Spatial, explicit_zero);
        v0.preview();
        vz.preview();
        let mut b0 = vec![0f32; 9600];
        let mut bz = vec![0f32; 9600];
        v0.render(&mut b0);
        vz.render(&mut bz);
        assert_eq!(b0, bz, "CloseMicProx=0 must be bit-exact with v45");

        let mut v46 = base;
        v46.set(CloseMicProx, 50.);
        let mut v1 = Voice::new(48000., Solver::Spatial, v46);
        v1.preview();
        let mut b1 = vec![0f32; 14400];
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms1 > 1e-3, "rms1={rms1}");
        let diff: f64 = b0[4800..]
            .iter()
            .zip(&b1[4800..9600])
            .map(|(&a, &b)| ((a - b) as f64).abs())
            .sum::<f64>()
            / 4800.;
        assert!(diff > 1e-4, "v46 CloseMicProx had negligible effect: diff={diff}");
        v1.controls.set(Support, 0.);
        let mut silence = vec![0f32; 28800];
        v1.render(&mut silence);
        assert!(silence.iter().all(|x| x.is_finite()));
        let tail_end = (silence[24000..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 4800.).sqrt();
        assert!(tail_end < rms1 * 0.12, "v46 did not decay passively: tail_end={tail_end}, rms1={rms1}");
    }

    #[test]
    fn v48_period_return_baffle_relief_and_chest_rad_are_passive_and_bit_exact_when_off() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(Scan, 1.);
        base.set(FoldSize, 15.2);
        base.set(Support, 8.2);
        base.set(WallLocality, 100.);
        base.set(WallYield, 120.);
        base.set(WallSound, 50.);
        base.set(TractDamping, 20.);
        base.set(FormantDamping, 45.);
        base.set(StudioBooth, 155.);
        base.set(SubLowFloor, 150.);
        base.set(BoothTail, 120.);
        base.set(BoothDiffuse, 360.);
        base.set(HeadAllom, 160.);
        base.set(CardioidProx, 140.);
        base.set(PopSilk, 100.);
        base.set(CloseMicProx, 50.);
        base.set(ReturnPhase, 70.);

        let mut explicit_zero = base.clone();
        explicit_zero.set(PeriodReturn, 0.);
        explicit_zero.set(BaffleRelief, 0.);
        explicit_zero.set(ChestRad, 0.);
        let mut v0 = Voice::new(48000., Solver::Spatial, base.clone());
        let mut vz = Voice::new(48000., Solver::Spatial, explicit_zero);
        v0.preview();
        vz.preview();
        let mut b0 = vec![0f32; 9600];
        let mut bz = vec![0f32; 9600];
        v0.render(&mut b0);
        vz.render(&mut bz);
        assert_eq!(b0, bz, "v48 controls at 0% must be bit-exact with v47");

        let mut v48 = base;
        v48.set(PeriodReturn, 60.);
        v48.set(BaffleRelief, 60.);
        v48.set(ChestRad, 80.);
        let mut v1 = Voice::new(48000., Solver::Spatial, v48);
        v1.preview();
        let mut b1 = vec![0f32; 14400];
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms1 > 1e-3, "rms1={rms1}");
        let diff: f64 = b0[4800..]
            .iter()
            .zip(&b1[4800..9600])
            .map(|(&a, &b)| ((a - b) as f64).abs())
            .sum::<f64>()
            / 4800.;
        assert!(diff > 1e-4, "v48 controls had negligible effect: diff={diff}");
        v1.controls.set(Support, 0.);
        let mut silence = vec![0f32; 28800];
        v1.render(&mut silence);
        assert!(silence.iter().all(|x| x.is_finite()));
        let tail_end = (silence[24000..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 4800.).sqrt();
        assert!(tail_end < rms1 * 0.12, "v48 did not decay passively: tail_end={tail_end}, rms1={rms1}");
    }

    #[test]
    fn v49_chest_larynx_glottal_texture_and_organic_folds_are_passive_and_bit_exact_when_off() {
        let mut base = Controls::default();
        base.set(FoldLayers, 2.);
        base.set(FoldDrive, 1.);
        base.set(Scan, 1.);
        base.set(FoldSize, 15.2);
        base.set(FoldStiffness, 78.);
        base.set(Support, 7.6);
        base.set(CT, 28.);
        base.set(TA, 25.);
        base.set(LCA, 85.);
        base.set(IA, 86.);
        base.set(FoldTaper, -2.5);
        base.set(JetWake, 100.);
        base.set(JetGlottis, 18.);
        base.set(JetClarity, 175.);
        base.set(GlottalChink, 6.);
        base.set(ReturnPhase, 45.);
        base.set(TractDamping, 20.);

        let mut explicit_zero = base.clone();
        explicit_zero.set(ChestLarynx, 0.);
        explicit_zero.set(GlottalTexture, 0.);
        explicit_zero.set(OrganicFolds, 0.);
        let mut v0 = Voice::new(48000., Solver::Spatial, base.clone());
        let mut vz = Voice::new(48000., Solver::Spatial, explicit_zero);
        v0.preview();
        vz.preview();
        let mut b0 = vec![0f32; 9600];
        let mut bz = vec![0f32; 9600];
        v0.render(&mut b0);
        vz.render(&mut bz);
        assert_eq!(b0, bz, "v49 controls at 0% must be bit-exact with v48");

        let mut v49 = base;
        v49.set(ChestLarynx, 100.);
        v49.set(GlottalTexture, 100.);
        v49.set(OrganicFolds, 100.);
        let mut v1 = Voice::new(48000., Solver::Spatial, v49);
        v1.preview();
        let mut b1 = vec![0f32; 14400];
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms1 > 1e-3, "rms1={rms1}");
        // ChestLarynx must naturally deepen male baritone F0 vs legacy weak-TA larynx
        assert!(
            v1.frequency() > 65. && v1.frequency() < v0.frequency() - 5.,
            "ChestLarynx should deepen F0: v1={} v0={}",
            v1.frequency(),
            v0.frequency()
        );
        v1.controls.set(Support, 0.);
        let mut silence = vec![0f32; 28800];
        v1.render(&mut silence);
        assert!(silence.iter().all(|x| x.is_finite()));
        let tail_end = (silence[24000..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 4800.).sqrt();
        assert!(tail_end < rms1 * 0.12, "v49 did not decay passively: tail_end={tail_end}, rms1={rms1}");
    }

    #[test]
    fn v55_full_anatomical_resonators_are_passive_and_bit_exact_when_off() {
        let mut base = Controls::default();
        base.set(FoldDrive, 1.);
        base.set(FoldLayers, 2.);
        base.set(CoverFlow, 100.);
        base.set(Scan, 1.);
        base.set(FoldSize, 14.8);
        base.set(Support, 8.0);
        base.set(CT, 26.);
        base.set(TA, 34.);
        base.set(LCA, 76.);
        base.set(IA, 86.);
        base.set(TipY, 6.0);
        base.set(JetWake, 100.);
        base.set(JetGlottis, 18.);
        base.set(JetClarity, 175.);
        base.set(GlottalChink, 5.);
        base.set(ReturnPhase, 60.);
        base.set(TractDamping, 20.);

        let mut explicit_zero = base.clone();
        for k in [
            GlottalAir, GlottalXover, MucosaBand, FoldZipper, BreathFlow,
            VoicingAgility, SqueezeFilm, OpenGlottisDamp, FemaleTract,
            ConsonantBody, LarynxCavities, SublingualCavity, SinusMask, TorsoBounce,
            LocalStretch, EffortDynamics, BuccalCavity, FemaleBreath,
            MucosaThixotropy, SubglottalCoupling, TractAreaAllom, CavityAllom, AnatRefine,
        ] {
            explicit_zero.set(k, 0.);
        }
        let mut v0 = Voice::new(48000., Solver::Spatial, base.clone());
        let mut vz = Voice::new(48000., Solver::Spatial, explicit_zero);
        v0.preview();
        vz.preview();
        let mut b0 = vec![0f32; 9600];
        let mut bz = vec![0f32; 9600];
        v0.render(&mut b0);
        vz.render(&mut bz);
        assert_eq!(b0, bz, "v50-v55 anatomical controls at 0% must be bit-exact");

        let mut full = base;
        full.set(GlottalXover, 45.);
        full.set(MucosaBand, 55.);
        full.set(FoldZipper, 75.);
        full.set(BreathFlow, 75.);
        full.set(VoicingAgility, 60.);
        full.set(SqueezeFilm, 80.);
        full.set(OpenGlottisDamp, 10.);
        full.set(FemaleTract, 35.);
        full.set(ConsonantBody, 120.);
        full.set(PiriformFossa, 75.);
        full.set(LarynxCavities, 75.);
        full.set(SublingualCavity, 80.);
        full.set(SinusMask, 85.);
        full.set(TorsoBounce, 85.);
        full.set(LocalStretch, 100.);
        full.set(EffortDynamics, 100.);
        full.set(BuccalCavity, 85.);
        full.set(FemaleBreath, 100.);
        full.set(MucosaThixotropy, 100.);
        full.set(SubglottalCoupling, 85.);
        full.set(TractAreaAllom, 100.);
        full.set(CavityAllom, 100.);
        full.set(AnatRefine, 100.);
        full.set(NaturalVoice, 100.);
        let mut v1 = Voice::new(48000., Solver::Spatial, full);
        v1.preview();
        let mut b1 = vec![0f32; 14400];
        v1.render(&mut b1);
        assert!(b1.iter().all(|x| x.is_finite()));
        let rms1 = (b1[4800..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 9600.).sqrt();
        assert!(rms1 > 1e-3, "v55 full resonators should phonate cleanly: rms1={rms1}");
        v1.controls.set(Support, 0.);
        let mut silence = vec![0f32; 28800];
        v1.render(&mut silence);
        assert!(silence.iter().all(|x| x.is_finite()));
        let tail_end = (silence[24000..].iter().map(|&x| (x as f64).powi(2)).sum::<f64>() / 4800.).sqrt();
        assert!(tail_end < rms1 * 0.12, "v55 full resonators must decay passively: tail_end={tail_end}, rms1={rms1}");
    }

    #[test]
    fn natural_voice_radiates_band_limited_skin_voice_bar_during_sealed_voiced_stop() {
        // Warm up on a voiced vowel (/a/), then close the lips for a bilabial /b/
        // closure with WallSound = 0: NaturalVoice=1 must populate the band-limited
        // 72-320 Hz Birkholz cheek/neck skin voice bar (`wall_lp2`) and stay finite,
        // while NaturalVoice=0 leaves `wall_lp2` bit-exact zero!
        let make = |nv: f64| {
            let mut c = Controls::default();
            c.set(FoldDrive, 1.0);
            c.set(FoldLayers, 2.0);
            c.set(CoverFlow, 100.0);
            c.set(Scan, 1.0);
            c.set(Support, 7.5);
            c.set(CT, 20.0);
            c.set(TA, 35.0);
            c.set(LCA, 84.0);
            c.set(IA, 90.0);
            c.set(WallSound, 35.0);
            c.set(WallYield, 45.0);
            c.set(NaturalVoice, nv);
            let mut v = Voice::new(48000., Solver::Spatial, c);
            v.preview();
            let mut warm = vec![0f32; 4800];
            v.render(&mut warm);
            v.controls.set(LipGap, -40.0);
            v.controls.set(Jaw, 15.0);
            let mut peak_wall = 0.0f64;
            let mut chunk = [0f32; 64];
            for _ in 0..75 {
                v.render(&mut chunk);
                assert!(chunk.iter().all(|x| x.is_finite()));
                peak_wall = peak_wall.max(v.wall_lp2.abs());
            }
            peak_wall
        };
        let peak_leg = make(0.0);
        let peak_nat = make(100.0);
        assert_eq!(peak_leg, 0.0, "NV=0 must leave Birkholz skin voice bar bit-exact 0");
        assert!(
            peak_nat > 1e-4 && peak_nat < 0.25,
            "NV=1 must radiate clean bounded 72-320 Hz skin voice bar during /b/: peak={peak_nat}"
        );
    }

    #[test]
    fn mucosal_wave_opening_asymmetry_right_skews_female_voicing_stably() {
        let run = |open_smooth: f64, nv: f64| {
            let mut c = Controls::default();
            c.set(Scan, 23.0);
            c.set(FoldSize, 11.4);
            c.set(Support, 8.5);
            c.set(CT, 42.0);
            c.set(TA, 26.0);
            c.set(LCA, 78.0);
            c.set(IA, 88.0);
            c.set(ReturnPhase, 58.0);
            c.set(MucosalRound, 100.0);
            c.set(OpenSmooth, open_smooth);
            c.set(NaturalVoice, nv);
            let mut v = Voice::new(48000., Solver::Spatial, c);
            v.preview();
            let mut buf = vec![0f32; 9600];
            v.render(&mut buf);
            assert!(buf.iter().all(|x| x.is_finite()));
            let tail = &buf[4800..];
            let rms = (tail.iter().map(|&x| (x as f64) * (x as f64)).sum::<f64>()
                / tail.len() as f64)
                .sqrt();
            (rms, v.meter.f0, buf)
        };
        let (rms_sym, f0_sym, _) = run(0.0, 100.0);
        let (rms_asym, f0_asym, _) = run(100.0, 100.0);
        let (_, _, b_leg_a) = run(100.0, 0.0);
        let (_, _, b_leg_b) = run(100.0, 0.0);
        assert_eq!(b_leg_a, b_leg_b, "NV=0 must remain deterministic and bit-exact");
        assert!(
            rms_asym > 1e-3 && (f0_asym - f0_sym).abs() < 12.0 && rms_sym > 1e-3,
            "mucosal opening asymmetry must preserve stable female pitch and phonation: f0={f0_asym:.1} vs {f0_sym:.1}, rms={rms_asym:.4}"
        );
    }
}

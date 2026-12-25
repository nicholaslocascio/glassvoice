//! Paired checks on the new effort controls. Only CT and TA have spiking
//! populations. A straight position command must stay repeatable.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
};

fn play(rate: usize, seed: u32, block: usize, c: &Controls) -> (Vec<f32>, [f64; 5]) {
    let mut v = Voice::with_unit_seed(rate as f64, Solver::Moving, c.clone(), seed);
    let mut audio = vec![0.; rate / 2];
    for chunk in audio.chunks_mut(block) {
        v.render(chunk);
    }
    assert!(audio.iter().all(|x| x.is_finite()));
    let peak = audio.iter().map(|x| x.abs()).fold(0., f32::max);
    assert!(peak > 0.001 && peak <= 0.801, "peak {peak}");
    (audio, v.folds.joints.activation)
}

fn muscle() -> Controls {
    let mut c = Controls::default();
    for (k, y) in [
        (FoldDrive, 1.),
        (CT, 35.),
        (TA, 64.),
        (LCA, 65.),
        (IA, 100.),
    ] {
        c.set(k, y);
    }
    c
}

#[test]
fn seeds_only_affect_the_requested_motor_pools() {
    let mut c = muscle();
    let (plain, _) = play(48000, 1, 512, &c);
    assert!(plain == play(48000, 2, 512, &c).0);
    for key in [MotorUnits, LarynxVariation, SupportVariation] {
        let mut altered = c.clone();
        altered.set(key, if key == MotorUnits { 100. } else { 2. });
        let (a, activation) = play(48000, 1, 512, &altered);
        let (b, alternate) = play(48000, 2, 512, &altered);
        assert!(a != plain && a != b);
        assert_eq!(activation[2..], alternate[2..]);
        assert_eq!(activation[..2] == alternate[..2], key == SupportVariation);
    }
    c.set(FoldDrive, 0.);
    let fixed = play(48000, 0, 128, &c);
    c.set(MotorUnits, 100.);
    c.set(LarynxVariation, 3.);
    assert!(fixed == play(48000, 8, 128, &c));
}

#[test]
fn twitch_clocks_never_follow_the_output_buffer() {
    let mut c = muscle();
    c.set(MotorUnits, 100.);
    c.set(LarynxVariation, 2.5);
    c.set(SupportVariation, 2.5);
    for rate in [16000, 44100, 48000, 96000] {
        let a = play(rate, 0, 128, &c);
        let b = play(rate, 0, 729, &c);
        assert!(a == b, "at {rate}");
    }
}

#[test]
fn feedback_is_optional_and_respects_position_drive() {
    let mut c = muscle();
    let original = play(48000, 0, 768, &c);
    c.set(ReflexGain, 22.);
    c.set(ReflexLimit, 0.);
    assert!(play(48000, 0, 128, &c) == original);
    c.set(ReflexLimit, 6.);
    c.set(ReflexDelay, 40.);
    let active = play(48000, 0, 128, &c);
    assert!(active != original);
    assert_eq!(active.1[2..], original.1[2..]);
    c.set(FoldDrive, 0.);
    let manual = play(48000, 0, 128, &c);
    c.set(ReflexGain, 0.);
    assert!(play(48000, 0, 128, &c) == manual);
}

#[test]
fn reflex_delay_controls_the_motion_of_the_cartilages() {
    // Crossings of the fold length itself, without estimating acoustic pitch.
    let cycles = |delay: f64| {
        let mut c = muscle();
        c.set(ReflexGain, 16.);
        c.set(ReflexDelay, delay);
        c.set(MotorUnits, 100.);
        let mut v = Voice::new(48000., Solver::Moving, c);
        let mut samples = [0.; 240];
        let mut length = Vec::new();
        for block in 0..520 {
            v.render(&mut samples);
            if block >= 120 {
                length.push(v.folds.joints.posture(0.).length_mm);
            }
        }
        let mean = length.iter().sum::<f64>() / length.len() as f64;
        let peak = length.iter().map(|v| (v - mean).abs()).fold(0., f64::max);
        assert!((0.04..0.65).contains(&peak), "peak {peak}");
        length
            .windows(2)
            .filter(|w| w[0] < mean && w[1] >= mean)
            .count()
    };
    let fast = cycles(40.);
    let slow = cycles(80.);
    assert!(
        (8..=11).contains(&fast) && (5..=8).contains(&slow) && slow < fast,
        "fast {fast}, slow {slow}"
    );
}

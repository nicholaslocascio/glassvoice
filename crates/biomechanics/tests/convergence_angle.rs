//! The glottal wedge is an upstream change, so compare the fold
//! opening and the microphone as separate outputs.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
};

fn run(
    layers: f64,
    drive: f64,
    angle: f64,
    fs: usize,
    block: usize,
) -> (Vec<f32>, Vec<[f64; 3]>, f64) {
    let mut c = Controls::default();
    assert_eq!(c[FoldTaper], 0.);
    for (key, val) in [
        (Scan, 1.),
        (FoldLayers, layers),
        (FoldDrive, drive),
        (FoldTaper, angle),
        (CT, 39.),
        (TA, 45.),
        (LCA, 72.),
        (IA, 80.),
        (Support, 8.),
        (FoldGap, 0.12),
        (RearGap, 0.1),
        (Thickness, 3.2),
        (MotorUnits, 0.),
        (JetLoad, 0.),
        (SupportVariation, 0.),
        (LarynxVariation, 0.),
    ] {
        c.set(key, val)
    }
    let mut v = Voice::new(fs as f64, Solver::Spatial, c);
    v.preview();
    let mut samples = vec![0.; fs / 2];
    let mut cover = Vec::new();
    for x in samples.chunks_mut(block) {
        v.render(x);
        let g = v.folds.central_gaps();
        assert!(g.iter().all(|x| x.is_finite() && x.abs() < 10.));
        let a = v.folds.contact_area_mm2();
        let p = v.folds.physical_posture();
        assert!((0.0..=1.0001).contains(&(a / (p.length_mm * p.thickness_mm))));
        cover.push(g);
    }
    assert!(samples.iter().all(|v| v.abs() < 5.));
    (samples, cover, v.frequency())
}

#[test]
fn wedge_affects_only_the_layered_model_in_posture_and_muscle_control() {
    for mode in [0., 1.] {
        let simple = run(0., mode, 0., 48000, 480);
        assert_eq!(simple, run(0., mode, -12., 48000, 480));
        for layers in [1., 2.] {
            let a = run(layers, mode, -6., 48000, 480);
            let b = run(layers, mode, 6., 48000, 480);
            assert_ne!(a.1, b.1);
            assert!((0..a.0.len()).map(|j| (a.0[j] - b.0[j]).abs()).sum::<f32>() > 0.1);
            assert_eq!(a.0, run(layers, mode, -6., 48000, 137).0);
        }
    }
}

#[test]
fn moving_three_dimensional_voice_remains_bounded_at_both_limits() {
    for fs in [16000, 44100, 48000, 96000, 192000] {
        for a in [-18., 18.] {
            run(2., 1., a, fs, 359);
        }
    }
}

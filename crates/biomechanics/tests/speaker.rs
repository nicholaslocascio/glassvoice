//! Geometry and source contrasts at the same commands. A change in
//! propagation alone cannot account for a change in tissue inertia.
use chimera_biomechanics::{
    Solver, VIEW_LEN, Voice,
    controls::{
        Controls,
        Key::{self, *},
    },
    plan,
    tract::{PER_SPEAKER, scans},
};

fn at(index: usize, edits: &[(Key, f64)]) -> Controls {
    let mut c = Controls::default();
    for (key, value) in [
        (Scan, index as f64),
        (FoldSize, if index < PER_SPEAKER { 17.5 } else { 11.4 }),
        (Cycle, 0.),
        (StripDetail, 100.),
        (NeckContact, 1.),
        (CT, 12.),
        (TA, 47.),
        (LCA, 74.),
        (IA, 87.),
        (FoldDrive, 1.),
        (FoldLayers, 1.),
    ]
    .iter()
    .chain(edits)
    {
        c.set(*key, *value);
    }
    c
}
fn prepare(index: usize, changes: &[(Key, f64)]) -> Voice {
    let mut v = Voice::new(48000., Solver::Spatial, at(index, changes));
    v.preview();
    v
}
#[test]
fn widths_follow_the_posture_without_reapplying_them_to_the_scaled_shape() {
    for i in [1, 23] {
        let other = i + 2;
        let mut v = prepare(i, &[(OralWidth, 115.), (PharynxWidth, 82.)]);
        assert!(v.transition_to(other, 0.19));
        let mut samples = [0.; 480];
        let mut f = [0.; VIEW_LEN];
        for _ in 0..45 {
            v.render(&mut samples);
            v.monitor(&mut f);
            let weight = f[chimera_biomechanics::WEIGHTS + other] as f64;
            let a = &scans()[i];
            let b = &scans()[other];
            for (j, ratio) in [(0, 1.), (9, 0.82), (21, 1.15), (31, 1.)] {
                let width = (1. - weight) * a.width[j] + weight * b.width[j];
                let volume = (1. - weight) * a.area[j] * a.length + weight * b.area[j] * b.length;
                let len = (1. - weight) * a.length + weight * b.length;
                assert!((v.shape.width[j] - width * ratio).abs() < 2e-5);
                assert!((v.shape.base[j] / (volume / len) - ratio).abs() < 1e-5);
            }
            assert!(samples.iter().all(|v| v.is_finite() && v.abs() < 0.99));
        }
        assert_eq!(f[chimera_biomechanics::WEIGHTS + other], 1.);
        v.controls.set(OralWidth, 100.);
        v.controls.set(PharynxWidth, 100.);
        v.render(&mut [0.; 24000]);
        for j in 0..32 {
            assert!((v.shape.width[j] - scans()[other].width[j]).abs() < 0.0001);
        }
    }
}

#[test]
fn rest_descent_moves_the_larynx_strap_paths_and_both_air_columns() {
    for i in [1, 23] {
        let a = prepare(i, &[]);
        let b = prepare(i, &[(RestDescent, 4.)]);
        let span = |v: &Voice| v.mouth.skeleton.paths(v.tongue.origins);
        assert_eq!(a.mouth.skeleton.q[3], b.mouth.skeleton.q[3]);
        assert!((b.shape.length - a.shape.length - 4.).abs() < 1e-7);
        assert!((b.airway.windpipe.length - a.airway.windpipe.length + 4.).abs() < 0.6);
        assert!(
            (b.airway.windpipe.section[14][1] - a.airway.windpipe.section[14][1] + 4.).abs() < 1e-6
        );
        assert!((span(&a)[8].optimal - span(&b)[8].optimal - 4.).abs() < 0.15);
        assert_eq!(
            a.folds.physical_posture().length_mm,
            b.folds.physical_posture().length_mm
        );
    }
}

#[test]
fn thickness_affects_the_sound_in_both_drive_modes_and_all_three_fold_solvers() {
    for layers in [0., 1., 2.] {
        for drive in [0., 1.] {
            let create = |bulk| {
                prepare(
                    1,
                    &[(FoldBulk, bulk), (FoldLayers, layers), (FoldDrive, drive)],
                )
            };
            let mut a = create(80.);
            let mut b = create(120.);
            let x = a.folds.physical_posture();
            let y = b.folds.physical_posture();
            assert!((x.length_mm - y.length_mm).abs() < 1e-6);
            assert!((y.thickness_mm / x.thickness_mm - 1.5).abs() < 1e-6);
            assert_eq!(a.shape.area, b.shape.area);
            let mut s = [0.; 9600];
            let mut t = [0.; 9600];
            a.render(&mut s);
            b.render(&mut t);
            assert!(s.iter().chain(&t).all(|v| v.is_finite() && v.abs() < 0.99));
            assert!(s.iter().zip(t).any(|(x, y)| (x - y).abs() > 0.0001));
        }
    }
}

#[test]
fn nasal_width_and_external_pinch_compose_and_preserve_a_sealed_palate() {
    for index in [4, 26] {
        let mut a = prepare(index, &[]);
        let mut b = prepare(index, &[(NasalWidth, 80.), (PinchRight, 50.)]);
        let [x, y] = a.airway.nostril_areas();
        let [u, v] = b.airway.nostril_areas();
        assert!((u / x - 0.2).abs() < 1e-6 && (v / y - 0.8).abs() < 1e-6);
        let mut s = [0.; 12000];
        let mut t = [0.; 12000];
        a.render(&mut s);
        b.render(&mut t);
        assert_eq!(s, t);
        for h in [&mut a, &mut b] {
            h.controls.set(Velum, 52.);
            h.controls.set(LipGap, -22.);
        }
        a.render(&mut s);
        b.render(&mut t);
        assert!(
            s[9600..]
                .iter()
                .zip(&t[9600..])
                .any(|(x, y)| (x - y).abs() > 0.001)
        );
    }
}

#[test]
fn starting_a_score_preserves_speaker_dimensions_and_does_not_pop() {
    let edits = [
        (NasalWidth, 83.),
        (RestDescent, 3.),
        (FoldBulk, 110.),
        (OralWidth, 120.),
        (PharynxWidth, 80.),
        (PinchLeft, 100.),
    ];
    for index in [1, 23] {
        let mut v = Voice::new(48000., Solver::Spatial, at(index, &edits));
        assert!(v.perform(plan::phone("i", if index == 1 { 1 } else { 2 })));
        let mut s = [0.; 7200];
        v.render(&mut s);
        for (k, value) in edits {
            assert_eq!(v.controls[k], value);
        }
        assert!(s.iter().all(|v| v.is_finite() && v.abs() < 0.95));
        let early = (s[..480].iter().map(|x| x * x).sum::<f32>() / 480.).sqrt();
        assert!(early < 0.001, "first 10 ms RMS {early} on scan {index}");
        assert_eq!(v.airway.nostril_areas()[1], 0.);
    }
}

#[test]
fn opposing_proportions_stay_finite_across_rates() {
    for rate in [16000., 44100., 48000.] {
        for i in [1, 25] {
            for sign in [-1., 1.] {
                let edits = [
                    (NasalWidth, 100. - 20. * sign),
                    (OralWidth, 100. + 20. * sign),
                    (PharynxWidth, 100. - 20. * sign),
                    (FoldBulk, 100. + 20. * sign),
                    (RestDescent, 4. * sign),
                    (FoldSize, 14.25 - 3.75 * sign),
                ];
                let mut v = Voice::new(rate, Solver::Spatial, at(i, &edits));
                let mut s = [0.; 480];
                let mut f = [0.; VIEW_LEN];
                for _ in 0..30 {
                    v.render(&mut s);
                    v.monitor(&mut f);
                    assert!(
                        s.iter().all(|v| v.is_finite() && v.abs() < 0.99),
                        "{rate} {i} {sign}"
                    );
                    assert!(f.iter().all(|v| v.is_finite()));
                }
            }
        }
    }
}

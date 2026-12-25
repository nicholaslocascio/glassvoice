//! Active longitudinal tension in the vibrating TA. Keep the load separate
//! from the fraction of motor units recruited and from global stiffness.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
};

fn controls(share: f64, mode: f64, layers: f64, ta: f64) -> Controls {
    let mut c = Controls::default();
    assert_eq!(c[BodyLoad], 0.);
    for (key, value) in [
        (Scan, 1.),
        (FoldDrive, mode),
        (FoldLayers, layers),
        (CT, 42.),
        (TA, ta),
        (LCA, 72.),
        (IA, 80.),
        (Support, 8.),
        (BodyLoad, share),
    ] {
        c.set(key, value);
    }
    c
}

fn render(c: Controls, rate: usize, block: usize) -> (Vec<f32>, f64) {
    let mut v = Voice::new(rate as f64, Solver::Spatial, c);
    v.preview();
    let mut x = vec![0.; rate * 3 / 8];
    for part in x.chunks_mut(block) {
        v.render(part);
        // Distances from the midline are in mm. Check the tissue too,
        // since a bounded microphone signal could hide runaway motion.
        let pos = v.folds.positions();
        assert!(pos.iter().all(|v| v.abs() < 10.), "{rate} Hz {pos:?}");
    }
    assert!(x.iter().all(|v| v.is_finite()));
    (x, v.frequency())
}

#[test]
fn an_active_muscle_and_a_deep_layer_are_both_required() {
    for (drive, surface, ta) in [(0., 1., 45.), (0., 2., 45.), (1., 0., 45.), (1., 2., 0.)] {
        let sound = |share| render(controls(share, drive, surface, ta), 48000, 480).0;
        assert_eq!(sound(0.), sound(100.));
    }
}

#[test]
fn changes_the_vibrating_body_at_fixed_commands_without_a_block_boundary() {
    for layers in [1., 2.] {
        let c = controls(5., 1., layers, 45.);
        let (a, f0) = render(c.clone(), 48000, 480);
        let (b, f1) = render(c, 48000, 83);
        assert_eq!(a, b);
        assert_eq!(f0, f1);
        let (plain, baseline) = render(controls(0., 1., layers, 45.), 48000, 480);
        assert!(a != plain);
        assert!(a.iter().any(|v| v.abs() > 0.005));
        eprintln!("surface {layers}, unloaded {baseline:.2}, load {f0:.2}");
    }
}

#[test]
fn bound_the_highest_geometric_stiffness_on_small_folds() {
    for rate in [16000, 44100, 48000, 96000, 192000] {
        let mut c = controls(100., 1., 2., 100.);
        for (k, v) in [
            (CT, 100.),
            (FoldBulk, 80.),
            (FoldSize, 10.5),
            (FoldStiffness, 120.),
            (Asymmetry, 30.),
            (Support, 15.),
            (JetLoad, 25.),
            (AxialLoss, 65.),
        ] {
            c.set(k, v)
        }
        let (x, _) = render(c, rate, 377);
        assert!(x.iter().all(|x| x.abs() < 5.));
    }
}

//! Through-flow is still the input to the jet. The optional moving
//! surface also displaces air on the two sides of the folds.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
};

fn trial(
    solver: Solver,
    layers: f64,
    share: f64,
    drive: f64,
    fs: usize,
    block: usize,
) -> (Vec<f32>, [f64; 2], [f64; 3]) {
    let mut c = Controls::default();
    assert_eq!(c[CoverFlow], 0.);
    for (key, val) in [
        (Scan, 2.),
        (FoldLayers, layers),
        (FoldDrive, drive),
        (CoverFlow, share),
        (CT, 34.),
        (TA, 35.),
        (LCA, 76.),
        (IA, 80.),
        (FoldTaper, -5.),
        (FoldSize, 12.1),
        (FoldBulk, 100.9),
        (Support, 5.9),
        (AxialLoss, 27.3),
        (FoldGap, 0.16),
        (RearGap, 0.1),
        (Thickness, 3.2),
        (MotorUnits, 0.),
        (JetLoad, 0.),
        (SupportVariation, 0.),
        (LarynxVariation, 0.),
    ] {
        c.set(key, val)
    }
    let mut v = Voice::new(fs as f64, solver, c);
    v.preview();
    let mut pcm = vec![0.; fs / 3];
    let mut peak = [0_f64; 2];
    for x in pcm.chunks_mut(block) {
        v.render(x);
        for (p, flow) in peak.iter_mut().zip(v.folds.cover_draw) {
            assert!(flow.is_finite() && flow.abs() < 2000.);
            *p = p.max(flow.abs());
        }
        assert!(v.flow.is_finite() && v.flow.abs() < 5000.);
        assert!(v.sub.is_finite() && v.sub.abs() < 5000.);
        let g = v.folds.central_gaps();
        assert!(g.iter().all(|x| x.is_finite() && x.abs() < 10.));
    }
    assert!(pcm.iter().all(|v| v.abs() < 5.));
    (pcm, peak, v.folds.central_gaps())
}

#[test]
fn changing_the_slider_cannot_change_other_models() {
    for (solver, layers) in [
        (Solver::Spatial, 0.),
        (Solver::Branched, 2.),
        (Solver::Moving, 1.),
    ] {
        let a = trial(solver, layers, 0., 1., 48000, 127);
        assert_eq!(a.1, [0., 0.]);
        assert_eq!(a, trial(solver, layers, 100., 1., 48000, 127));
    }
}

#[test]
fn open_ports_change_fold_motion_and_radiation_independently_of_block_size() {
    for layers in [1., 2.] {
        for drive in [0., 1.] {
            let base = trial(Solver::Spatial, layers, 0., drive, 48000, 127);
            assert_eq!(base.1, [0., 0.]);
            let full = trial(Solver::Spatial, layers, 100., drive, 48000, 127);
            assert!(full.1.iter().all(|&x| x > 0.01), "{:?}", full.1);
            assert_ne!(full.2, base.2);
            assert_ne!(full.0, base.0);
            assert_eq!(
                full.0,
                trial(Solver::Spatial, layers, 100., drive, 48000, 480).0
            );
        }
    }
}

#[test]
fn partial_and_full_coupling_stay_bounded_across_rates() {
    for fs in [16000, 44100, 48000, 96000, 144000, 192000] {
        for share in [35., 100.] {
            let (pcm, _, _) = trial(Solver::Spatial, 2., share, 1., fs, 197);
            assert!(pcm.iter().any(|&x| x.abs() > 0.0001));
        }
    }
}

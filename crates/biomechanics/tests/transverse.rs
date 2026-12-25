//! Keep the former area-only and rest paths available. Exercise width and
//! pressure under movement, across the 44 starting shapes.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
    tract::{N_SCAN, PER_SPEAKER},
};

#[test]
fn transverse_pressure_reaches_the_articulators_and_keeps_running() {
    let mut max_p = 0_f64;
    let mut audible = 0;
    for i in 0..N_SCAN {
        let mut c = Controls::default();
        c.set(Scan, i as f64);
        c.set(FoldSize, if i < PER_SPEAKER { 17.5 } else { 11.4 });
        c.set(NeckContact, 1.);
        c.set(StripDetail, 100.);
        let rate = [16000., 22050., 44100., 48000., 96000.][i % 5];
        let mut v = Voice::new(rate, Solver::Spatial, c);
        let mut any = false;
        for (muscle, active, tip, extra) in [
            (0., 0., 9., 100.),
            (1., 75., 0., 100.),
            (0., 0., -9., 0.),
            (1., 30., 0., 100.),
        ] {
            for (k, x) in [
                (StripDetail, extra),
                (TongueDrive, muscle),
                (TipY, tip),
                (Trans, active),
                (Groove, 4.),
                (Velum, 5.),
            ] {
                v.controls.set(k, x);
            }
            let mut audio = vec![0.; (0.085 * rate) as usize];
            v.render(&mut audio);
            assert!(audio.iter().all(|x| x.is_finite() && x.abs() < 0.801));
            any |= audio.iter().any(|x| x.abs() > 0.001);
            let p = v.spatial.as_ref().unwrap();
            assert!(
                p.below.is_finite() && p.below.abs() < 15000.,
                "{} Pa on {i}",
                p.below
            );
            for j in 5..31 {
                for y in p.local_pressure(j) {
                    assert!(y.is_finite());
                    max_p = max_p.max(y.abs());
                }
                assert!((v.shape.opening[j].iter().sum::<f64>() - 1.).abs() < 1e-6);
            }
        }
        audible += usize::from(any);
    }
    println!("{audible} active, local pressure up to {max_p} Pa");
    assert_eq!(audible, N_SCAN);
    assert!(max_p > 0.01);
}

#[test]
fn moving_3d_is_block_independent_and_other_solvers_ignore_strip_detail() {
    let run = |solver, detail, block| {
        let mut c = Controls::default();
        c.set(StripDetail, detail);
        c.set(TongueDrive, 1.);
        c.set(Trans, 67.);
        c.set(NeckContact, 1.);
        let mut v = Voice::new(48000., solver, c);
        let mut out = vec![0.; 14400];
        for x in out.chunks_mut(block) {
            v.render(x);
        }
        out
    };
    for s in [
        Solver::Spatial,
        Solver::Moving,
        Solver::Branched,
        Solver::Reference,
    ] {
        let x = run(s, 100., 512);
        let y = run(s, 100., 191);
        assert!(x == y);
        let z = run(s, 0., 512);
        assert_eq!(x != z, s == Solver::Spatial);
    }
}

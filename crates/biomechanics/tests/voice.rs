use chimera_biomechanics::{
    Solver, VIEW_LEN, Voice,
    controls::{Controls, Key::*, SPECS},
};

fn advance(v: &mut Voice, n: usize) {
    let mut x = [0f32; 512];
    for _ in 0..n {
        v.render(&mut x);
        assert!(x.iter().all(|s| s.is_finite() && s.abs() <= 0.801));
        let mut f = [0.; VIEW_LEN];
        v.monitor(&mut f);
        assert!(f.iter().all(|x| x.is_finite()));
        assert!((0.80..1.20).contains(&v.tongue.volume_ratio));
        assert!((0.8..6.5).contains(&v.chest.volume()));
    }
}
#[test]
fn audio_is_independent_of_host_chunking() {
    for solver in [
        Solver::Moving,
        Solver::Branched,
        Solver::Reference,
        Solver::Spatial,
    ] {
        let mut a = Voice::new(48000., solver, Controls::default());
        let mut b = Voice::new(48000., solver, Controls::default());
        let mut x = vec![0.; 16000];
        let mut y = vec![0.; 16000];
        a.render(&mut x);
        for slice in y.chunks_mut(113) {
            b.render(slice);
        }
        assert_eq!(x, y);
        assert!((75.0..270.).contains(&a.frequency()));
        assert!(a.rms2 > 1e-5);
    }
}
#[test]
fn physical_limits_and_contrasts() {
    for solver in [
        Solver::Moving,
        Solver::Branched,
        Solver::Reference,
        Solver::Spatial,
    ] {
        let mut v = Voice::new(48000., solver, Controls::default());
        advance(&mut v, 60);
        let f = v.frequency();
        let gas = v.chest.gas_l;
        v.controls.set(FoldDrive, 1.);
        v.controls.set(CT, 65.);
        advance(&mut v, 55);
        println!("{solver:?}: f {f} then CT65 {} Q {}", v.frequency(), v.flow);
        assert!(v.frequency() > 1.12 * f);
        v.controls.set(Inhale, 1.);
        advance(&mut v, 95);
        println!(
            "{solver:?}: gas {gas} now {} flow {} f {}",
            v.chest.gas_l,
            v.flow,
            v.frequency()
        );
        assert!(v.chest.gas_l > gas && v.flow < 0. && v.frequency() == 0.);
        v.controls.set(Inhale, 0.);
        v.controls.set(FoldDrive, 0.);
        advance(&mut v, 45);
        assert!(v.frequency() > 70.);
        if solver != Solver::Reference {
            v.controls.set(LipGap, -22.);
            advance(&mut v, 65);
            assert!(v.flow.abs() < 5. && v.frequency() == 0.);
            v.controls.set(Velum, 65.);
            advance(&mut v, 50);
            assert!(v.flow > 60. && v.frequency() > 70.);
        }
    }
}
#[test]
fn extremes() {
    let mut random = 187u32;
    for solver in [
        Solver::Moving,
        Solver::Branched,
        Solver::Spatial,
        Solver::Reference,
    ] {
        for sr in [16000., 44100., 48000., 96000.] {
            let mut v = Voice::new(sr, solver, Controls::default());
            let mut min_j: f64 = 1.;
            for n in 0..40 {
                for (i, s) in SPECS.iter().enumerate() {
                    random = random.wrapping_mul(1664525).wrapping_add(1013904223);
                    let y = if n % 5 == 0 {
                        1.
                    } else if n % 5 == 1 {
                        0.
                    } else {
                        random as f64 / (u32::MAX as f64)
                    };
                    v.controls.set_index(i, s.min + (s.max - s.min) * y);
                }
                advance(&mut v, (sr / 512. / 12.) as usize);
                min_j = min_j.min(v.tongue.min_j);
            }
            println!("{solver:?} {sr} Hz, minimum J {min_j}");
            assert!(min_j > 0.);
        }
    }
}

#[test]
fn a_prepared_spatial_vowel_does_not_click_before_the_pressure_ramp() {
    let mut c = Controls::default();
    for (key, value) in [
        (Scan, 15.),
        (StripDetail, 100.),
        (NeckContact, 1.),
        (FoldDrive, 1.),
        (FoldLayers, 1.),
        (CT, 3.48),
        (TA, 39.7),
        (LCA, 80.1),
        (IA, 98.1),
        (Jaw, 4.),
        (LipGap, 3.),
        (LipRound, -14.),
        (TongueY, -1.7),
        (Larynx, -2.),
        (Epilarynx, 20.),
        (Support, 0.),
        (Cycle, 0.),
    ] {
        c.set(key, value);
    }
    let rms = |x: &[f32]| (x.iter().map(|v| v * v).sum::<f32>() / x.len() as f32).sqrt();
    for rate in [44100., 48000.] {
        let mut x = vec![0.; (0.01 * rate) as usize];
        let mut cold = Voice::new(rate, Solver::Spatial, c.clone());
        cold.render(&mut x);
        let transient = rms(&x);
        let mut v = Voice::new(rate, Solver::Spatial, c.clone());
        v.preview();
        v.render(&mut x);
        let prepared = rms(&x);
        assert!(
            transient > 1e-3 && prepared < 2e-5,
            "{transient} / {prepared}"
        );
        v.controls.set(Support, 9.5);
        for _ in 0..45 {
            v.render(&mut x);
        }
        assert!(rms(&x) > 0.001);
    }
}

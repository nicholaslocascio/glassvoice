//! An audible 15 Hz flutter in a held /i/. The positions of the fold
//! supports stay fixed and only the glottal port drives the 3D resonator.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
    plan,
};
use std::f64::consts::TAU;

fn opening(loss: f64, rate: usize, layers: f64) -> (f64, f64, f64) {
    let mut p = Controls::default();
    assert_eq!(p[AxialLoss], 0.);
    for (k, x) in [
        (FoldSize, 17.5),
        (FoldLength, 16.59464),
        (Thickness, 2.85429),
        (FoldGap, 0.59475),
        (RearGap, 0.52332),
        (Scan, 3.),
        (Jaw, 16.),
        (Larynx, 6.73),
        (LipRound, -24.25),
        (NeckContact, 1.),
        (Protrude, -3.),
        (TipY, -3.),
        (TongueX, -0.91),
        (TongueY, -1.21),
        (StripDetail, 100.),
        (ConstrictionLoss, 100.),
        (FoldLayers, layers),
        (Support, 11.24),
        (Cycle, 0.),
        (Inhale, 0.),
        (FoldDrive, 0.),
        (AxialLoss, loss),
    ] {
        p.set(k, x);
    }
    let mut voice = Voice::new(rate as f64, Solver::Spatial, p);
    voice.airway.net.noise_scale = 0.;
    voice.preview();
    let mut block = vec![0.; rate / 2000];
    let mut area = vec![];
    let mut power = 0.;
    for i in 0..2620 {
        voice.render(&mut block);
        assert!(block.iter().all(|v| v.is_finite()));
        if i >= 820 {
            power += block.iter().map(|&x| f64::from(x).powi(2)).sum::<f64>();
            area.push(voice.folds.area_cm2);
        }
    }
    let n = area.len() as f64;
    let mean = area.iter().sum::<f64>() / n;
    let spectrum = |m: usize| {
        let mut a = 0.;
        let mut b = 0.;
        for (i, x) in area.iter().enumerate() {
            let w = TAU * i as f64 / n;
            let y = (x - mean) * (1. - w.cos());
            a += y * (w * m as f64).cos();
            b += y * (w * m as f64).sin();
        }
        a.hypot(b) * 2. / n
    };
    let flutter = (9..19).map(spectrum).fold(0., f64::max);
    let carrier = (225..253).map(spectrum).fold(0., f64::max);
    (flutter, carrier, (power / (n * block.len() as f64)).sqrt())
}

#[test]
fn moving_fold_loses_site_to_site_beating_while_still_voicing() {
    for rate in [16000, 48000] {
        let elastic = opening(0., rate, 1.);
        let linked = opening(10., rate, 1.);
        eprintln!("{rate} elastic {elastic:?}, linked {linked:?}");
        assert!(elastic.0 > 0.001 && linked.0 < 0.05 * elastic.0);
        assert!(linked.1 > 0.035 && linked.2 > 0.01);
    }
    // The standard two-level oscillator already has its own axial viscosity.
    assert_eq!(opening(0., 16000, 0.), opening(65., 16000, 0.));
}

#[test]
fn longitudinal_loss_is_preserved_by_a_sung_or_spoken_plan() {
    let mut c = Controls::default();
    c.set(FoldLayers, 2.);
    c.set(AxialLoss, 16.);
    let mut voice = Voice::new(48000., Solver::Moving, c);
    assert!(voice.perform(plan::phone("a", 1)));
    voice.render(&mut [0.; 3600]);
    assert_eq!(voice.controls[AxialLoss], 16.);
}

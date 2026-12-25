//! Physical pressure sources in the 3D configurations. No EQ or output mix.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
};

fn whispered(solver: Solver, jet: f64, block: usize) -> (Vec<f32>, f64, f64) {
    let mut c = Controls::default();
    c.set(FoldGap, 0.72);
    c.set(RearGap, 1.45);
    c.set(Support, 5.7);
    c.set(JetGlottis, jet);
    let mut v = Voice::new(48000., solver, c);
    let mut x = vec![0.; 25440];
    for a in x.chunks_mut(block) {
        v.render(a);
    }
    let level = v.airway.net.noise_sources().first().map_or(0., |s| s.level);
    (x, v.airway.flow(), level)
}

#[test]
fn glottal_jet_reaches_the_actual_flow_and_the_radiating_mouth() {
    let (dry, u0, l0) = whispered(Solver::Spatial, 0., 768);
    let (air, u1, l1) = whispered(Solver::Spatial, 100., 768);
    let repeated = whispered(Solver::Spatial, 100., 127);
    assert!(repeated.0 == air);
    assert_eq!(u1, repeated.1);
    assert!(l0 == 0. && l1 > 0. && u1 != u0);
    let power = |x: &[f32]| {
        x[18500..]
            .iter()
            .map(|&s| f64::from(s).powi(2))
            .sum::<f64>()
            / (x.len() - 18500) as f64
    };
    assert!(
        power(&air) > 1e-9 && power(&air) > power(&dry) * 100.,
        "dry {}, jet {}",
        power(&dry),
        power(&air)
    );
    // The added source applies only when the 3D cavity replaces the tube.
    for solver in [Solver::Moving, Solver::Branched] {
        assert!(whispered(solver, 0., 768) == whispered(solver, 100., 768));
    }
}

#[test]
fn open_slit_is_quiet_without_a_pressure_difference() {
    let mut c = Controls::default();
    c.set(FoldGap, 2.);
    c.set(JetGlottis, 100.);
    c.set(Support, 0.);
    let mut v = Voice::new(48000., Solver::Spatial, c);
    // Before pressure has developed the source should be silent, even if
    // there is some low-Reynolds-number air motion.
    v.render(&mut [0.; 24]);
    assert_eq!(v.airway.net.noise_sources().len(), 1);
    assert_eq!(v.airway.net.noise_sources()[0].level, 0.);
}

#[test]
fn air_crossing_the_s_constriction_generates_a_local_source_and_a_drop() {
    use chimera_biomechanics::{LIP, TRANSPORT, VIEW_LEN};
    let note = |mouth: f64, loss: f64| {
        let mut c = Controls::default();
        c.set(Scan, 6.);
        c.set(NeckContact, 1.);
        c.set(StripDetail, 100.);
        c.set(Support, 7.);
        c.set(FoldGap, 1.75);
        c.set(RearGap, 1.9);
        c.set(JetMouth, mouth);
        c.set(ConstrictionLoss, loss);
        let mut v = Voice::new(48000., Solver::Spatial, c);
        let mut x = vec![0.; 24000];
        v.render(&mut x);
        let mut frame = [0.; VIEW_LEN];
        v.monitor(&mut frame);
        for p in frame[TRANSPORT..LIP - 3].chunks_exact(3) {
            assert!(
                p.iter().all(|s| s.is_finite() && *s != 0.),
                "no 3D transport {p:?}"
            );
        }
        let q = frame[TRANSPORT + 3 * 16 + 2];
        let power = x[18000..]
            .iter()
            .map(|&s| f64::from(s).powi(2))
            .sum::<f64>()
            / 6000.;
        (q, power)
    };
    let (free, dry) = note(0., 0.);
    let (narrow, hiss) = note(100., 100.);
    assert!(
        narrow > 100. && narrow < 0.9 * free,
        "through {narrow} vs {free}"
    );
    assert!(hiss > 1e-6 && hiss > 100. * dry, "hiss {hiss} vs {dry}");
}

#[test]
fn a_moving_constriction_is_bounded_across_the_mri_postures() {
    use chimera_biomechanics::tract::{N_SCAN, PER_SPEAKER};
    let mut worst: f64 = 0.;
    for i in 0..N_SCAN {
        let mut c = Controls::default();
        for (key, value) in [
            (Scan, i as f64),
            (FoldSize, if i < PER_SPEAKER { 17.5 } else { 11.4 }),
            (NeckContact, 1.),
            (StripDetail, 100.),
            (JetGlottis, 100.),
            (JetMouth, 100.),
            (ConstrictionLoss, 100.),
        ] {
            c.set(key, value);
        }
        let rate = [16000., 22050., 44100., 48000., 96000.][i % 5];
        let mut v = Voice::new(rate, Solver::Spatial, c);
        let mut x = vec![0.; (0.082 * rate) as usize];
        for (key, value) in [(TipY, 8.), (Groove, 6.), (FoldGap, 2.), (Velum, 19.)] {
            v.controls.set(key, value);
            v.render(&mut x);
            assert!(
                x.iter().all(|s| s.is_finite() && s.abs() <= 0.801),
                "waveform {i}"
            );
            let p = v.spatial.as_ref().unwrap().below;
            assert!(p.is_finite() && p.abs() < 15000., "{p} Pa on {i}");
            worst = worst.max(p.abs());
        }
    }
    println!("largest sampled inlet pressure {worst} Pa");
}

#[test]
fn jet_load_changes_the_vibrating_folds_even_with_the_radiated_jet_off() {
    for layers in [0., 1., 2.] {
        let run = |intensity: f64, seed, block| {
            let mut c = Controls::default();
            c.set(FoldLayers, layers);
            c.set(Support, 8.);
            c.set(JetGlottis, 0.);
            c.set(JetLoad, intensity);
            let mut v = Voice::with_unit_seed(48000., Solver::Spatial, c, seed);
            let mut x = vec![0.; 12500];
            for chunk in x.chunks_mut(block) {
                v.render(chunk);
            }
            assert!(x.iter().all(|s| s.is_finite()));
            (x, v.folds.lower_mm, v.folds.area_cm2)
        };
        let base = run(0., 99, 127);
        let loaded = run(6., 99, 768);
        assert!(base.0 != loaded.0 && base.1 != loaded.1 && base.2 != loaded.2);
        assert!(loaded == run(6., 99, 127));
        assert!(loaded.0 != run(6., 100, 127).0);
    }
}

#[test]
fn wake_changes_fold_motion_and_outlet_pressure_without_a_second_port_source() {
    let run = |jet, wake, seed, block| {
        let mut c = Controls::default();
        c.set(FoldLayers, 2.);
        c.set(Scan, 1.);
        c.set(Support, 8.);
        c.set(JetLoad, 0.);
        c.set(JetMouth, 0.);
        c.set(JetGlottis, jet);
        c.set(JetWake, wake);
        c.set(WallLocality, 100.);
        c.set(WallSound, 0.);
        let mut v = Voice::with_unit_seed(48000., Solver::Spatial, c, seed);
        let mut y = vec![0.; 16200];
        for chunk in y.chunks_mut(block) {
            v.render(chunk);
        }
        assert!(v.airway.net.noise_sources().is_empty());
        assert!(y.iter().all(|s| s.is_finite()));
        (y, v.folds.area_cm2, v.airway.flow())
    };
    let off = run(0., 0., 1234, 128);
    assert!(off == run(0., 100., 1234, 641));
    let awake = run(100., 100., 1234, 641);
    assert!(off.0 != awake.0 && off.1 != awake.1 && off.2 != awake.2);
    assert!(awake == run(100., 100., 1234, 128));
    assert!(awake != run(100., 100., 324, 128));
}

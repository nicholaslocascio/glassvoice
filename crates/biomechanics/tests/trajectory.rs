use chimera_biomechanics::{
    Solver, VIEW_LEN, Voice, WEIGHTS,
    controls::{Controls, Key::*},
};

#[test]
fn fitted_gestures_reach_short_targets_and_do_not_change_manual_timing() {
    for rate in [16000, 48000] {
        for timeline in [false, true] {
            let mut c = Controls::default();
            c.set(Trajectory, if timeline { 1. } else { 0. });
            c.set(Scan, 1.);
            let mut v = Voice::new(rate as f64, Solver::Branched, c);
            let mut view = [0.; VIEW_LEN];
            let mut block = vec![0.; rate / 50];
            v.controls.set(Scan, 3.);
            for k in 1..=9 {
                v.render(&mut block);
                v.monitor(&mut view);
                assert!(block.iter().all(|x| x.is_finite()));
                let from = view[WEIGHTS + 1];
                let to = view[WEIGHTS + 3];
                assert!((from + to - 1.).abs() < 1e-5);
                if k == 1 {
                    assert!(to > 0. && to < 0.5);
                }
                if k == 4 {
                    if timeline {
                        assert_eq!(to, 1.);
                    } else {
                        assert!(to > 0.45 && to < 0.8);
                    }
                }
            }
            assert_eq!(view[WEIGHTS + 3], 1.);
        }
    }
}

#[test]
fn slow_comparison_preserves_the_fem_and_airway_state_between_postures() {
    for solver in [Solver::Branched, Solver::Spatial] {
        for (i, j) in [(1, 4), (3, 5), (23, 25), (28, 29)] {
            let mut c = Controls::default();
            c.set(Scan, i as f64);
            c.set(StripDetail, 100.);
            let mut v = Voice::new(48000., solver, c);
            let mut block = [0f32; 960];
            let mut frame = [0.; VIEW_LEN];
            for _ in 0..10 {
                v.render(&mut block);
            }
            let before = v.seconds;
            let length_a = v.shape.base;
            let length_b = chimera_biomechanics::tract::Shape::new(j).base;
            let length = |k: usize| chimera_biomechanics::tract::scans()[k].length;
            let permitted = if i < 22 { 1 } else { 23 };
            assert!(!v.transition_to(if i < 22 { 23 } else { 1 }, 1.0));
            assert!(!v.transition_to(permitted, f64::NAN));
            assert!(!v.transition_to(45, 1.0));
            assert!(!v.transition_to(permitted, 0.));
            assert!(v.transition_to(j, 0.8));
            for n in 1..=40 {
                v.render(&mut block);
                v.monitor(&mut frame);
                let u = n as f64 / 40.;
                let d = u * u * u * (10. + u * (6. * u - 15.));
                assert!((frame[WEIGHTS + j] as f64 - d).abs() < 1e-6);
                assert!((frame[WEIGHTS + i] as f64 - 1. + d).abs() < 1e-6);
                assert!(block.iter().all(|x| x.is_finite()));
                assert!(v.tongue.min_j > 0.3);
                assert!((v.seconds - before - 0.02 * n as f64).abs() < 0.00001);
                // The moving areas include pressure and muscle forces. Only
                // the unloaded geometry has the prescribed cell volumes.
                for k in 0..32 {
                    let volume = (1. - d) * length_a[k] * length(i) + d * length_b[k] * length(j);
                    let full = length(i) + d * (length(j) - length(i));
                    assert!((v.shape.base[k] * full - volume).abs() < 1e-6);
                }
            }
            assert_eq!(frame[WEIGHTS + j], 1.);
            v.controls.set(Scan, i as f64);
            for _ in 0..8 {
                v.render(&mut block);
            }
            v.monitor(&mut frame);
            assert_eq!(frame[WEIGHTS + i], 1.);
        }
    }
}

#[test]
fn fast_spatial_vowels_do_not_whistle_at_the_500_hz_tissue_clock() {
    use chimera_biomechanics::plan::Planner;
    // A 2 ms discontinuity at the moving port can sound like a strong
    // electronic tone despite perfectly matching isolated endpoint vowels.
    let mut c = Controls::default();
    c.set(Scan, 1.);
    c.set(NeckContact, 1.);
    for k in [StripDetail, JetGlottis, JetMouth, ConstrictionLoss] {
        c.set(k, 100.);
    }
    let score = Planner::default().speak("aːiːuːaː", "ipa", 1, 0.58);
    let end = score.end;
    let mut voice = Voice::new(48000., Solver::Spatial, c);
    assert!(voice.perform(score));
    let mut accum = [0_f64; 95];
    let mut frame = [0.; VIEW_LEN];
    let mut prev = [0f32; 22];
    let mut moves = 0;
    let mut peak = 0_f32;
    while voice.seconds < end {
        let mut block = [0f32; 480];
        voice.render(&mut block);
        voice.monitor(&mut frame);
        assert!(block.iter().all(|v| v.is_finite()));
        let current = &frame[WEIGHTS..WEIGHTS + 22];
        if moves == 0 && voice.seconds <= 0.011 {
            prev.copy_from_slice(current);
        }
        if current.iter().zip(prev).any(|(a, b)| (a - b).abs() > 0.04) {
            moves += 1;
            for tick in block.chunks_exact(96) {
                for (p, w) in accum.iter_mut().zip(tick.windows(2)) {
                    *p += f64::from(w[1] - w[0]).powi(2);
                    peak = peak.max(w[0].abs());
                }
            }
        }
        prev.copy_from_slice(current);
    }
    assert!(moves >= 10 && peak > 0.05);
    accum.sort_by(f64::total_cmp);
    let spike = accum[94] / accum[47];
    println!("{moves} moving windows, peak {peak:.4}, max/median phase power {spike:.2}");
    assert!(spike < 4.);
}

#[test]
fn lip_release_does_not_vent_an_artificial_trapped_pocket() {
    use chimera_biomechanics::plan::Planner;
    for (line, speed) in [("a m a n a ŋ a", 0.82), ("apitasakasa", 0.65)] {
        let mut c = Controls::default();
        c.set(Scan, 1.);
        c.set(NeckContact, 1.);
        for k in [StripDetail, JetGlottis, JetMouth, ConstrictionLoss] {
            c.set(k, 100.);
        }
        let score = Planner::default().speak(line, "ipa", 1, speed);
        let mut v = Voice::new(48000., Solver::Spatial, c);
        assert!(v.perform(score));
        let mut closed = 0;
        let mut release = 0;
        let mut peak = 0_f32;
        while v.seconds < 0.64 {
            let mut block = [0_f32; 96];
            v.render(&mut block);
            assert_eq!(v.controls[StripDetail], 100.);
            assert_eq!(v.controls[JetMouth], 100.);
            if v.shape.area[31] == 0. {
                closed += 1;
                assert!(v.spatial.as_ref().unwrap().flow.abs() < 1e-6);
            } else if closed > 0 && release < 14 {
                release += 1;
                for x in block {
                    peak = peak.max(x.abs());
                }
            }
        }
        println!("{line} first release: {closed} sealed steps, peak {peak:.3}");
        assert!(closed > 6 && release == 14);
        assert!(peak > 0.003 && peak < 0.48);
    }
}

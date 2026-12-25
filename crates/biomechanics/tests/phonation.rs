use chimera_biomechanics::{
    Solver, Voice,
    chest::SongBreath,
    controls::{Controls, Key::*},
};

#[test]
fn waveform_and_live_meter_agree_across_block_sizes_and_sample_rates() {
    check_render(1., 273.0..284.0);
    check_render(2., 270.0..275.0);
}

fn check_render(cover: f64, expected: std::ops::Range<f64>) {
    let mut c = Controls::default();
    for (key, value) in [
        (Scan, 1.),
        (FoldLayers, cover),
        (FoldDrive, 1.),
        (CT, 70.),
        (TA, 48.),
        (LCA, 78.),
        (IA, 90.),
    ] {
        c.set(key, value);
    }
    for hz in [16000, 44100, 48000, 96000, 192000] {
        let mut v = Voice::new(hz as f64, Solver::Moving, c.clone());
        let mut w = Voice::new(hz as f64, Solver::Moving, c.clone());
        let mut a = vec![0.; hz * 6 / 10];
        let mut b = vec![0.; a.len()];
        v.render(&mut a);
        for chunk in b.chunks_mut(377) {
            w.render(chunk);
        }
        assert_eq!(a, b);
        assert_eq!(v.frequency(), w.frequency());
        assert!(expected.contains(&v.frequency()), "{hz}: {}", v.frequency());
        assert!(v.rms2 > 1e-5);
    }
}

#[test]
fn prepared_intake_is_driven_by_flow() {
    for profile in [SongBreath::Untrained, SongBreath::Classical] {
        let mut c = Controls::default();
        c.set(Cycle, 0.);
        let mut v = Voice::new(48000., Solver::Moving, c);
        v.prepare_song(profile);
        let start = v.chest.gas_l;
        let mut max = start;
        let mut audio = [0.; 480];
        assert!((start - 3.25).abs() < 1e-6);
        for _ in 0..170 {
            v.render(&mut audio);
            assert!(audio.iter().all(|x| x.is_finite()));
            assert!((v.chest.gas_l + v.chest.exhaled_l - start).abs() < 1e-7);
            max = max.max(v.chest.gas_l);
        }
        assert!(max > start + 0.45 && max > v.chest.gas_l + 0.055);
        assert!(v.sub / 98.0665 > 7. && v.frequency() > 125.);
    }
}

#[test]
fn section_probe_tracks_pressure_speed_and_flow_in_both_directions() {
    use chimera_biomechanics::{TRANSPORT, VIEW_LEN, tract::SECTIONS};
    let mut v = Voice::new(48000., Solver::Moving, Controls::default());
    let mut view = [0.; VIEW_LEN];
    let mut audio = vec![0.; 24000];
    for inhaling in [false, true] {
        v.controls.set(Inhale, if inhaling { 1. } else { 0. });
        v.render(&mut audio);
        v.monitor(&mut view);
        let expect = if inhaling { -1. } else { 1. };
        let data = &view[TRANSPORT..];
        assert!(data.iter().all(|x| x.is_finite()));
        let trachea = data[SECTIONS * 3];
        assert!(trachea > data[3 * (SECTIONS - 1)]);
        if !inhaling {
            assert!((500.0..950.0).contains(&trachea), "{trachea} Pa");
        }
        // The lip end can be resonant. Test the direction of the time
        // average well inside the tract and in the windpipe.
        for (offset, tube) in [
            (0, v.airway.tract.as_ref().unwrap()),
            (SECTIONS, &v.airway.trachea),
        ] {
            for i in 1..tube.n - 1 {
                let station = &data[3 * (i + offset)..];
                let area = v.airway.net.area[tube.node(i)];
                let flow = station[2] as f64;
                let inferred = station[1] as f64 * 100. * area;
                assert!(
                    flow * expect > 15.,
                    "inhaling={inhaling}, station {}: {flow}",
                    i + offset
                );
                assert!(
                    (inferred - flow).abs() < flow.abs() * 0.05,
                    "{inferred} vs {flow}"
                );
            }
        }
    }
}

// Total geometry and muscle drives stay the same throughout this sweep.
// The fundamental must come from the simulated opening under pressure.
#[test]
fn material_changes_the_low_note_without_changing_the_reference_length() {
    let mut p = Controls::default();
    for (key, value) in [
        (Scan, 1.),
        (FoldSize, 18.),
        (FoldLayers, 1.),
        (FoldDrive, 1.),
        (CT, 0.),
        (TA, 74.),
        (LCA, 74.),
        (IA, 87.),
        (PCA, 0.),
        (Support, 5.5),
        (Cycle, 0.),
    ] {
        p.set(key, value);
    }
    assert_eq!(p[FoldStiffness], 100.);
    for rate in [48000, 144000, 192000] {
        let mut pitch = Vec::new();
        for k in [60., 80., 100., 120.] {
            p.set(FoldStiffness, k);
            let mut v = Voice::new(rate as f64, Solver::Branched, p.clone());
            let mut y = vec![0.; rate * 3 / 4];
            v.render(&mut y);
            assert!(y.iter().all(|v| v.is_finite()));
            let f = v.frequency();
            assert_eq!(v.folds.scale, 18. / 15.);
            assert!((78.0..112.).contains(&f), "{rate} {k} {f}");
            pitch.push(f);
        }
        assert!(pitch.windows(2).all(|f| f[1] > f[0] + 4.), "{pitch:?}");
        assert!((80.0..84.).contains(&pitch[0]));
        assert!((97.0..102.).contains(&pitch[2]));
    }
}

#[test]
fn measure_flow_only_at_the_radiating_mouth() {
    for solver in [
        Solver::Moving,
        Solver::Branched,
        Solver::Reference,
        Solver::Spatial,
        Solver::Volume,
    ] {
        let mut v = Voice::new(48000., solver, Controls::default());
        let separate = !matches!(solver, Solver::Moving | Solver::Branched);
        assert_eq!(v.airway.tract.is_none(), separate);
        assert_eq!(v.airway.lips.is_none(), separate);
        let mut peak = 0_f64;
        for _ in 0..110 {
            v.render(&mut [0.; 128]);
            let flow = v.lip_flow();
            assert!(flow.is_finite());
            peak = peak.max(flow.abs());
            if let Some(lips) = v.airway.lips {
                assert_eq!(v.airway.net.radiated_flow(lips), flow);
            }
        }
        assert!(peak > 1., "mouth signal {peak} mL/s");
    }
}

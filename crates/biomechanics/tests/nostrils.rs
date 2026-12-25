//! The oral control is as important as the positive /m/ case. A fader
//! on the radiator can fake silence but cannot pressurize the cavity,
//! suppress transglottal flow, and preserve an isolated /o/.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
};

fn trial(nasal: bool, right: f64, left: f64, rate: f64) -> Voice {
    let mut c = Controls::default();
    for (key, value) in [
        (Scan, if nasal { 1. } else { 4. }),
        (Velum, if nasal { 52. } else { 0. }),
        (LipGap, if nasal { -22. } else { 0. }),
        (PinchRight, right),
        (PinchLeft, left),
        (CT, 12.),
        (TA, 47.),
        (LCA, 74.),
        (IA, 87.),
        (FoldLayers, 1.),
        (FoldDrive, 1.),
        (Cycle, 0.),
        (NeckContact, 1.),
        (StripDetail, 100.),
        (JetMouth, 100.),
        (JetGlottis, 100.),
        (ConstrictionLoss, 100.),
    ] {
        c.set(key, value);
    }
    let mut v = Voice::new(rate, Solver::Spatial, c);
    v.preview();
    v
}

#[derive(Default, Debug)]
struct Measured {
    pressure: f64,
    flow: [f64; 2],
    rms: f64,
}

fn observe(v: &mut Voice, rate: usize, ms: usize) -> Measured {
    let mut state = Measured::default();
    let frames = ms * rate / 1000;
    let mut output = [0.; 4];
    for _ in 0..frames / 4 {
        v.render(&mut output);
        for s in output {
            assert!(s.is_finite() && s.abs() < 0.95);
            state.rms += (s as f64).powi(2);
        }
        state.pressure += v.airway.nasal_pa();
        for (q, value) in state.flow.iter_mut().zip(v.airway.nostril_flows()) {
            *q += value;
        }
    }
    state.rms = (state.rms / frames as f64).sqrt();
    state.pressure *= 4. / frames as f64;
    state.flow = state.flow.map(|q| q * 4. / frames as f64);
    state
}

#[test]
fn a_double_seal_loads_the_folds_then_the_same_hum_resumes() {
    for rate in [16000, 44100, 48000] {
        let mut v = trial(true, 0., 0., rate as f64);
        observe(&mut v, rate, 350);
        let open = observe(&mut v, rate, 120);
        let normal = v.airway.nostril_areas();
        assert!(open.flow[0] > 60. && open.flow[1] > 30.);
        for side in [PinchRight, PinchLeft] {
            v.controls.set(side, 100.);
        }
        observe(&mut v, rate, 620);
        let shut = observe(&mut v, rate, 120);
        eprintln!("rate {rate}  open {open:?}, blocked {shut:?}");
        assert!(shut.pressure > open.pressure + 600.);
        assert_eq!(v.airway.nostril_areas(), [0., 0.]);
        assert!(shut.flow.iter().all(|q| q.abs() < 0.01));
        assert!(shut.rms < 0.001 * open.rms);
        assert!(v.flow.abs() < 3. && v.mouth.x[4] > 45.);
        for side in [PinchRight, PinchLeft] {
            v.controls.set(side, 0.);
        }
        observe(&mut v, rate, 490);
        let back = observe(&mut v, rate, 120);
        assert!((back.rms / open.rms - 1.).abs() < 0.1);
        for (a, b) in normal.into_iter().zip(v.airway.nostril_areas()) {
            assert!((a - b).abs() < 0.01);
        }
    }
}

#[test]
fn holding_an_oral_vowel_keeps_the_same_audio_with_either_nasal_boundary() {
    let mut open = trial(false, 0., 0., 48000.);
    let mut sealed = trial(false, 100., 100., 48000.);
    let mut x = [0.; 960];
    let mut y = [0.; 960];
    for _ in 0..35 {
        open.render(&mut x);
        sealed.render(&mut y);
        assert_eq!(x, y);
    }
    assert_eq!(sealed.airway.nostril_areas(), [0., 0.]);
    assert!(x.iter().any(|v| v.abs() > 0.01));
}

#[test]
fn the_two_outlets_and_the_velar_port_are_independent() {
    for side in 0..2 {
        let mut v = trial(
            true,
            if side == 0 { 100. } else { 0. },
            if side == 1 { 100. } else { 0. },
            48000.,
        );
        observe(&mut v, 48000, 350);
        let note = observe(&mut v, 48000, 120);
        let aperture = v.airway.nostril_areas();
        assert_eq!(aperture[side], 0.);
        assert!(aperture[1 - side] > 50. && note.flow[1 - side] > 95.);
        assert!(note.flow[side].abs() < 0.01 && note.rms > 0.003);
        assert!(v.mouth.x[4] > 45.);
    }
}

#[test]
fn the_vibrating_wall_stays_audible_while_a_closed_hum_runs_down() {
    // Two receivers on the same physics. The first listens only to the
    // openings. The second also hears the pressure-driven mobile lining.
    let mut exits = trial(true, 0., 0., 48000.);
    let mut other = exits.controls.clone();
    other.set(WallSound, 100.);
    let mut both = Voice::new(48000., Solver::Spatial, other);
    both.preview();
    let mut previous = 0.;
    let mut max_expansion: f64 = 0.;
    let mut sealed_time = None;
    let mut tail = 0.;
    let mut last = 0.;
    let mut drive = [0.; 2];
    let mut moving = 0.;
    let mut returned = 0.;
    for j in 0..1700 {
        if j == 400 || j == 1420 {
            for v in [&mut exits, &mut both] {
                for side in [PinchRight, PinchLeft] {
                    v.controls.set(side, if j == 400 { 100. } else { 0. });
                }
            }
        }
        let mut raw = [0.; 48];
        let mut observed = [0.; 48];
        exits.render(&mut raw);
        both.render(&mut observed);
        assert_eq!(exits.airway.sub(), both.airway.sub());
        assert_eq!(exits.airway.supra(), both.airway.supra());
        assert_eq!(exits.folds.area_cm2, both.folds.area_cm2);
        assert_eq!(raw[47], both.pressure_monitor(0.));
        assert_eq!(observed[47], both.pressure_monitor(1.));
        let (volume, _) = both.spatial.as_ref().unwrap().lining_motion();
        max_expansion = max_expansion.max(volume);
        if j == 399 {
            previous = volume;
        }
        let pressure = both.airway.sub() - both.airway.supra();
        if (300..400).contains(&j) {
            drive[0] += pressure / 100.;
        }
        if both.airway.nostril_areas() == [0., 0.] {
            let elapsed = j - *sealed_time.get_or_insert(j);
            if (10..40).contains(&elapsed) {
                assert!(raw.iter().all(|s| s.abs() < 2e-5));
                tail += (both.wall_monitor() as f64).powi(2);
                moving += (volume - previous).abs();
            }
        }
        if (1220..1320).contains(&j) {
            drive[1] += pressure / 100.;
            last += (observed[47] as f64).powi(2);
        }
        if j >= 1600 {
            returned += (observed[47] as f64).powi(2);
        }
    }
    assert!((440..520).contains(&sealed_time.unwrap()));
    assert!(drive[0] > 450. && drive[1] < 90., "{drive:?}");
    assert!(max_expansion > previous + 1. && moving > 1.);
    assert!(
        tail > 1e-6 && last < tail * 0.001 && returned > 0.001,
        "{tail} {last} {returned}"
    );
}

#[test]
fn a_pinhole_is_a_resistive_path_not_a_gain_adjustment() {
    let mut closed = trial(true, 100., 100., 48000.);
    let mut leak = trial(true, 86., 100., 48000.);
    for voice in [&mut closed, &mut leak] {
        voice.controls.set(WallSound, 100.);
        observe(voice, 48000, 920);
    }
    let [a, b] = leak.airway.nostril_areas();
    assert!((1.7..2.1).contains(&a) && b == 0.);
    let x = observe(&mut closed, 48000, 160);
    let y = observe(&mut leak, 48000, 160);
    assert!(x.pressure - y.pressure > 150.);
    assert!(y.flow[0] > 45. && y.flow[1].abs() < 0.01);
    assert!(y.rms > x.rms * 50. && y.rms > 0.0005);
}

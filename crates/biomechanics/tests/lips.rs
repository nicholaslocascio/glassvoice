//! Contact within a labiodental constriction and movement of the outer
//! aperture are different observables. Compare against the dynamic model,
//! without inferring physiological force measurements from the recording.
use chimera_biomechanics::{
    LIP, MOTOR, Solver, VIEW_LEN, Voice,
    controls::{
        Controls,
        Key::{self, *},
    },
    lips,
};
fn setup(scan: usize) -> Controls {
    let mut c = Controls::default();
    for (k, x) in [
        (Scan, scan as f64),
        (Support, 8.),
        (Cycle, 0.),
        (TongueDrive, 1.),
        (MouthDrive, 1.),
        (JawDrive, 1.),
        (PalateDrive, 1.),
        (FoldDrive, 1.),
        (FoldLayers, 1.),
        (Levator, 68.),
        (FoldSize, if scan < 22 { 17.5 } else { 11.4 }),
        (CT, 12.),
        (TA, 26.),
        (LCA, 24.),
        (IA, 39.),
        (PCA, 42.),
    ] {
        c.set(k, x)
    }
    c
}
fn activate(c: &mut Controls, scale: f64) {
    for (key, v) in lips::MUSCLES.into_iter().zip([20., 20., 40., 30.]) {
        c.set(key, v * scale);
    }
}
fn read(voice: &Voice, key: Key) -> (f32, f32) {
    let mut out = [0.; VIEW_LEN];
    voice.monitor(&mut out);
    let data = out[MOTOR..]
        .chunks_exact(5)
        .find(|r| r[0] as usize == key as usize)
        .unwrap();
    (data[3], data[4])
}

#[test]
fn force_and_position_are_independent_routes_to_a_moving_margin() {
    let mut c = setup(34);
    for (key, axis) in [
        (Mentalis, 1),
        (MarginalLower, 2),
        (LabiiSuperioris, 0),
        (AlarLift, 0),
    ] {
        c.set(key, 26.);
        let mut v = Voice::new(48000., Solver::Branched, c.clone());
        v.preview();
        let (force, length) = read(&v, key);
        assert!(v.mouth.lips.q[axis] > 0.8 && force > 0.06 && length > 10.);
        c.set(key, 0.);
    }
    activate(&mut c, 1.);
    c.set(MouthDrive, 0.);
    c.set(UpperLift, 4.);
    let mut v = Voice::new(48000., Solver::Branched, c);
    v.render(&mut [0.; 12000]);
    assert!((v.mouth.lips.q[0] - 4.).abs() < 0.02);
    assert!(v.mouth.lips.q[1].abs() < 0.01);
    for k in lips::MUSCLES {
        assert_eq!(read(&v, k).0, 0.);
    }
    v.controls.set(LowerTuck, 5.);
    v.render(&mut [0.; 12000]);
    assert!(v.mouth.lips.q[2] > 3.);
}

#[test]
fn central_incisor_contact_still_has_air_at_the_sides() {
    let mut c = setup(34);
    activate(&mut c, 1.);
    let mut v = Voice::new(48000., Solver::Branched, c);
    v.render(&mut [0.; 24000]);
    let s = v.shape.lip_slot;
    let mut out = [0.; VIEW_LEN];
    v.monitor(&mut out);
    assert!(s.gap[2] == 0. && s.reaction > 0.);
    assert!(s.gap[0] > 0. && s.gap[4] > 0.);
    assert!(out[2] > 130. && out[2] < 440.);
    let integrated = s.width * s.gap.iter().sum::<f64>() / 5.;
    assert!((integrated - s.area).abs() < 1e-6);
    assert!((v.shape.minima(&v.shape.area)[30] - integrated).abs() < 0.05);
    assert!((out[LIP + 3] as f64 - integrated).abs() < 0.01);
    assert!(v.shape.area[31] > s.area * 5.);
    v.controls.set(Orbicularis, 60.);
    v.render(&mut [0.; 24000]);
    v.monitor(&mut out);
    assert!(out[2].abs() < 4. && out[23] < 1e-7);
}

#[test]
fn acoustic_energy_moves_up_with_a_fast_incident_jet() {
    fn energy(strength: f64) -> f64 {
        let mut c = setup(34);
        activate(&mut c, strength);
        let mut v = Voice::new(48000., Solver::Branched, c);
        let mut sound = [0.; 19200];
        v.render(&mut sound);
        v.render(&mut sound);
        // Normalized first-difference energy is monotone in spectral
        // frequency below Nyquist. Gain alone cannot improve it.
        let total = sound.iter().map(|x| x * x).sum::<f32>();
        assert!(total > 1e-5);
        f64::from(sound.windows(2).map(|w| (w[1] - w[0]).powi(2)).sum::<f32>() / total)
    }
    assert!(energy(1.) > energy(0.) * 2.);
}

#[test]
fn lip_hiss_is_independent_of_render_block_and_finite_across_rates() {
    for fs in [16000., 44100., 48000., 96000.] {
        let mut c = setup(12);
        activate(&mut c, 1.5);
        c.set(Orbicularis, 27.);
        let mut a = Voice::new(fs, Solver::Branched, c.clone());
        let mut b = Voice::new(fs, Solver::Branched, c);
        let mut x = vec![0.; (fs * 0.36) as usize];
        let mut y = x.clone();
        a.render(&mut x);
        for frame in y.chunks_mut(117) {
            b.render(frame)
        }
        assert!(x.iter().all(|v| v.is_finite()) && x == y);
        assert!(x[x.len() / 2..].iter().any(|v| v.abs() > 1e-4));
    }
}

fn spatial_f(edge: f64, oral: f64) -> Controls {
    let mut c = setup(34);
    activate(&mut c, 1.5);
    for (k, v) in [
        (NeckContact, 1.),
        (StripDetail, 100.),
        (ConstrictionLoss, 100.),
        (JetGlottis, 100.),
        (JetMouth, oral),
        (IncisorJet, edge),
    ] {
        c.set(k, v);
    }
    c
}

#[test]
fn spatial_exposed_margin_radiates_without_changing_airflow_or_contact() {
    use chimera_biomechanics::outlets::OutletProbe;
    let mut a = Voice::new(48000., Solver::Spatial, spatial_f(0., 100.));
    let mut b = Voice::new(48000., Solver::Spatial, spatial_f(100., 100.));
    let mut pa = OutletProbe::new(&a);
    let mut pb = OutletProbe::new(&b);
    let mut difference = 0.;
    for _ in 0..19200 {
        let x = pa.sample(&mut a);
        let y = pb.sample(&mut b);
        assert!(x[0].is_finite() && y[0].is_finite());
        assert_eq!(a.lip_flow(), b.lip_flow());
        assert_eq!(a.folds.contact_n, b.folds.contact_n);
        assert!((x[2] - y[2]).abs() < 1e-6);
        assert_eq!(x[3], y[3]);
        difference += (x[1] - y[1]).powi(2);
    }
    assert!(b.shape.lip_slot.reaction > 0.);
    assert!(b.shape.lip_slot.area > 0.);
    assert!(difference > 1e-4, "missing edge pressure: {difference}");
}

#[test]
fn spatial_lip_edge_obeys_the_oral_jet_switch_and_host_blocks() {
    for (fs, jet) in [(16000., 100.), (48000., 0.), (48000., 100.)] {
        let mut a = Voice::new(fs, Solver::Spatial, spatial_f(100., jet));
        let mut b = Voice::new(fs, Solver::Spatial, spatial_f(jet, jet));
        let mut x = vec![0.; (fs * 0.29) as usize];
        let mut y = x.clone();
        a.render(&mut x);
        for frame in y.chunks_mut(117) {
            b.render(frame)
        }
        assert!(x.iter().all(|v| v.is_finite()) && x == y);
    }
}

//! Measure the registered cage while moving. A finite sound and a
//! plausible outline can both hide a folded or collapsing element.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
    tract::{N_SCAN, PER_SPEAKER},
};

fn rest(i: usize) -> Controls {
    let mut c = Controls::default();
    c.set(Scan, i as f64);
    c.set(NeckContact, 1.);
    c.set(Cycle, 0.);
    c.set(FoldSize, if i < PER_SPEAKER { 17.5 } else { 11.4 });
    c
}

fn contact(v: &Voice) -> [f32; 4] {
    v.tongue.root_contact(v.mouth.skeleton.anchors()[1] * 0.001)
}

fn opposed(i: usize) -> Controls {
    let mut c = rest(i);
    // Reproduces four nodes of a posterior element becoming
    // coplanar on the rising hyoid, especially in S2.
    for (k, x) in [
        (HyoidX, 13.),
        (HyoidY, 14.),
        (Jaw, 20.),
        (Larynx, 10.),
        (Groove, 8.),
        (TongueY, -16.),
        (TongueX, -14.),
        (RootX, -12.),
        (TipY, -12.),
        (TipX, -15.),
    ] {
        c.set(k, x);
    }
    c
}

#[test]
fn pressed_root_does_not_crush_the_tongue() {
    let mut smallest = 1f64;
    let mut error = 0f64;
    let mut force = 0f32;
    for i in 0..N_SCAN {
        let c = opposed(i);
        let mut v = Voice::new(48000., Solver::Moving, c);
        for j in 0..185 {
            if j == 98 {
                v.controls = rest(i);
                v.controls.set(TongueDrive, 1.);
                v.controls.set(JawDrive, 1.);
                v.controls.set(Hyo, 94.);
                v.controls.set(GGP, 75.);
                v.controls.set(Stylo, 82.);
                v.controls.set(Infrahyoid, 92.);
                assert!(
                    v.transition_to(i / PER_SPEAKER * PER_SPEAKER + (i + 9) % PER_SPEAKER, 0.1)
                );
            }
            let mut audio = [0.; 96];
            v.render(&mut audio);
            assert!(audio.iter().all(|y| y.is_finite()));
            let [on, margin, _, load] = contact(&v);
            assert_eq!(on, 1.);
            assert!(margin >= -0.00001 && load.is_finite());
            force = force.max(load);
            let t = &v.tongue;
            assert!(t.min_j.is_finite() && t.volume_ratio.is_finite());
            smallest = smallest.min(t.min_j);
            error = error.max((t.volume_ratio - 1.).abs());
        }
    }
    println!("min J {smallest:.4}, max volume deviation {error:.7}, peak normal load {force:.3} N");
    assert!(smallest > 0.47 && error < 0.01 && force > 1.);
}

#[test]
fn every_unloaded_posture_keeps_its_original_volume_and_air() {
    for i in 0..N_SCAN {
        let mut c = rest(i);
        let mut voice = Voice::new(48000., Solver::Branched, c.clone());
        voice.preview();
        c.set(NeckContact, 0.);
        let old = Voice::new(48000., Solver::Branched, c);
        assert!((voice.tongue.rest_ml - old.tongue.rest_ml).abs() < 0.0001);
        assert!((1. - voice.tongue.volume_ratio).abs() < 0.00001);
        assert!(voice.tongue.min_j > 0.9999);
        let [on, margin, n, load] = contact(&voice);
        assert_eq!([on, n, load], [1., 0., 0.]);
        assert!(margin > 0.2);
        for (&now, &base) in voice.shape.area.iter().zip(&old.shape.area) {
            assert!((now - base).abs() < 0.01, "{i}: {now} vs {base}");
        }
    }
}

#[test]
fn toggling_the_collision_model_during_speech() {
    let mut scale = 0f64;
    let mut parts = [1f64; 2];
    let mut indices = [(0, 0); 2];
    for i in 0..N_SCAN {
        let c = opposed(i);
        let mut v = Voice::new(48000., Solver::Branched, c);
        v.preview();
        let start = i / PER_SPEAKER * PER_SPEAKER;
        for j in 0..108 {
            if j == 4 {
                v.transition_to(start + (i + 13) % PER_SPEAKER, 0.09);
            }
            if j == 22 {
                v.transition_to(start + (i + 7) % PER_SPEAKER, 0.09);
            }
            let on = !(j < 7 || (24..40).contains(&j));
            v.controls.set(NeckContact, f64::from(on));
            if j == 50 {
                v.controls.set(TongueDrive, 1.);
                v.controls.set(JawDrive, 1.);
                v.controls.set(Suprahyoid, 90.);
                v.controls.set(GGP, 100.);
                v.controls.set(SL, 92.);
            }
            let mut x = [0.; 96];
            v.render(&mut x);
            assert!(x.iter().all(|v| v.is_finite()));
            let t = &v.tongue;
            if t.min_j < parts[on as usize] {
                indices[on as usize] = (i, j);
                parts[on as usize] = t.min_j;
            }
            assert!(t.min_j.is_finite() && t.volume_ratio.is_finite());
            if on {
                scale = scale.max((1. - t.volume_ratio).abs());
            }
        }
    }
    println!("toggle volume error {scale:.5}, minimum J (off, on) {parts:?} at {indices:?}");
    assert!(parts[0] > 0.1 && parts[1] > 0.40 && scale < 0.01);
}

#[test]
fn active_contact_while_stretching_the_folds() {
    let mut minimum = 1f64;
    // Large larynx and a short pharynx. The raised greater horns
    // previously passed through the tongue with a fixed height stop.
    for i in [1, 17, 22, 23, 26, 30, 36, 41] {
        let mut c = opposed(i);
        c.set(FoldSize, 18.);
        c.set(FoldLength, 12.5);
        let mut voice = Voice::new(44100., Solver::Moving, c);
        voice.preview();
        let mut x = [0.; 88];
        for j in 0..150 {
            voice
                .controls
                .set(FoldLength, if j < 83 { 19.5 } else { 12.5 });
            voice.render(&mut x);
            minimum = minimum.min(voice.tongue.min_j);
            assert!(x.iter().all(|p| p.is_finite()));
            assert!((voice.tongue.volume_ratio - 1.).abs() < 0.015);
            assert!(contact(&voice)[1] > -0.00001);
        }
    }
    println!("fold sweep minimum J {minimum:.4}");
    assert!(minimum > 0.35);
}

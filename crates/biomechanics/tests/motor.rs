use chimera_biomechanics::{
    MOTOR, Solver, VIEW_LEN, Voice,
    controls::{
        Controls,
        Key::{self, *},
        SPECS,
    },
};
fn state(v: &Voice) -> [f32; VIEW_LEN] {
    let mut frame = [-100.; VIEW_LEN];
    v.monitor(&mut frame);
    frame
}
fn read(view: &[f32], key: Key) -> [f32; 4] {
    let row = view[MOTOR..]
        .chunks_exact(5)
        .find(|m| m[0] as usize == key as usize)
        .unwrap();
    row[1..].try_into().unwrap()
}

#[test]
fn postural_commands_do_not_create_fictitious_muscle_activity() {
    let mut c = Controls::default();
    for k in [JawDrive, TongueDrive, FoldDrive, MouthDrive, PalateDrive] {
        c.set(k, 0.);
    }
    let mut voice = Voice::new(48000., Solver::Branched, c);
    voice.render(&mut [0.; 4800]);
    let view = state(&voice);
    let mut used = [false; chimera_biomechanics::controls::N];
    for row in view[MOTOR..].chunks_exact(5) {
        let k = row[0] as usize;
        assert!(!used[k]);
        used[k] = true;
        assert!(row.iter().all(|v| v.is_finite()));
        assert_eq!(SPECS[k].unit, "%");
        if !["Diaphragm", "Abdominal", "ExternalIC", "InternalIC"].contains(&SPECS[k].key) {
            assert_eq!(&row[1..4], &[0., 0., 0.], "{}", SPECS[k].key);
        }
    }
    assert_eq!(used.iter().filter(|&&v| v).count(), 41);
}

#[test]
fn snapshots_keep_command_activation_contraction_and_load_distinct() {
    let mut c = Controls::default();
    for k in [
        Trajectory,
        JawDrive,
        TongueDrive,
        FoldDrive,
        MouthDrive,
        PalateDrive,
    ] {
        c.set(k, 1.);
    }
    let keys = [CT, Masseter, SL, GGP, Levator, Orbicularis];
    for k in keys {
        c.set(k, 0.);
    }
    let mut v = Voice::new(48000., Solver::Branched, c);
    v.render(&mut [0.; 9600]);
    let before = state(&v);
    for k in keys {
        v.controls.set(k, 32.);
    }
    v.render(&mut [0.; 192]);
    let onset = state(&v);
    v.render(&mut [0.; 14400]);
    let steady = state(&v);
    for k in keys {
        let [cmd, act, _, _] = read(&onset, k);
        assert_eq!(cmd, 32.);
        assert!(act > 0. && act < cmd, "{k:?} {act}");
        let [_, a, f, l] = read(&steady, k);
        assert!((a - 32.).abs() < 0.01);
        assert!(f > 0., "{k:?} {f}");
        if matches!(k, CT | Masseter) {
            assert!(l > 5.);
            assert_ne!(l, read(&before, k)[3]);
        }
    }
    assert_eq!(read(&steady, CT)[2], steady[57]);
    assert_eq!(read(&steady, Masseter)[2], steady[99]);
    assert!(read(&onset, Levator)[1] < read(&onset, CT)[1]);
    // Inspiration suppresses adductor activity and recruits PCA while the
    // input commands remain unchanged.
    v.controls.set(Inhale, 1.);
    v.render(&mut [0.; 14400]);
    let breath = state(&v);
    let [cmd, act, _, _] = read(&breath, PCA);
    assert_eq!(cmd, 0.);
    assert!(act > 85.);
    assert!(read(&breath, IA)[1] < 1.);
    assert!(read(&breath, Diaphragm)[2] > 1.);
}

use chimera_biomechanics::{
    SLING, Solver, VIEW_LEN, Voice, WINDPIPE,
    controls::{Controls, Key::*},
    registration::{CELLS, Registration},
    tract::N_SCAN,
};

#[test]
fn the_visible_and_acoustic_windpipe_share_the_elevating_larynx() {
    for i in 0..N_SCAN {
        let mut c = Controls::default();
        c.set(Scan, i as f64);
        let mut voice = Voice::new(48000., Solver::Moving, c);
        let mut lengths = [0.; 2];
        for (j, lift) in [-6., 6.].into_iter().enumerate() {
            voice.controls.set(Larynx, lift);
            voice.preview();
            let mut f = [0.; VIEW_LEN];
            voice.monitor(&mut f);
            let start = Registration::at(i);
            assert!((start.glottis[1] + lift - f[WINDPIPE + 3 * CELLS + 1] as f64).abs() < 0.1);
            let a = &voice.airway;
            let mut length = 0.;
            for k in 0..CELLS {
                let p = WINDPIPE + k * 3;
                let dx = (f[p + 3] - f[p]) as f64;
                let dy = (f[p + 4] - f[p + 1]) as f64;
                assert!(dy > 0.);
                length += chimera::math::sqrt(dx * dx + dy * dy);
                let u = f[p + 2] as f64;
                let v = f[p + 5] as f64;
                let area = chimera::math::PI * (u * u + u * v + v * v) / 300.;
                assert!((a.windpipe.area[k] - area).abs() < 1e-5);
            }
            assert!((length - a.net.tube_length[a.trachea.index] * 10.).abs() < 0.001);
            lengths[j] = length;
        }
        assert!(
            (11.5..12.4).contains(&(lengths[1] - lengths[0])),
            "{i} {lengths:?}"
        );
    }
}

#[test]
fn velar_origins_are_stationary_while_the_sling_moves() {
    let mut voice = Voice::new(48000., Solver::Moving, Controls::default());
    let mut read = |command| {
        voice.controls.set(Velum, command);
        voice.preview();
        let mut frame = [0.; VIEW_LEN];
        voice.monitor(&mut frame);
        frame
    };
    let closed = read(0.);
    let open = read(94.);
    for j in [SLING, SLING + 9] {
        assert_eq!(&closed[j..j + 6], &open[j..j + 6]);
        // At either lateral insertion the normalized gap profile is 0.61.
        // The integral has width 26 mm * (1 + 2*(.61+.91)) / 6.
        let excursion = 94.0 * 0.61 / (26. * 4.04 / 6.);
        assert!((open[j + 6] - closed[j + 6] - 0.78 * excursion).abs() < 0.025);
        assert!((open[j + 7] - closed[j + 7] + 0.819 * excursion).abs() < 0.025);
    }
}

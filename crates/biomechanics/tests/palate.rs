use chimera::airway::frequency::find_peaks;
use chimera_biomechanics::{
    Solver, Voice,
    airway::{Airway, response},
    controls::{Controls, Key::*},
    tongue::Tongue,
    tract::Shape,
    velum::Palate,
};
fn settle(c: &Controls, pressure: f64) -> Palate {
    let mut palate = Palate::default();
    let tongue = Tongue::new(c[Scan] as usize);
    for _ in 0..250 {
        palate.step(c, 0.002, pressure, &tongue);
    }
    palate
}
#[test]
fn velar_opening_is_an_integral_not_a_command() {
    let mut c = Controls::default();
    for i in [1, 23] {
        c.set(Scan, i as f64);
        for goal in [0., 20., 60., 100.] {
            c.set(Velum, goal);
            c.set(PalateBalance, 60.);
            let p = settle(&c, 0.);
            let estimated = p
                .clearance
                .windows(2)
                .map(|w| (w[0] + w[1]) * 0.5 * p.width() / 6.)
                .sum::<f64>();
            assert!((p.aperture - estimated).abs() < 1e-7 && (estimated - goal).abs() < 0.03);
            if goal > 0. {
                assert!(p.clearance[5] > p.clearance[1]);
                let resisted = settle(&c, 880.);
                assert!(resisted.aperture < p.aperture);
            }
        }
    }
}
#[test]
fn sling_pressure_and_opposing_muscles() {
    let mut c = Controls::default();
    c.set(PalateDrive, 1.);
    let pose = |xs: &[(chimera_biomechanics::controls::Key, f64)]| {
        let mut p = c.clone();
        p.set(Levator, 0.);
        for &(key, value) in xs {
            p.set(key, value);
        }
        settle(&p, 0.)
    };
    let rest = pose(&[]);
    let closed = pose(&[(Levator, 90.)]);
    let open = pose(&[(Palatoglossus, 80.)]);
    let pp = pose(&[(Palatopharyngeus, 70.)]);
    let pad = pose(&[(Uvula, 70.)]);
    let wall = pose(&[(Constrictor, 90.)]);
    let tense = pose(&[(TensorVeli, 90.)]);
    for p in [&rest, &closed, &open, &pp, &pad, &wall, &tense] {
        println!(
            "aperture {:0.2}, closure {:0.3} N, mid gap {:0.2}, loads {:0.2?}",
            p.aperture, p.contact, p.clearance[3], p.tension
        );
    }
    assert!(closed.aperture < 0.01 && closed.contact > 0.1 && closed.tension[0] > 0.);
    assert!(rest.aperture > 30. && open.aperture > rest.aperture);
    assert!(open.tongue_forces[2].1 > 0.);
    assert!(pp.wall > 1. && pp.tension[3] > 0.);
    assert!(pad.clearance[3] < rest.clearance[3] && pad.pad > 0.);
    assert!(wall.aperture < rest.aperture);
    assert!(tense.bow > 1. && tense.tension[2] > 0.);
}
#[test]
fn nasal_response_and_left_right_flow() {
    for i in [1, 23] {
        let shape = Shape::new(i);
        let (hz, normal, closed) = response(&shape, 0.);
        assert_eq!(normal, closed);
        let (_, actual, sealed) = response(&shape, 60.);
        let peaks = |v: &[f64]| {
            find_peaks(&hz, v, 80.)
                .into_iter()
                .take(4)
                .map(|p| p.freq.round())
                .collect::<Vec<_>>()
        };
        println!(
            "scan {i} closed {:?} open {:?}",
            peaks(&sealed),
            peaks(&actual)
        );
        assert_eq!(normal, sealed);
        assert_ne!(peaks(&actual), peaks(&sealed));
        let mut a = Airway::new(96000., &shape, false);
        a.set_shape(&shape, 60., 1);
        a.net.snap_to_targets();
        let mut diff = 0.;
        let mut work = [0., 0.];
        for k in 0..12000 {
            if k == 0 {
                a.net.ext_flow[a.tract.unwrap().first_node()] = 1.;
            }
            a.step([0.; 5], 0.);
            let [l, r] = a.nostril_flows();
            diff += (l - r) * (l - r);
            work[0] += l * l;
            work[1] += r * r;
        }
        assert!(diff > 1e-10 && work.iter().all(|x| x.is_finite() && *x > 1e-9));
    }
}
#[test]
fn hum_at_closed_lips_opens_only_with_palate() {
    let mut c = Controls::default();
    c.set(LipGap, -22.);
    c.set(PalateDrive, 1.);
    c.set(Levator, 85.);
    let mut v = Voice::new(48000., Solver::Moving, c);
    v.render(&mut [0.; 24000]);
    let closed = v.mouth.x[4];
    let initial = v.flow;
    v.controls.set(Levator, 0.);
    v.controls.set(Palatoglossus, 45.);
    v.render(&mut [0.; 24000]);
    println!(
        "seal {closed} flow {initial}, open {:0.1} flow {:0.1} peak {:0.1}",
        v.mouth.x[4],
        v.flow,
        v.frequency()
    );
    assert!(closed < 0.01 && initial.abs() < 5.);
    assert!(v.mouth.x[4] > 35. && v.flow > 30. && v.frequency() > 60.);
}

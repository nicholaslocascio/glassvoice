//! Isolate the passive lip and tip from the pitched glottal source. All
//! commands are constant during a measurement. Nothing schedules contacts.
use chimera_biomechanics::{
    HEADER, Solver, VIEW_LEN, Voice,
    controls::{Controls, Key::*},
    moving3d::trill::Site,
};

fn settings(which: Site) -> Controls {
    let mut c = Controls::default();
    let lip = which == Site::Lip;
    for (k, v) in [
        (Scan, if lip { 5. } else { 6. }),
        (LipGap, if lip { -4. } else { 0. }),
        (TrillSite, if lip { 1. } else { 2. }),
        (TrillMass, if lip { 100. } else { 120. }),
        (Support, 9.),
        (Cycle, 0.),
        (FoldDrive, 1.),
        (FoldLayers, 1.),
        (CT, 18.),
        (TA, 43.),
        (LCA, 74.),
        (IA, 86.),
        (PCA, 33.),
        (NeckContact, 1.),
        (StripDetail, 100.),
        (WallSound, 100.),
        (ConstrictionLoss, 100.),
    ] {
        c.set(k, v);
    }
    c
}

fn start(c: Controls, rate: usize) -> Voice {
    let mut v = Voice::new(rate as f64, Solver::Spatial, c);
    v.preview();
    v
}

#[derive(Debug)]
struct CycleStats {
    frequency: f64,
    span: f64,
    close: f64,
    flow: f64,
    power: f64,
    fold_contact: usize,
}
fn measure(v: &mut Voice, rate: usize) -> CycleStats {
    let mut out = [0.; 96];
    let mut frame = [0.; VIEW_LEN];
    let (mut lo, mut hi) = (1e4_f64, -1e4_f64);
    let (mut n, mut first, mut last, mut count, mut closed, mut fold_contact) = (0, 0, 0, 0, 0, 0);
    let (mut q, mut power) = (0., 0.);
    let mut contact = false;
    for i in 0..2000 {
        let audio = &mut out[..rate / 2000];
        v.render(audio);
        assert!(audio.iter().all(|s| s.is_finite() && s.abs() < 1.));
        let t = v.spatial.as_ref().unwrap().trill();
        assert!(t.drop * t.flow >= 0.);
        assert!(t.area() >= 0. && t.area() <= t.limit * t.width + 1.0e-6);
        if i < 800 {
            continue;
        }
        let h = t.h[0].min(t.h[1]);
        if h <= 0. {
            if !contact {
                if n == 0 {
                    first = i;
                }
                last = i;
                n += 1;
            }
            closed += 1;
        }
        if v.folds.contact_n > 1.0e-7 {
            fold_contact += 1;
        }
        contact = h <= 0.;
        lo = lo.min(h);
        hi = hi.max(h);
        q += t.flow;
        power += t.force[0] * t.v[0] + t.force[1] * t.v[1];
        count += 1;
        if i % 3 == 0 {
            v.monitor(&mut frame);
            let j = t.station().unwrap();
            assert_eq!(frame[HEADER + j * 7], t.area() as f32);
            if contact {
                assert_eq!(frame[HEADER + j * 7], 0.);
            }
        }
    }
    let k = 1. / count as f64;
    CycleStats {
        frequency: if n > 1 {
            (n - 1) as f64 * 2000. / (last - first) as f64
        } else {
            0.
        },
        span: hi - lo,
        close: closed as f64 * k,
        flow: q * k,
        power: power * k,
        fold_contact,
    }
}

#[test]
fn steady_unvoiced_breath_drives_both_edges_at_independent_rates() {
    for s in [Site::Lip, Site::Tongue] {
        let base = settings(s);
        let mut v = start(base.clone(), 48000);
        let a = measure(&mut v, 48000);
        println!("{s:?} {a:?}");
        assert!(
            (19. ..40.).contains(&a.frequency) && a.span > 0.8 && (0.09..0.51).contains(&a.close)
        );
        assert!(a.flow > 40. && a.power > 1. && a.fold_contact == 0);
        for rate in [144000, 192000] {
            let b = measure(&mut start(base.clone(), rate), rate);
            println!("{s:?} {rate} {b:?}");
            assert!((b.frequency - a.frequency).abs() < 0.6);
            assert!((b.flow - a.flow).abs() < 6.);
            assert!((b.close - a.close).abs() < 0.045);
        }
        v.controls.set(Support, 0.);
        let tail = measure(&mut v, 48000);
        println!("after breath release {s:?} {tail:?}");
        // Residual ringing decays after support stops. Require cessation of
        // contacts and >95% loss of excursion, even in the first 0.4–1 s.
        assert!(tail.close == 0. && tail.span < 0.05 * a.span && tail.flow.abs() < 1.);
    }
}

#[test]
fn change_stiffness_or_stop_the_instability_at_constant_breath() {
    for s in [Site::Lip, Site::Tongue] {
        for (key, val) in [
            (TrillDamping, 50.),
            (TrillGap, 2.5),
            (Support, 0.),
            (TrillStiffness, 120.),
        ] {
            let mut c = settings(s);
            c.set(key, val);
            let a = measure(&mut start(c, 48000), 48000);
            println!("{s:?} {key:?} {a:?}");
            if key == TrillStiffness {
                assert!(a.frequency > 29. && a.frequency < 42.);
            } else {
                assert!(a.close == 0. && a.span < 0.15);
            }
        }
    }
}

#[test]
fn an_open_edge_recovers_the_unobstructed_field_and_chunks_agree() {
    for s in [Site::Lip, Site::Tongue] {
        let mut c = settings(s);
        c.set(PCA, 0.);
        c.set(Scan, 1.);
        c.set(LipGap, 0.);
        c.set(TrillGap, 12.);
        let mut a = start(c.clone(), 48000);
        c.set(TrillSite, 0.);
        let mut b = start(c, 48000);
        let mut audio = [0.; 9600];
        let mut expected = audio;
        a.render(&mut audio);
        b.render(&mut expected);
        assert!(expected.iter().any(|x| x.abs() > 0.01));
        assert!(
            audio == expected,
            "{s:?} introduced a second loss on an open vowel"
        );
        let mut c = settings(s);
        c.set(PCA, 0.);
        let mut a = start(c.clone(), 48000);
        let mut b = start(c, 48000);
        a.render(&mut audio);
        for block in expected.chunks_mut(107) {
            b.render(block);
        }
        assert!(audio == expected);
    }
}

#[test]
fn the_pressure_valve_cannot_open_a_hard_lip_seal() {
    let mut c = settings(Site::Lip);
    c.set(LipGap, -22.);
    c.set(TrillGap, 12.);
    let mut voice = start(c, 48000);
    assert_eq!(voice.shape.area[31], 0.);
    voice.controls.set(TrillGap, 0.2);
    let mut out = [0.; 240];
    for _ in 0..80 {
        voice.render(&mut out);
        let valve = voice.spatial.as_ref().unwrap().trill();
        assert_eq!(valve.area(), 0.);
        assert_eq!(valve.flow, 0.);
        assert_eq!(voice.lip_flow(), 0.);
    }
    let valve = voice.spatial.as_ref().unwrap().trill();
    assert!(
        valve.h[1] < 6.,
        "spring stopped when the hard closure predated the soft closure: {valve:?}"
    );
}

#[test]
fn pressure_driven_motion_is_bounded_when_the_site_or_drive_changes() {
    for rate in [16000, 44100, 48000, 96000] {
        let mut v = start(settings(Site::Tongue), rate);
        let mut out = [0.; 512];
        let mut pose = [0.; VIEW_LEN];
        for stage in 0..10 {
            let flip = stage % 2 == 1;
            for (k, x) in [
                (TrillGap, if stage % 4 < 2 { -1. } else { 12. }),
                (TrillStiffness, if flip { 40. } else { 250. }),
                (TrillMass, if flip { 60. } else { 200. }),
                (Support, 15.),
                (PCA, if flip { 1. } else { 44. }),
                (TrillDamping, if flip { 2. } else { 80. }),
                (TrillSite, (stage % 3) as f64),
                (JetMouth, 200.),
                (LipJet, if stage < 4 { 0. } else { 100. }),
                (JetGlottis, 200.),
                (Scan, if stage % 4 < 2 { 1. } else { 5. }),
            ] {
                v.controls.set(k, x);
            }
            for _ in 0..8 {
                v.render(&mut out);
                v.monitor(&mut pose);
                assert!(
                    out.iter().all(|x| x.is_finite() && x.abs() < 2.),
                    "rate {rate} stage {stage}"
                );
                let edge = v.spatial.as_ref().unwrap().trill();
                assert!(edge.h.iter().all(|x| x.abs() < 50.) && edge.drop.abs() < 2.0e6);
            }
        }
    }
}

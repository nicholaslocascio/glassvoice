use chimera::phonetics::{self, Plan};
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
    plan,
    tract::PER_SPEAKER,
};
fn singer(s: u8) -> Controls {
    let mut c = Controls::default();
    if s == 2 {
        c.set(FoldSize, 11.4);
        c.set(Scan, (1 + PER_SPEAKER) as f64);
    }
    c
}

fn run(plan: Plan, s: u8, key: &str) {
    exercise(plan, s, key, 0., false, Solver::Moving);
}
fn exercise(plan: Plan, s: u8, key: &str, cover: f64, contact: bool, solver: Solver) {
    let mut params = singer(s);
    params.set(FoldLayers, cover);
    params.set(NeckContact, f64::from(contact));
    if solver == Solver::Spatial {
        for k in [StripDetail, JetGlottis, JetMouth, ConstrictionLoss] {
            params.set(k, 100.);
        }
    }
    let mut v = Voice::new(48000., solver, params);
    let duration = plan.end + 0.19;
    assert!(v.perform(plan));
    let (mut energy, mut peak, mut jac, mut maxpa) = (0.0_f64, 0.0_f64, 1.0_f64, 0.0_f64);
    while v.seconds < duration {
        let mut block = [0f32; 480];
        v.render(&mut block);
        for &x in &block {
            energy += f64::from(x * x);
            peak = peak.max(f64::from(x.abs()));
        }
        jac = jac.min(v.tongue.min_j);
        maxpa = maxpa.max(
            v.pressure()
                .iter()
                .copied()
                .map(f64::abs)
                .fold(0., f64::max),
        );
        assert!(
            energy.is_finite() && v.airway.flow().is_finite() && v.tongue.volume_ratio.is_finite(),
            "{s} /{key}/ at {}",
            v.seconds
        );
        assert_eq!(v.folds.layered, cover > 0.);
        assert_eq!(v.controls[FoldLayers], cover);
        assert_eq!(v.controls[NeckContact], f64::from(contact));
        assert_eq!((v.controls[Scan] as usize / PER_SPEAKER) + 1, s as usize);
    }
    println!(
        "S{s} /{key}/ rms {:.4} peak {peak:.2} J {jac:.3} wall {maxpa:.0} Pa",
        (energy / (duration * 48000.)).sqrt()
    );
    assert!(
        jac > 0. && energy > 1.0e-10,
        "S{s} /{key}/ J {jac:.3}, energy {energy}"
    );
}

#[test]
#[ignore = "exhaustive synthesis of every selectable sound on both speakers"]
fn every_pad() {
    pads(0., false);
}
#[test]
#[ignore = "repeat the full two-speaker sound library with three cover points"]
fn layered_pads() {
    pads(1., false);
}
#[test]
#[ignore = "repeat the full two-speaker sound library with surface flow"]
fn surface_pads() {
    pads(2., false);
}
#[test]
#[ignore = "two speakers with size-dependent larynx contact"]
fn contact_pads() {
    for cover in [0., 1., 2.] {
        pads(cover, true);
    }
}

#[test]
fn contact_reaches_each_cover_and_survives_a_plan() {
    for cover in [0., 1., 2.] {
        exercise(plan::phone("a", 2), 2, "a", cover, true, Solver::Moving);
    }
}
#[test]
#[ignore = "render all pad gestures on both deforming 3D heads"]
fn spatial_pads() {
    library(0., true, Solver::Spatial);
}
fn pads(cover: f64, contact: bool) {
    library(cover, contact, Solver::Moving);
}
fn library(cover: f64, contact: bool, solver: Solver) {
    for s in [1, 2] {
        for label in phonetics::vowel_data::VOWELS
            .iter()
            .map(|v| v.ipa)
            .chain(phonetics::inventory::consonant_symbols().iter().copied())
        {
            exercise(plan::phone(label, s), s, label, cover, contact, solver);
        }
        for beat in &phonetics::beatbox::BEAT_SOUNDS {
            exercise(
                plan::beat(beat.id, s, 98., 0.),
                s,
                beat.id,
                cover,
                contact,
                solver,
            );
        }
    }
}
#[test]
fn between_all_scans() {
    use chimera_biomechanics::tongue::Tongue;
    for i in 0..2 * PER_SPEAKER {
        let start = Tongue::new(i);
        for j in 0..2 * PER_SPEAKER {
            let mut t = start.clone();
            let mut weight = chimera_biomechanics::tract::Transition::new(i);
            for _ in 0..13 {
                t.approach(j, weight.step(j, 0.006, 0.067));
                assert!((weight.weights.iter().sum::<f64>() - 1.).abs() < 1e-9);
            }
            assert_eq!(weight.weights[j], 1.);
        }
    }
}
#[test]
fn phrases() {
    let pl = plan::Planner::default();
    run(
        pl.speak("Hello. Can you hear me?", "en", 1, 0.9),
        1,
        "English",
    );
    run(
        pl.speak("pətɑsaʃun tʃədʒɪwadʔ ŋəlabɪtfçʁ", "ipa", 2, 1.),
        2,
        "IPA",
    );
    run(
        plan::beat("B . t Pf ^K tss ! P! m kch K", 1, 100., 0.21),
        1,
        "beat",
    );
}

#[test]
fn performance_is_independent_of_chunk_size_and_releases_to_manual_control() {
    let score = plan::Planner::default().speak("apiki", "ipa", 1, 1.15);
    let mut a = Voice::new(44100., Solver::Moving, singer(1));
    let mut b = Voice::new(44100., Solver::Moving, singer(1));
    assert!(a.perform(score.clone()) && b.perform(score.clone()));
    let mut fast = vec![0.; 50000];
    let mut chunks = fast.clone();
    a.render(&mut fast);
    for v in chunks.chunks_mut(137) {
        b.render(v);
    }
    assert_eq!(chunks, fast);
    b.release_score();
    b.controls.set(TipY, 6.);
    b.render(&mut [0.; 3200]);
    assert_eq!(b.controls[TipY], 6.);
    let mut fixed = Voice::new(44100., Solver::Reference, singer(1));
    assert!(!fixed.perform(score));
}

#[test]
fn a_velar_seal_does_not_trap_a_second_pocket_or_cut_the_nasal_branch() {
    for speaker in [1, 2] {
        for sound in ["k", "ŋ"] {
            let score = plan::phone(sound, speaker);
            let span = score.segments[1].clone();
            let mut voice = Voice::new(48000., Solver::Moving, singer(speaker));
            assert!(voice.perform(score));
            let (mut steps, mut flow, mut peak) = (0, 0., 0.0_f64);
            while voice.seconds < span.t1 {
                voice.render(&mut [0.; 96]);
                if voice.seconds < span.t0 || voice.shape.area[18] > 0.02 {
                    continue;
                }
                assert!(voice.shape.area[15] > 1.);
                steps += 1;
                flow += voice.airway.nostril_flows().into_iter().sum::<f64>();
                peak = peak.max(voice.pressure().iter().map(|x| x.abs()).fold(0., f64::max));
            }
            let mean = flow / (steps as f64);
            println!(
                "S{speaker} {sound}: peak {peak:.1} Pa, nasal {mean:.1} mL/s over {steps} updates"
            );
            assert!(steps > 12 && peak < 2100.);
            if sound == "ŋ" {
                assert!(mean > 35.)
            } else {
                assert!(mean.abs() < 3.)
            }
        }
    }
}

#[test]
fn phrases_keep_the_selected_cover_and_use_measured_pitch() {
    check_phrase(1.);
    check_phrase(2.);
}

fn check_phrase(cover: f64) {
    for (speaker, range) in [(1, 95.0..175.0), (2, 150.0..285.0)] {
        let mut params = singer(speaker);
        params.set(FoldLayers, cover);
        let mut voice = Voice::new(48000., Solver::Moving, params);
        assert!(voice.perform(plan::phone("a", speaker)));
        let mut sustained = 0;
        let mut out = [0.; 480];
        for _ in 0..90 {
            voice.render(&mut out);
            assert!(voice.folds.layered);
            assert_eq!(voice.controls[FoldLayers], cover);
            assert!(out.iter().all(|x| x.is_finite()));
            if range.contains(&voice.frequency()) && voice.rms2 > 1e-6 {
                sustained += 1;
            }
        }
        assert!(sustained > 35, "S{speaker}: only {sustained} voiced blocks");
        voice.release_score();
        voice.controls.set(FoldLayers, 0.);
        voice.render(&mut out);
        assert!(!voice.folds.layered);
    }
}

#[test]
fn spatial_nasals_send_flow_through_the_nose() {
    for speaker in [1, 2] {
        for sound in ["p", "m", "t", "n", "k", "ŋ"] {
            let score = plan::phone(sound, speaker);
            let span = score.segments[1].clone();
            let mut c = singer(speaker);
            c.set(NeckContact, 1.);
            for key in [StripDetail, JetGlottis, JetMouth, ConstrictionLoss] {
                c.set(key, 100.);
            }
            let mut v = Voice::new(48000., Solver::Spatial, c);
            assert!(v.perform(score));
            let (mut steps, mut nasal, mut oral, mut press) = (0, 0., 0., 0_f64);
            while v.seconds < span.t1 {
                let mut block = [0.; 96];
                v.render(&mut block);
                if v.seconds < span.t0
                    || v.shape.area[7..].iter().copied().reduce(f64::min).unwrap() > 0.02
                {
                    continue;
                }
                steps += 1;
                nasal += v.airway.nostril_flows().iter().sum::<f64>();
                oral += v.lip_flow();
                press = press.max(
                    v.pressure()
                        .iter()
                        .copied()
                        .map(f64::abs)
                        .fold(0., f64::max),
                );
            }
            let n = nasal / steps as f64;
            let q = oral / steps as f64;
            println!(
                "S{speaker} /{sound}/ contact {steps} steps pressure {press:.1} Pa nasal {n:.1} oral {q:.1} mL/s"
            );
            assert!(steps > 5 && press.is_finite());
            if matches!(sound, "m" | "n" | "ŋ") {
                assert!(n > 20.);
            } else {
                assert!(n.abs() < 5.);
            }
        }
    }
}

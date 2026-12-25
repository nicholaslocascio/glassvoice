use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
    tract::scans,
};
fn sustain(v: &mut Voice, blocks: usize) {
    let mut block = [0f32; 960];
    for _ in 0..blocks {
        v.render(&mut block);
        assert!(block.iter().all(|x| x.is_finite()));
        assert!(v.tongue.min_j > 0.);
    }
}

#[test]
fn closed_mouth_equilibrates_on_each_spatial_mesh() {
    // A stiff air pocket coupled to delayed wall motion used to ring forever
    // while sealed. Check a real oral closure and subsequent nasal release.
    let mut failures = Vec::new();
    for (i, d) in scans().iter().enumerate() {
        let mut c = Controls::default();
        c.set(Scan, i as f64);
        if d.subject == 2 {
            c.set(FoldSize, 11.4);
        }
        let mut v = Voice::new(48000., Solver::Spatial, c);
        sustain(&mut v, 15);
        let start = v.frequency();
        v.controls.set(LipGap, -22.);
        sustain(&mut v, 45);
        // A larger oral volume behind a small glottis charges more slowly.
        // Verify closure at 900 ms and allow the last pressure difference
        // to relax further only when flow has already stopped.
        let delta = (v.airway.sub() - v.airway.supra()).abs();
        if delta >= 15. {
            // Already within 5% of subglottal pressure at 900 ms. Require
            // at least 60% further decay as well as the 15 Pa end bound.
            assert!(v.frequency() == 0. && v.flow.abs() < 1.5 && delta < 0.05 * v.airway.sub());
            sustain(&mut v, 20);
            assert!((v.airway.sub() - v.airway.supra()).abs() < delta * 0.4);
        }
        let sealed = (v.frequency(), v.flow, v.airway.sub() - v.airway.supra());
        v.controls.set(Velum, 65.);
        sustain(&mut v, 23);
        println!(
            "scan {i} before {start:.1}, closed {sealed:.3?}, nasal {:.1} Hz {:.1} mL/s",
            v.frequency(),
            v.flow
        );
        if !(start > 60.
            && sealed.0 == 0.
            && sealed.1.abs() < 4.
            && sealed.2.abs() < 15.
            && v.flow > 15.)
        {
            failures.push(i);
        }
    }
    assert!(failures.is_empty(), "Failed on {failures:?}");
}

#[test]
fn breath_is_finite_and_a_refill_requires_flow() {
    let mut v = Voice::new(48000., Solver::Moving, Controls::default());
    let total = v.chest.gas_l;
    let mut inhale = false;
    let mut inhaled = false;
    let mut minimum = total;
    let mut resumed = false;
    for _ in 0..730 {
        sustain(&mut v, 1);
        let vol = v.chest.gas_l;
        assert!((vol + v.chest.exhaled_l - total).abs() < 1e-8);
        minimum = minimum.min(vol);
        if v.chest.inhaling {
            inhale = true;
        }
        if inhale && v.flow < -50. {
            inhaled = true;
        }
        if inhaled && !v.chest.inhaling && v.frequency() > 70. && v.flow > 50. {
            resumed = true;
            break;
        }
    }
    println!(
        "minimum gas {minimum:.2} L, resumed after {:.2} s",
        v.seconds
    );
    assert!(resumed && minimum < 2.75 && v.chest.gas_l > 3.8);
}

#[test]
fn paused_preview_and_independent_commands() {
    let mut c = Controls::default();
    c.set(ChestDrive, 1.);
    c.set(DiaDepth, 22.);
    c.set(RibLift, 11.);
    c.set(TongueDrive, 1.);
    c.set(Stylo, 85.);
    c.set(MouthDrive, 0.);
    c.set(Larynx, 3.);
    c.set(FoldDrive, 1.);
    c.set(PCA, 80.);
    let mut v = Voice::new(48000., Solver::Moving, c);
    v.preview();
    let [dia, ribs] = v.chest.mm();
    assert!((dia - 22.).abs() < 1e-9 && (ribs - 11.).abs() < 1e-9);
    assert!((v.mouth.x[5] - 3.).abs() < 0.05);
    assert!(v.tongue.offset(4, 2).0 < -1.);
    assert!(v.folds.physical_posture().gap_mm > 2.);
    assert_eq!(v.seconds, 0.);
}

use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
    tract::scans,
};

#[test]
fn grid_render_respects_arbitrary_chunks() {
    let mut a = Voice::new(48000., Solver::Volume, Controls::default());
    let mut b = Voice::new(48000., Solver::Volume, Controls::default());
    let mut full = [0.; 1200];
    let mut parts = [0.; 1200];
    a.render(&mut full);
    for block in parts.chunks_mut(71) {
        b.render(block);
    }
    assert_eq!(full, parts);
    assert!(a.chest.gas_l < 4.1 && a.flow > 0.);
}

fn check(index: usize) {
    let mut c = Controls::default();
    c.set(Scan, index as f64);
    if scans()[index].subject == 2 {
        c.set(FoldSize, 11.4);
    }
    let mut v = Voice::new(48000., Solver::Volume, c);
    let mut strongest = 0f64;
    let mut play = |voice: &mut Voice, ms: usize| {
        let mut buf = [0f32; 480];
        for _ in 0..ms / 10 {
            voice.render(&mut buf);
            assert!(buf.iter().all(|x| x.is_finite()));
            assert!(voice.tongue.min_j > 0.);
            assert!((voice.chest.gas_l + voice.chest.exhaled_l - 4.1).abs() < 1e-7);
            for (_, _, pa) in voice.volume.as_ref().unwrap().samples() {
                assert!(
                    pa.is_finite() && pa.abs() < 8000.,
                    "{index}, at {} s, {pa} Pa",
                    voice.seconds
                );
                strongest = strongest.max(pa.abs());
            }
        }
    };
    play(&mut v, 350);
    let f = v.frequency();
    v.controls.set(LipGap, -22.);
    play(&mut v, 900);
    let delta = (v.airway.sub() - v.airway.supra()).abs();
    if delta >= 15. {
        // Already within 5% of subglottal pressure at 900 ms. Require
        // at least 60% further decay as well as the 15 Pa end bound.
        assert!(
            v.frequency() == 0. && v.flow.abs() < 1.5 && delta < 0.05 * v.airway.sub(),
            "scan {index} at 900 ms, {} Hz, {} mL/s, {} Pa below, {} Pa above, difference {delta} Pa",
            v.frequency(),
            v.flow,
            v.airway.sub(),
            v.airway.supra()
        );
        play(&mut v, 400);
        assert!((v.airway.sub() - v.airway.supra()).abs() < delta * 0.4);
    }
    let seal = (v.flow, v.frequency(), v.airway.sub() - v.airway.supra());
    v.controls.set(Velum, 65.);
    v.controls.set(TongueDrive, 1.);
    v.controls.set(GGP, 35.);
    play(&mut v, 360);
    println!(
        "scan {index}: {f:.1} Hz, closed {seal:.2?}, open nose {:.2} mL/s, peak {strongest:.0} Pa",
        v.flow
    );
    assert!(f > 60. && v.flow > 10. && seal.0.abs() < 4. && seal.1 == 0. && seal.2.abs() < 15.);
}

macro_rules! slow_checks {
    ($($case:ident $index:literal),*) => {
        $(
            #[test]
            #[ignore="offline 3D grid, run cargo test -p chimera-biomechanics --test volume -- --ignored --test-threads=4"]
            fn $case(){ check($index); }
        )*
    }
}
slow_checks!(
  s1_schwa 0,
  s1_a 1,
  s1_e 2,
  s1_i 3,
  s1_o 4,
  s1_u 5,
  s1_s 6,
  s1_sh 7,
  s1_ae 8,
  s1_oe 9,
  s1_y 10,
  s1_l 11,
  s1_f 12,
  s1_ch 13,
  s1_x 14,
  s1_lax_a 15,
  s1_lax_e 16,
  s1_lax_i 17,
  s1_lax_o 18,
  s1_lax_u 19,
  s1_lax_y 20,
  s1_lax_oe 21,
  s2_schwa 22,
  s2_a 23,
  s2_e 24,
  s2_i 25,
  s2_o 26,
  s2_u 27,
  s2_s 28,
  s2_sh 29,
  s2_ae 30,
  s2_oe 31,
  s2_y 32,
  s2_l 33,
  s2_f 34,
  s2_ch 35,
  s2_x 36,
  s2_lax_a 37,
  s2_lax_e 38,
  s2_lax_i 39,
  s2_lax_o 40,
  s2_lax_u 41,
  s2_lax_y 42,
  s2_lax_oe 43
);

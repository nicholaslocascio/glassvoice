//! A numerical smoke test of the entire closed loop.
use chimera_biomechanics::{
    Solver, Voice,
    controls::{Controls, Key::*},
    tract::scans,
};
use std::time::Instant;
fn main() {
    let all = std::env::args().any(|v| v == "all");
    let direct = std::env::args().any(|k| k == "--volume");
    for &solver in if direct {
        &[Solver::Volume][..]
    } else {
        &[Solver::Moving, Solver::Reference, Solver::Spatial][..]
    } {
        for i in 0..scans().len() {
            if !all && i != 1 {
                continue;
            }
            let mut c = Controls::default();
            c.set(Scan, i as f64);
            if scans()[i].subject == 2 {
                c.set(FoldSize, 11.4);
            }
            let mut voice = Voice::new(48000., solver, c);
            let mut out = [0f32; 4800];
            let start = Instant::now();
            let mut max = 0f64;
            let mut min = f64::INFINITY;
            for j in 0..12 {
                voice.render(&mut out);
                for x in out {
                    assert!(x.is_finite());
                    max = max.max(x.abs() as f64);
                }
                if j >= 4 {
                    min = min.min(voice.frequency());
                }
                if !all || j == 11 {
                    println!(
                        "{:?} {}{:2} t={:.1} F={:5.1} P={:5.2}/{:5.2} Q={:5.0} A={:.3} V={:.2} dB={:5.1} pk={:.2} J={:.2} minF={:.0} xRT={:.2}",
                        solver,
                        scans()[i].subject,
                        scans()[i].ipa,
                        voice.seconds,
                        voice.frequency(),
                        voice.chest.alveolar,
                        voice.sub / 98.0665,
                        voice.flow,
                        voice.folds.area_cm2,
                        voice.chest.volume(),
                        10. * voice.rms2.log10(),
                        max,
                        voice.tongue.min_j,
                        min,
                        start.elapsed().as_secs_f64() / voice.seconds
                    );
                }
            }
        }
    }
}

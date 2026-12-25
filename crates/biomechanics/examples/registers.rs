//! Reproduce up/down continuation of the isolated fold surface. The two
//! sweeps share a turning point. At each Q also hold a *copy* at precisely
//! those boundary conditions, so transient lag cannot explain the result.
//! Run with cargo run -q --release -p chimera-biomechanics --example registers
use chimera_biomechanics::folds::Folds;

#[derive(Clone, Copy, Default)]
struct Sample {
    hz: f64,
    rms: f64,
    contact: [f64; 3],
}

fn segment(folds: &mut Folds, fs: usize, from: f64, to: f64, seconds: f64) -> Sample {
    let dt = 1. / fs as f64;
    let n = (seconds * fs as f64).round() as usize;
    let start = n - fs / 10;
    let mut areas = Vec::with_capacity(n - start);
    let mut contact = [0.; 3];
    for i in 0..n {
        let q = if i >= fs / 20 {
            to
        } else {
            from + (to - from) * (i as f64 * dt / 0.05)
        };
        let area = folds.isolated(dt, 800., q) * 100.;
        if i >= start {
            areas.push(area);
            for (total, gap) in contact.iter_mut().zip(folds.central_gaps()) {
                if gap <= 0. {
                    *total += 1.;
                }
            }
        }
    }
    let count = areas.len() as f64;
    let mean = areas.iter().sum::<f64>() / count;
    let rms = (areas.iter().map(|a| (a - mean).powi(2)).sum::<f64>() / count).sqrt();
    // Crossings with hysteresis, measured independently of the live meter.
    let lo = areas.iter().copied().fold(f64::INFINITY, f64::min);
    let hi = areas.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let mut armed = false;
    let mut crossings = Vec::new();
    for (i, &a) in areas.iter().enumerate() {
        if a < lo + 0.3 * (hi - lo) {
            armed = true;
        }
        if armed && (hi - lo) > 0.01 && a > lo + 0.7 * (hi - lo) {
            crossings.push(i);
            armed = false;
        }
    }
    let hz = if crossings.len() > 2 {
        (crossings.len() - 1) as f64 * fs as f64 / (crossings.last().unwrap() - crossings[0]) as f64
    } else {
        0.
    };
    Sample {
        hz,
        rms,
        contact: contact.map(|x| x / count),
    }
}

fn main() {
    println!(
        "rate,direction,q,short_hz,held_hz,held_area_rms_mm2,low_fraction,mid_fraction,high_fraction"
    );
    for fs in [96_000, 192_000] {
        let mut f = Folds::default();
        f.posture.gap_mm = 0.26;
        let mut last = 1.;
        let mut pair = [Sample::default(); 2];
        for (n, j) in (10..=59).chain((10..=59).rev()).enumerate() {
            let q = j as f64 / 10.;
            let state = segment(&mut f, fs, last, q, 0.22);
            let mut copy = f;
            let final_state = segment(&mut copy, fs, q, q, 1.2);
            if j == 31 {
                pair[n / 50] = final_state;
            }
            let Sample {
                hz,
                rms,
                contact: [a, b, c],
            } = final_state;
            let direction = if n < 50 { "up" } else { "down" };
            println!(
                "{fs},{direction},{q:.1},{:.3},{hz:.3},{rms:.5},{a:.5},{b:.5},{c:.5}",
                state.hz
            );
            last = q;
        }
        let [up, down] = pair;
        assert!(down.hz > up.hz + 20. && up.hz > 270.);
        assert!(up.contact[0] > 0.08 && down.contact[0] < 0.01);
        assert!(down.rms > 1. && up.rms > 1.);
    }
}

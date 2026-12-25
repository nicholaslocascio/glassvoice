//! Diagnostic only. Two ordinary Moving 3D voices and two pressure swaps.
//! Keep the same seed, actuator timing and lung model. In the last two
//! copies replace only the pressure seen at the entrance to the 3D tract,
//! before each integration step. No playback waveform enters any voice.
//! Write 12 kHz rows of four (opening mm², glottal flow mL/s, pressure
//! returned by tract Pa, lip flow mL/s, average applied pressure Pa)
//! tuples as little endian f32.
//!
//! Alternatively, replace only the extra loss at the narrowest passage.
//! To compare harmonics, sample this test at 48 kHz and append the two
//! additional quantities needed for true inlet and total outlet flow,
//! upper cover draw and combined nostril flow (both mL/s), to each tuple.
//! The last value is maximum area change versus the donor (mm²).
//! Airway walls can still move in response to the local pressure. After
//! all four tuples, append two outlet flows (lip and combined nostrils)
//! from the altered loss driven by the original flow AND original geometry,
//! plus the original tightest station index and its minimum area in mm².
use chimera_biomechanics::{
    DrivenTract, Solver, Voice,
    controls::{Controls, Key, SPECS},
};
use serde::Deserialize;
use std::collections::BTreeMap;
use std::io::{self, Write};

type Commands = BTreeMap<String, f64>;

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Probe {
    rate: usize,
    seed: u32,
    // Exchange only the slowly varying pressure when provided.
    low_pass_hz: Option<u32>,
    ms: usize,
    initial: Commands,
    steps: BTreeMap<usize, Commands>,
    // Give either the lip-gap curve or one fixed loss percentage.
    #[serde(default)]
    lip: BTreeMap<usize, f64>,
    loss_percent: Option<f64>,
}

fn apply(controls: &mut Controls, row: &Commands) {
    for (name, &value) in row {
        let i = SPECS
            .iter()
            .position(|s| s.key == name)
            .expect("unknown control");
        controls.set_index(i, value);
        assert_eq!(controls.values()[i], value);
    }
}

fn experiment(q: Probe, out: &mut impl Write) -> io::Result<()> {
    assert!(matches!(q.rate, 96000 | 192000 | 384000));
    assert!((1..=30000).contains(&q.ms));
    if let Some(percent) = q.loss_percent {
        assert!((0.0..=100.0).contains(&percent));
        assert!(q.low_pass_hz.is_none() && q.lip.is_empty());
        assert!(
            q.steps
                .values()
                .all(|r| !r.contains_key("ConstrictionLoss"))
        );
    } else {
        assert!(q.steps.keys().eq(q.lip.keys()));
    }
    assert!(q.steps.keys().all(|&t| t < q.ms));
    let changed = |i| i == 1 || i == 2;
    let make = |i| {
        let mut c = Controls::default();
        apply(&mut c, &q.initial);
        if let Some(loss) = q.loss_percent.filter(|_| changed(i)) {
            c.set(Key::ConstrictionLoss, loss);
            assert_eq!(c[Key::ConstrictionLoss], loss);
        }
        let mut voice = Voice::with_unit_seed(q.rate as f64, Solver::Spatial, c, q.seed);
        assert_eq!(voice.fs, q.rate as f64);
        voice.preview();
        voice
    };
    let mut v: [Voice; 4] = std::array::from_fn(make);
    // A second, unmodified field must match the original exactly at both
    // exits. This checks the geometry, clocks and inlet at full precision.
    let mut fixed: Option<[DrivenTract; 2]> = q
        .loss_percent
        .map(|_| std::array::from_fn(|i| DrivenTract::from_preview(make(i))));
    let inlet = v[0].airway.port3d.unwrap();
    assert!(v.iter().all(|x| x.airway.port3d == Some(inlet)));
    let blend = q.low_pass_hz.map(|hz| {
        assert!((1..=100).contains(&hz));
        1. - chimera::math::exp(-std::f64::consts::TAU * hz as f64 / q.rate as f64)
    });
    let mut offset = [0.; 2];
    let rows_per_ms = if q.loss_percent.is_some() { 48 } else { 12 };
    let stride = q.rate / (1000 * rows_per_ms);
    let mut count = 0usize;
    for ms in 0..q.ms {
        if let Some(changes) = q.steps.get(&ms) {
            for (i, voice) in v.iter_mut().enumerate() {
                apply(&mut voice.controls, changes);
                if changed(i) && q.loss_percent.is_none() {
                    voice.controls.set(Key::LipGap, q.lip[&ms]);
                    assert_eq!(voice.controls[Key::LipGap], q.lip[&ms]);
                }
            }
        }
        for _ in 0..rows_per_ms {
            let mut applied = [0.; 4];
            let mut exits = [0.; 2];
            for _ in 0..stride {
                // Keep the solver's pressure units. Read before updating
                // any copy so there is no extra sample of feedback delay.
                let p = [v[0].airway.net.p[inlet], v[1].airway.net.p[inlet]];
                for (j, x) in v.iter_mut().enumerate() {
                    if j >= 2 {
                        let donor = p[j - 2];
                        let drive = if let Some(alpha) = blend {
                            // Add the low-passed difference to the local
                            // pressure, preserving faster local fluctuations.
                            let own = x.airway.net.p[inlet];
                            offset[j - 2] += alpha * (donor - own - offset[j - 2]);
                            own + offset[j - 2]
                        } else {
                            donor
                        };
                        x.airway.net.set_fixed_pressure(inlet, drive);
                    }
                    applied[j] += x.airway.supra();
                    x.render(&mut [0.]);
                }
                if let Some([control, altered]) = &mut fixed {
                    let x = &v[0];
                    let nasal = x.airway.nostril_flows().iter().sum();
                    assert_eq!(control.step(x), [x.lip_flow(), nasal], "step {count}");
                    exits = altered.step(x);
                }
                count += 1;
                if blend.is_some() {
                    continue;
                }
                for j in 0..2 {
                    assert_eq!(
                        v[j].folds.area_cm2,
                        v[j + 2].folds.area_cm2,
                        "opening at {count}"
                    );
                    assert_eq!(
                        v[j].airway.flow(),
                        v[j + 2].airway.flow(),
                        "flow at {count}"
                    );
                    assert_eq!(v[j].folds.cover_draw, v[j + 2].folds.cover_draw);
                }
            }
            for (j, (x, sum)) in v.iter().zip(applied).enumerate() {
                let drift = if q.loss_percent.is_some() && j >= 2 {
                    x.shape
                        .area
                        .iter()
                        .zip(v[j - 2].shape.area)
                        .map(|(a, b)| (a - b).abs())
                        .fold(0., f64::max)
                } else {
                    0.
                };
                let row = [
                    100. * x.folds.area_cm2,
                    x.airway.flow(),
                    x.airway.supra(),
                    x.lip_flow(),
                    sum / stride as f64,
                    x.folds.cover_draw[1],
                    x.airway.nostril_flows().iter().sum(),
                    drift,
                ];
                let size = if q.loss_percent.is_some() { 8 } else { 5 };
                for &n in &row[..size] {
                    assert!(n.is_finite());
                    out.write_all(&(n as f32).to_le_bytes())?;
                }
            }
            if fixed.is_some() {
                let shape = &v[0].shape;
                let area = shape.minima(&shape.area.map(|a| a * 0.01));
                let j = (7..area.len())
                    .min_by(|&i, &j| area[i].total_cmp(&area[j]))
                    .unwrap();
                for n in [exits[0], exits[1], j as f64, 100. * area[j]] {
                    assert!(n.is_finite());
                    out.write_all(&(n as f32).to_le_bytes())?;
                }
            }
        }
    }
    assert_eq!(count, q.ms * q.rate / 1000);
    Ok(())
}

fn main() -> io::Result<()> {
    let q: Probe = serde_json::from_reader(io::stdin().lock())?;
    let mut out = io::BufWriter::new(io::stdout().lock());
    experiment(q, &mut out)?;
    out.flush()
}

#[test]
fn forcing_changes_the_driver_without_copying_the_outlet() {
    let q = Probe {
        rate: 96000,
        ms: 75,
        seed: 1,
        low_pass_hz: None,
        loss_percent: None,
        initial: Commands::new(),
        steps: BTreeMap::from([(15, Commands::new())]),
        lip: BTreeMap::from([(15, 4.)]),
    };
    let mut bytes = Vec::new();
    experiment(q, &mut bytes).unwrap();
    let frames: Vec<_> = bytes.chunks_exact(80).collect();
    assert_eq!(frames.len(), 75 * 12);
    for row in &frames[..15 * 12] {
        assert!(row.chunks_exact(20).all(|voice| voice == &row[..20]));
    }
    // Every step also checks the unrounded glottal flow and area in experiment().
    // In this test both the ordinary voices and their outlets must actually differ.
    assert!(frames.iter().any(|row| row[..8] != row[20..28]));
    assert!(frames.iter().any(|row| row[12..16] != row[52..56]));
    assert!(frames.iter().any(|row| row[32..36] != row[72..76]));
}

#[test]
fn changing_only_loss_can_preserve_the_input_with_distinct_outlet_flows() {
    let q: Probe = serde_json::from_value(serde_json::json!({
        "rate": 96000, "ms": 114, "seed": 0, "initial":{
            "Scan":16., "Support":7., "LipGap":-3., "LipRound":70., "ConstrictionLoss":100.
        }, "steps":{"43":{"LipGap":-2.8, "Velum":4.}}, "loss_percent":0.
    }))
    .unwrap();
    let mut raw = Vec::new();
    experiment(q, &mut raw).unwrap();
    let rows: Vec<_> = raw.chunks_exact(36 * 4).collect();
    assert_eq!(rows.len(), 114 * 48);
    for row in &rows {
        for j in [0, 32] {
            // Identical glottal flow and cover motion at both ends of
            // each pressure swap. All substeps were checked above.
            assert_eq!(row[j + 4..j + 8], row[j + 68..j + 72]);
            assert_eq!(row[j + 20..j + 24], row[j + 84..j + 88]);
        }
    }
    assert!(rows.iter().any(|r| r[12..16] != r[76..80]));
    assert!(rows.iter().any(|r| r[4..8] != r[36..40]));
    assert!(rows.iter().any(|r| r[12..16] != r[128..132]));
    assert!(rows.iter().any(|r| r[76..80] != r[128..132]));
}

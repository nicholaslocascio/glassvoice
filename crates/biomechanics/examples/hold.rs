//! Render a sustained laboratory note with the actual coupled integrator.
//! One JSON request per line. The binary reply is a sequence of 12 kHz
//! frames, each with four consecutive 48 kHz audio samples followed by
//! glottal flow (mL/s), area (cm²), contact (N), sub- and supraglottal
//! pressures (Pa), lip and total nasal flows (mL/s) as little-endian f32.
//! In the spatial model, "spatial_steps" (2–8) can refine the coupled
//! integration without changing either clock in the output. Default 2.
//! With "posture" true, append CT and TA fractional activations and
//! unscaled fold length, gap, rear gap and thickness in mm per frame.
//! With "cover" true, append five signed inter-fold distances (mm) per
//! surface level, in inferior, middle, superior order at each station.
//! With "section" set to a zero-based station number, append the open
//! area of each of the five strips (mm²) to the end of every frame.
//! With "passage" true, append the narrowest area from stations 7–31
//! (mm²) and its station. This is geometric, before modal area limits.
//! With "trill" true, append the width of the opening (mm), local
//! volume flow (mL/s), pressure drop (Pa) and soft slit coverage [0,1].
//! This constriction is finer than a station in the posture stream.
//! With "fold_loads" true, append the last lateral force from air (N,
//! one fold) and average air-to-tissue power (W, both folds) over each
//! four-sample step. Contact force is already in the default trace.
//! With "flow_samples" true, instead emit four f32s per 48 kHz sample:
//! audio, then glottal, lip and combined nasal outward flows in mL/s.
//! With "outlet_samples" true, emit four f32s per 48 kHz sample:
//! audio, mouth, combined nasal, wall. The last three are simultaneous
//! signed pressures at the monitor before its common soft limit.
//! With "transfer" true, return one JSON line of frozen-pose gains instead.
//! Optional "probe_ms" appends one line of JSON after the unchanged
//! binary stream. At each elapsed millisecond requested, measure transfer
//! on independent copies of the simulated airway, open and sealed.
//! Snapshots are taken after the fourth sample. No waveform input.
//! For moving vowels use "scans": {"300": [17, 110]}. At 300 ms start
//! the same 110 ms transition to posture 17 as the interactive app.
use chimera_biomechanics::{
    Solver, Voice,
    airway::Airway,
    controls::{Controls, Key, SPECS},
    registration::Registration,
};
use serde::Deserialize;
use std::{
    collections::BTreeMap,
    io::{self, BufRead, Write},
};

#[derive(Deserialize, Default)]
#[serde(rename_all = "lowercase")]
enum Model {
    #[default]
    Moving,
    Rigid,
    Branched,
    Spatial,
    Reference,
}

type Settings = BTreeMap<String, f64>;

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Note {
    ms: usize,
    #[serde(default)]
    model: Model,
    initial: Settings,
    #[serde(default)]
    steps: BTreeMap<usize, Settings>,
    #[serde(default)]
    scans: BTreeMap<usize, (usize, u32)>,
    /// Optional smooth log-area corrections for an individual fit. The
    /// glottal entrance, lip slot and mouth opening cannot be overwritten.
    #[serde(default)]
    contour: BTreeMap<usize, f64>,
    noise: Option<f64>,
    viscosity: Option<f64>,
    #[serde(default)]
    seed: u32,
    spatial_steps: Option<usize>,
    #[serde(default)]
    posture: bool,
    #[serde(default)]
    cover: bool,
    section: Option<usize>,
    #[serde(default)]
    passage: bool,
    #[serde(default)]
    trill: bool,
    #[serde(default)]
    fold_loads: bool,
    #[serde(default)]
    transfer: bool,
    #[serde(default)]
    flow_samples: bool,
    #[serde(default)]
    outlet_samples: bool,
    #[serde(default)]
    probe_ms: Vec<usize>,
    /// Settle the visible articulators before starting the pressure ramp.
    #[serde(default)]
    settle: bool,
}

fn apply(controls: &mut Controls, params: &Settings) {
    for (name, &value) in params {
        let i = SPECS
            .iter()
            .position(|s| s.key == name)
            .expect("unknown control");
        controls.set_index(i, value);
        assert_eq!(
            controls.values()[i],
            value,
            "{name} outside the control range"
        );
    }
}

fn render(note: Note, out: &mut impl Write) -> io::Result<()> {
    let mut controls = Controls::default();
    apply(&mut controls, &note.initial);
    if !note.scans.is_empty() {
        assert!(matches!(note.model, Model::Spatial) && !note.transfer);
        assert!(note.scans.keys().all(|t| *t < note.ms));
        assert!(note.steps.values().all(|s| !s.contains_key("Scan")));
    }
    let solver = match note.model {
        Model::Moving | Model::Rigid => Solver::Moving,
        Model::Branched => Solver::Branched,
        Model::Spatial => Solver::Spatial,
        Model::Reference => Solver::Reference,
    };
    let mut v = if let Some(steps) = note.spatial_steps {
        assert!(matches!(note.model, Model::Spatial));
        Voice::spatial_with_steps(controls, note.seed, steps)
    } else {
        Voice::with_unit_seed(48000., solver, controls, note.seed)
    };
    if matches!(note.model, Model::Rigid) {
        // Repeat only the acoustic setup of Voice::new, with the oral
        // wall clamped. Keep fold motion, noise, nose and lungs coupled.
        let mut a = Airway::rigid(v.fs, &v.shape);
        a.fit_subglottis(
            Registration::at(v.controls[Key::Scan] as usize),
            v.shape.subject,
            v.mouth.x[5],
            (v.controls[Key::NeckContact] > 0.).then_some(v.controls[Key::FoldSize]),
        );
        a.set_shape(&v.shape, v.mouth.x[4], (v.fs / 500.).round() as usize);
        a.net.snap_to_targets();
        v.airway = a;
    }
    if !note.contour.is_empty() {
        assert!(matches!(note.model, Model::Spatial));
        for (j, ratio) in note.contour {
            assert!(ratio.abs() <= 1.1 && v.shape.set_contour(j, ratio));
        }
    }
    if let Some(noise) = note.noise {
        v.airway.net.noise_scale = noise;
    }
    if let Some(viscosity) = note.viscosity {
        v.airway.net.viscous_scale = viscosity;
    }
    if note.settle {
        v.preview();
    }
    if note.passage || note.trill || note.fold_loads {
        assert!(matches!(note.model, Model::Spatial));
        assert!(!note.transfer && !note.flow_samples && !note.outlet_samples);
    }
    if let Some(j) = note.section {
        assert!(
            matches!(note.model, Model::Spatial)
                && !note.transfer
                && !note.flow_samples
                && !note.outlet_samples
        );
        assert!(j < chimera_biomechanics::tract::SECTIONS);
    }
    if note.flow_samples || note.outlet_samples {
        assert!(!(note.flow_samples && note.outlet_samples));
        assert!(matches!(note.model, Model::Spatial));
        assert!(!note.transfer && !note.posture && !note.cover && note.probe_ms.is_empty());
    }
    if !note.probe_ms.is_empty() {
        assert!(matches!(note.model, Model::Spatial) && !note.transfer);
        assert!(note.probe_ms.iter().all(|t| (1..=note.ms).contains(t)));
        assert!(note.probe_ms.windows(2).all(|w| w[1] > w[0]));
    }
    if note.transfer {
        assert!(note.settle && note.steps.is_empty() && matches!(note.model, Model::Spatial));
        let (hz, gain, _) = v.spatial_response();
        serde_json::to_writer(
            &mut *out,
            &serde_json::json!({
                "hz":hz, "gain":gain, "area":v.shape.area, "port":v.mouth.x[4],
                "length":v.shape.length
            }),
        )?;
        writeln!(out)?;
        return out.flush();
    }
    assert!((1..=30000).contains(&note.ms));
    assert!(note.steps.keys().all(|&t| t < note.ms));
    let mut responses = Vec::new();
    let mut frequencies = Vec::new();
    let mut audio = [0.; 4];
    let mut outlets = note
        .outlet_samples
        .then(|| chimera_biomechanics::outlets::OutletProbe::new(&v));
    for ms in 0..note.ms {
        if let Some(&(index, duration)) = note.scans.get(&ms) {
            assert!(v.transition_to(index, f64::from(duration) / 1000.));
        }
        if let Some(changes) = note.steps.get(&ms) {
            apply(&mut v.controls, changes);
        }
        if let Some(probe) = &mut outlets {
            for _ in 0..48 {
                for x in probe.sample(&mut v) {
                    assert!(x.is_finite());
                    out.write_all(&x.to_le_bytes())?;
                }
            }
            continue;
        }
        if note.flow_samples {
            // Avoid aliasing of the sharp closure transient into higher
            // harmonics when measuring the airflow. Keep the normal trace
            // format and all model equations unchanged.
            for _ in 0..48 {
                let mut sample = [0.];
                v.render(&mut sample);
                let a = &v.airway;
                let nose: f64 = a.nose.iter().map(|&i| a.net.radiated_flow(i)).sum();
                for x in [sample[0], a.flow() as f32, v.lip_flow() as f32, nose as f32] {
                    assert!(x.is_finite());
                    out.write_all(&x.to_le_bytes())?;
                }
            }
            continue;
        }
        for _ in 0..12 {
            let work = v.folds.fluid_work_j;
            v.render(&mut audio);
            let a = &v.airway;
            let physical = [
                a.flow(),
                v.folds.area_cm2,
                v.folds.contact_n,
                a.sub(),
                a.supra(),
                v.lip_flow(),
                a.nose.iter().map(|&i| a.net.radiated_flow(i)).sum(),
            ];
            for x in audio.into_iter().chain(physical.map(|v| v as f32)) {
                assert!(x.is_finite());
                out.write_all(&x.to_le_bytes())?;
            }
            if note.posture {
                let p = v.folds.posture;
                let active = v.folds.joints.activation;
                for x in [
                    active[0],
                    active[1],
                    p.length_mm,
                    p.gap_mm,
                    p.rear_mm,
                    p.thickness_mm,
                ] {
                    assert!(x.is_finite());
                    out.write_all(&(x as f32).to_le_bytes())?;
                }
            }
            if note.cover {
                for station in v.folds.positions().chunks_exact(8) {
                    for j in [0, 3, 1] {
                        let x = station[j] + station[j + 4];
                        assert!(x.is_finite());
                        out.write_all(&x.to_le_bytes())?;
                    }
                }
            }
            if let Some(j) = note.section {
                for share in v.shape.opening[j] {
                    let area = (share * v.shape.area[j]) as f32;
                    assert!(area.is_finite() && area >= 0.);
                    out.write_all(&area.to_le_bytes())?;
                }
            }
            if note.passage {
                // The acoustic projection limits extreme deformations.
                // Measure the actual geometric opening independently.
                let area = &v.shape.area;
                let j = (7..area.len())
                    .min_by(|&i, &j| area[i].total_cmp(&area[j]))
                    .unwrap();
                assert!(area[j].is_finite() && area[j] >= 0.);
                out.write_all(&(area[j] as f32).to_le_bytes())?;
                out.write_all(&(j as f32).to_le_bytes())?;
            }
            if note.trill {
                let t = v.spatial.as_ref().unwrap().trill();
                for y in [t.gap(), t.flow, t.drop, t.coverage()] {
                    assert!(y.is_finite());
                    out.write_all(&(y as f32).to_le_bytes())?;
                }
            }
            if note.fold_loads {
                let power = (v.folds.fluid_work_j - work) * 12000.;
                for value in [v.folds.air_n, power] {
                    assert!(value.is_finite());
                    out.write_all(&(value as f32).to_le_bytes())?;
                }
            }
        }
        if note.probe_ms.get(responses.len()) == Some(&(ms + 1)) {
            let (hz, live, sealed) = v.spatial_response();
            if responses.is_empty() {
                frequencies = hz;
            } else {
                assert_eq!(hz, frequencies);
            }
            responses.push((ms + 1, live, sealed));
        }
    }
    if !responses.is_empty() {
        assert_eq!(responses.len(), note.probe_ms.len());
        serde_json::to_writer(&mut *out, &(frequencies, responses))?;
        writeln!(out)?;
    }
    out.flush()
}

fn main() -> io::Result<()> {
    let mut out = io::BufWriter::new(io::stdout().lock());
    for line in io::stdin().lock().lines() {
        let note: Note = serde_json::from_str(&line?)?;
        render(note, &mut out)?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn refining_the_coupled_clock_keeps_both_output_clocks_and_command_times() {
        let run = |steps: Option<usize>| {
            let req = serde_json::json!({
                "ms": 180, "model": "spatial", "settle": true, "posture": true,
                "initial": {"CT":30, "FoldLayers":2, "FoldDrive":1, "Cycle":0, "Support":7},
                "steps": {"90": {"CT":85}}, "spatial_steps": steps
            });
            let mut b = Vec::new();
            render(serde_json::from_value(req).unwrap(), &mut b).unwrap();
            assert_eq!(b.len(), 180 * 12 * 17 * 4);
            b.chunks_exact(4)
                .map(|v| f32::from_le_bytes(v.try_into().unwrap()))
                .collect::<Vec<_>>()
        };
        let normal = run(None);
        assert_eq!(normal, run(Some(2)));
        let finer = run(Some(4));
        assert_ne!(normal, finer);
        assert!(finer.iter().all(|v| v.is_finite()));
        let ct = |r: &[f32]| r.chunks_exact(17).map(|v| v[11]).collect::<Vec<_>>();
        let drive = ct(&normal);
        assert!(drive[1720] > drive[960] + 0.1);
        assert_eq!(drive, ct(&finer));
    }

    #[test]
    fn reading_pressure_work_does_not_change_pcm_or_contact() {
        let run = |fold_loads| {
            let req = serde_json::json!({
                "ms": 240,"model":"spatial","settle":true,"fold_loads":fold_loads,
                "initial":{"FoldDrive":1,"FoldLayers":2,"CoverFlow":100,"Support":7,
                "CT":32,"TA":46,"LCA":70,"IA":78,"Cycle":0}
            });
            let mut bytes = Vec::new();
            render(serde_json::from_value(req).unwrap(), &mut bytes).unwrap();
            bytes
                .chunks_exact(4)
                .map(|b| f32::from_le_bytes(b.try_into().unwrap()))
                .collect::<Vec<_>>()
        };
        let base = run(false);
        let full = run(true);
        assert_eq!(base.len(), 240 * 12 * 11);
        assert_eq!(full.len(), 240 * 12 * 13);
        for (a, b) in base.chunks_exact(11).zip(full.chunks_exact(13)) {
            assert_eq!(a, &b[..11]);
        }
        let rows = || full.chunks_exact(13);
        assert!(rows().any(|p| p[11] > 1e-5));
        assert!(rows().any(|p| p[12] > 1e-6));
        assert!(rows().any(|p| p[12] < -1e-6));
    }

    #[test]
    fn trill_probe_finds_contacts_without_changing_flow_or_sound() {
        let run = |trill, site, damping| {
            let req = serde_json::json!({
                "ms": 700, "model": "spatial", "settle": true, "trill": trill,
                "initial": {
                    "Scan": if site == 1 {5} else {6}, "LipGap": if site == 1 {-4} else {0},
                    "Support": 9, "CT": 18, "TA": 43, "LCA": 74, "IA": 86, "PCA": 33,
                    "FoldDrive": 1, "FoldLayers": 1, "NeckContact": 1, "Cycle": 0,
                    "StripDetail": 100, "ConstrictionLoss": 100, "WallSound": 100, "Velum": 0,
                    "JetMouth": 0, "JetGlottis": 0, "TrillSite": site, "TrillGap": 0.2,
                    "TrillMass": if site == 1 {100} else {120},
                    "TrillStiffness": 80, "TrillDamping": damping
                }
            });
            let mut bytes = Vec::new();
            render(serde_json::from_value(req).unwrap(), &mut bytes).unwrap();
            bytes
                .chunks_exact(4)
                .map(|b| f32::from_le_bytes(b.try_into().unwrap()))
                .collect::<Vec<_>>()
        };
        for site in [1, 2] {
            let plain = run(false, site, 6);
            let measured = run(true, site, 6);
            assert_eq!(measured.len(), 700 * 12 * 15);
            for (a, b) in plain.chunks_exact(11).zip(measured.chunks_exact(15)) {
                assert_eq!(a, &b[..11]);
                assert!(b[11] >= 0. && (0.0..=1.).contains(&b[14]));
                if b[11] == 0. {
                    assert_eq!(b[14], 1.);
                }
            }
            let count = |data: &[f32]| {
                let mut ready = false;
                let mut n = 0;
                for row in data.chunks_exact(15).skip(400 * 12) {
                    if row[11] > 0.06 {
                        ready = true;
                    } else if row[11] == 0. && ready {
                        n += 1;
                        ready = false;
                    }
                }
                n
            };
            assert!(count(&measured) >= 5);
            assert_eq!(count(&run(true, site, 50)), 0);
        }
    }

    #[test]
    fn narrowest_section_is_measured_without_changing_flow_or_audio() {
        let run = |passage, section: Option<usize>| {
            let req = serde_json::json!({
                "ms": 82, "model": "spatial", "settle": true, "section":section, "passage":passage,
                "initial": {"Scan": 3., "Support": 8., "TongueY": 6., "TongueX": 9.}
            });
            let mut bytes = Vec::new();
            render(serde_json::from_value(req).unwrap(), &mut bytes).unwrap();
            bytes
                .chunks_exact(4)
                .map(|b| f32::from_le_bytes(b.try_into().unwrap()))
                .collect::<Vec<_>>()
        };
        let original = run(false, None);
        let probe = run(true, None);
        assert_eq!(probe.len(), 82 * 12 * 13);
        let j = probe[12] as usize;
        assert!((7..32).contains(&j));
        let section = run(false, Some(j));
        for ((a, b), c) in original
            .chunks_exact(11)
            .zip(probe.chunks_exact(13))
            .zip(section.chunks_exact(16))
        {
            assert_eq!(a, &b[..11]);
            let sum = c[11..].iter().sum::<f32>();
            assert!(b[11] <= sum + 1e-3 && b[11] >= 0.);
            if b[12] as usize == j {
                assert!((b[11] - sum).abs() < 1e-3);
            }
        }
    }

    #[test]
    fn moving_vowels_share_the_attack_and_return_in_one_breath() {
        let mut note = serde_json::json!({
            "ms": 260, "model": "spatial", "settle": true,
            "initial": {"Scan": 1., "Support": 8., "FoldLayers": 2., "FoldDrive": 1.}
        });
        let run = |request| {
            let mut bytes = Vec::new();
            render(serde_json::from_value(request).unwrap(), &mut bytes).unwrap();
            bytes
        };
        let steady = run(note.clone());
        note["scans"] = serde_json::json!({"80": [17, 70]});
        let change = run(note.clone());
        note["scans"]["170"] = serde_json::json!([1, 70]);
        let back = run(note);
        let per_ms = 12 * 11 * 4;
        assert_eq!(back.len(), 260 * per_ms);
        assert_eq!(steady[..80 * per_ms], back[..80 * per_ms]);
        assert_ne!(
            steady[145 * per_ms..155 * per_ms],
            back[145 * per_ms..155 * per_ms]
        );
        assert_eq!(change[..170 * per_ms], back[..170 * per_ms]);
        assert_ne!(change[240 * per_ms..], back[240 * per_ms..]);
    }

    #[test]
    fn the_lateral_probe_distinguishes_a_completed_l_from_a_short_visit() {
        let run = |end: usize, probe| {
            let request = serde_json::json!({
                "ms":230, "model":"spatial", "settle":true, "section":probe,
                "initial":{"Scan":15., "Support":7., "StripDetail":100.},
                "scans":{"50":[11,60], (end.to_string()):[15,60]}
            });
            let mut out = Vec::new();
            render(serde_json::from_value(request).unwrap(), &mut out).unwrap();
            out.chunks_exact(4)
                .map(|x| f32::from_le_bytes(x.try_into().unwrap()))
                .collect::<Vec<_>>()
        };
        let short = run(86, Some(27));
        let full = run(136, Some(27));
        let audio = run(136, None);
        assert_eq!(full.len(), 230 * 12 * 16);
        for (block, raw) in full.chunks_exact(16).zip(audio.chunks_exact(11)) {
            assert_eq!(&block[..11], raw);
        }
        assert!(short.chunks_exact(16).all(|v| v[13] > 10.));
        let peak = &full[120 * 12 * 16..][11..16];
        assert!(peak[2] < 1. && peak[1] > 10. && peak[3] > 10., "{peak:?}");
        assert!(full.chunks_exact(16).last().unwrap()[13] > 100.);
    }

    #[test]
    fn pressures_sum_before_limiting_and_do_not_perturb_the_voice() {
        for layers in [1, 2] {
            let run = |probe: bool| {
                let request = serde_json::json!({
                    "ms":268, "model":"spatial", "settle":true,
                    "outlet_samples":probe, "flow_samples":!probe,
                    "initial":{"Scan":15., "Velum":0., "Support":8., "WallSound":100.,
                    "FoldLayers":layers, "CT":47., "TA":40., "LCA":80., "IA":80.},
                    "steps":{"78":{"Velum":15.}, "173":{"Jaw":3., "Support":9.}}
                });
                let mut out = Vec::new();
                render(serde_json::from_value(request).unwrap(), &mut out).unwrap();
                out.chunks_exact(4)
                    .map(|x| f32::from_le_bytes(x.try_into().unwrap()))
                    .collect::<Vec<_>>()
            };
            let observed = run(true);
            let control = run(false);
            assert_eq!(observed.len(), control.len());
            for (sample, raw) in observed.chunks_exact(4).zip(control.chunks_exact(4)) {
                assert_eq!(sample[0], raw[0]);
                let v = sample[1..].iter().map(|x| f64::from(*x)).sum::<f64>();
                assert!((0.8 * (v / 0.8).tanh() - f64::from(raw[0])).abs() < 1e-6);
            }
            for k in 1..4 {
                assert!(observed.chunks_exact(4).any(|s| s[k].abs() > 1e-7), "{k}");
            }
        }
    }

    #[test]
    fn full_rate_flows_preserve_the_audio_and_every_fourth_physical_sample() {
        let run = |flow_samples| {
            let request = serde_json::json!({
                "ms":190, "model":"spatial", "settle":true, "flow_samples":flow_samples,
                "initial":{"Scan":15., "Velum":0., "Support":7.},
                "steps":{"27":{"Jaw":10., "Velum":15.}, "106":{"Jaw":5., "Support":9.}}
            });
            let mut out = Vec::new();
            render(serde_json::from_value(request).unwrap(), &mut out).unwrap();
            out.chunks_exact(4)
                .map(|x| f32::from_le_bytes(x.try_into().unwrap()))
                .collect::<Vec<_>>()
        };
        let full = run(true);
        let usual = run(false);
        assert_eq!(full.len(), 190 * 48 * 4);
        assert_eq!(usual.len(), 190 * 12 * 11);
        for (block, raw) in full.chunks_exact(16).zip(usual.chunks_exact(11)) {
            assert_eq!([block[0], block[4], block[8], block[12]], raw[0..4]);
            assert_eq!([block[13], block[14], block[15]], [raw[4], raw[9], raw[10]]);
        }
        for i in 1..4 {
            assert!(full.chunks_exact(4).any(|s| s[i].abs() > 0.001));
        }
    }

    #[test]
    fn live_probes_follow_geometry_and_leave_all_rendered_samples_intact() {
        let mut note = serde_json::json!({
            "ms":165, "model":"spatial", "settle":true,
            "initial":{"Scan":15., "Jaw":0., "Velum":0., "Support":7.},
            "steps":{"30":{"Jaw":12., "Velum":8.}}
        });
        let run = |note| {
            let mut bytes = Vec::new();
            render(serde_json::from_value(note).unwrap(), &mut bytes).unwrap();
            bytes
        };
        let audio = run(note.clone());
        note["probe_ms"] = serde_json::json!([10, 150, 165]);
        let measured = run(note);
        let (raw, json) = measured.split_at(audio.len());
        assert!(raw == audio);
        let result: serde_json::Value = serde_json::from_slice(json).unwrap();
        assert_eq!(result[0].as_array().unwrap().len(), 501);
        let poses = result[1].as_array().unwrap();
        assert_eq!(poses.len(), 3);
        assert_eq!(poses[0][0], 10);
        assert_eq!(poses[2][0], 165);
        assert!(poses[0][1] != poses[1][1]);
        assert!(poses[1][1] != poses[1][2]);
    }
}

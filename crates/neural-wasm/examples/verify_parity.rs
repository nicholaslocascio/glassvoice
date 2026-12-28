use chimera_neural_wasm::{DurationModel, InverseModel, MotorModel, extract_fullband_100hz, refine_pcm48};
use std::env;
use std::fs;

fn read_f32(path: &str) -> Vec<f32> {
    let raw = fs::read(path).expect("read f32");
    raw.chunks_exact(4)
        .map(|c| f32::from_le_bytes(c.try_into().unwrap()))
        .collect()
}

fn write_f32(path: &str, data: &[f32]) {
    let mut out = Vec::with_capacity(data.len() * 4);
    for &v in data {
        out.extend_from_slice(&v.to_le_bytes());
    }
    fs::write(path, out).expect("write f32");
}

fn main() {
    let args: Vec<String> = env::args().collect();
    let mode = args[1].as_str();
    match mode {
        "dur" => {
            let model = DurationModel::load(&fs::read(&args[2]).unwrap()).unwrap();
            let x = read_f32(&args[3]);
            let p_len = x.len() / model.in_dim;
            let y = model.forward(&x, p_len);
            write_f32(&args[4], &y);
        }
        "motor" => {
            let model = MotorModel::load(&fs::read(&args[2]).unwrap()).unwrap();
            let x = read_f32(&args[3]);
            let t_len = x.len() / model.in_dim;
            let y = model.forward(&x, t_len);
            write_f32(&args[4], &y);
        }
        "inv" => {
            let model = InverseModel::load(&fs::read(&args[2]).unwrap()).unwrap();
            let pcm = read_f32(&args[3]);
            let (raw_ac, t_len) = extract_fullband_100hz(&pcm);
            let mut ac_norm = vec![0.0f32; t_len * 82];
            for t in 0..t_len {
                for d in 0..82 {
                    ac_norm[t * 82 + d] = (raw_ac[t * 82 + d] - model.a_mean[d]) / model.a_std[d];
                }
            }
            let (ctrl, spk) = model.forward(&ac_norm, t_len);
            write_f32(&args[4], &ctrl);
            write_f32(&args[5], &spk);
            write_f32(&args[6], &raw_ac);
        }
        "refine" => {
            let model = MotorModel::load(&fs::read(&args[2]).unwrap()).unwrap();
            let pcm = read_f32(&args[3]);
            let x_ling = read_f32(&args[4]);
            let d_clamp: f32 = args[5].parse().unwrap();
            let t_ling = x_ling.len() / 150;
            let y = refine_pcm48(&model, &pcm, &x_ling, t_ling, d_clamp);
            write_f32(&args[6], &y);
        }
        _ => panic!("unknown mode {mode}"),
    }
}

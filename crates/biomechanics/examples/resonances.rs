//! Drive the acoustic solvers with a unit glottal impulse and measure
//! lip volume flow independently of the vocal source.
use chimera::analysis::fft::{Fft, power_spectrum_db};
use chimera_biomechanics::{
    airway::Airway,
    modal::Field,
    moving3d::MovingField,
    tract::{Shape, scans},
    volume::Volume,
};
const FS: f64 = 96000.;
const N: usize = 32768;
fn peaks(response: &[f64]) -> Vec<usize> {
    let db = power_spectrum_db(response, &Fft::new(N), &vec![1.; N]);
    let mut peaks = Vec::new();
    for j in 42..2048 {
        if db[j] > db[j - 1] && db[j] >= db[j + 1] {
            let lo = (1..=j)
                .map(|i| db[j - i])
                .take_while(|&x| x <= db[j])
                .fold(db[j], f64::min);
            let hi = db[j + 1..2049]
                .iter()
                .copied()
                .take_while(|&x| x <= db[j])
                .fold(db[j], f64::min);
            if db[j] - lo.max(hi) > 5. {
                peaks.push((j as f64 * FS / N as f64).round() as usize);
            }
        }
    }
    peaks
}
fn main() {
    let direct = std::env::args().any(|k| k == "--volume");
    let mut errors: [[_; 3]; 6] = std::array::from_fn(|_| std::array::from_fn(|_| Vec::new()));
    for (i, d) in scans().iter().enumerate() {
        let mut field = Field::new(i, FS);
        let mut spatial = MovingField::rigid(i, FS);
        let mut mf = vec![0.; N];
        let mut live = MovingField::new(i, FS);
        let mut yf = vec![0.; N];
        let shape = Shape::new(i);
        let mut a = Airway::new(FS, &shape, false);
        a.set_shape(&shape, 0., N);
        a.net.snap_to_targets();
        let mut rigid = Airway::rigid(FS, &shape);
        rigid.set_shape(&shape, 0., N);
        rigid.net.snap_to_targets();
        rigid.net.ext_flow[rigid.tract.unwrap().first_node()] = 1.;
        let mut r = vec![0.; N];
        let mut m = vec![0.; N];
        let mut f = vec![0.; N];
        a.net.ext_flow[a.tract.unwrap().first_node()] = 1.;
        for j in 0..N {
            a.step([0.; 5], 0.);
            m[j] = a.net.rad_u[a.lips.unwrap()];
            rigid.step([0.; 5], 0.);
            r[j] = rigid.net.rad_u[rigid.lips.unwrap()];
            field.step(if j == 0 { 1. } else { 0. });
            f[j] = field.flow;
            spatial.step(if j == 0 { 1. } else { 0. }, 0.);
            mf[j] = spatial.flow;
            live.step(if j == 0 { 1. } else { 0. }, 0.);
            yf[j] = live.flow;
        }
        let mut result = vec![peaks(&m), peaks(&f), peaks(&r), peaks(&mf), peaks(&yf)];
        if direct {
            let mut volume = Volume::rigid(i, FS);
            let mut v = vec![0.; N];
            for (j, item) in v.iter_mut().enumerate().take(8192) {
                volume.step(if j == 0 { 1. } else { 0. }, 0.);
                *item = volume.flow;
            }
            result.push(peaks(&v));
        }
        if !(9..=14).contains(&d.index) {
            for (k, ps) in result.iter().enumerate() {
                for j in 0..3 {
                    errors[k][j].push((ps[j] as f64 / d.measured[j] - 1.).abs() * 100.);
                }
            }
        }
        println!(
            "{} {} measured {:?}, moving {:?}, 3D {:?}, rigid {:?}, spatial rigid {:?}, spatial live {:?}, cells {:?}",
            d.subject,
            d.ipa,
            d.measured,
            result[0],
            result[1],
            result[2],
            result[3],
            result[4],
            result.get(5).map_or(&[][..], |p| p.as_slice())
        );
    }
    for (i, mut v) in errors.into_iter().enumerate() {
        if v[0].is_empty() {
            continue;
        }
        let medians = v.each_mut().map(|z| {
            z.sort_by(f64::total_cmp);
            (z[(z.len() - 1) / 2] + z[z.len() / 2]) / 2.
        });
        println!(
            "{} median % across 32 vowel scans: {medians:.2?}",
            [
                "moving",
                "3D",
                "rigid",
                "spatial rigid",
                "spatial live",
                "cells rigid"
            ][i]
        );
    }
}

#[test]
fn impulse_benchmark() {
    main();
}

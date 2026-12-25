//! Rigid Dresden replica with a steady pressure tap instead of a
//! self-oscillating larynx. Input lines are scan index, Pa, refined flag.
//! Output per line is mean inlet and exit in mL/s, then Pa at 96 kHz.
//! See tools/anatomy/flow.py for the independent measurement side.
use chimera::{
    airway::network::{AirwayNetwork, Area, PortSpec, TubeSpec},
    math::{PI, sqrt},
    physics::RHO,
};
use chimera_biomechanics::{
    airway::Airway,
    tract::{Shape, scans},
};
use std::io::{self, BufRead, Write};

const FS: usize = 96000;
const SKIP: usize = FS / 8;
const N: usize = FS / 4;
const BLOCK: usize = FS / 500;

fn render(index: usize, pressure: f64, refined: bool) -> Vec<f32> {
    let shape = Shape::new(index);
    let mut net = AirwayNetwork::new(FS as f64);
    // 120 mm from the pressure tap to the glottis. Last 30 mm
    // of the tracheal tube taper to a 10 mm bore at the adapter.
    let tap = net.add_pressure_node("pressure tap");
    let bore: Vec<_> = (0..24)
        .map(|j| {
            let x = (j as f64 + 0.5) * 11.6 / 24.;
            let radius = 0.9 - 0.4 * ((x - 8.6) / 3.).clamp(0., 1.);
            PI * radius * radius
        })
        .collect();
    let inlet = net.add_tube(TubeSpec::new("supply", 24, 11.6, Area::Profile(bore)));
    let entry = net.add_port(
        tap,
        inlet.first_node(),
        PortSpec::new(PI * 0.81, 0.01).kinetic(0., 0.),
    );
    let (t, _, a) = Airway::tract_tubes(&mut net, &shape, false, true);
    let opening = (0.01 * scans()[index].glottal).min(PI * 0.25);
    let nozzle = net.add_port(
        inlet.last_node(),
        t.first_node(),
        PortSpec::new(opening, 0.4).kinetic(0.37, 1.),
    );
    let lip = net.add_radiation(t.last_node());
    net.finalize();
    let minima = refined.then(|| shape.minima(&a));
    net.set_tube_targets(t, &a, None, minima.as_ref().map(|q| q.as_slice()));
    net.snap_to_targets();

    let mut values = vec![0.; N + 2];
    let mut sum = [0.; 2];
    // Free field point monopole. CGS volume acceleration to Pa,
    // microphone 30 cm to the side and 30 cm in front of lips.
    let scale = RHO * 0.001 / (4. * PI * sqrt(0.18));
    for i in 0..(N + SKIP) {
        if i % BLOCK == 0 {
            Airway::noise(
                &mut net,
                &shape,
                t,
                nozzle,
                inlet.branch(21),
                &a,
                minima.as_ref(),
            );
            net.begin_block(BLOCK);
        }
        let ramp = (i as f64 / (0.02 * FS as f64)).min(1.);
        net.set_fixed_pressure(tap, 10. * pressure * ramp);
        let p = net.step() * scale;
        if i >= SKIP {
            sum[0] += net.u[entry];
            sum[1] += net.rad_u[lip];
            values[i - SKIP + 2] = p as f32;
        }
    }
    for k in 0..2 {
        values[k] = (sum[k] / N as f64) as f32;
    }
    assert!(values.iter().all(|x| x.is_finite()));
    values
}

fn main() -> io::Result<()> {
    let mut out = io::BufWriter::new(io::stdout().lock());
    for line in io::stdin().lock().lines() {
        let line = line?;
        let mut row = line.split_whitespace();
        let index = row.next().unwrap().parse().unwrap();
        let pressure = row.next().unwrap().parse().unwrap();
        let refined = row.next().unwrap() == "1";
        for v in render(index, pressure, refined) {
            out.write_all(&v.to_le_bytes())?;
        }
    }
    out.flush()
}

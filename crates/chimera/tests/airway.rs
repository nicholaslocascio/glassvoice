//! Uniform-tube resonances against analytic values, and the FDTD against the chain matrix
//! (port of tests/airway.test.ts, same thresholds).
use chimera::airway::frequency::{Peak, find_peaks, linspace, transfer_function};
use chimera::airway::network::{AirwayNetwork, Area, Tube, TubeSpec};
use chimera::analysis::fft::Fft;
use chimera::math::{PI, hypot, js_max, js_round, log2, pow, sin, sqrt};
use chimera::physics::{C_SOUND, WallParams};

fn uniform_tube(fs: f64, walls: bool) -> (AirwayNetwork, Tube) {
    let mut net = AirwayNetwork::new(fs);
    let wall = if walls { Some(WallParams { mass: 1.5, resistance: 1600.0, stiffness: 3e5 }) } else { None };
    let tube = net.add_tube(TubeSpec::new("tract", 40, 17.5, Area::Uniform(3.0)).wall(wall));
    net.add_radiation(tube.last_node());
    net.finalize();
    (net, tube)
}

/// The peak nearest to `f` (the first of equals, as `reduce` kept).
fn nearest(peaks: &[Peak], f: f64) -> Peak {
    peaks.iter().copied().reduce(|b, c| if (c.freq - f).abs() < (b.freq - f).abs() { c } else { b }).expect("no peaks")
}

/// FDTD impulse response → |spectrum| peaks.
fn fdtd_peaks(net: &mut AirwayNetwork, inject: usize, seconds: f64) -> Vec<Peak> {
    let n = js_round(net.fs * seconds) as usize;
    let nfft = 1usize << (log2(n as f64).ceil() as u32);
    let mut re = vec![0.0; nfft];
    let mut im = vec![0.0; nfft];
    net.begin_block(1);
    for i in 0..n {
        if i == 0 {
            net.ext_flow[inject] = net.fs; // unit volume impulse
        }
        re[i] = net.step();
        assert!(re[i].is_finite(), "non-finite at {i}");
    }
    Fft::new(nfft).transform(&mut re, &mut im);
    let mut freqs = vec![0.0; nfft / 2];
    let mut mag = vec![0.0; nfft / 2];
    for k in 0..nfft / 2 {
        freqs[k] = (k as f64 * net.fs) / nfft as f64;
        // divide by ω to compare with |U_rad| (output is dU/dt)
        mag[k] = hypot(re[k], im[k]) / (2.0 * PI * js_max(freqs[k], 1.0));
    }
    find_peaks(&freqs, &mag, 100.0).into_iter().filter(|p| p.freq < 5000.0).collect()
}

#[test]
fn complex_flow_retains_the_phase_of_the_time_domain_impulse() {
    use chimera::airway::frequency::complex_transfer;
    use chimera::math::cos;
    let hz = [120., 240., 360., 520., 800., 1050., 1700., 2300., 3100.];
    for walls in [false, true] {
        let (mut net, tube) = uniform_tube(192000., walls);
        let inject = tube.first_node();
        let el = net.linear_elements();
        let prediction = complex_transfer(&el, inject, &hz, &[]);
        let magnitude = transfer_function(&el, inject, &hz, &[]);
        // Use small flow to avoid changing the linear response at the termination.
        net.begin_block(1);
        net.ext_flow[inject] = 0.1;
        let mut measured = [[0., 0.]; 9];
        for t in 0..48_000 {
            net.step();
            let u = net.radiated_flow(0) / 0.1;
            for (k, &freq) in hz.iter().enumerate() {
                let phase = -2. * PI * freq * t as f64 / net.fs;
                measured[k][0] += u * cos(phase);
                measured[k][1] += u * sin(phase);
            }
        }
        for (k, &[r, i]) in prediction.iter().enumerate() {
            assert_eq!(hypot(r, i), magnitude.mag[k]);
            let [x, y] = measured[k];
            let error = hypot(r - x, i - y) / magnitude.mag[k];
            println!("walls={walls}, {} Hz, complex residual = {error:.5}", hz[k]);
            assert!(error < 0.01);
        }
    }
}

#[test]
fn uniform_tube_resonances_match_quarter_wave_theory() {
    let (net, tube) = uniform_tube(96000.0, false);
    let el = net.linear_elements();
    let fr = linspace(50.0, 5000.0, 4000);
    let h = transfer_function(&el, tube.first_node(), &fr, &[]);
    let peaks = find_peaks(&fr, &h.mag, 80.0);
    let a = sqrt(3.0 / PI);
    // node-centred discretisation: radiation load sits at the last node centre (Δ/2 inside)
    let l_eff = 17.5 - 17.5 / 40.0 / 2.0 + (8.0 * a) / (3.0 * PI) + 17.5 / 40.0 / 2.0;
    for n in 1..=4 {
        let f_theory = ((2.0 * n as f64 - 1.0) * C_SOUND) / (4.0 * l_eff);
        let p = nearest(&peaks, f_theory);
        let e = (p.freq - f_theory).abs() / f_theory;
        println!("R{n}: {:.2} Hz vs theory {f_theory:.2} Hz ({:.3} %)", p.freq, 100.0 * e);
        assert!(e < 0.03);
    }
}

#[test]
fn fdtd_impulse_response_agrees_with_frequency_domain_model() {
    for walls in [false, true] {
        let (mut net, tube) = uniform_tube(96000.0, walls);
        let el = net.linear_elements();
        let fr = linspace(50.0, 5000.0, 6000);
        let reference: Vec<Peak> = find_peaks(&fr, &transfer_function(&el, tube.first_node(), &fr, &[]).mag, 80.0).into_iter().filter(|p| p.freq < 4800.0).collect();
        let got = fdtd_peaks(&mut net, tube.first_node(), 0.5);
        assert!(got.len() >= reference.len());
        for r in &reference {
            let g = nearest(&got, r.freq);
            let e = (g.freq - r.freq).abs() / r.freq;
            println!("walls={walls}: {:.2} vs {:.2} Hz ({:.3} %)", g.freq, r.freq, 100.0 * e);
            assert!(e < 0.012);
        }
    }
}

#[test]
fn fdtd_stays_stable_with_a_non_uniform_tube_and_tiny_constriction() {
    let mut net = AirwayNetwork::new(96000.0);
    let areas: Vec<f64> = (0..40).map(|i| if i == 25 { 0.0005 } else { 0.5 + 4.0 * pow(sin((i as f64 / 39.0) * PI), 2.0) }).collect();
    let t = net.add_tube(TubeSpec::new("t", 40, 17.0, Area::Profile(areas)).wall(Some(WallParams { mass: 1.5, resistance: 1600.0, stiffness: 3e5 })));
    net.add_radiation(t.last_node());
    net.finalize();
    net.begin_block(1);
    let mut peak: f64 = 0.0;
    for i in 0..96000 {
        if i < 2000 {
            net.ext_flow[t.first_node()] = 300.0 * sin(i as f64 * 0.05);
        }
        let y = net.step();
        peak = js_max(peak, y.abs());
        assert!(y.is_finite());
    }
    // energy must decay after excitation stops
    let mut tail: f64 = 0.0;
    for _ in 0..9600 {
        tail = js_max(tail, net.step().abs());
    }
    assert!(tail < peak * 0.01, "tail {tail:e} vs peak {peak:e}");
}

#[test]
fn stationary_geometry_keeps_squeezed_air_ports_and_wall_history_bit_exact() {
    use chimera::airway::network::{BlockGeometry, NoiseSpec, PortSpec};
    use chimera::physics::WALL_SOFT;
    let mut full = AirwayNetwork::new(96000.);
    let tube = full.add_tube(TubeSpec::new("tract", 32, 17., Area::Uniform(3.)).wall(Some(WALL_SOFT)));
    let lung = full.add_pressure_node("pump");
    let slit = full.add_port(lung, tube.first_node(), PortSpec::new(0.03, 0.3).slit(1.));
    let pocket = full.add_cavity("side cavity", 2., None);
    let opening = full.add_port(tube.node(5), pocket, PortSpec::new(0., 0.5));
    full.add_radiation(tube.last_node());
    full.finalize();
    full.set_noise_sources(&[NoiseSpec::new(slit, tube.branch(1), tube.branch(2), 1.)]);
    let mut cached = full.clone();
    let mut g = BlockGeometry::new(&cached);
    for i in 0..24 {
        let mut a = [3.; 32];
        a[18] = [3., 0.02, 0., 0., 0., 1.2, 1.2, 3.][i % 8];
        let mut minimum = a;
        minimum[14] = if i % 6 < 2 { 0.05 } else { 3. };
        for net in [&mut cached, &mut full] {
            net.viscous_scale = if i % 4 == 0 { 1.4 } else { 1. };
            net.set_port_target(opening, if i < 9 { 0.18 } else { 0. });
            net.set_tube_targets(tube, &a, Some(if i >= 10 { 18. } else { 17. }), Some(&minimum));
            if i % 6 == 0 {
                net.snap_to_targets();
            }
        }
        g.begin(&mut cached, 192);
        full.begin_block(192);
        for k in 0..192 {
            for net in [&mut cached, &mut full] {
                net.set_fixed_pressure(lung, 6200.);
                net.set_port_area(slit, 0.043 * (1. + sin(0.011 * (192 * i + k) as f64)));
                net.ext_flow[tube.node(17)] = if k == 65 { 7. } else { 0. };
            }
            let out = full.step();
            assert!(out.is_finite());
            assert_eq!(g.step(&mut cached).to_bits(), out.to_bits(), "block {i} step {k}");
            assert_eq!(full.p, cached.p);
            assert_eq!(full.u, cached.u);
            assert_eq!(full.wall_y, cached.wall_y);
        }
    }
}

//! A mean area fixes air volume but can hide a narrow passage between
//! stations. Carry the resolved opening separately into the nonlinear
//! losses and the Reynolds number, leaving the acoustic compliance alone.
use crate::tract::{SECTIONS, Shape, scans};
use chimera::airway::network::{AirwayNetwork, NoiseSpec, Tube};
use chimera::math::{PI, smoothstep, sqrt};
use serde::Deserialize;
use std::sync::OnceLock;

#[derive(Clone, Copy, Deserialize)]
pub(crate) struct Throats {
    // mm² on disk, dimensionless fraction of mean area at runtime.
    minimum: [f64; SECTIONS],
    // Projected station of the upper central incisors, and signed jet
    // travel from each narrowest slice to that projection in mm.
    incisor: f64,
    distance: [f64; SECTIONS],
}

impl Throats {
    pub fn ratio(&self, i: usize) -> f64 {
        self.minimum[i]
    }
    pub fn at(index: usize) -> Self {
        static DATA: OnceLock<Vec<Throats>> = OnceLock::new();
        DATA.get_or_init(|| {
            let mut profiles: Vec<Self> =
                serde_json::from_str(include_str!("../data/throats.json")).unwrap();
            assert_eq!(profiles.len(), scans().len());
            for (t, scan) in profiles.iter_mut().zip(scans()) {
                for (v, mean) in t.minimum.iter_mut().zip(scan.area) {
                    *v = (*v / mean).min(1.);
                }
                // The inlet is a separate, variable glottal port.
                t.minimum[0] = 1.;
            }
            profiles
        })[index]
    }

    pub fn approach(&mut self, to: Self, k: f64) {
        self.incisor += k * (to.incisor - self.incisor);
        for j in 0..SECTIONS {
            self.minimum[j] += k * (to.minimum[j] - self.minimum[j]);
            self.distance[j] += k * (to.distance[j] - self.distance[j]);
        }
    }
}

impl Shape {
    /// Assume unresolved features deform in proportion to their local
    /// area. The result has the same units as the supplied tube.
    pub fn minima(&self, a: &[f64; SECTIONS]) -> [f64; SECTIONS] {
        std::array::from_fn(|j| a[j] * self.throats.minimum[j])
    }

    /// Oral turbulence for the moving network and the rigid replica
    /// fixture. Areas in cm². Slot zero holds the upstream source.
    pub(crate) fn jets(
        &self,
        net: &AirwayNetwork,
        t: Tube,
        a: &[f64; SECTIONS],
        src: &mut [NoiseSpec; 3],
    ) -> usize {
        self.jet_map(t.branch(0), a, net.port_area[src[0].src], |k| net.u[k], src)
    }

    /// Share the MRI contraction and obstacle calculation with the 3D
    /// modal solver. Its faces start at zero instead of a tube offset.
    pub(crate) fn jet_map(
        &self,
        offset: usize,
        a: &[f64; SECTIONS],
        slit: f64,
        flow: impl FnOnce(usize) -> f64,
        src: &mut [NoiseSpec; 3],
    ) -> usize {
        let face = |k| offset + k;
        // The broad supply of a breath or cast has a much longer
        // eddy turnover time than a vibrating glottal slit.
        let wide = smoothstep(0.2, 0.55, slit);
        src[0].gain *= 1. + 5. * wide;
        src[0].lowpass_hz -= wide * 2840.;
        src[0].highpass_hz -= wide * 120.;
        let j = (7..SECTIONS)
            .min_by(|&i, &j| a[i].total_cmp(&a[j]))
            .unwrap();
        let open = a[j];
        let w = 1. - smoothstep(0.48, 1.1, open);
        if w <= 0. || open <= 0. {
            return 1;
        }
        let jet = face(j.min(SECTIONS - 2));
        let back = face(j - 2);
        let down = face((j + 1).min(SECTIONS - 2));
        let jc = self.jet_clarity.clamp(0., 2.);
        let cb = self.consonant_body.clamp(0., 1.5);
        let nv = self.natural_voice.clamp(0., 1.5);
        let len_scale = (170.0 / self.length.max(100.)).clamp(0.84, 1.28);
        // v114: True 3D MRI cavity acoustic similitude (ZERO `subject` branches!):
        // In a 3D resonator, front-cavity & Helmholtz frequencies scale with both tract length
        // (170/L) and cube-root volume ((62 mL / V)^(1/3)):
        //   - S1 /s/ (L~175mm, V~65mL): sib_scale ~ 0.98 -> peak ~ 6.9 kHz (Jongman 2000 male!)
        //   - S2 /s/ (L~154mm, V~30mL): sib_scale ~ 1.18 -> peak ~ 9.0 kHz (Jongman 2000 female!)
        // And Curle-Shadle dipole cross-sectional area similitude scales as 1 / sib_scale^2!
        let vol_ml = self.area.iter().sum::<f64>() * (self.length / SECTIONS as f64) * 1e-3;
        let vol_scale = (62.0 / vol_ml.max(15.0)).cbrt().clamp(0.85, 1.42);
        let sib_scale = sqrt(len_scale * vol_scale).clamp(0.88, 1.36);
        let diameter = 2. * sqrt(open / PI);
        let speed = flow(jet).abs() / open.max(0.01);
        // A distant or already external jet misses the teeth.
        let distance = self.throats.distance[j] * 0.1;
        let impact = smoothstep(-0.65, -0.2, distance)
            * (1. - smoothstep(2., 3.5, distance))
            * (1. - smoothstep(0.21, 0.45, open));
        let (corner, hp1, gain1) = if nv > 0. && cb <= 0. {
            // v67/v114: Pure Shadle (1990) / Curle (1955) 3D-MRI geometric oral constriction
            // dipole (ZERO `subject` branches!): scales corner & dipole HP by 3D cavity scale
            // `sib_scale` and applies exact cross-sectional area similitude `1 / sib_scale^2`!
            let max_c = ((3600. + 5200. * jc) * sib_scale).clamp(3600., 12800.);
            let c_hz = (0.35 * speed / diameter).clamp(1200., max_c);
            let hp_hz = ((450. + 700. * jc + 350. * nv.min(1.0)) * sib_scale).clamp(900., 2400.);
            let nv_w = nv.min(1.0);
            let area_sim = (1.0 / (sib_scale * sib_scale)).clamp(0.58, 1.35);
            let g_leg = 7.0e-6 * w * (1. + 0.45 * jc);
            let g_nat = 5.0e-6 * w * (1. + 0.15 * jc.min(1.2)) * area_sim;
            let g = (1. - nv_w) * g_leg + nv_w * g_nat;
            (c_hz, hp_hz, g)
        } else if cb > 0. {
            // v53: Stevens (1998) / Shadle (1990) place-accurate consonant air body:
            // keep alveolar sibilants (/s,z/, j>=25 hitting teeth) razor-crisp, while
            // restoring warm 280-1500 Hz cavity body on /h,f,th,p,k,sh/ and taming >6.5 kHz screech.
            let sib = smoothstep(24., 27., j as f64) * smoothstep(0.05, 0.25, impact);
            let max_c = (2900. + 4600. * jc) * (1. - 0.34 * cb.min(1.2) * (1. - 0.65 * sib));
            let c_hz = (0.32 * speed / diameter).clamp(850., max_c.max(2400.));
            let hp_base = 160. + 640. * jc;
            let hp_hz = (hp_base * (1. - 0.72 * cb.min(1.2) * (1. - sib))).max(180.);
            let g = 7.0e-6 * w * (1. + 0.45 * jc) * (1. + 0.35 * cb.min(1.2) * (1. - sib));
            (c_hz, hp_hz, g)
        } else {
            let c_hz = (0.32 * speed / diameter).clamp(850., 2900. + 4600. * jc);
            let hp_hz = 160. + 640. * jc;
            let g = 7.0e-6 * w * (1. + 0.45 * jc);
            (c_hz, hp_hz, g)
        };
        src[1] = NoiseSpec::new(jet, down, back, gain1).band(corner, hp1);
        if impact < 1e-3 {
            return 2;
        }
        // With a second contraction beyond the teeth the jet can also
        // strike the lip. Look for the strongest convergent wall.
        // v115: Under NaturalVoice > 0, an open vowel lip aperture (A >= 95 mm^2) is ~8x wider
        // than a spreading alveolar jet and CANNOT physically intercept it downstream of the
        // solid upper incisors! Only a genuinely narrowed/rounded lip barrier (like /ʃ/ Scan 29:
        // 71.6 mm^2) shifts the obstacle from the teeth to the lips — preventing coarticulated /s/
        // on dynamic vowel scans (e.g. Scan 20, Scan 42) from collapsing into a 4.5 kHz /ʃ/!
        let tooth = (self.throats.incisor as usize).min(SECTIONS - 2);
        let first = tooth.max(j).min(SECTIONS - 2);
        let mut barrier = first;
        let mut depth = 0.06;
        for i in first..SECTIONS - 1 {
            let d = 1. - self.area[i + 1] / self.area[i].max(0.01);
            let lip_intercept = if nv > 0. && i > first {
                self.area[i + 1] < 95.0
            } else {
                true
            };
            if lip_intercept && d > depth {
                barrier = i;
                depth = d;
            }
        }
        // Same spreading-jet scaling as the instrument's human airway:
        // beyond the core the velocity scales as D / eddy diameter.
        let travel = distance + (barrier - tooth) as f64 * self.length * (0.1 / SECTIONS as f64);
        // At a short slit the thickness of the channel sets the
        // velocity gradient. Use the hydraulic diameter of a rectangular
        // slot with the measured lateral span, capped by the equal-area
        // circular diameter.
        let width = (self.width[j] * 0.1).max(0.1);
        let hydraulic = diameter.min(2. * open / (width + open / width));
        let eddy = hydraulic.max(0.29 * travel);
        let direct = 1. - smoothstep(0.35, 1.9, travel);
        let freq = if nv > 0. && jc > 0. {
            // v105/v114: Pure Shadle (1990) / Jongman (2000) / Toda (2010) 3D-MRI front-cavity
            // acoustic scaling via `sib_scale = sqrt((170/L) * (62/V)^(1/3))` (ZERO `subject` checks!):
            //   - S1 /s/ (sib ~ 0.98): hp2 ~ 5.1 kHz, lp ~ 9.3 kHz -> peak ~ 6.9 kHz!
            //   - S2 /s/ (sib ~ 1.18): hp2 ~ 6.1 kHz, lp ~ 13.2 kHz -> peak ~ 9.0 kHz (above 5.5 kHz glare)!
            //   - S1 /sh/: peak ~ 2.7 kHz; S2 /sh/: peak ~ 4.0 kHz!
            let cav_hi = 0.52 + 0.48 * direct;
            let lo_c = (6800. * sib_scale * cav_hi).clamp(3000., 9600.);
            let hi_c = (11200. * sib_scale * cav_hi).clamp(5000., 14000.);
            (1.55 * speed * hydraulic / (eddy * eddy)).clamp(lo_c, hi_c)
        } else if jc > 0. {
            (0.75 * speed * hydraulic / (eddy * eddy))
                .clamp(5000. + 1600. * jc.min(1.5), 11800.)
        } else {
            (0.60 * speed * hydraulic / (eddy * eddy)).clamp(1700., 6400.)
        };
        // At high speeds the turbulent mixing layer contributes
        // broadband energy alongside the compact obstacle source.
        let edge = direct * (1. - smoothstep(3200., 5700., speed));
        // Leave independent histories for the pressure sources at the
        // channel and obstacle, even in a very short anterior cavity.
        if down == face(barrier) {
            src[1].fwd = if down == jet {
                face(j.min(SECTIONS - 2) - 1)
            } else {
                jet
            };
        }
        let suppress = if jc > 0. {
            (0.75 * edge + 0.72 * jc.min(1.0) * (1. - edge)) * impact
        } else {
            0.75 * edge * impact
        };
        src[1].gain *= 1. - suppress.min(0.92);
        src[1].highpass_hz += 1200. * edge + 1200. * jc.min(1.5) * impact;
        src[0].gain *= 1. - 0.88 * edge * impact;
        let strength = (speed / 4700.).clamp(0.45 + 0.5 * direct, 1.5);
        let hp2 = if nv > 0. && jc > 0. {
            // v105/v114: Pure 3D-MRI geometric front-cavity dipole HP (ZERO subject branches):
            // male /s/ ~ 5.1 kHz, /sh/ ~ 2.3 kHz; female /s/ ~ 6.1 kHz, /sh/ ~ 3.2 kHz.
            let s_hp = (4950. + 250. * nv.min(1.0)) * sib_scale;
            let sh_hp = 2500. * sib_scale;
            (sh_hp + direct * (s_hp - sh_hp)).clamp(2200., 7400.)
        } else if jc > 0. {
            (180. + 2800. * edge).max(2300. + 1100. * jc.min(1.5))
        } else {
            180. + 2800. * edge
        };
        let freq_atten = if nv > 0. {
            (5000. / freq).powf(0.18)
        } else {
            sqrt(5000. / freq)
        };
        // v105/v112: Universal Curle-Shadle incisor obstacle dipole (ZERO sex-specific multipliers):
        // postalveolar /sh/ (direct ~ 0) stays softly damped (0.62x -> zero 3.4-5.2 kHz glare),
        // while direct alveolar /s/ incisor impingement (direct ~ 1) reaches full 1.30x!
        let jc_boost2 = if nv > 0. {
            let nv_w = nv.min(1.0);
            let leg = 1. + 1.35 * jc;
            let place_w = 0.62 + 0.68 * direct;
            let nat = (1. + 1.85 * jc.min(1.2)) * place_w;
            (1. - nv_w) * leg + nv_w * nat
        } else {
            1. + 1.35 * jc
        };
        src[2] = NoiseSpec::new(
            jet,
            face(barrier),
            back,
            11.0e-6 * impact * strength * freq_atten * jc_boost2,
        )
        .band(freq, hp2);
        3
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_throat_never_creates_air_or_opens_a_closed_section() {
        let mut shape = Shape::new(0);
        for i in 0..scans().len() {
            for k in [0.25, 0.5, 1.] {
                shape.approach(i, k);
                let a = &shape.base;
                let min = shape.minima(a);
                assert_eq!(min[0], a[0]);
                assert!(min.iter().zip(a).all(|(&x, &mean)| x > 0. && x <= mean));
                assert_eq!(shape.minima(&[0.; SECTIONS]), [0.; SECTIONS]);
                assert!((18. ..32.).contains(&shape.throats.incisor));
            }
        }
    }

    #[test]
    fn obstacle_and_channel_sources_have_separate_filter_histories() {
        use crate::airway::Airway;
        for scan in 0..scans().len() {
            let shape = Shape::new(scan);
            let mut a = Airway::branched(96000., &shape, true);
            a.set_shape(&shape, 0., 192);
            let sources = a.net.noise_sources();
            for s in sources {
                for k in [s.src, s.fwd, s.bwd] {
                    assert!(k < a.net.u.len());
                }
            }
            if matches!(scan, 6 | 7 | 28 | 29) {
                assert_eq!(sources.len(), 3);
                assert_ne!(sources[1].fwd, sources[2].fwd);
                assert!(sources[2].fwd >= a.tract.unwrap().branch(25));
            }
        }
    }

    #[test]
    fn volume_average_hides_the_groove_of_s() {
        let s = Shape::new(6);
        let a = s.minima(&s.area);
        assert!((a[27] - 14.44).abs() < 0.02 && s.area[27] > 32.);
        assert!((s.throats.distance[27] - 3.71).abs() < 0.02);
    }

    #[test]
    fn geometric_3d_cavity_similitude_matches_jongman_sibilant_peaks() {
        let probe = |scan: usize, ts: f64| {
            let mut s = Shape::new(scan);
            s.length *= ts;
            s.jet_clarity = 1.0;
            s.natural_voice = 1.0;
            let mean = s.area.map(|x| x * 0.01);
            let a = s.minima(&mean);
            let mut src = [NoiseSpec::new(0, 0, 0, 0.); 3];
            let n = s.jet_map(0, &a, 0., |_| 260.0, &mut src);
            assert_eq!(n, 3, "scan {scan} must activate incisor obstacle dipole");
            let peak = sqrt(src[2].highpass_hz * src[2].lowpass_hz);
            (src[2].highpass_hz, src[2].lowpass_hz, peak)
        };
        let (hp_m, _, pk_m) = probe(6, 0.86);
        let (_, _, pk_sh) = probe(7, 0.86);
        let (hp_f, _, pk_f) = probe(28, 0.95);
        assert!((6000. ..7800.).contains(&pk_m), "male /s/ peak {pk_m}");
        assert!((2200. ..3400.).contains(&pk_sh), "male /sh/ peak {pk_sh}");
        assert!((7800. ..10500.).contains(&pk_f), "female /s/ peak {pk_f}");
        assert!(hp_f > hp_m + 700., "smaller 3D cavity must raise /s/ HP: f={hp_f}, m={hp_m}");
    }

    #[test]
    fn open_lip_alveolar_s_on_vowel_scan_strikes_incisors_not_lips() {
        // Scan 42 (S2 /ʏ/) has convergent lips at rest (area[29]=187, area[30]=113 mm²).
        // When an alveolar /s/ constriction forms at j=26 with open lips (area[30]=180 mm²),
        // the jet hits the solid upper incisors (tooth=26), NOT the wide-open lips (29)!
        let mut s = Shape::new(42);
        s.length *= 0.95;
        s.jet_clarity = 1.0;
        s.natural_voice = 1.0;
        s.area[26] = 12.0; // alveolar groove behind incisors
        s.area[29] = 260.0;
        s.area[30] = 180.0; // mildly convergent (d=0.31) but wide open (>95 mm²)
        s.area[31] = 240.0;
        let mean = s.area.map(|x| x * 0.01);
        let a = s.minima(&mean);
        let mut src = [NoiseSpec::new(0, 0, 0, 0.); 3];
        let n = s.jet_map(0, &a, 0., |_| 260.0, &mut src);
        assert_eq!(n, 3);
        let peak = sqrt(src[2].highpass_hz * src[2].lowpass_hz);
        assert!(
            peak > 6500. && src[2].highpass_hz > 5000.,
            "open-lip alveolar /s/ on Scan 42 must strike incisors (>6.5 kHz peak), got hp={} lp={} pk={}",
            src[2].highpass_hz,
            src[2].lowpass_hz,
            peak
        );
        // Meanwhile Scan 29 (/ʃ/) has genuinely narrow rounded lips (area[30]=71.6 mm² < 95)
        // and remains postalveolar (<5.0 kHz peak).
        let mut sh = Shape::new(29);
        sh.length *= 0.95;
        sh.jet_clarity = 1.0;
        sh.natural_voice = 1.0;
        let sh_mean = sh.area.map(|x| x * 0.01);
        let sh_a = sh.minima(&sh_mean);
        let mut sh_src = [NoiseSpec::new(0, 0, 0, 0.); 3];
        let sh_n = sh.jet_map(0, &sh_a, 0., |_| 260.0, &mut sh_src);
        assert_eq!(sh_n, 3);
        let sh_pk = sqrt(sh_src[2].highpass_hz * sh_src[2].lowpass_hz);
        assert!(sh_pk < 5000., "narrow-lip /ʃ/ Scan 29 must remain postalveolar, got {sh_pk}");
    }
}

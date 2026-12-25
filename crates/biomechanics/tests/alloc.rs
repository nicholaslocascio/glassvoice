//! Host renders and telemetry must remain allocation-free after construction.
use chimera_biomechanics::{
    Solver, VIEW_LEN, Voice,
    controls::{Controls, Key::*},
};
use std::alloc::{GlobalAlloc, Layout, System};
use std::cell::Cell;

struct Counting;

thread_local! {
    static ALLOCS: Cell<usize> = const { Cell::new(0) };
}

unsafe impl GlobalAlloc for Counting {
    unsafe fn alloc(&self, l: Layout) -> *mut u8 {
        ALLOCS.with(|n| n.set(n.get() + 1));
        unsafe { System.alloc(l) }
    }
    unsafe fn dealloc(&self, p: *mut u8, l: Layout) {
        unsafe { System.dealloc(p, l) }
    }
    unsafe fn realloc(&self, p: *mut u8, l: Layout, n: usize) -> *mut u8 {
        ALLOCS.with(|c| c.set(c.get() + 1));
        unsafe { System.realloc(p, l, n) }
    }
}

#[global_allocator]
static A: Counting = Counting;

fn allocs() -> usize {
    ALLOCS.with(|n| n.get())
}

#[test]
fn no_allocations_while_voicing_or_reading_state() {
    for solver in [
        Solver::Moving,
        Solver::Branched,
        Solver::Spatial,
        Solver::Reference,
        Solver::Volume,
    ] {
        let mut v = Voice::new(48000., solver, Controls::default());
        let mut frame = [0.; VIEW_LEN];
        let mut audio = [0.; 768];
        v.controls.set(StripDetail, 100.);
        v.controls.set(JetGlottis, 100.);
        v.controls.set(ConstrictionLoss, 100.);
        v.controls.set(JetMouth, 100.);
        let start = allocs();
        v.render(&mut audio);
        v.controls.set(FoldDrive, 1.);
        v.controls.set(CT, 65.);
        v.controls.set(FoldBulk, 118.);
        v.controls.set(RestDescent, 3.);
        v.controls.set(PharynxWidth, 83.);
        v.controls.set(OralWidth, 116.);
        v.controls.set(NasalWidth, 87.);
        v.controls.set(PinchRight, 45.);
        v.controls.set(MotorUnits, 100.);
        v.controls.set(ReflexGain, 16.);
        v.controls.set(LarynxVariation, 3.);
        v.controls.set(SupportVariation, 3.);
        v.controls.set(NeckContact, 1.);
        v.controls.set(HyoidX, -11.);
        v.controls.set(HyoidY, -10.);
        v.controls.set(Larynx, 10.);
        v.controls.set(GGP, 57.);
        v.controls.set(TongueDrive, 1.);
        v.controls.set(DiaBalance, 30.);
        v.controls.set(ChestDrive, 2.);
        if matches!(solver, Solver::Moving | Solver::Branched | Solver::Spatial) {
            v.controls.set(Scan, 7.);
        }
        for (cover, site) in [(1., 1.), (2., 2.), (1., 0.)] {
            v.controls.set(TrillSite, site);
            v.controls.set(FoldLayers, cover);
            v.controls.set(CoverFlow, 100.);
            for _ in 0..4 {
                v.render(&mut audio);
                v.monitor(&mut frame);
            }
        }
        assert_eq!(allocs() - start, 0, "{solver:?}");
    }
}

#[test]
fn coarticulation_does_not_allocate() {
    use chimera_biomechanics::plan::Planner;
    for solver in [Solver::Moving, Solver::Spatial] {
        let score = Planner::default().speak("ʃikaŋapu", "ipa", 1, 0.85);
        let mut v = Voice::new(48000., solver, Controls::default());
        assert!(v.perform(score));
        let mut audio = [0.; 768];
        let mut frame = [0.; VIEW_LEN];
        let start = allocs();
        for _ in 0..128 {
            v.render(&mut audio);
            v.monitor(&mut frame);
        }
        assert_eq!(allocs() - start, 0);
    }
}

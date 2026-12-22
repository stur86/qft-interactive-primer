/**
 * Applet registry: id used in Markdown (`:::applet{#id}`) -> lazily loaded component.
 * Each applet is self-contained and fills the overlay stage.
 */
import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export interface AppletEntry {
  component: LazyExoticComponent<ComponentType>;
  /** One line shown on the card in the text. */
  blurb: string;
  /** Keys the applet accepts from :preset[…]{key=value} buttons in its notes (checked by bun test). */
  params?: string[];
}

export const applets: Record<string, AppletEntry> = {
  minkowski: {
    component: lazy(() => import("./ch0/Minkowski")),
    blurb: "Two observers in relative motion, each with their own \"now\". Watch what changes under a boost and what stays fixed.",
    params: ["v", "frame", "tau", "px", "pt"],
  },
  oscillator: {
    component: lazy(() => import("./ch0/Oscillator")),
    blurb: "Number states and coherent states of one quantum oscillator.",
    params: ["state", "n", "alpha"],
  },
  chain: {
    component: lazy(() => import("./ch0/Chain")),
    blurb: "A chain of masses on springs: kick one mass and see it as a sum of normal modes.",
    params: ["N", "j0", "mu", "init", "mode"],
  },
  "continuum-limit": {
    component: lazy(() => import("./ch1/ContinuumLimit")),
    blurb: "A wave on a lattice versus the continuum: dispersion, lag and aliasing.",
    params: ["a", "k", "m"],
  },
  "lattice-kg": {
    component: lazy(() => import("./ch1/LatticeKG")),
    blurb: "Exact Klein–Gordon evolution on a ring: packets, pulses, phase and group velocity.",
    params: ["mode", "show", "m", "k0", "sig", "a"],
  },
  spectrum: {
    component: lazy(() => import("./ch2/Spectrum")),
    blurb: "Exact energy levels of a six-site quantum field. Do particles appear?",
    params: ["m", "lam", "nmax"],
  },
  "quantum-snapshot": {
    component: lazy(() => import("./ch2/QuantumSnapshot")),
    blurb: "Measure a quantum field everywhere at one instant, again and again: the vacuum, one particle, and a classical wave.",
    params: ["state", "ell", "m", "quanta"],
  },
  "invariant-measure": {
    component: lazy(() => import("./ch2/InvariantMeasure")),
    blurb: "Boost a set of momentum states along the mass shell: why d³p/2E.",
    params: ["set", "boost"],
  },
  "propagator-map": {
    component: lazy(() => import("./ch3/PropagatorMap")),
    blurb: "The amplitude ⟨0|φ(x)φ(0)|0⟩ over spacetime: nonzero outside the light cone, but its imaginary part is not.",
    params: ["m", "part", "t", "x"],
  },
  contour: {
    component: lazy(() => import("./ch3/Contour")),
    blurb: "Route a contour around two poles and see which Green's function you get: retarded, advanced or Feynman.",
    params: ["presc", "E", "t", "view"],
  },
  yukawa: {
    component: lazy(() => import("./ch3/Yukawa")),
    blurb: "The force from exchanging a massive particle: range against mediator mass, from photons to W bosons.",
    params: ["mass"],
  },
  "baby-integral": {
    component: lazy(() => import("./ch4/BabyIntegral")),
    blurb: "A field theory in zero dimensions: the exact integral against its perturbation series.",
    params: ["lam", "N"],
  },
  "mode-collider": {
    component: lazy(() => import("./ch4/ModeCollider")),
    blurb: "Put quanta into the modes of a small field, turn on the interaction, and watch them scatter.",
    params: ["start", "lam", "m", "order", "scale", "t"],
  },
  "wick-counter": {
    component: lazy(() => import("./ch4/WickCounter")),
    blurb: "Every Wick contraction of a few fields, grouped into Feynman diagrams with their symmetry factors.",
    params: ["theory", "n", "k", "show"],
  },
  mandelstam: {
    component: lazy(() => import("./ch5/Mandelstam")),
    blurb: "Two-to-two kinematics: s, t and u, the physical region, and the angular dependence of the amplitude.",
    params: ["rs", "theta", "theory"],
  },
  "phase-space-mc": {
    component: lazy(() => import("./ch5/PhaseSpaceMC")),
    blurb: "Three-body phase space by Monte Carlo on the Dalitz plane, with its error bar and an invariant-mass histogram.",
    params: ["N", "m", "me", "mr"],
  },
  "scattering-lab": {
    component: lazy(() => import("./ch5/ScatteringLab")),
    blurb: "Fire a beam at a target you cannot see, count where the particles go, and work out what force did it.",
    params: ["p", "m", "mode", "hits"],
  },
  "phase-paths": {
    component: lazy(() => import("./ch6/PhasePaths")),
    blurb: "Every path has an arrow. Add them up, block some paths, and see where a particle can arrive.",
    params: ["hbar", "wall", "width", "gap", "xf", "u", "phase", "bracket", "from", "to"],
  },
  "euclidean-oscillator": {
    component: lazy(() => import("./ch6/EuclideanOscillator")),
    blurb: "The path integral of one particle, sampled by Monte Carlo: random paths, the ground-state wavefunction, and the energy gap.",
    params: ["pot", "f", "a", "beta"],
  },
  "lattice-phi4-2d": {
    component: lazy(() => import("./ch6/LatticePhi4")),
    blurb: "φ⁴ theory on a two-dimensional lattice, sampled live: lower the mass parameter and watch the field order.",
    params: ["m2", "start"],
  },
  "loop-integral": {
    component: lazy(() => import("./ch7/LoopIntegral")),
    blurb: "The one-loop bubble with a momentum cutoff: each value grows like log Λ, but the difference between two momenta converges.",
    params: ["p1", "p2", "L"],
  },
  "running-coupling": {
    component: lazy(() => import("./ch7/RunningCoupling")),
    blurb: "Couplings that change with the energy scale: φ⁴ and QED grow towards a Landau pole, QCD weakens at high energy.",
    params: ["theory", "g", "mu"],
  },
  "block-spin": {
    component: lazy(() => import("./ch7/BlockSpin")),
    blurb: "Block-spin renormalisation of the live φ⁴ lattice: average 2 × 2 blocks again and again, and watch the configuration flow.",
    params: ["m2", "start"],
  },
  "ssb-lattice": {
    component: lazy(() => import("./ch8/SsbLattice")),
    blurb: "A field of arrows on a three-dimensional lattice: watch it choose a common direction, and see why a large system keeps it.",
    params: ["mu2", "eps", "L"],
  },
  "hat-line": {
    component: lazy(() => import("./ch8/HatLine")),
    blurb: "A line of arrows, each in its own Mexican hat. Pull one: the stretch is a massive wave, the twist a massless one.",
    params: ["shape", "stretch", "twist", "eps"],
  },
  "gauge-links": {
    component: lazy(() => import("./ch8/GaugeLinks")),
    blurb: "Turn one arrow and nothing measurable changes, as long as the links around it turn too.",
    params: ["mode", "view"],
  },
};

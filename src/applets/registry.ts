/**
 * Applet registry: id used in Markdown (`:::applet{#id}`) -> lazily loaded component.
 * Each applet is self-contained and fills the overlay stage.
 */
import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export interface AppletEntry {
  component: LazyExoticComponent<ComponentType>;
  /** One line shown on the card in the text. */
  blurb: string;
}

export const applets: Record<string, AppletEntry> = {
  minkowski: {
    component: lazy(() => import("./ch0/Minkowski")),
    blurb: "Boost a spacetime diagram and drag an event. Watch what changes and what stays fixed.",
  },
  oscillator: {
    component: lazy(() => import("./ch0/Oscillator")),
    blurb: "Number states and coherent states of one quantum oscillator.",
  },
  chain: {
    component: lazy(() => import("./ch0/Chain")),
    blurb: "A chain of masses on springs: kick one mass and see it as a sum of normal modes.",
  },
  "continuum-limit": {
    component: lazy(() => import("./ch1/ContinuumLimit")),
    blurb: "A wave on a lattice versus the continuum: dispersion, lag and aliasing.",
  },
  "lattice-kg": {
    component: lazy(() => import("./ch1/LatticeKG")),
    blurb: "Exact Klein–Gordon evolution on a ring: packets, pulses, phase and group velocity.",
  },
  spectrum: {
    component: lazy(() => import("./ch2/Spectrum")),
    blurb: "Exact energy levels of a six-site quantum field. Do particles appear?",
  },
  "invariant-measure": {
    component: lazy(() => import("./ch2/InvariantMeasure")),
    blurb: "Boost a set of momentum states along the mass shell: why d³p/2E.",
  },
};

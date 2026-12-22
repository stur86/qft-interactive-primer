/**
 * Scattering of a light particle from a heavy target by the exchange of one
 * particle of mass m, at tree level:
 *   dσ/dΩ = κ² / (q² + m²)²,   q² = 2p²(1 − cos θ).
 * Energies in MeV, areas in fm². κ is the strength of the coupling, an energy.
 */
import { HBARC } from "../ch3/propagator";

export interface Target {
  /** mediator mass (MeV) */
  m: number;
  /** strength κ (MeV) */
  kappa: number;
}

export const BINS = 36;
/** Beam cross-section area (fm²): one target sits somewhere in it. */
export const BEAM_AREA = 1000;
export const KAPPA = 50;
const M0 = 140;

/** A target whose low-energy cross section does not depend on m: κ/m² is fixed. */
export const mysteryTarget = (m: number): Target => ({ m, kappa: KAPPA * (m / M0) ** 2 });

/** Momentum transfer q (MeV) at angle θ (radians). */
export const transfer = (p: number, theta: number) => 2 * p * Math.sin(theta / 2);

/** Total cross section in fm²: 4πκ²/(m²(m² + 4p²)). */
export const sigma = (t: Target, p: number) => ((4 * Math.PI * t.kappa ** 2) / (t.m ** 2 * (t.m ** 2 + 4 * p * p))) * HBARC ** 2;

/** Fraction of scattered particles with angle below θ. */
export function cdf(m: number, p: number, theta: number) {
  const a = m ** 2 / (2 * p * p);
  const x = 1 - Math.cos(theta);
  return (x * (2 + a)) / (2 * (x + a));
}

/** Scattering angle for a uniform random number r in [0, 1): the inverse of cdf. */
export function sampleAngle(m: number, p: number, r: number) {
  const a = m ** 2 / (2 * p * p);
  const x = (2 * a * r) / (2 + a - 2 * r);
  return Math.acos(Math.max(-1, 1 - x));
}

/** dσ/dΩ divided by its average over all directions (1 everywhere if isotropic). */
export function relativeRate(m: number, p: number, theta: number) {
  const q2 = transfer(p, theta) ** 2;
  return (m ** 2 * (m ** 2 + 4 * p * p)) / (q2 + m ** 2) ** 2;
}

const edge = (i: number) => (i * Math.PI) / BINS;
/** Fraction of all directions that bin i covers. */
export const solidFraction = (i: number) => (Math.cos(edge(i)) - Math.cos(edge(i + 1))) / 2;
export const binOf = (theta: number) => Math.min(BINS - 1, Math.floor((theta / Math.PI) * BINS));

/**
 * χ² per degree of freedom between the counts and the shape for mediator mass
 * m. Neighbouring bins are merged until at least 8 hits are expected in each.
 * Null if there are too few hits to compare.
 */
export function misfit(counts: ArrayLike<number>, m: number, p: number): number | null {
  let total = 0;
  for (let i = 0; i < BINS; i++) total += counts[i]!;
  const groups: { n: number; e: number }[] = [];
  let n = 0, e = 0;
  for (let i = 0; i < BINS; i++) {
    n += counts[i]!;
    e += total * (cdf(m, p, edge(i + 1)) - cdf(m, p, edge(i)));
    if (e >= 8) {
      groups.push({ n, e });
      n = e = 0;
    }
  }
  const last = groups.at(-1);
  if (last) {
    last.n += n;
    last.e += e;
  }
  if (groups.length < 3) return null;
  return groups.reduce((s, g) => s + (g.n - g.e) ** 2 / g.e, 0) / (groups.length - 1);
}

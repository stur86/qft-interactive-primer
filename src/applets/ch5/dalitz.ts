/**
 * Three-body phase space by Monte Carlo, in Dalitz variables.
 *
 * A particle of mass M = 1 at rest decays into three particles of mass m.
 * With x = m₁₂² and y = m₂₃², the three-body phase space is flat:
 *   dΠ₃ = dx dy / (128 π³ M²),
 * so ∫dΠ₃ |M|² is the |M|²-weighted area of the allowed region (the Dalitz
 * region) over 128π³. The Monte Carlo draws (x, y) uniformly in the bounding
 * box and averages |M|² × (inside ? 1 : 0).
 */
import { defaultRng } from "numeric-2";

/** Allowed range of y = m₂₃² at given x = m₁₂², or null outside. */
export function yRange(x: number, m: number): [number, number] | null {
  if (x < 4 * m * m || x > (1 - m) ** 2) return null;
  const r = Math.sqrt(x);
  const E2 = r / 2;
  const E3 = (1 - x - m * m) / (2 * r);
  if (E3 < m) return null;
  const p2 = Math.sqrt(Math.max(0, E2 * E2 - m * m));
  const p3 = Math.sqrt(Math.max(0, E3 * E3 - m * m));
  const sum = (E2 + E3) ** 2;
  return [sum - (p2 + p3) ** 2, sum - (p2 - p3) ** 2];
}

export interface Resonance {
  /** Mass and width of a resonance in the 1–2 channel, in units of M. */
  mass: number;
  width: number;
}

/** |M|², normalised to 1 at its peak: flat, or a Breit–Wigner in x = m₁₂². */
export function weight(x: number, res: Resonance | null): number {
  if (!res) return 1;
  const mg = res.mass * res.width;
  return (mg * mg) / ((x - res.mass ** 2) ** 2 + mg * mg);
}

/** Bounding box of the Dalitz region: x and y both in [lo, hi]. */
export function box(m: number): [number, number] {
  return [4 * m * m, (1 - m) ** 2];
}

/** ∫∫ |M|² dx dy over the Dalitz region, by quadrature in x (the y-range is exact). */
export function exactArea(m: number, res: Resonance | null, n = 40000): number {
  const [lo, hi] = box(m);
  const h = (hi - lo) / n;
  let s = 0;
  for (let i = 0; i < n; i++) {
    const x = lo + (i + 0.5) * h;
    const r = yRange(x, m);
    if (r) s += (r[1] - r[0]) * weight(x, res);
  }
  return s * h;
}

/** ∫dΠ₃ for M = 1, given the (weighted) Dalitz area. */
export const phaseSpace3 = (area: number) => area / (128 * Math.PI ** 3);

export interface McRun {
  n: number;
  /** Prefix sums of f and f² (f = |M|² inside, 0 outside), length n + 1. */
  sum: Float64Array;
  sum2: Float64Array;
  /** Sampled points (x, y) interleaved, and whether each became an event. */
  xy: Float32Array;
  event: Uint8Array;
}

/**
 * Draw n uniform points in the box. Each point inside the region is kept as an
 * "event" with probability |M|² (≤ 1), as a detector would see them.
 */
export function runMc(m: number, res: Resonance | null, n: number, seed: number): McRun {
  const rng = defaultRng(seed);
  const [lo, hi] = box(m);
  const sum = new Float64Array(n + 1), sum2 = new Float64Array(n + 1);
  const xy = new Float32Array(2 * n), event = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const x = lo + (hi - lo) * (rng.random() as number);
    const y = lo + (hi - lo) * (rng.random() as number);
    const r = yRange(x, m);
    const f = r && y >= r[0] && y <= r[1] ? weight(x, res) : 0;
    sum[i + 1] = sum[i]! + f;
    sum2[i + 1] = sum2[i]! + f * f;
    xy[2 * i] = x;
    xy[2 * i + 1] = y;
    event[i] = f > 0 && (rng.random() as number) < f ? 1 : 0;
  }
  return { n, sum, sum2, xy, event };
}

/** Estimate of the weighted area, and its standard error, from the first N samples. */
export function estimate(run: McRun, m: number, N: number): { value: number; error: number } {
  const [lo, hi] = box(m);
  const A = (hi - lo) ** 2;
  const k = Math.max(1, Math.min(run.n, Math.round(N)));
  const mean = run.sum[k]! / k;
  const var_ = Math.max(0, run.sum2[k]! / k - mean * mean);
  return { value: A * mean, error: A * Math.sqrt(var_ / k) };
}

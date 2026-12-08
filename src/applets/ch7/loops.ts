/**
 * One-loop numerics for Chapter 7, in Euclidean momentum space.
 *
 * The bubble
 *   B(p, Λ) = ∫_{|k|<Λ} d⁴k/(2π)⁴ 1/((k² + m²)((k + p)² + m²))
 * with the angular integral done exactly: in four dimensions
 *   d⁴k = 4π k³ dk sin²θ dθ,  ∫₀^π sin²θ dθ/(a + b cos θ) = π/(a + √(a² − b²)),
 * with a = k² + p² + m², b = 2kp. What is left is one radial integral.
 *
 * Its large-Λ form, from Feynman parameters, is
 *   B ≈ (1/16π²) ∫₀¹ dx [log(Λ²/Δ) − 1],  Δ = m² + x(1 − x)p².
 */

const C16 = 1 / (16 * Math.PI ** 2);

/** Radial integrand of B in the variable u = log k (so dk = k du). */
export function radial(k: number, p: number, m: number): number {
  const a = k * k + p * p + m * m, b = 2 * k * p;
  const ang = 1 / (a + Math.sqrt(Math.max(0, a * a - b * b)));
  return (k ** 4 / (k * k + m * m)) * ang / (4 * Math.PI ** 2);
}

/**
 * B(p, Λ) for Λ on a log grid from Λmin to Λmax: returns {logL, B}, with
 * logL = log₁₀(Λ/m). Simpson's rule in u = ln k, accumulated from k = kmin.
 */
export function bubbleCurve(p: number, m: number, Lmin: number, Lmax: number, n = 400, perStep = 8) {
  const kmin = 1e-4 * Math.min(m, 1);
  const u0 = Math.log(kmin), u1 = Math.log(Lmin), u2 = Math.log(Lmax);
  // integral from kmin to Λmin
  let acc = simpson((u) => radial(Math.exp(u), p, m), u0, u1, 2000);
  const logL: number[] = [], B: number[] = [];
  const du = (u2 - u1) / (n - 1);
  logL.push(u1 / Math.LN10 - Math.log10(m));
  B.push(acc);
  for (let i = 1; i < n; i++) {
    const a = u1 + (i - 1) * du;
    acc += simpson((u) => radial(Math.exp(u), p, m), a, a + du, perStep);
    logL.push((a + du) / Math.LN10 - Math.log10(m));
    B.push(acc);
  }
  return { logL, B };
}

/** B(p, Λ) at a single cutoff. */
export function bubble(p: number, m: number, L: number): number {
  const kmin = 1e-4 * Math.min(m, 1);
  return simpson((u) => radial(Math.exp(u), p, m), Math.log(kmin), Math.log(L), 4000);
}

/** The large-Λ form (1/16π²) ∫₀¹ dx [log(Λ²/Δ) − 1]. */
export function bubbleAsymptotic(p: number, m: number, L: number): number {
  return C16 * (Math.log(L * L) - 1 - meanLogDelta(p, m));
}

/** The cutoff-independent difference B(p₁) − B(p₂) = −(1/16π²) ∫₀¹ dx log(Δ₁/Δ₂). */
export function bubbleDifference(p1: number, m: number, p2: number): number {
  return -C16 * (meanLogDelta(p1, m) - meanLogDelta(p2, m));
}

/**
 * ∫₀¹ dx log(m² + x(1 − x)p²) in closed form:
 * log m² − 2 + 2β artanh(1/β), with β = √(1 + 4m²/p²).
 */
export function meanLogDelta(p: number, m: number): number {
  if (p === 0) return Math.log(m * m);
  const r = (4 * m * m) / (p * p), beta = Math.sqrt(1 + r);
  // β − 1 = r/(β + 1), written so that small m loses no digits
  return Math.log(m * m) - 2 + beta * Math.log(((beta + 1) * (beta + 1)) / r);
}

/** Composite Simpson's rule with n (even) intervals. */
export function simpson(f: (x: number) => number, a: number, b: number, n: number): number {
  if (n % 2) n++;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

// ------------------------------------------------------------------ running couplings

/** One-loop φ⁴: μ dλ/dμ = bλ² with b = 3/16π². */
export const B_PHI4 = 3 / (16 * Math.PI ** 2);

/**
 * Solution of μ dg/dμ = b g²: g(μ) = g₀ / (1 − b g₀ log(μ/μ₀)).
 * Returns NaN past the Landau pole (where the denominator turns negative).
 */
export function runOneLoop(g0: number, b: number, logRatio: number): number {
  const d = 1 - b * g0 * logRatio;
  return d > 0 ? g0 / d : NaN;
}

/** log(μ_pole/μ₀) = 1/(b g₀), where the one-loop coupling blows up (b g₀ > 0). */
export function landauLog(g0: number, b: number): number {
  return 1 / (b * g0);
}

/** The first two terms of perturbation theory, g₀ + b g₀² log(μ/μ₀), with no resummation. */
export function fixedOrder(g0: number, b: number, logRatio: number): number {
  return g0 + b * g0 * g0 * logRatio;
}

/**
 * Gauge couplings at one loop, written for α = e²/4π (or g²/4π):
 *   μ dα/dμ = (β₀/2π)·α²  with  β₀ = 2/3 per unit-charge Dirac fermion (QED),
 *   and β₀ = −(11 − 2n_f/3) for QCD.
 */
export const QED_B = (nCharged: number) => (2 / (3 * Math.PI)) * nCharged;
export const QCD_B = (nf: number) => -(11 - (2 * nf) / 3) / (2 * Math.PI);

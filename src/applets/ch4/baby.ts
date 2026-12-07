/**
 * The zero-dimensional "field theory"
 *   Z(λ) = (2π)^(−1/2) ∫ dφ exp(−φ²/2 − λφ⁴/4!),
 * computed exactly by quadrature and as its perturbation series
 *   Z = Σ_k c_k λ^k,  c_k = (−1/24)^k (4k−1)!! / k!.
 * The series is asymptotic: its terms first shrink, then grow like k!.
 */
import { doubleFactorial, factorial } from "./wick";

/** Exact Z(λ) for λ ≥ 0 (trapezoid rule; the integrand is smooth and decays fast). */
export function babyExact(lambda: number): number {
  const L = 12, n = 4800, h = (2 * L) / n;
  let s = 0;
  for (let i = 0; i <= n; i++) {
    const x = -L + i * h, w = i === 0 || i === n ? 0.5 : 1;
    s += w * Math.exp(-0.5 * x * x - (lambda * x ** 4) / 24);
  }
  return (s * h) / Math.sqrt(2 * Math.PI);
}

/** Series coefficient c_k of λ^k. */
export function babyCoefficient(k: number): number {
  return (-1 / 24) ** k * doubleFactorial(4 * k) / factorial(k);
}

/** Partial sums S_0 … S_N of the series at λ. */
export function babyPartialSums(lambda: number, N: number): number[] {
  const out: number[] = [];
  let s = 0;
  for (let k = 0; k <= N; k++) {
    s += babyCoefficient(k) * lambda ** k;
    out.push(s);
  }
  return out;
}

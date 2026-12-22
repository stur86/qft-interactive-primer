/**
 * Measuring a free quantum field everywhere at one instant. The field lives on
 * a ring of N sites, spacing A, and is read by detectors that average it over
 * a Gaussian of width ell. Every distribution here is sampled exactly.
 *
 * Vacuum: the modes are independent Gaussians of variance 1/2ω, so φ = S·z
 * with z white noise and S the square root of the covariance matrix, a
 * convolution. For one particle in the packet v (a unit vector),
 * |Ψ|² = (v·z)² |Ψ₀|²: only the component of z along v changes. In a coherent
 * state that component is shifted by 2√n.
 */
import type { RandomGenerator } from "numeric-2";

export const N = 128;
export const A = 0.125;
export const LENGTH = N * A; // 16

export type State = "vacuum" | "one" | "coherent";

export interface Setup {
  /** row 0 of the circulant matrix S */
  kernel: Float64Array;
  /** S·v: the one-particle wave ⟨0|φ(x)|packet⟩, as the detectors see it */
  wave: Float64Array;
  /** the packet, as a unit vector */
  packet: Float64Array;
  /** vacuum standard deviation of one reading */
  sigma: number;
}

export const position = (j: number) => (j - N / 2) * A;

export function setup(m: number, ell: number, packetWidth = 0.8): Setup {
  const kernel = new Float64Array(N);
  let variance = 0;
  for (let n = 0; n < N; n++) {
    const k = (2 * Math.PI * (n <= N / 2 ? n : n - N)) / LENGTH;
    const omega = Math.sqrt(m * m + ((2 / A) * Math.sin((k * A) / 2)) ** 2);
    const lam = Math.exp(-k * k * ell * ell) / (2 * A * omega); // eigenvalue of the covariance matrix
    variance += lam / N;
    for (let j = 0; j < N; j++) kernel[j]! += (Math.sqrt(lam) * Math.cos((2 * Math.PI * n * j) / N)) / N;
  }
  const packet = new Float64Array(N);
  for (let j = 0; j < N; j++) packet[j] = Math.exp(-(position(j) ** 2) / (4 * packetWidth ** 2));
  const norm = Math.hypot(...packet);
  for (let j = 0; j < N; j++) packet[j]! /= norm;
  return { kernel, packet, wave: convolve(kernel, packet), sigma: Math.sqrt(variance) };
}

function convolve(kernel: Float64Array, z: Float64Array) {
  const out = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    let s = 0;
    for (let j = 0; j < N; j++) s += kernel[(i - j + N) % N]! * z[j]!;
    out[i] = s;
  }
  return out;
}

/** One measurement of the whole field. `quanta` is the mean number in the coherent state. */
export function measure(st: Setup, state: State, quanta: number, rng: RandomGenerator): Float64Array {
  const z = Float64Array.from({ length: N }, () => rng.normal() as number);
  if (state !== "vacuum") {
    let shift = 2 * Math.sqrt(quanta);
    if (state === "one") {
      // replace the component along the packet by a draw from x² exp(−x²/2)
      let old = 0;
      for (let j = 0; j < N; j++) old += st.packet[j]! * z[j]!;
      const r = Math.hypot(rng.normal() as number, rng.normal() as number, rng.normal() as number);
      shift = ((rng.random() as number) < 0.5 ? -r : r) - old;
    }
    for (let j = 0; j < N; j++) z[j]! += shift * st.packet[j]!;
  }
  return convolve(st.kernel, z);
}

export function mean(st: Setup, state: State, quanta: number, j: number) {
  return state === "coherent" ? 2 * Math.sqrt(quanta) * st.wave[j]! : 0;
}

/** Standard deviation of the reading at site j. */
export function spread(st: Setup, state: State, j: number) {
  return state === "one" ? Math.sqrt(st.sigma ** 2 + 2 * st.wave[j]! ** 2) : st.sigma;
}

/** Probability density of the reading at site j. */
export function density(st: Setup, state: State, quanta: number, j: number, phi: number) {
  const y = (phi - mean(st, state, quanta, j)) / st.sigma;
  const gauss = Math.exp((-y * y) / 2) / (Math.sqrt(2 * Math.PI) * st.sigma);
  if (state !== "one") return gauss;
  const c = (st.wave[j]! / st.sigma) ** 2; // share of this reading that lies along the packet
  return gauss * (1 - c + c * y * y);
}

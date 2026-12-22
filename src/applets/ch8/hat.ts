/**
 * Small oscillations of a complex field ψ = (φ₁ + iφ₂)/√2 on a ring, around a
 * minimum of the hat V = −½μ²|φ|² + ¼λ|φ|⁴ − εφ₁. In polar form,
 * φ = (v + h) e^{iθ}, the stretch h and the twist θ are two independent
 * Klein–Gordon fields, so every shape evolves exactly as a sum of modes.
 * Units: with ε = 0, v = 1 and the mass of the stretch is 1.
 */
import { linalg } from "numeric-2";

export const MU2 = 0.5;
export const LAMBDA = 0.5;
export const N = 128;
export const LENGTH = 24;

/** The potential as a function of (φ₁, φ₂). */
export const potential = (a: number, b: number, eps: number) => {
  const r2 = a * a + b * b;
  return -0.5 * MU2 * r2 + 0.25 * LAMBDA * r2 * r2 - eps * a;
};

/** Distance of the minimum from the origin: −μ²v + λv³ = ε. */
export function vacuum(eps: number) {
  let v = Math.sqrt(MU2 / LAMBDA) + eps;
  for (let i = 0; i < 50; i++) v -= (-MU2 * v + LAMBDA * v ** 3 - eps) / (-MU2 + 3 * LAMBDA * v * v);
  return v;
}

/** Squared masses of the two waves: V″ along and across the direction of the minimum. */
export function masses2(eps: number) {
  const v = vacuum(eps);
  return { stretch: -MU2 + 3 * LAMBDA * v * v, twist: eps / v };
}

export const waveNumber = (n: number) => (2 * Math.PI * n) / LENGTH;
export const omega = (k: number, m2: number) => Math.sqrt(k * k + m2);
export const positions = Array.from({ length: N }, (_, i) => (i * LENGTH) / N);

/** A field released from rest with the given shape: f(x, t) = Σ f̃ₖ cos(ωₖt) e^{ikx}. */
export function release(shape: ArrayLike<number>, m2: number): (t: number) => Float64Array {
  const F = linalg.fft(Array.from(shape));
  const re = Float64Array.from(F.real as ArrayLike<number>), im = Float64Array.from(F.imag as ArrayLike<number>);
  const w = re.map((_, j) => omega(waveNumber(Math.min(j, N - j)), m2));
  return (t) => {
    const out = new Float64Array(N);
    // direct sum over the modes that are present
    for (let j = 0; j < N; j++) {
      if (Math.hypot(re[j]!, im[j]!) < 1e-9) continue;
      const c = Math.cos(w[j]! * t) / N;
      for (let i = 0; i < N; i++) {
        const a = (2 * Math.PI * ((i * j) % N)) / N;
        out[i]! += c * (re[j]! * Math.cos(a) - im[j]! * Math.sin(a));
      }
    }
    return out;
  };
}

/** Energy of a shape at rest, ½∫(f′² + m²f²): what it costs to make it. */
export function cost(shape: ArrayLike<number>, m2: number) {
  const F = linalg.fft(Array.from(shape));
  let e = 0;
  for (let j = 0; j < N; j++) e += ((F.real as ArrayLike<number>)[j]! ** 2 + (F.imag as ArrayLike<number>)[j]! ** 2) * omega(waveNumber(Math.min(j, N - j)), m2) ** 2;
  return (0.5 * e * LENGTH) / N ** 2;
}

/** A smooth bump of height 1 around x0 on the ring. */
export const bump = (x0: number, width = 1.6) =>
  positions.map((x) => {
    const d = Math.abs(x - x0), r = Math.min(d, LENGTH - d);
    return Math.exp(-(r * r) / (2 * width * width));
  });

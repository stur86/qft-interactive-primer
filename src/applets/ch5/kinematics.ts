/**
 * Two-to-two kinematics for four particles of equal mass m = 1, in the
 * centre-of-mass frame, and the tree-level amplitudes of φ⁴ and φ³ theory.
 */

export interface Kinematics {
  /** |p|, the same for all four particles in the CM frame. */
  p: number;
  s: number;
  t: number;
  u: number;
}

/** s, t, u for CM energy √s (≥ 2) and scattering angle θ (radians). */
export function mandelstam(sqrtS: number, theta: number): Kinematics {
  const s = sqrtS * sqrtS;
  const p2 = Math.max(0, s / 4 - 1);
  return { p: Math.sqrt(p2), s, t: -2 * p2 * (1 - Math.cos(theta)), u: -2 * p2 * (1 + Math.cos(theta)) };
}

/** |M|² at tree level: φ⁴ in units of λ², φ³ in units of g⁴/m⁴. */
export function ampSquared(theory: "phi4" | "phi3", k: Kinematics): number {
  if (theory === "phi4") return 1;
  const a = 1 / (k.s - 1) + 1 / (k.t - 1) + 1 / (k.u - 1);
  return a * a;
}

/** dσ/dΩ in the CM frame for equal masses: |M|²/(64π² s). */
export function dSigmaDOmega(theory: "phi4" | "phi3", k: Kinematics): number {
  return ampSquared(theory, k) / (64 * Math.PI ** 2 * k.s);
}

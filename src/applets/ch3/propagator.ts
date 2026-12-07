/**
 * Closed forms for Chapter 3: the vacuum two-point function D(x) of a free
 * scalar in 3+1 dimensions, its retarded part, the single-mode propagators
 * for the four pole prescriptions, and the Yukawa potential.
 *
 * Conventions (CLAUDE.md): D(x) = <0|φ(x)φ(0)|0>, metric (+,-,-,-).
 */
import { besselJ1, besselY1, besselK1Scaled } from "../kit/bessel";

export interface Complex {
  re: number;
  im: number;
}

const PI2 = Math.PI * Math.PI;

/**
 * D(t, r) away from the light cone (the δ(x²) term on the cone is not included).
 *   spacelike, ρ = √(r² − t²):  D = m K1(mρ) / (4π² ρ)              (real)
 *   timelike,  τ = √(t² − r²):  D = m [Y1(mτ) + i sgn(t) J1(mτ)] / (8π τ)
 * For m = 0: D = −1/(4π² x²), real off the cone.
 */
export function wightman(m: number, t: number, r: number): Complex {
  const s2 = t * t - r * r;
  if (s2 < 0) {
    const rho = Math.sqrt(-s2);
    if (m === 0) return { re: 1 / (4 * PI2 * rho * rho), im: 0 };
    const z = m * rho;
    return { re: (m * besselK1Scaled(z) * Math.exp(-z)) / (4 * PI2 * rho), im: 0 };
  }
  const tau = Math.sqrt(s2);
  if (tau === 0) return { re: NaN, im: NaN };
  if (m === 0) return { re: -1 / (4 * PI2 * tau * tau), im: 0 };
  const z = m * tau, c = m / (8 * Math.PI * tau);
  return { re: c * besselY1(z), im: Math.sign(t) * c * besselJ1(z) };
}

/** log10 |D| at spacelike separation, valid where D itself would underflow. */
export function log10WightmanSpacelike(m: number, rho: number): number {
  if (m === 0) return -Math.log10(4 * PI2 * rho * rho);
  const z = m * rho;
  return Math.log10((m * besselK1Scaled(z)) / (4 * PI2 * rho)) - z / Math.LN10;
}

/**
 * The smooth part of the classical retarded Green's function G_R = i D_R,
 * with (□ + m²) G_R = δ⁴(x):
 *   G_R = θ(t) δ(x²) / 2π  −  θ(t) θ(x²) m J1(mτ) / (4π τ).
 * Returns the second term (inside the future cone; zero elsewhere).
 */
export function retardedSmooth(m: number, t: number, r: number): number {
  const s2 = t * t - r * r;
  if (t <= 0 || s2 <= 0) return 0;
  const tau = Math.sqrt(s2);
  const z = m * tau;
  // J1(z)/z -> 1/2 as z -> 0
  const j1OverZ = z < 1e-6 ? 0.5 : besselJ1(z) / z;
  return -(m * m * j1OverZ) / (4 * Math.PI);
}

// ------------------------------------------------------------ one mode, four contours

export type Prescription = "retarded" | "advanced" | "feynman" | "anti-feynman";

/** Which side of each pole the p⁰ contour passes. */
export interface PoleSides {
  /** contour passes above (true) or below (false) the pole at p⁰ = +E */
  plusAbove: boolean;
  /** same for the pole at p⁰ = −E */
  minusAbove: boolean;
}

export const prescriptionSides: Record<Prescription, PoleSides> = {
  retarded: { plusAbove: true, minusAbove: true },
  advanced: { plusAbove: false, minusAbove: false },
  feynman: { plusAbove: true, minusAbove: false },
  "anti-feynman": { plusAbove: false, minusAbove: true },
};

export function prescriptionOf(s: PoleSides): Prescription {
  return (Object.keys(prescriptionSides) as Prescription[]).find(
    (k) => prescriptionSides[k].plusAbove === s.plusAbove && prescriptionSides[k].minusAbove === s.minusAbove,
  )!;
}

/**
 * G(t) = ∫ dp⁰/2π · i e^{−ip⁰t} / ((p⁰)² − E²) along the chosen contour, by residues.
 * For t > 0 the contour is closed below (clockwise) and picks up the poles it passes above;
 * for t < 0 it is closed above and picks up the poles it passes below.
 * Results: retarded θ(t)(−i sin Et)/E, advanced θ(−t)(i sin Et)/E,
 * Feynman e^{−iE|t|}/2E, anti-Feynman −e^{+iE|t|}/2E.
 */
export function modePropagator(s: PoleSides, E: number, t: number): Complex {
  // Contribution of each pole, already including i/2π and the orientation of the loop.
  // Closed below (t>0): factor −2πi · i/2π = +1.  Closed above (t<0): +2πi · i/2π = −1.
  const orient = t > 0 ? 1 : -1;
  const takePlus = t > 0 ? s.plusAbove : !s.plusAbove;
  const takeMinus = t > 0 ? s.minusAbove : !s.minusAbove;
  let re = 0, im = 0;
  const c = Math.cos(E * t), sn = Math.sin(E * t);
  if (takePlus) {
    // residue of 1/((p-E)(p+E)) e^{-ipt} at p=E: e^{-iEt}/(2E)
    re += (orient * c) / (2 * E);
    im += (orient * -sn) / (2 * E);
  }
  if (takeMinus) {
    // residue at p=−E: e^{+iEt}/(−2E)
    re += (orient * -c) / (2 * E);
    im += (orient * -sn) / (2 * E);
  }
  return { re, im };
}

// ------------------------------------------------------------ Yukawa

/** ħc in MeV·fm: converts a mass in MeV into an inverse length in fm⁻¹. */
export const HBARC = 197.3269804;

/** Potential between two static sources, in units of g²/4π: V = −e^{−mr}/r. */
export function yukawa(m: number, r: number): number {
  return -Math.exp(-m * r) / r;
}

/** Force F = −dV/dr in units of g²/4π (negative = attractive). */
export function yukawaForce(m: number, r: number): number {
  return -(Math.exp(-m * r) * (1 + m * r)) / (r * r);
}

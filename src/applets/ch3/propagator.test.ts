import { test, expect } from "bun:test";
import { wightman, log10WightmanSpacelike, retardedSmooth, modePropagator, prescriptionSides, prescriptionOf, yukawa, yukawaForce, type Prescription } from "./propagator";

/** Klein–Gordon operator for a spherically symmetric f(t, r): f_tt − (r f)_rr / r + m² f. */
function kgResidual(f: (t: number, r: number) => number, m: number, t: number, r: number, h = 1e-3) {
  const ftt = (f(t + h, r) - 2 * f(t, r) + f(t - h, r)) / (h * h);
  const g = (rr: number) => rr * f(t, rr);
  const grr = (g(r + h) - 2 * g(r) + g(r - h)) / (h * h);
  return ftt - grr / r + m * m * f(t, r);
}

test("D(x) solves the Klein–Gordon equation, both parts, inside and outside the cone", () => {
  const m = 1.3;
  const re = (t: number, r: number) => wightman(m, t, r).re;
  const im = (t: number, r: number) => wightman(m, t, r).im;
  const pts: [number, number][] = [[0.3, 1.2], [0, 2], [-1, 3.5], [2, 0.7], [-3, 1.1], [5, 2]];
  for (const [t, r] of pts) {
    const scale = Math.abs(re(t, r)) + Math.abs(im(t, r)) + 1e-3;
    expect(Math.abs(kgResidual(re, m, t, r)) / scale).toBeLessThan(1e-3 * (1 + m * m) * 10);
    expect(Math.abs(kgResidual(im, m, t, r)) / scale).toBeLessThan(1e-3 * (1 + m * m) * 10);
  }
});

test("short distances look massless: D -> -1/(4π² x²)", () => {
  for (const [t, r] of [[0, 1e-3], [1e-3, 0], [5e-4, 1e-3]] as const) {
    const x2 = t * t - r * r;
    expect(wightman(2, t, r).re * -4 * Math.PI ** 2 * x2).toBeCloseTo(1, 4);
  }
});

test("D is real outside the cone and D(-x) = D(x)* inside", () => {
  expect(wightman(1, 0.5, 2).im).toBe(0);
  const a = wightman(1, 2, 0.5), b = wightman(1, -2, -0.5);
  expect(b.re).toBeCloseTo(a.re, 12);
  expect(b.im).toBeCloseTo(-a.im, 12);
});

test("log-scale spacelike D agrees with the direct value and decays like e^{-mρ}", () => {
  for (const rho of [0.3, 2, 7]) expect(10 ** log10WightmanSpacelike(1.5, rho)).toBeCloseTo(wightman(1.5, 0, rho).re, 10);
  // slope of log D at large ρ -> −m (up to the 3/2 log ρ correction)
  const m = 2, r1 = 40, r2 = 41;
  const slope = ((log10WightmanSpacelike(m, r2) - log10WightmanSpacelike(m, r1)) * Math.LN10) / (r2 - r1);
  expect(slope).toBeCloseTo(-m - 1.5 / 40.5, 3);
});

test("retarded Green's function: integrated over space it is the k = 0 mode response sin(mt)/m", () => {
  // ∫ d³x G_R = (cone term) t  +  ∫_0^t 4π r² G_smooth dr
  for (const [m, t] of [[1, 0.7], [1, 3], [2.5, 4]] as const) {
    // r = t sin θ (smooth integrand; no endpoint exactly on the cone)
    const n = 20000, h = Math.PI / 2 / n;
    let s = 0;
    for (let i = 1; i < n; i++) {
      const th = i * h, r = t * Math.sin(th);
      s += 4 * Math.PI * r * r * retardedSmooth(m, t, r) * t * Math.cos(th);
    }
    expect(t + s * h).toBeCloseTo(Math.sin(m * t) / m, 5);
  }
  expect(retardedSmooth(1, -1, 0)).toBe(0);
  expect(retardedSmooth(1, 1, 2)).toBe(0);
});

const all = Object.keys(prescriptionSides) as Prescription[];

test("every prescription gives a Green's function: (d²/dt² + E²) G = −i δ(t)", () => {
  const E = 1.7, h = 1e-5;
  for (const p of all) {
    const s = prescriptionSides[p];
    const G = (t: number) => modePropagator(s, E, t);
    // homogeneous away from t = 0
    for (const t of [-2.1, -0.4, 0.6, 3]) {
      const d2re = (G(t + 1e-3).re - 2 * G(t).re + G(t - 1e-3).re) / 1e-6;
      const d2im = (G(t + 1e-3).im - 2 * G(t).im + G(t - 1e-3).im) / 1e-6;
      expect(Math.abs(d2re + E * E * G(t).re)).toBeLessThan(1e-4);
      expect(Math.abs(d2im + E * E * G(t).im)).toBeLessThan(1e-4);
    }
    // continuous at 0, and the derivative jumps by −i
    expect(Math.abs(G(h).re - G(-h).re) + Math.abs(G(h).im - G(-h).im)).toBeLessThan(1e-4);
    const dPlus = { re: (G(2 * h).re - G(h).re) / h, im: (G(2 * h).im - G(h).im) / h };
    const dMinus = { re: (G(-h).re - G(-2 * h).re) / h, im: (G(-h).im - G(-2 * h).im) / h };
    expect(dPlus.re - dMinus.re).toBeCloseTo(0, 3);
    expect(dPlus.im - dMinus.im).toBeCloseTo(-1, 3);
  }
});

test("named prescriptions: retarded vanishes for t<0, Feynman is e^{-iE|t|}/2E", () => {
  const E = 0.9;
  const R = modePropagator(prescriptionSides.retarded, E, -1.3);
  expect(R.re).toBe(0);
  expect(R.im).toBe(0);
  for (const t of [-2, 1.5]) {
    const F = modePropagator(prescriptionSides.feynman, E, t);
    expect(F.re).toBeCloseTo(Math.cos(E * Math.abs(t)) / (2 * E), 12);
    expect(F.im).toBeCloseTo(-Math.sin(E * Math.abs(t)) / (2 * E), 12);
  }
  for (const p of all) expect(prescriptionOf(prescriptionSides[p])).toBe(p);
});

test("Yukawa potential solves (−∇² + m²)V = 0 away from the source, and F = −dV/dr", () => {
  const m = 0.8, h = 1e-4;
  for (const r of [0.5, 1, 3]) {
    const g = (rr: number) => rr * yukawa(m, rr);
    const lap = (g(r + h) - 2 * g(r) + g(r - h)) / (h * h) / r;
    expect(Math.abs(-lap + m * m * yukawa(m, r))).toBeLessThan(1e-5);
    expect(yukawaForce(m, r)).toBeCloseTo(-(yukawa(m, r + h) - yukawa(m, r - h)) / (2 * h), 6);
  }
  expect(yukawa(0, 2)).toBeCloseTo(-0.5, 12);
});

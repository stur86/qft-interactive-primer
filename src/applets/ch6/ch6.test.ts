import { test, expect } from "bun:test";
import { spectrum, thermalCorrelator, thermalEnergy, thermalDensity, latticeHarmonicX2, gapFromRatio, PathMC } from "./euclidean";
import { LatticePhi4, freePhi2 } from "./lattice";

test("harmonic spectrum: E_n = n + ½ and ⟨0|x|1⟩ = 1/√2", () => {
  const s = spectrum({ kind: "harmonic" });
  s.E.slice(0, 5).forEach((E, n) => expect(E).toBeCloseTo(n + 0.5, 3));
  expect(Math.abs(s.X[0]![1]!)).toBeCloseTo(Math.SQRT1_2, 4);
  expect(Math.abs(s.X[0]![2]!)).toBeLessThan(1e-8);
});

test("thermal answers of the oscillator: ½ coth(β/2), ½e^{−τ}, and a normalised density", () => {
  const s = spectrum({ kind: "harmonic" });
  for (const b of [1, 2, 10]) expect(thermalEnergy(s, b)).toBeCloseTo(0.5 / Math.tanh(b / 2), 3);
  for (const t of [0, 1, 3]) expect(thermalCorrelator(s, 60, t)).toBeCloseTo(0.5 * Math.exp(-t), 4);
  const rho = thermalDensity(s, 40);
  expect(rho.reduce((a, b) => a + b, 0) * s.h).toBeCloseTo(1, 6);
});

test("the gap is recovered from a cosh-shaped correlator", () => {
  const beta = 8, g = 0.7, C = (t: number) => Math.cosh(g * (t - beta / 2));
  expect(gapFromRatio(C(0.5), C(1.5), 0.5, 1.5, beta)!).toBeCloseTo(g, 6);
  expect(gapFromRatio(1, 2, 0.5, 1.5, beta)).toBeNull();
});

test("lattice oscillator: ⟨x²⟩ tends to 1/2ω as a → 0 and β → ∞", () => {
  expect(latticeHarmonicX2(4000, 0.01)).toBeCloseTo(0.5, 4);
  // at finite a: 1/(2ω̃ ... ) is smaller, ½/√(1 + a²/4) for β → ∞
  expect(latticeHarmonicX2(400, 0.5)).toBeCloseTo(0.5 / Math.sqrt(1 + 0.25 / 4), 4);
});

test("Metropolis paths reproduce the exact lattice ⟨x²⟩ and the gap of the oscillator", () => {
  const N = 80, a = 0.25;
  const mc = new PathMC({ kind: "harmonic" }, N, a, 11);
  for (let i = 0; i < 15000; i++) mc.sweep();
  const exact = latticeHarmonicX2(N, a);
  expect(Math.abs(mc.x2.mean - exact)).toBeLessThan(4 * mc.x2.error);
  expect(mc.acceptance).toBeGreaterThan(0.35);
  expect(mc.acceptance).toBeLessThan(0.65);
  // lattice gap: cosh(aω̃) = 1 + a²/2
  const wt = Math.acosh(1 + (a * a) / 2) / a;
  const g = gapFromRatio(mc.corr[2]!.mean, mc.corr[6]!.mean, 0.5, 1.5, N * a)!;
  expect(Math.abs(g - wt)).toBeLessThan(0.06);
});

test("the anharmonic energy agrees with diagonalisation (up to lattice artefacts)", () => {
  const pot = { kind: "double", f: 0 } as const;
  const mc = new PathMC(pot, 100, 0.1, 5);
  for (let i = 0; i < 15000; i++) mc.sweep();
  const exact = thermalEnergy(spectrum(pot), 10);
  expect(Math.abs(mc.energy.mean - exact)).toBeLessThan(4 * mc.energy.error + 0.02 * exact);
});

test("free lattice field: ⟨φ²⟩ is the lattice propagator at zero separation", () => {
  const L = 16, m2 = 0.5;
  const f = new LatticePhi4(L, m2, 0, 3);
  for (let i = 0; i < 500; i++) f.sweep(false);
  let s = 0, n = 0;
  for (let i = 0; i < 8000; i++) {
    f.sweep(false);
    for (const v of f.phi) s += v * v;
    n += L * L;
  }
  expect(s / n).toBeCloseTo(freePhi2(L, m2), 1);
  expect(Math.abs(s / n - freePhi2(L, m2)) / freePhi2(L, m2)).toBeLessThan(0.03);
});

test("φ⁴ on a lattice: disordered at m² = 0, ordered at m² = −2", () => {
  const dis = new LatticePhi4(24, 0, 6, 1);
  const ord = new LatticePhi4(24, -2, 6, 1, "cold");
  for (let i = 0; i < 1500; i++) (dis.sweep(i > 300), ord.sweep(i > 300));
  expect(dis.stats().absM).toBeLessThan(0.1);
  expect(ord.stats().absM).toBeGreaterThan(0.8);
});

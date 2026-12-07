import { test, expect } from "bun:test";
import { mandelstam, ampSquared } from "./kinematics";
import { yRange, exactArea, phaseSpace3, runMc, estimate } from "./dalitz";

test("s + t + u = 4m² for any energy and angle", () => {
  for (const [r, th] of [[2.5, 0.3], [5, 2], [8, Math.PI]] as const) {
    const k = mandelstam(r, th);
    expect(k.s + k.t + k.u).toBeCloseTo(4, 10);
    expect(k.t).toBeLessThanOrEqual(0);
    expect(k.u).toBeLessThanOrEqual(0);
  }
  const fwd = mandelstam(4, 0);
  expect(fwd.t).toBeCloseTo(0, 12);
  expect(fwd.u).toBeCloseTo(-(16 - 4), 10);
});

test("φ⁴ is isotropic; φ³ is symmetric under θ → π − θ", () => {
  expect(ampSquared("phi4", mandelstam(3, 0.4))).toBe(ampSquared("phi4", mandelstam(3, 2.1)));
  expect(ampSquared("phi3", mandelstam(5, 0.4))).toBeCloseTo(ampSquared("phi3", mandelstam(5, Math.PI - 0.4)), 12);
});

test("massless Dalitz region is the triangle x + y ≤ M², area 1/2", () => {
  expect(yRange(0.3, 0)![0]).toBeCloseTo(0, 12);
  expect(yRange(0.3, 0)![1]).toBeCloseTo(0.7, 12);
  expect(exactArea(0, null)).toBeCloseTo(0.5, 6);
  // three massless bodies: ∫dΠ₃ = M²/(256π³)
  expect(phaseSpace3(exactArea(0, null))).toBeCloseTo(1 / (256 * Math.PI ** 3), 9);
});

test("the region shrinks with the daughter mass and closes at m = M/3", () => {
  const a = [0, 0.1, 0.2, 0.3].map((m) => exactArea(m, null));
  for (let i = 1; i < a.length; i++) expect(a[i]!).toBeLessThan(a[i - 1]!);
  expect(exactArea(1 / 3 - 1e-6, null)).toBeLessThan(1e-6);
});

test("Monte Carlo agrees with quadrature within its error, which falls like 1/√N", () => {
  for (const res of [null, { mass: 0.6, width: 0.05 }]) {
    const exact = exactArea(0.1, res);
    const run = runMc(0.1, res, 100000, 7);
    const e = estimate(run, 0.1, 100000);
    expect(Math.abs(e.value - exact)).toBeLessThan(4 * e.error);
    const e1 = estimate(run, 0.1, 1000);
    expect(e1.error / e.error).toBeGreaterThan(7);
    expect(e1.error / e.error).toBeLessThan(13);
  }
});

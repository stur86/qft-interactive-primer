import { test, expect } from "bun:test";
import { defaultRng } from "numeric-2";
import { BINS, binOf, cdf, misfit, mysteryTarget, relativeRate, sampleAngle, sigma, solidFraction } from "./target";
import { HBARC } from "../ch3/propagator";

test("sampling inverts the distribution, and the distribution integrates the rate", () => {
  for (const [m, p] of [[140, 20], [140, 300], [50, 1000]] as const) {
    for (const r of [0.01, 0.5, 0.99]) expect(cdf(m, p, sampleAngle(m, p, r))).toBeCloseTo(r, 8);
    let sum = 0;
    const n = 20000;
    for (let i = 0; i < n; i++) {
      const th = ((i + 0.5) * 1) / n;
      sum += (relativeRate(m, p, th) * Math.sin(th)) / 2 / n;
    }
    expect(sum).toBeCloseTo(cdf(m, p, 1), 5);
  }
});

test("the total cross section is the integral of κ²/(q² + m²)²", () => {
  const t = { m: 140, kappa: 50 }, p = 200, n = 20000;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const c = -1 + (2 * (i + 0.5)) / n;
    sum += ((2 * Math.PI * t.kappa ** 2) / (2 * p * p * (1 - c) + t.m ** 2) ** 2) * (2 / n);
  }
  expect(sigma(t, p)).toBeCloseTo(sum * HBARC ** 2, 5);
});

test("a slow beam sees a contact interaction: flat, and the same for every mystery target", () => {
  expect(relativeRate(600, 5, Math.PI)).toBeCloseTo(1, 2);
  expect(sigma(mysteryTarget(200), 1) / sigma(mysteryTarget(600), 1)).toBeCloseTo(1, 3);
  expect(sigma(mysteryTarget(200), 500) / sigma(mysteryTarget(600), 500)).toBeLessThan(0.2);
});

test("a light mediator gives Rutherford's 1/sin⁴(θ/2)", () => {
  const f = (th: number) => relativeRate(1, 1000, th) * Math.sin(th / 2) ** 4;
  expect(f(1) / f(2.5)).toBeCloseTo(1, 4);
});

test("the misfit is near 1 for the true mass, large for a wrong one, and blind at low energy", () => {
  let solid = 0;
  for (let i = 0; i < BINS; i++) solid += solidFraction(i);
  expect(solid).toBeCloseTo(1, 12);
  const rng = defaultRng(5);
  const fill = (m: number, p: number) => {
    const c = new Float64Array(BINS);
    for (let i = 0; i < 5000; i++) c[binOf(sampleAngle(m, p, rng.random() as number))]!++;
    return c;
  };
  const fast = fill(200, 300);
  expect(misfit(fast, 200, 300)!).toBeLessThan(1.8);
  expect(misfit(fast, 300, 300)!).toBeGreaterThan(5);
  const slow = fill(200, 10);
  expect(misfit(slow, 600, 10)!).toBeLessThan(2);
  expect(misfit(new Float64Array(BINS), 200, 10)).toBeNull();
});

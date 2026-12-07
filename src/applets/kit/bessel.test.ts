import { test, expect } from "bun:test";
import { besselJ1, besselY1, besselK1, besselK1Scaled, besselI1 } from "./bessel";

/** Trapezoid rule; very accurate for the smooth (often periodic) integrands below. */
function trapz(f: (t: number) => number, a: number, b: number, n = 4000) {
  const h = (b - a) / n;
  let s = 0.5 * (f(a) + f(b));
  for (let i = 1; i < n; i++) s += f(a + i * h);
  return s * h;
}

// Bessel's integral representations (order n = 1), independent of the approximations.
const J1ref = (x: number) => trapz((t) => Math.cos(t - x * Math.sin(t)), 0, Math.PI) / Math.PI;
const Y1ref = (x: number) =>
  trapz((t) => Math.sin(x * Math.sin(t) - t), 0, Math.PI) / Math.PI -
  trapz((t) => (Math.exp(t) - Math.exp(-t)) * Math.exp(-x * Math.sinh(t)), 0, 12, 40000) / Math.PI;
const K1ref = (x: number) => trapz((t) => Math.exp(-x * Math.cosh(t)) * Math.cosh(t), 0, 12, 40000);
const I1ref = (x: number) => trapz((t) => Math.exp(x * Math.cos(t)) * Math.cos(t), 0, Math.PI) / Math.PI;

const xs = [0.05, 0.3, 1, 2, 3.7, 5, 7.9, 8.1, 12, 25];

test("J1 matches Bessel's integral", () => {
  for (const x of xs) expect(Math.abs(besselJ1(x) - J1ref(x))).toBeLessThan(2e-7);
  expect(besselJ1(-2)).toBeCloseTo(-besselJ1(2), 12);
});

test("Y1 matches its integral representation", () => {
  for (const x of xs) expect(Math.abs(besselY1(x) - Y1ref(x)) / Math.max(1, Math.abs(Y1ref(x)))).toBeLessThan(2e-6);
});

test("I1 and K1 match their integral representations", () => {
  for (const x of [0.05, 0.3, 1, 2, 3, 5, 10]) {
    expect(Math.abs(besselI1(x) - I1ref(x)) / I1ref(x)).toBeLessThan(2e-6);
    expect(Math.abs(besselK1(x) - K1ref(x)) / K1ref(x)).toBeLessThan(2e-6);
  }
});

test("scaled K1 is continuous and has the right large-x behaviour", () => {
  expect(Math.abs(besselK1Scaled(2 - 1e-9) - besselK1Scaled(2 + 1e-9))).toBeLessThan(1e-6);
  // e^x K1(x) -> sqrt(pi / 2x) as x -> infinity
  expect(besselK1Scaled(400) / Math.sqrt(Math.PI / 800)).toBeCloseTo(1, 2);
});

test("small-argument limits: x K1(x) -> 1, Y1(x) -> -2/(pi x)", () => {
  expect(1e-4 * besselK1(1e-4)).toBeCloseTo(1, 6);
  expect(besselY1(1e-4) / (-2 / (Math.PI * 1e-4))).toBeCloseTo(1, 6);
});

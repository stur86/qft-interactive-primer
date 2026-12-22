import { test, expect } from "bun:test";
import { amplitude, brightness, fresnel, isOpen, openings, phase, spiral } from "./paths";

test("Fresnel integrals: known values, oddness, and a match where the two methods meet", () => {
  // Abramowitz & Stegun, table 7.7
  expect(fresnel(1)[0]).toBeCloseTo(0.7798934, 7);
  expect(fresnel(1)[1]).toBeCloseTo(0.4382591, 7);
  expect(fresnel(3)[0]).toBeCloseTo(0.6057208, 7);
  expect(fresnel(3)[1]).toBeCloseTo(0.496313, 7);
  expect(fresnel(-3)[1]).toBeCloseTo(-0.496313, 7);
  const [a, b] = [fresnel(1.8 - 1e-9), fresnel(1.8 + 1e-9)];
  expect(a[0]).toBeCloseTo(b[0], 7);
  expect(a[1]).toBeCloseTo(b[1], 7);
});

test("the closed form is the sum of the arrows", () => {
  const hbar = 0.3, xf = 0.7, open = openings("two", 0.4, 1.5, hbar);
  let re = 0, im = 0;
  const n = 4000;
  for (const [a, b] of open) {
    for (let i = 0; i < n; i++) {
      const ph = phase(a + ((i + 0.5) * (b - a)) / n, xf, hbar);
      re += (Math.cos(ph) * (b - a)) / n;
      im += (Math.sin(ph) * (b - a)) / n;
    }
  }
  const full = Math.sqrt((Math.PI * hbar) / 2); // |∫ exp(2iu²/ħ) du|
  const z = amplitude(open, xf, hbar);
  expect(z[0]).toBeCloseTo(re / full, 6);
  expect(z[1]).toBeCloseTo(im / full, 6);
});

test("with no wall the brightness is 1 everywhere", () => {
  for (const xf of [-2, 0, 1.3]) expect(brightness(openings("none", 0, 0, 0.3), xf, 0.3)).toBeCloseTo(1, 12);
});

test("blocking paths can make the detector brighter", () => {
  const hbar = 0.3;
  expect(brightness(openings("zones", 0, 0, hbar), 0, hbar)).toBeGreaterThan(5);
  // one slit: widening it past the first zone makes the centre darker again
  const w = 2 * Math.sqrt((3 * Math.PI * hbar) / 8);
  const best = brightness(openings("one", w, 0, hbar), 0, hbar);
  expect(best).toBeGreaterThan(1.5);
  expect(brightness(openings("one", 1.5 * w, 0, hbar), 0, hbar)).toBeLessThan(best);
});

test("two narrow slits give fringes of spacing πħ/d", () => {
  const hbar = 0.3, d = 1.5, open = openings("two", 0.02, d, hbar);
  const f = (Math.PI * hbar) / d;
  expect(brightness(open, f / 2, hbar)).toBeLessThan(1e-3 * brightness(open, 0, hbar));
  expect(brightness(open, f, hbar) / brightness(open, 0, hbar)).toBeCloseTo(1, 2);
});

test("the spiral ends at the total, and openings are respected", () => {
  const open = openings("two", 0.4, 1.5, 0.3);
  const s = spiral(open, 0.4, 0.3);
  expect(s.at(-1)!.z).toEqual(amplitude(open, 0.4, 0.3));
  expect(isOpen(open, 0)).toBe(false);
  expect(isOpen(open, 0.75)).toBe(true);
});

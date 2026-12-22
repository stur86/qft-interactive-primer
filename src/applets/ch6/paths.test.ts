import { test, expect } from "bun:test";
import { amplitude, brightness, clip, fresnel, isOpen, openings, phase, spiral, straightPhase, turn } from "./paths";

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

test("the phase of the straight path completes the action, S = u² + (xf − u)²", () => {
  const u = 0.4, xf = 1.7, hbar = 0.3;
  expect(phase(u, xf, hbar) + straightPhase(xf, hbar)).toBeCloseTo((u ** 2 + (xf - u) ** 2) / hbar, 12);
});

test("with that phase, the total turns once per de Broglie wavelength", () => {
  const hbar = 0.05, dx = 1e-5;
  const slope = (open: ReturnType<typeof openings>, x: number) => {
    const at = (v: number) => turn(amplitude(open, v, hbar), straightPhase(v, hbar));
    const [a, b] = [at(x - dx), at(x + dx)];
    return Math.atan2(b[1] * a[0] - b[0] * a[1], a[0] * b[0] + a[1] * b[1]) / (2 * dx);
  };
  // no wall: p = xf
  expect((2 * Math.PI) / slope(openings("none", 0, 0, hbar), 2)).toBeCloseTo((2 * Math.PI * hbar) / 2, 6);
  // a narrow slit at the centre: the distance is covered in half the time, p = 2 xf
  expect(slope(openings("one", 0.01, 0, hbar), 1.5) * hbar).toBeCloseTo(3, 3);
});

test("the sums inside and outside a bracket add up to the total", () => {
  const hbar = 0.3, xf = 0.31;
  for (const wall of ["none", "two", "zones"] as const) {
    const open = openings(wall, 0.2, 1.5, hbar);
    const parts = ([[-Infinity, -0.7], [-0.7, 0.75], [0.75, Infinity]] as const).map(([a, b]) => amplitude(clip(open, [a, b]), xf, hbar));
    const total = amplitude(open, xf, hbar);
    for (const k of [0, 1] as const) expect(parts.reduce((s, z) => s + z[k], 0)).toBeCloseTo(total[k], 12);
  }
  expect(clip(openings("two", 0.2, 1.5, hbar), [-3, 0])).toEqual([[-0.85, -0.65]]);
});

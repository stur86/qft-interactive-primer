import { test, expect } from "bun:test";
import { LENGTH, N, bump, cost, masses2, omega, positions, potential, release, vacuum, waveNumber } from "./hat";
import { Lattice3 } from "./lattice3";
import { COLS, LINKS, LOOPS, ROWS, aligned, cost as linkCost, loop, start, totalCost, turn, wrap, type State } from "./links";

test("the vacuum is a minimum, and the masses are the second derivatives there", () => {
  const d = 1e-4;
  for (const eps of [0, 0.05, 0.2]) {
    const v = vacuum(eps), at = (a: number, b: number) => potential(v + a, b, eps);
    expect((at(d, 0) - at(-d, 0)) / (2 * d)).toBeCloseTo(0, 7);
    const { stretch, twist } = masses2(eps);
    expect((at(d, 0) - 2 * at(0, 0) + at(-d, 0)) / d ** 2).toBeCloseTo(stretch, 5);
    expect((at(0, d) - 2 * at(0, 0) + at(0, -d)) / d ** 2).toBeCloseTo(twist, 5);
  }
  expect(vacuum(0)).toBeCloseTo(1, 12);
  expect(masses2(0)).toEqual({ stretch: 1, twist: 0 });
});

test("a wave oscillates at ω = √(k² + m²)", () => {
  const k = waveNumber(3), f = release(positions.map((x) => Math.cos(k * x)), 1);
  const t = 2.3, out = f(t);
  positions.forEach((x, i) => expect(out[i]!).toBeCloseTo(Math.cos(k * x) * Math.cos(omega(k, 1) * t), 9));
});

test("a massless bump splits into two halves that move at the speed of light", () => {
  const f = release(bump(LENGTH / 2), 0);
  const steps = 24, t = (steps * LENGTH) / N, out = f(t), b = bump(LENGTH / 2);
  for (let i = 0; i < N; i++) expect(out[i]!).toBeCloseTo((b[(i + steps) % N]! + b[(i - steps + N) % N]!) / 2, 6);
});

test("a uniform twist is free, a uniform stretch is not", () => {
  const flat = new Array<number>(N).fill(1);
  expect(cost(flat, 0)).toBeCloseTo(0, 12);
  expect(cost(flat, 1)).toBeCloseTo(LENGTH / 2, 9);
  const k = waveNumber(2);
  expect(cost(positions.map((x) => Math.cos(k * x)), 0)).toBeCloseTo((k * k * LENGTH) / 4, 9);
});

test("without interaction the lattice gives the exact ⟨|φ|²⟩ of a free field", () => {
  // λ = 0, m² = −μ² = 1: ⟨|φ|²⟩ = 2/V Σₖ 1/(m² + Σ 4 sin²(k/2))
  const L = 6, lat = new Lattice3(L, 0, 11);
  let exact = 0;
  const s = (n: number) => 4 * Math.sin((Math.PI * n) / L) ** 2;
  for (let x = 0; x < L; x++) for (let y = 0; y < L; y++) for (let z = 0; z < L; z++) exact += 2 / (1 + s(x) + s(y) + s(z)) / lat.V;
  lat.update(lat.V * 200, -1, 0);
  let sum = 0;
  const n = 4000;
  for (let k = 0; k < n; k++) {
    lat.update(lat.V, -1, 0);
    for (let i = 0; i < lat.V; i++) sum += (lat.a[i]! ** 2 + lat.b[i]! ** 2) / lat.V / n;
  }
  expect(Math.abs(sum / exact - 1)).toBeLessThan(0.01);
});

test("the lattice orders above μ² ≈ 0.9 (λ = 1), and a tilt chooses the direction", () => {
  const length = (mu2: number, eps: number) => {
    const lat = new Lattice3(8, 1, 5);
    lat.update(lat.V * 500, mu2, eps);
    let abs = 0, x = 0;
    for (let k = 0; k < 500; k++) {
      lat.update(lat.V, mu2, eps);
      const m = lat.mean();
      abs += Math.hypot(...m) / 500;
      x += m[0] / 500;
    }
    return { abs, x };
  };
  expect(length(0.3, 0).abs).toBeLessThan(0.15);
  expect(length(1.6, 0).abs).toBeGreaterThan(0.85);
  const tilted = length(1.6, 0.05);
  expect(tilted.x / tilted.abs).toBeGreaterThan(0.95);
});

test("a local re-description changes no cost and no loop angle", () => {
  let s: State = { theta: Array.from({ length: COLS * ROWS }, (_, i) => wrap(1.7 * i)), a: LINKS.map((_, l) => wrap(0.9 * l * l)) };
  const costs = LINKS.map((_, l) => linkCost(s, l)), loops = LOOPS.map(([x, y]) => loop(s, x, y));
  for (const next of [turn(s, (i) => Math.sin(5 * i) * 3, true), aligned(s)]) {
    LINKS.forEach((_, l) => expect(linkCost(next, l)).toBeCloseTo(costs[l]!, 10));
    LOOPS.forEach(([x, y], i) => expect(Math.cos(loop(next, x, y) - loops[i]!)).toBeCloseTo(1, 10));
  }
  aligned(s).theta.forEach((t) => expect(t).toBeCloseTo(0, 12));
  // without links, only a common rotation is free
  s = start(false);
  expect(totalCost(turn(s, () => 0.8, false))).toBeCloseTo(0, 12);
  expect(totalCost(turn(s, (i) => (i === 0 ? 0.8 : 0), false))).toBeCloseTo(2 * (1 - Math.cos(0.8)), 12);
});

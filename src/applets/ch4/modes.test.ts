import { test, expect } from "bun:test";
import { build, dyson, evolver, mode, MODES } from "./modes";

const find = (sys: ReturnType<typeof build>, ...q: number[]) => sys.states.findIndex((s) => s.every((n, i) => n === q.filter((k) => k === i).length));

test("61 states with an even number of quanta; the interaction is symmetric", () => {
  const sys = build(0.8, "two");
  expect(sys.states.length).toBe(61);
  for (let i = 0; i < 61; i++) for (let j = 0; j < i; j++) expect(sys.W[i]![j]!).toBeCloseTo(sys.W[j]![i]!, 12);
  // ±x → ±y by hand: (4!/4!)·1/(V·Π√2ω) = 1/(9·4ω²)
  const f = find(sys, mode(0, 1), mode(0, -1));
  expect(sys.W[f]![sys.start]!).toBeCloseTo(1 / (36 * (0.64 + 3)), 12);
});

test("probabilities add up to 1, and nothing happens without an interaction", () => {
  for (const start of ["two", "one", "none"] as const) {
    const sys = build(0.8, start);
    const p = evolver(sys, 5)(17);
    expect(p.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
    expect(evolver(sys, 0)(17)[sys.start]!).toBeCloseTo(1, 10);
  }
});

test("quanta along x turn into quanta along y; energy-violating states stay rare", () => {
  const sys = build(0.8, "two");
  const P = evolver(sys, 4);
  const f = find(sys, mode(0, 1), mode(0, -1));
  let top = 0, others = 0;
  for (let t = 0; t <= 80; t += 0.25) {
    const p = P(t);
    top = Math.max(top, p[f]!);
    others = Math.max(others, 1 - p[f]! - p[sys.start]!);
  }
  expect(top).toBeGreaterThan(0.9);
  expect(others).toBeLessThan(0.1);
});

test("the Dyson series agrees with the exact evolution at early times, better at second order", () => {
  const sys = build(0.8, "two");
  const lam = 1, P = evolver(sys, lam);
  for (const f of [find(sys, mode(0, 1), mode(0, -1)), find(sys, mode(0, 0), mode(0, 0)), find(sys, mode(1, 1), mode(-1, -1))]) {
    const t = 12, exact = P(t)[f]!;
    const e1 = Math.abs(dyson(sys, lam, f, 1, t) - exact), e2 = Math.abs(dyson(sys, lam, f, 2, t) - exact);
    expect(e1).toBeLessThan(0.3 * exact);
    expect(e2).toBeLessThan(e1);
  }
  // an unphysical probability, far beyond the range of the series
  expect(dyson(sys, 4, find(sys, mode(0, 1), mode(0, -1)), 1, 80)).toBeGreaterThan(1);
  expect(MODES.length).toBe(9);
});

import { test, expect } from "bun:test";
import { defaultRng } from "numeric-2";
import { A, LENGTH, N, density, mean, measure, setup, spread, type State } from "./snapshot";

test("vacuum variance is the mode sum, and correlations fall off like the lattice propagator", () => {
  const st = setup(1, 0);
  let v = 0, c = 0;
  for (let n = 0; n < N; n++) {
    const k = (2 * Math.PI * n) / LENGTH;
    const w = Math.sqrt(1 + ((2 / A) * Math.sin((k * A) / 2)) ** 2);
    v += 1 / (2 * w * LENGTH);
    c += Math.cos(k * 1) / (2 * w * LENGTH);
  }
  expect(st.sigma ** 2).toBeCloseTo(v, 10);
  // S·Sᵀ at distance 1 (8 sites)
  let s = 0;
  for (let j = 0; j < N; j++) s += st.kernel[j]! * st.kernel[(j + 8) % N]!;
  expect(s).toBeCloseTo(c, 10);
});

test("smaller detectors and lighter fields see larger fluctuations", () => {
  expect(setup(1, 0.2).sigma).toBeGreaterThan(setup(1, 0.8).sigma);
  expect(setup(0.5, 0.3).sigma).toBeGreaterThan(setup(2, 0.3).sigma);
});

test("samples match the exact mean, spread and distribution in every state", () => {
  const st = setup(1, 0.4), j = N / 2, M = 6000;
  for (const state of ["vacuum", "one", "coherent"] as State[]) {
    const rng = defaultRng(3);
    let s = 0, s2 = 0, inner = 0;
    for (let i = 0; i < M; i++) {
      const x = measure(st, state, 4, rng)[j]!;
      s += x;
      s2 += x * x;
      if (Math.abs(x) < 0.3) inner++;
    }
    const mu = s / M, sd = spread(st, state, j);
    expect(Math.abs(mu - mean(st, state, 4, j))).toBeLessThan((4 * sd) / Math.sqrt(M));
    expect(Math.sqrt(s2 / M - mu * mu) / sd).toBeCloseTo(1, 1);
    let p = 0, all = 0;
    for (let x = -8; x < 8; x += 0.001) {
      const d = density(st, state, 4, j, x + 0.0005) * 0.001;
      all += d;
      if (Math.abs(x + 0.0005) < 0.3) p += d;
    }
    expect(all).toBeCloseTo(1, 5);
    expect(Math.abs(inner / M - p)).toBeLessThan(4 * Math.sqrt((p * (1 - p)) / M) + 1e-3);
  }
});

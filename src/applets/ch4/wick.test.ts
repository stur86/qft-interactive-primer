import { test, expect } from "bun:test";
import { wickDiagrams, doubleFactorial } from "./wick";
import { babyExact, babyCoefficient, babyPartialSums } from "./baby";

const sym = (n: number, k: number, d: number) => wickDiagrams(n, k, d).diagrams.map((g) => g.symmetry).sort((a, b) => a - b);

test("free fields: <φ^6> has 15 pairings, each its own diagram", () => {
  const r = wickDiagrams(6, 0, 4);
  expect(r.total).toBe(15);
  expect(r.diagrams.length).toBe(15);
  expect(r.diagrams.every((g) => g.symmetry === 1)).toBe(true);
});

test("counts add up to (m−1)!!", () => {
  for (const [n, k, d] of [[2, 1, 4], [4, 1, 4], [2, 2, 4], [0, 2, 4], [2, 2, 3], [4, 2, 3], [2, 4, 3], [0, 3, 4]] as const) {
    const r = wickDiagrams(n, k, d);
    expect(r.diagrams.reduce((s, g) => s + g.count, 0)).toBe(doubleFactorial(n + k * d));
  }
});

test("known symmetry factors in φ⁴", () => {
  expect(sym(0, 1, 4)).toEqual([8]); // figure-eight
  expect(sym(2, 1, 4)).toEqual([2, 8]); // tadpole on the line; free line × figure-eight
  // order λ²: connected two-point diagrams are the sunset (S=6), the double tadpole (S=4)
  // and the tadpole with a loop on its loop (S=4)
  const conn = wickDiagrams(2, 2, 4).diagrams.filter((g) => g.connected).map((g) => g.symmetry).sort((a, b) => a - b);
  expect(conn).toEqual([4, 4, 6]);
  // vacuum at order λ²: two figure-eights (128), the "double eight" (16), the melon (48)
  expect(sym(0, 2, 4)).toEqual([16, 48, 128]);
  // tree-level 4-point vertex: one diagram, S = 1
  expect(wickDiagrams(4, 1, 4).diagrams.filter((g) => g.connected).map((g) => g.symmetry)).toEqual([1]);
});

test("φ³ at order g²: s, t, u exchange have S = 1; the self-energy bubble has S = 2", () => {
  const four = wickDiagrams(4, 2, 3).diagrams.filter((g) => g.connected && g.loops === 0);
  expect(four.length).toBe(3);
  expect(four.every((g) => g.symmetry === 1)).toBe(true);
  const two = wickDiagrams(2, 2, 3).diagrams.filter((g) => g.connected);
  expect(two.map((g) => g.symmetry).sort((a, b) => a - b)).toEqual([2, 2]); // bubble, and tadpole on the line
});

test("vacuum diagrams reproduce the baby integral's coefficients: Σ 1/S = |c_k|", () => {
  for (const k of [1, 2, 3]) {
    const s = wickDiagrams(0, k, 4).diagrams.reduce((t, g) => t + 1 / g.symmetry, 0);
    expect(s).toBeCloseTo(Math.abs(babyCoefficient(k)), 12);
  }
  expect(babyCoefficient(1)).toBeCloseTo(-1 / 8, 14);
  expect(babyCoefficient(2)).toBeCloseTo(35 / 384, 14);
});

test("baby integral: exact value, and the series converges to it at small λ", () => {
  expect(babyExact(0)).toBeCloseTo(1, 10);
  const lam = 0.01, S = babyPartialSums(lam, 12);
  expect(Math.abs(S[12]! - babyExact(lam))).toBeLessThan(1e-12);
  // at λ = 0.5 the best partial sum is still off by more than 1e-4: the series is asymptotic
  const big = babyPartialSums(0.5, 30), Z = babyExact(0.5);
  expect(Math.min(...big.map((s) => Math.abs(s - Z)))).toBeGreaterThan(1e-4);
  expect(Math.abs(big[30]! - Z)).toBeGreaterThan(1);
});

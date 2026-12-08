import { test, expect } from "bun:test";
import {
  bubble, bubbleCurve, bubbleAsymptotic, bubbleDifference, runOneLoop, landauLog, fixedOrder, B_PHI4, QED_B, QCD_B, simpson,
} from "./loops";
import { blockOnce, blockLevels, neighbourSums } from "./blocking";
import { LatticePhi4 } from "../ch6/lattice";

const C16 = 1 / (16 * Math.PI ** 2);

test("bubble at zero momentum matches the closed form at any cutoff", () => {
  // ∫_{k<Λ} d⁴k/(2π)⁴ 1/(k²+m²)² = (1/16π²)[log((Λ²+m²)/m²) + m²/(Λ²+m²) − 1]
  for (const L of [0.5, 3, 40, 1e5]) {
    const exact = C16 * (Math.log(L * L + 1) + 1 / (L * L + 1) - 1);
    expect(bubble(0, 1, L)).toBeCloseTo(exact, 9);
  }
});

test("bubble approaches its Feynman-parameter form, and grows like log Λ / 8π²", () => {
  for (const p of [0.5, 3, 10]) {
    expect(Math.abs(bubble(p, 1, 1e5) / bubbleAsymptotic(p, 1, 1e5) - 1)).toBeLessThan(1e-6);
    const slope = (bubble(p, 1, 1e5) - bubble(p, 1, 1e4)) / Math.log(10);
    expect(slope).toBeCloseTo(1 / (8 * Math.PI ** 2), 6);
  }
});

test("the difference of two bubbles is finite and cutoff independent", () => {
  const exact = bubbleDifference(7, 1, 2);
  expect(bubble(7, 1, 1e6) - bubble(2, 1, 1e6)).toBeCloseTo(exact, 7);
  // massless limit: −(1/16π²) log(p₁²/p₂²)
  expect(bubbleDifference(5, 1e-6, 1)).toBeCloseTo(-C16 * Math.log(25), 6);
  const c = bubbleCurve(3, 1, 1, 1e4, 200);
  expect(c.B.at(-1)!).toBeCloseTo(bubble(3, 1, 1e4), 8);
  expect(c.logL.at(-1)!).toBeCloseTo(4, 9);
});

test("one-loop running solves μ dg/dμ = b g² and blows up at the Landau pole", () => {
  const g0 = 2, b = B_PHI4, t = 3, h = 1e-5;
  const g = runOneLoop(g0, b, t);
  const dg = (runOneLoop(g0, b, t + h) - runOneLoop(g0, b, t - h)) / (2 * h);
  expect(dg).toBeCloseTo(b * g * g, 8);
  expect(Number.isNaN(runOneLoop(g0, b, landauLog(g0, b) + 1e-6))).toBe(true);
  expect(fixedOrder(g0, b, 0.01)).toBeCloseTo(runOneLoop(g0, b, 0.01), 5);
  // QED with the electron only: 1/α(m_Z) ≈ 137.036 − (2/3π) log(m_Z/m_e)
  const a = runOneLoop(1 / 137.036, QED_B(1), Math.log(91.1876 / 0.000511));
  expect(1 / a).toBeCloseTo(134.47, 1);
  // QCD from α_s(m_Z) = 0.118 with five quarks falls at high energy
  expect(runOneLoop(0.118, QCD_B(5), Math.log(1000 / 91.1876))).toBeLessThan(0.118);
  expect(simpson((x) => x * x, 0, 3, 10)).toBeCloseTo(9, 12);
});

test("blocking keeps the mean, and the neighbour correlation tells order from noise", () => {
  const L = 8, phi = new Float64Array(L * L);
  for (let i = 0; i < L * L; i++) phi[i] = Math.sin(i * 1.7) + 0.3;
  const mean = (a: Float64Array) => a.reduce((s, v) => s + v, 0) / a.length;
  expect(mean(blockOnce(phi, L))).toBeCloseTo(mean(phi), 12);
  expect(blockLevels(phi, L, 2).map((l) => l.L)).toEqual([8, 4, 2]);
  const ones = new Float64Array(16).fill(2);
  const s1 = neighbourSums(ones, 4);
  expect(s1.nn / s1.sq).toBeCloseTo(1, 12);
  const chk = new Float64Array(16).map((_, i) => ((i % 4) + Math.floor(i / 4)) % 2 ? 1 : -1);
  const s2 = neighbourSums(chk, 4);
  expect(s2.nn / s2.sq).toBeCloseTo(-1, 12);
});

test("block-spin flow: correlation falls in the disordered phase and rises in the ordered one", () => {
  const flow = (m2: number) => {
    const lat = new LatticePhi4(32, m2, 6, 5, m2 < -1.5 ? "cold" : "hot");
    for (let i = 0; i < 300; i++) lat.sweep(false);
    const nn = [0, 0, 0, 0], sq = [0, 0, 0, 0];
    for (let i = 0; i < 400; i++) {
      lat.sweep(false);
      blockLevels(lat.phi, 32).forEach((l, k) => {
        const s = neighbourSums(l.phi, l.L);
        nn[k]! += s.nn;
        sq[k]! += s.sq;
      });
    }
    return nn.map((v, k) => v / sq[k]!);
  };
  const dis = flow(0), ord = flow(-2.2);
  expect(dis[3]!).toBeLessThan(dis[0]! - 0.1);
  expect(ord[3]!).toBeGreaterThan(ord[0]! + 0.05);
  expect(ord[3]!).toBeGreaterThan(0.95);
});

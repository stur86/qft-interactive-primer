import { test, expect } from "bun:test";
import { kgBuild, kgCompute, type KGParams, type KGState } from "./kg";

/** The original direct mode sum, O(N * modes): the reference for the FFT version. */
function kgComputeDirect(S: KGState, t: number) {
  const N = S.N, a = S.a;
  const phi = new Float64Array(N), phiI = new Float64Array(N), phid = new Float64Array(N);
  for (let i = 0; i < S.ks.length; i++) {
    const k = S.ks[i]!, w = S.ws[i]!, c = Math.cos(w * t), s = Math.sin(w * t);
    const aer = S.ar[i]! * c + S.ai[i]! * s, aei = S.ai[i]! * c - S.ar[i]! * s;
    const ber = S.br[i]! * c - S.bi[i]! * s, bei = S.bi[i]! * c + S.br[i]! * s;
    const Cr = aer + ber, Ci = aei + bei, Dr = w * (aei - bei), Di = -w * (aer - ber);
    for (let j = 0; j < N; j++) {
      const pr = Math.cos(k * a * j), pi = Math.sin(k * a * j);
      phi[j]! += Cr * pr - Ci * pi;
      phiI[j]! += Cr * pi + Ci * pr;
      phid[j]! += Dr * pr - Di * pi;
    }
  }
  return { phi, phiI, phid };
}

const cases: KGParams[] = [
  { mode: "packet", m: 1, k0: 1.5, sig: 6, a: 0.25, Ldom: 120 },
  { mode: "packet", m: 0, k0: 3, sig: 4, a: 1, Ldom: 120 },
  { mode: "pulse", m: 0.5, k0: 0, sig: 1, a: 0.1, Ldom: 120 },
];

for (const p of cases) {
  test(`FFT evaluation matches the direct mode sum (${p.mode}, a=${p.a})`, () => {
    const S = kgBuild(p);
    for (const t of [0, 3.7, 25]) {
      kgCompute(S, t);
      const ref = kgComputeDirect(S, t);
      let err = 0;
      for (let j = 0; j < S.N; j++) {
        err = Math.max(err, Math.abs(S.phi[j]! - ref.phi[j]!), Math.abs(S.phiI[j]! - ref.phiI[j]!), Math.abs(S.phid[j]! - ref.phid[j]!));
      }
      expect(err).toBeLessThan(1e-10);
    }
  });

  test(`energy is conserved (${p.mode}, a=${p.a})`, () => {
    const S = kgBuild(p);
    kgCompute(S, 0);
    const E0 = S.E;
    kgCompute(S, 40);
    expect(Math.abs(S.E - E0) / E0).toBeLessThan(1e-9);
  });
}

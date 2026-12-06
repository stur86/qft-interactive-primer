/**
 * Exact Klein–Gordon evolution on a periodic lattice, as a sum of lattice
 * normal modes (no time-stepping error).
 */
export interface KGParams {
  mode: "packet" | "pulse";
  m: number;
  k0: number;
  sig: number;
  a: number;
  Ldom: number;
}

export interface KGState {
  N: number;
  a: number;
  x0: number;
  m: number;
  Ldom: number;
  ks: number[];
  ws: number[];
  ar: number[];
  ai: number[];
  br: number[];
  bi: number[];
  phi: Float64Array;
  phiI: Float64Array;
  phid: Float64Array;
  ed: Float64Array;
  E: number;
  P: number;
}

export const latticeOmega = (m: number, a: number, k: number) => Math.sqrt(m * m + (4 / (a * a)) * Math.sin((k * a) / 2) ** 2);

export function kgBuild(p: KGParams): KGState {
  const N = Math.round(p.Ldom / p.a);
  const a = p.Ldom / N;
  const x0 = p.mode === "packet" ? 0.25 * p.Ldom : 0.5 * p.Ldom;
  const ks: number[] = [], ws: number[] = [], ar: number[] = [], ai: number[] = [], br: number[] = [], bi: number[] = [];
  let norm = 0;
  const nlo = -Math.floor((N - 1) / 2);
  const nhi = Math.floor(N / 2);
  for (let n = nlo; n <= nhi; n++) {
    const k = (2 * Math.PI * n) / p.Ldom;
    const amp = p.mode === "packet" ? Math.exp((-(k - p.k0) * (k - p.k0) * p.sig * p.sig) / 2) : Math.exp((-k * k * p.sig * p.sig) / 2);
    if (amp < 1e-7) continue;
    const w = latticeOmega(p.m, a, k);
    const cr = Math.cos(k * x0);
    const ci = -Math.sin(k * x0);
    ks.push(k);
    ws.push(w);
    if (p.mode === "packet") {
      // positive frequency only: a complex packet, φ = Re Φ
      ar.push(amp * cr); ai.push(amp * ci); br.push(0); bi.push(0);
    } else {
      // released from rest: equal positive and negative frequency parts
      ar.push(0.5 * amp * cr); ai.push(0.5 * amp * ci); br.push(0.5 * amp * cr); bi.push(0.5 * amp * ci);
    }
    norm += amp;
  }
  for (let i = 0; i < ks.length; i++) {
    ar[i]! /= norm; ai[i]! /= norm; br[i]! /= norm; bi[i]! /= norm;
  }
  return {
    N, a, x0, m: p.m, Ldom: p.Ldom, ks, ws, ar, ai, br, bi,
    phi: new Float64Array(N), phiI: new Float64Array(N), phid: new Float64Array(N), ed: new Float64Array(N),
    E: 0, P: 0,
  };
}

/** Fill phi (real part), phiI (imaginary part), phid (time derivative), energy density, E and P at time t. */
export function kgCompute(S: KGState, t: number) {
  const { N, a, phi, phiI, phid } = S;
  phi.fill(0); phiI.fill(0); phid.fill(0);
  for (let i = 0; i < S.ks.length; i++) {
    const k = S.ks[i]!, w = S.ws[i]!, c = Math.cos(w * t), s = Math.sin(w * t);
    const Ar = S.ar[i]!, Ai = S.ai[i]!, Br = S.br[i]!, Bi = S.bi[i]!;
    const aer = Ar * c + Ai * s, aei = Ai * c - Ar * s, ber = Br * c - Bi * s, bei = Bi * c + Br * s;
    const Cr = aer + ber, Ci = aei + bei;
    const Mr = aer - ber, Mi = aei - bei;
    const Dr = w * Mi, Di = -w * Mr;
    const sr = Math.cos(k * a), si = Math.sin(k * a);
    let pr = 1, pi = 0;
    for (let j = 0; j < N; j++) {
      if ((j & 127) === 0) { pr = Math.cos(k * a * j); pi = Math.sin(k * a * j); }
      phi[j]! += Cr * pr - Ci * pi;
      phiI[j]! += Cr * pi + Ci * pr;
      phid[j]! += Dr * pr - Di * pi;
      const npr = pr * sr - pi * si;
      pi = pr * si + pi * sr;
      pr = npr;
    }
  }
  let E = 0, P = 0;
  const m2 = S.m * S.m, ed = S.ed;
  for (let j = 0; j < N; j++) {
    const jp = (j + 1) % N, jm = (j - 1 + N) % N, gr = (phi[jp]! - phi[j]!) / a;
    ed[j] = 0.5 * phid[j]! * phid[j]! + 0.5 * gr * gr + 0.5 * m2 * phi[j]! * phi[j]!;
    E += a * ed[j]!;
    P += -phid[j]! * (phi[jp]! - phi[jm]!) * 0.5;
  }
  S.E = E;
  S.P = P;
}

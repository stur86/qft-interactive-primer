/**
 * Model of the chain of Chapter 0: N unit masses, unit springs, fixed ends,
 * and a spring mu^2 to the ground. K = mu^2 + tridiag(-1, 2, -1).
 * The normal modes are found numerically with numeric-2's tridiagonal
 * eigensolver — the "In code" recipe of the chapter (eigh of K).
 */
import { linalg } from "numeric-2";

export interface ChainModel {
  N: number;
  /** Mode frequencies, ascending. */
  om: number[];
  /** U[n][j]: displacement of mass j in mode n (orthonormal). */
  U: Float64Array[];
  /** Amplitude of each mode for the initial kick/pluck at j0. */
  amp: number[];
  /** Largest displacement over a period, for drawing. */
  scale: number;
  kick: boolean;
  /** Index of the isolated mode, or null for the full superposition. */
  iso: number | null;
}

export function normalModes(N: number, mu: number): { om: number[]; U: Float64Array[] } {
  const { lambda, E } = linalg.eighTridiagonal(Array(N).fill(2 + mu * mu), Array(N - 1).fill(-1));
  const lam = lambda.real as number[];
  const vec = E.real as number[][]; // vec[j][n]: eigenvectors are columns
  const om = lam.map((l) => Math.sqrt(Math.max(0, l)));
  const U = om.map((_, n) => {
    const row = new Float64Array(N);
    for (let j = 0; j < N; j++) row[j] = vec[j]![n]!;
    // Fix the arbitrary sign so the mode shapes do not flip between runs.
    if (row[0]! < 0) for (let j = 0; j < N; j++) row[j] = -row[j]!;
    return row;
  });
  return { om, U };
}

export function displacement(m: ChainModel, t: number) {
  const x = new Float64Array(m.N);
  if (m.iso !== null) {
    const c = Math.cos(m.om[m.iso]! * t);
    const r = m.U[m.iso]!;
    for (let j = 0; j < m.N; j++) x[j] = r[j]! * c;
    return x;
  }
  for (let n = 0; n < m.N; n++) {
    const a = m.amp[n]! * (m.kick ? Math.sin(m.om[n]! * t) : Math.cos(m.om[n]! * t));
    const r = m.U[n]!;
    for (let j = 0; j < m.N; j++) x[j]! += a * r[j]!;
  }
  return x;
}

export function buildChain(N: number, mu: number, j0: number, kick: boolean, iso: number | null): ChainModel {
  const { om, U } = normalModes(N, mu);
  const amp = U.map((row, n) => (kick ? row[j0 - 1]! / om[n]! : row[j0 - 1]!));
  const m: ChainModel = { N, om, U, amp, scale: 1, kick, iso };
  if (iso !== null) {
    let mx = 0;
    for (const v of U[iso]!) mx = Math.max(mx, Math.abs(v));
    m.scale = mx;
  } else {
    let mx = 1e-9;
    const T = 2 * (N + 1);
    for (let s = 0; s <= 240; s++) for (const v of displacement(m, (T * s) / 240)) mx = Math.max(mx, Math.abs(v));
    m.scale = mx;
  }
  return m;
}

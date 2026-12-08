/**
 * The Euclidean path integral of one particle (mass m = 1), by Metropolis
 * Monte Carlo, and the exact answers it should reproduce.
 *
 * Time is cut into N slices of spacing a, with periodic boundary conditions
 * (x_N = x_0), so the total Euclidean time is β = N a and the weight of a path is
 *   e^{−S_E},  S_E = Σ_j [ (x_{j+1} − x_j)² / 2a + a V(x_j) ].
 * This samples Tr e^{−βH}: the thermal state at temperature 1/β, which is the
 * ground state once β ≫ 1/(E₁ − E₀).
 *
 * The exact answers come from diagonalising H = p²/2 + V(x) on a fine grid in x.
 */
import { defaultRng, linalg, type RandomGenerator } from "numeric-2";

export type Potential = { kind: "harmonic" } | { kind: "double"; f: number };

/** V(x): x²/2 (ω = 1), or the double well DW (x² − f²)², with minima at ±f. */
export function V(p: Potential, x: number): number {
  if (p.kind === "harmonic") return 0.5 * x * x;
  const u = x * x - p.f * p.f;
  return DW * u * u;
}

/** x V'(x), for the virial estimate of the energy. */
export function xdV(p: Potential, x: number): number {
  if (p.kind === "harmonic") return x * x;
  return 4 * DW * x * x * (x * x - p.f * p.f);
}

/** Strength of the double well: barrier height DW f⁴. At f = 0 the potential is a pure quartic. */
export const DW = 0.5;

// ------------------------------------------------------------------ exact

export interface Spectrum {
  /** Lowest energies, ascending. */
  E: number[];
  /** Grid points and the matching eigenfunctions, normalised so Σ ψ² h = 1. */
  xs: Float64Array;
  psi: Float64Array[];
  h: number;
  /** Matrix elements ⟨m|x|n⟩. */
  X: number[][];
}

/** Lowest `k` eigenstates of H = −½ d²/dx² + V on [−L, L] (finite differences). */
export function spectrum(p: Potential, k = 24, L = 6, n = 900): Spectrum {
  const h = (2 * L) / (n + 1);
  const xs = new Float64Array(n);
  const d: number[] = [], e: number[] = [];
  for (let i = 0; i < n; i++) {
    xs[i] = -L + (i + 1) * h;
    d.push(1 / (h * h) + V(p, xs[i]!));
    if (i < n - 1) e.push(-1 / (2 * h * h));
  }
  // the k lowest eigenpairs, eigenvalues ascending
  const { lambda, E: vecs } = linalg.eighTridiagonal(d, e, k);
  const E = (lambda.real as number[]).slice();
  const vec = vecs.real as number[][];
  const psi = E.map((_, c) => {
    const v = new Float64Array(n);
    let norm = 0;
    for (let i = 0; i < n; i++) norm += vec[i]![c]! ** 2;
    const s = 1 / Math.sqrt(norm * h);
    for (let i = 0; i < n; i++) v[i] = vec[i]![c]! * s;
    return v;
  });
  const X = psi.map((a) =>
    psi.map((b) => {
      let s = 0;
      for (let i = 0; i < n; i++) s += a[i]! * b[i]! * xs[i]!;
      return s * h;
    }),
  );
  return { E, xs, psi, h, X };
}

function boltzmann(s: Spectrum, beta: number): number[] {
  const w = s.E.map((E) => Math.exp(-beta * (E - s.E[0]!)));
  const Z = w.reduce((a, b) => a + b, 0);
  return w.map((v) => v / Z);
}

/** Probability density of x at temperature 1/β: Σ_n e^{−βE_n} |ψ_n(x)|² / Z. */
export function thermalDensity(s: Spectrum, beta: number): Float64Array {
  const w = boltzmann(s, beta);
  const rho = new Float64Array(s.xs.length);
  s.psi.forEach((ps, n) => {
    if (w[n]! < 1e-12) return;
    for (let i = 0; i < ps.length; i++) rho[i]! += w[n]! * ps[i]! ** 2;
  });
  return rho;
}

/** ⟨H⟩ at temperature 1/β. */
export function thermalEnergy(s: Spectrum, beta: number): number {
  const w = boltzmann(s, beta);
  return s.E.reduce((a, E, n) => a + w[n]! * E, 0);
}

/** ⟨x(τ) x(0)⟩ at temperature 1/β, in continuous time, for 0 ≤ τ ≤ β. */
export function thermalCorrelator(s: Spectrum, beta: number, tau: number): number {
  const E0 = s.E[0]!;
  let Z = 0, c = 0;
  for (let m = 0; m < s.E.length; m++) {
    Z += Math.exp(-beta * (s.E[m]! - E0));
    for (let n = 0; n < s.E.length; n++) {
      const x = s.X[m]![n]!;
      if (x === 0) continue;
      c += x * x * Math.exp(-(beta - tau) * (s.E[m]! - E0) - tau * (s.E[n]! - E0));
    }
  }
  return c / Z;
}

/**
 * Energy gap from two values of a periodic correlator, assuming one state dominates:
 * C(τ) ∝ cosh(ΔE (τ − β/2)). Solved for ΔE by bisection. Null if the ratio is not usable.
 */
export function gapFromRatio(c1: number, c2: number, t1: number, t2: number, beta: number): number | null {
  if (!(c1 > 0 && c2 > 0 && c1 > c2)) return null;
  const r = Math.log(c1 / c2);
  const f = (g: number) => Math.log(Math.cosh(g * (t1 - beta / 2)) / Math.cosh(g * (t2 - beta / 2))) - r;
  let lo = 0, hi = 50;
  if (f(hi) < 0) return null;
  for (let i = 0; i < 80; i++) {
    const mid = 0.5 * (lo + hi);
    if (f(mid) < 0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

/** ⟨x²⟩ of the harmonic oscillator on the periodic lattice: (1/N) Σ_k 1/(a(4 sin²(πk/N)/a² + 1)). */
export function latticeHarmonicX2(N: number, a: number): number {
  let s = 0;
  for (let k = 0; k < N; k++) s += 1 / (a * ((4 / (a * a)) * Math.sin((Math.PI * k) / N) ** 2 + 1));
  return s / N;
}

// ------------------------------------------------------------------ Monte Carlo

/** Blocks of measurements: the error of a mean from the scatter of block means. */
export class Blocked {
  private sum = 0;
  private n = 0;
  private blocks: number[] = [];
  constructor(private size: number) {}
  add(v: number) {
    this.sum += v;
    if (++this.n === this.size) {
      this.blocks.push(this.sum / this.size);
      this.sum = 0;
      this.n = 0;
    }
  }
  get count() {
    return this.blocks.length;
  }
  get mean(): number {
    const b = this.blocks;
    return b.length ? b.reduce((a, c) => a + c, 0) / b.length : NaN;
  }
  get error(): number {
    const b = this.blocks, k = b.length;
    if (k < 2) return NaN;
    const m = this.mean;
    return Math.sqrt(b.reduce((a, c) => a + (c - m) ** 2, 0) / (k * (k - 1)));
  }
}

export const HIST_LO = -3.5, HIST_HI = 3.5, HIST_BINS = 70;
/** Sweeps discarded at the start while the path forgets where it began. */
export const THERMALISE = 300;
/** Measure the correlator up to this Euclidean time. */
export const TAU_MAX = 6;

export class PathMC {
  readonly N: number;
  readonly x: Float64Array;
  sweeps = 0;
  private tried = 0;
  private accepted = 0;
  delta: number;
  private rng: RandomGenerator;
  /** Measurements: ⟨x²⟩, the virial energy ⟨V + xV'/2⟩, the correlator for τ = 0 … nTau − 1 slices. */
  x2: Blocked;
  energy: Blocked;
  corr: Blocked[];
  readonly nTau: number;
  readonly hist = new Float64Array(HIST_BINS);
  histCount = 0;

  constructor(readonly pot: Potential, N: number, readonly a: number, seed = 1, block = 50) {
    this.N = N;
    this.x = new Float64Array(N);
    if (pot.kind === "double") this.x.fill(pot.f);
    this.rng = defaultRng(seed);
    this.delta = 2 * Math.sqrt(a);
    this.nTau = Math.min(Math.floor(N / 2), Math.round(TAU_MAX / a)) + 1;
    this.x2 = new Blocked(block);
    this.energy = new Blocked(block);
    this.corr = Array.from({ length: this.nTau }, () => new Blocked(block));
  }

  get beta() {
    return this.N * this.a;
  }

  /** Fraction of proposals accepted in the last sweeps. */
  get acceptance() {
    return this.tried ? this.accepted / this.tried : 0;
  }

  /** One Metropolis sweep: try to move every x_j once. */
  sweep() {
    const { x, N, a, pot } = this;
    const rng = this.rng;
    let acc = 0;
    for (let j = 0; j < N; j++) {
      const xp = x[(j + 1) % N]!, xm = x[(j + N - 1) % N]!, old = x[j]!;
      const nu = old + this.delta * (2 * (rng.random() as number) - 1);
      const dS =
        ((xp - nu) ** 2 + (nu - xm) ** 2 - (xp - old) ** 2 - (old - xm) ** 2) / (2 * a) + a * (V(pot, nu) - V(pot, old));
      if (dS <= 0 || (rng.random() as number) < Math.exp(-dS)) {
        x[j] = nu;
        acc++;
      }
    }
    this.sweeps++;
    if (this.sweeps <= THERMALISE) {
      // tune the step towards half the proposals accepted, then keep it fixed
      this.delta *= acc / N > 0.5 ? 1.05 : 0.95;
      return;
    }
    this.tried += N;
    this.accepted += acc;
    this.measure();
  }

  private measure() {
    const { x, N, pot } = this;
    let s2 = 0, se = 0;
    for (let j = 0; j < N; j++) {
      const v = x[j]!;
      s2 += v * v;
      se += V(pot, v) + 0.5 * xdV(pot, v);
      const b = Math.floor(((v - HIST_LO) / (HIST_HI - HIST_LO)) * HIST_BINS);
      if (b >= 0 && b < HIST_BINS) this.hist[b]!++;
    }
    this.histCount += N;
    this.x2.add(s2 / N);
    this.energy.add(se / N);
    for (let t = 0; t < this.nTau; t++) {
      let c = 0;
      for (let j = 0; j < N; j++) c += x[j]! * x[(j + t) % N]!;
      this.corr[t]!.add(c / N);
    }
  }
}

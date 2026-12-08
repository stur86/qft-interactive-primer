/**
 * φ⁴ theory on an L × L Euclidean lattice (lattice units, a = 1, periodic):
 *   S_E = Σ_x [ ½ Σ_μ (φ_{x+μ} − φ_x)² + ½ m² φ_x² + (λ/4!) φ_x⁴ ],
 * sampled with e^{−S_E} by Metropolis. For m² < 0 each site sits in a double
 * well; the neighbour coupling decides whether the wells line up (ordered phase,
 * ⟨φ⟩ ≠ 0) or not (disordered phase).
 *
 * Measured each sweep: the magnetisation M, the mean of φ over the lattice.
 */
import { defaultRng, type RandomGenerator } from "numeric-2";

export const HISTORY = 600, MBINS = 48, M_MAX = 2;

export class LatticePhi4 {
  readonly phi: Float64Array;
  sweeps = 0;
  delta = 1.5;
  private tried = 0;
  private accepted = 0;
  private rng: RandomGenerator;
  /** Magnetisation after each measured sweep (the latest HISTORY of them). */
  readonly history: number[] = [];
  /** Histogram of M over all measured sweeps, MBINS bins on [−M_MAX, M_MAX]. */
  readonly hist = new Float64Array(MBINS);
  /** Sums for ⟨M²⟩ and ⟨|M|⟩. */
  private sM2 = 0;
  private sAbs = 0;
  measured = 0;

  constructor(readonly L: number, public m2: number, public lam: number, seed = 1, start: "hot" | "cold" = "hot") {
    this.phi = new Float64Array(L * L);
    this.rng = defaultRng(seed);
    const v = this.classicalMin();
    for (let i = 0; i < L * L; i++) this.phi[i] = start === "cold" ? Math.max(v, 1) : 2 * (this.rng.random() as number) - 1;
  }

  /** Minimum of the potential ½m²φ² + λφ⁴/4!: √(−6m²/λ) for m² < 0, else 0. */
  classicalMin() {
    return this.m2 < 0 ? Math.sqrt((-6 * this.m2) / this.lam) : 0;
  }

  get acceptance() {
    return this.tried ? this.accepted / this.tried : 0;
  }

  /** Forget the measurements (after a change of parameters), keep the field. */
  resetStats() {
    this.history.length = 0;
    this.hist.fill(0);
    this.sM2 = this.sAbs = 0;
    this.measured = 0;
    this.tried = this.accepted = 0;
  }

  /** Change of the action when φ_i goes from `old` to `nu`, with neighbour sum `nb`. */
  private dS(old: number, nu: number, nb: number) {
    const c = 0.5 * (4 + this.m2), q = this.lam / 24;
    return c * (nu * nu - old * old) - nb * (nu - old) + q * (nu ** 4 - old ** 4);
  }

  sweep(measure = true) {
    const { L, phi } = this;
    const rng = this.rng;
    let acc = 0;
    for (let y = 0; y < L; y++) {
      const up = ((y + 1) % L) * L, dn = ((y + L - 1) % L) * L, row = y * L;
      for (let x = 0; x < L; x++) {
        const i = row + x;
        const nb = phi[row + ((x + 1) % L)]! + phi[row + ((x + L - 1) % L)]! + phi[up + x]! + phi[dn + x]!;
        const old = phi[i]!;
        const nu = old + this.delta * (2 * (rng.random() as number) - 1);
        const d = this.dS(old, nu, nb);
        if (d <= 0 || (rng.random() as number) < Math.exp(-d)) {
          phi[i] = nu;
          acc++;
        }
      }
    }
    this.sweeps++;
    this.tried += L * L;
    this.accepted += acc;
    // keep the acceptance near one half
    this.delta = Math.min(4, Math.max(0.2, this.delta * (acc / (L * L) > 0.5 ? 1.01 : 0.99)));
    if (measure) this.measure();
  }

  private measure() {
    const { phi } = this;
    let M = 0;
    for (let i = 0; i < phi.length; i++) M += phi[i]!;
    M /= phi.length;
    this.history.push(M);
    if (this.history.length > HISTORY) this.history.shift();
    const b = Math.floor(((M + M_MAX) / (2 * M_MAX)) * MBINS);
    if (b >= 0 && b < MBINS) this.hist[b]!++;
    this.sM2 += M * M;
    this.sAbs += Math.abs(M);
    this.measured++;
  }

  /** Averages so far: ⟨|M|⟩, and the susceptibility V(⟨M²⟩ − ⟨|M|⟩²), which peaks at the transition. */
  stats() {
    const n = Math.max(1, this.measured), V = this.L * this.L;
    const M2 = this.sM2 / n, absM = this.sAbs / n;
    return { absM, M2, chi: V * (M2 - absM * absM) };
  }
}

/**
 * Free field check (λ = 0, m² > 0): ⟨φ_x²⟩ = (1/V) Σ_k 1/(k̂² + m²), with k̂² = Σ_μ 4 sin²(k_μ/2).
 * This is the lattice version of ∫ d²p/(2π)² 1/(p² + m²), the Euclidean propagator at zero separation.
 */
export function freePhi2(L: number, m2: number): number {
  let s = 0;
  for (let a = 0; a < L; a++)
    for (let b = 0; b < L; b++) s += 1 / (4 * Math.sin((Math.PI * a) / L) ** 2 + 4 * Math.sin((Math.PI * b) / L) ** 2 + m2);
  return s / (L * L);
}

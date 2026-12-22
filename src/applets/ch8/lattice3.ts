/**
 * Metropolis sampler for a complex field on an L³ periodic lattice, weight e^{−S},
 * S = Σₓ ½ Σ_μ |φ(x+μ) − φ(x)|² − ½μ²|φ|² + ¼λ|φ|⁴ − εφ₁, with φ = (φ₁, φ₂) = √2 ψ.
 */
import { defaultRng, type Vector } from "numeric-2";

export class Lattice3 {
  readonly V: number;
  readonly a: Float64Array;
  readonly b: Float64Array;
  private readonly next: Int32Array;
  private rng = defaultRng();
  private pool = new Float64Array(0);
  private at = 0;
  private site = 0;
  private step = 0.8;

  constructor(readonly L: number, readonly lambda: number, seed?: number) {
    this.V = L ** 3;
    this.a = new Float64Array(this.V);
    this.b = new Float64Array(this.V);
    if (seed !== undefined) this.rng = defaultRng(seed);
    this.next = new Int32Array(6 * this.V);
    const id = (x: number, y: number, z: number) => ((x + L) % L) + L * ((y + L) % L) + L * L * ((z + L) % L);
    for (let z = 0; z < L; z++)
      for (let y = 0; y < L; y++)
        for (let x = 0; x < L; x++)
          this.next.set([id(x + 1, y, z), id(x - 1, y, z), id(x, y + 1, z), id(x, y - 1, z), id(x, y, z + 1), id(x, y, z - 1)], 6 * id(x, y, z));
    this.scramble();
  }

  private uniform() {
    if (this.at >= this.pool.length) {
      this.pool = Float64Array.from((this.rng.random(16384) as Vector).real);
      this.at = 0;
    }
    return this.pool[this.at++]!;
  }

  /** Independent random values at every site. */
  scramble() {
    for (let i = 0; i < this.V; i++) {
      this.a[i] = 2 * this.uniform() - 1;
      this.b[i] = 2 * this.uniform() - 1;
    }
  }

  /** Update n sites in order. After each proposal, reflect about the local field, which leaves S unchanged. */
  update(n: number, mu2: number, eps: number) {
    const { a, b, next, lambda } = this;
    const c2 = 3 - 0.5 * mu2; // ½·6 from the gradient
    for (let k = 0; k < n; k++) {
      const i = this.site;
      this.site = (i + 1) % this.V;
      let sa = eps, sb = 0;
      for (let d = 6 * i; d < 6 * i + 6; d++) {
        sa += a[next[d]!]!;
        sb += b[next[d]!]!;
      }
      const x = a[i]!, y = b[i]!;
      const p = x + this.step * (2 * this.uniform() - 1), q = y + this.step * (2 * this.uniform() - 1);
      const r0 = x * x + y * y, r1 = p * p + q * q;
      const dS = c2 * (r1 - r0) + 0.25 * lambda * (r1 * r1 - r0 * r0) - sa * (p - x) - sb * (q - y);
      const ok = dS <= 0 || this.uniform() < Math.exp(-dS);
      const u = ok ? p : x, w = ok ? q : y;
      // the local field (sa, sb) includes ε, so the reflection keeps S for any ε
      const s2 = sa * sa + sb * sb, f = s2 > 0 ? (2 * (u * sa + w * sb)) / s2 : 0;
      a[i] = s2 > 0 ? f * sa - u : u;
      b[i] = s2 > 0 ? f * sb - w : w;
    }
  }

  /** The average of the field over the lattice: the order parameter. */
  mean(): [number, number] {
    let x = 0, y = 0;
    for (let i = 0; i < this.V; i++) {
      x += this.a[i]!;
      y += this.b[i]!;
    }
    return [x / this.V, y / this.V];
  }
}

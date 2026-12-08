/**
 * Block-spin renormalisation for a field on an L × L periodic lattice:
 * replace each 2 × 2 block by its average, which halves L. Repeating it looks
 * at the same configuration on longer and longer length scales.
 *
 * A proxy for the effective coupling at each level is the neighbour
 * correlation r = ⟨φ_x φ_{x+1}⟩ / ⟨φ_x²⟩ of the blocked field: r → 0 means
 * uncorrelated noise (the high-temperature fixed point), r → 1 means a
 * uniform field (the ordered fixed point), and a value that stays put from one
 * level to the next is the signature of the critical fixed point.
 */

/** Average over 2 × 2 blocks: an L × L field becomes (L/2) × (L/2). */
export function blockOnce(phi: Float64Array, L: number): Float64Array {
  const h = L >> 1;
  const out = new Float64Array(h * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < h; x++) {
      const i = 2 * y * L + 2 * x;
      out[y * h + x] = 0.25 * (phi[i]! + phi[i + 1]! + phi[i + L]! + phi[i + L + 1]!);
    }
  return out;
}

/** The field at every blocking level: level 0 is the field itself, then L/2, L/4, … down to `minL`. */
export function blockLevels(phi: Float64Array, L: number, minL = 4): { phi: Float64Array; L: number }[] {
  const out = [{ phi, L }];
  while (out[out.length - 1]!.L / 2 >= minL) {
    const last = out[out.length - 1]!;
    out.push({ phi: blockOnce(last.phi, last.L), L: last.L / 2 });
  }
  return out;
}

/** Sums of φ_xφ_{x+μ} (both directions, per site and direction) and of φ_x² for one field. */
export function neighbourSums(phi: Float64Array, L: number): { nn: number; sq: number } {
  let nn = 0, sq = 0;
  for (let y = 0; y < L; y++) {
    const up = ((y + 1) % L) * L, row = y * L;
    for (let x = 0; x < L; x++) {
      const v = phi[row + x]!;
      nn += v * (phi[row + ((x + 1) % L)]! + phi[up + x]!);
      sq += v * v;
    }
  }
  const n = L * L;
  return { nn: nn / (2 * n), sq: sq / n };
}

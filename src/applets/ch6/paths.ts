/**
 * Real-time sum over paths for a free particle, cut into two time slices.
 * The particle starts at x = 0, t = 0, is at u at half time (where a wall may
 * stand), and ends at x = xf, t = 1. Units: m = T = 1, so relative to the
 * straight path the action is S − S_cl = 2 (u − xf/2)², and the sum over u is
 * a Fresnel integral. The slicing is exact: the short straight halves stand
 * for all the paths through u, which only add a constant factor.
 */

export type Complex = [re: number, im: number];
/** An open stretch of the wall. */
export type Opening = [from: number, to: number];
export type Wall = "none" | "one" | "two" | "zones";

/** Half-width of the window; the zone plate ends here. */
export const L = 3;

/** Fresnel integrals C(x) + iS(x) = ∫₀ˣ exp(iπs²/2) ds. */
export function fresnel(x: number): Complex {
  const ax = Math.abs(x);
  const sign = x < 0 ? -1 : 1;
  if (ax === Infinity) return [sign / 2, sign / 2];
  if (ax < 1.8) {
    // power series: Σ (iπ/2)ⁿ x^(2n+1) / (n! (2n+1))
    const z = (Math.PI / 2) * ax * ax;
    let mag = ax; // zⁿ x / n!
    let c = 0, s = 0;
    for (let n = 0; n < 60; n++) {
      const term = mag / (2 * n + 1);
      if (n % 4 === 0) c += term;
      else if (n % 4 === 1) s += term;
      else if (n % 4 === 2) c -= term;
      else s -= term;
      if (term < 1e-17) break;
      mag *= z / (n + 1);
    }
    return [sign * c, sign * s];
  }
  // continued fraction of the complementary error function (modified Lentz)
  const px2 = Math.PI * ax * ax;
  let b: Complex = [1, -px2];
  let cc: Complex = [1e30, 0];
  let d = inv(b);
  let h = d;
  for (let k = 1, n = -1; k < 200; k++) {
    n += 2;
    const a = -n * (n + 1);
    b = [b[0] + 4, b[1]];
    d = inv([a * d[0] + b[0], a * d[1] + b[1]]);
    const ic = inv(cc);
    cc = [b[0] + a * ic[0], b[1] + a * ic[1]];
    const del = mul(cc, d);
    h = mul(h, del);
    if (Math.abs(del[0] - 1) + Math.abs(del[1]) < 1e-14) break;
  }
  h = mul([ax, -ax], h);
  const e = mul([Math.cos(px2 / 2), Math.sin(px2 / 2)], h);
  const r = mul([0.5, 0.5], [1 - e[0], -e[1]]);
  return [sign * r[0], sign * r[1]];
}

const mul = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const inv = (a: Complex): Complex => {
  const n = a[0] * a[0] + a[1] * a[1];
  return [a[0] / n, -a[1] / n];
};

/** Phase (S − S_cl)/ħ of the path through u. */
export const phase = (u: number, xf: number, hbar: number) => (2 * (u - xf / 2) ** 2) / hbar;

/** Phase S_cl/ħ of the straight path itself: the part that depends only on the destination. */
export const straightPhase = (xf: number, hbar: number) => (xf * xf) / (2 * hbar);

/** z turned anticlockwise by an angle. */
export const turn = (z: Complex, angle: number): Complex => mul(z, [Math.cos(angle), Math.sin(angle)]);

/** Paths this close to the straight one turn by less than a quarter turn. */
export const quarterTurn = (hbar: number) => Math.sqrt(Math.PI * hbar) / 2;

/** The open parts of the wall, from left to right. */
export function openings(wall: Wall, width: number, gap: number, hbar: number): Opening[] {
  if (wall === "none") return [[-Infinity, Infinity]];
  if (wall === "one") return [[-width / 2, width / 2]];
  if (wall === "two") {
    return [
      [-gap / 2 - width / 2, -gap / 2 + width / 2],
      [gap / 2 - width / 2, gap / 2 + width / 2],
    ];
  }
  // Zone plate for xf = 0: keep the paths whose arrow has a positive component
  // along the unblocked total, which points at 45°: 2u²/ħ in (−π/4, 3π/4) + 2πk.
  const at = (ph: number) => Math.sqrt((hbar * ph) / 2);
  const right: Opening[] = [];
  for (let k = 1; at(2 * Math.PI * k - Math.PI / 4) < L; k++) {
    right.push([at(2 * Math.PI * k - Math.PI / 4), Math.min(L, at(2 * Math.PI * k + (3 * Math.PI) / 4))]);
  }
  const centre = Math.min(L, at((3 * Math.PI) / 4));
  return [...right.map(([a, b]): Opening => [-b, -a]).reverse(), [-centre, centre], ...right];
}

/** The part of the openings that lies between `from` and `to`. */
export const clip = (open: Opening[], [from, to]: Opening): Opening[] =>
  open.map(([a, b]): Opening => [Math.max(a, from), Math.min(b, to)]).filter(([a, b]) => a < b);

export const isOpen = (open: Opening[], u: number) => open.some(([a, b]) => u >= a && u <= b);

/**
 * Sum of the arrows of all open paths with half-time position below `upTo`,
 * in units where the sum over every path, with no wall, has length 1.
 */
export function amplitude(open: Opening[], xf: number, hbar: number, upTo = Infinity): Complex {
  const k = 2 / Math.sqrt(Math.PI * hbar);
  let re = 0, im = 0;
  for (const [a, b] of open) {
    if (a >= upTo) break;
    const f0 = fresnel(k * (a - xf / 2)), f1 = fresnel(k * (Math.min(b, upTo) - xf / 2));
    re += f1[0] - f0[0];
    im += f1[1] - f0[1];
  }
  return [re / Math.SQRT2, im / Math.SQRT2];
}

/** Probability of arriving at xf, relative to no wall. */
export function brightness(open: Opening[], xf: number, hbar: number) {
  const [a, b] = amplitude(open, xf, hbar);
  return a * a + b * b;
}

/** The arrows laid end to end: running sums for u from −L to L, finely enough to draw smooth spirals. */
export function spiral(open: Opening[], xf: number, hbar: number): { u: number; z: Complex }[] {
  const pts: { u: number; z: Complex }[] = [{ u: -Infinity, z: [0, 0] }];
  for (const [a, b] of open) {
    const hi = Math.min(L, b);
    let u = Math.max(-L, a);
    while (u < hi) {
      pts.push({ u, z: amplitude(open, xf, hbar, u) });
      u += Math.min(0.02, (0.2 * hbar) / (4 * Math.abs(u - xf / 2) + 1e-9));
    }
    pts.push({ u: hi, z: amplitude(open, xf, hbar, hi) });
  }
  pts.push({ u: Infinity, z: amplitude(open, xf, hbar) });
  return pts;
}

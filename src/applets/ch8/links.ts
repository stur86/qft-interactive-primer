/**
 * A phase θ at each site of a small open lattice, and an angle a on each link.
 * Two neighbours are compared after turning the second by a:
 * cost = 1 − cos(θ₂ + a − θ₁), the lattice form of |D_μψ|² with D = ∂ + ieA.
 * A local re-description θ → θ + α changes a → a + α₁ − α₂ and leaves every
 * cost, and the sum of a around every loop, unchanged.
 */
export const COLS = 4, ROWS = 3;

export interface Link {
  from: number;
  to: number;
}

export interface State {
  theta: number[];
  a: number[];
}

export const site = (x: number, y: number) => x + COLS * y;

export const LINKS: Link[] = [];
const index = new Map<string, number>();
for (let y = 0; y < ROWS; y++)
  for (let x = 0; x < COLS; x++) {
    if (x + 1 < COLS) index.set(`${x},${y},x`, LINKS.push({ from: site(x, y), to: site(x + 1, y) }) - 1);
    if (y + 1 < ROWS) index.set(`${x},${y},y`, LINKS.push({ from: site(x, y), to: site(x, y + 1) }) - 1);
  }

/** The angle in (−π, π] equal to a up to whole turns. */
export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export const cost = (s: State, l: number) => 1 - Math.cos(s.theta[LINKS[l]!.to]! + s.a[l]! - s.theta[LINKS[l]!.from]!);
export const totalCost = (s: State) => LINKS.reduce((sum, _, l) => sum + cost(s, l), 0);

/** The sum of the link angles around the square with corner (x, y), wrapped. */
export function loop(s: State, x: number, y: number) {
  const at = (i: number, j: number, d: "x" | "y") => s.a[index.get(`${i},${j},${d}`)!]!;
  return wrap(at(x, y, "x") + at(x + 1, y, "y") - at(x, y + 1, "x") - at(x, y, "y"));
}

export const LOOPS = Array.from({ length: (COLS - 1) * (ROWS - 1) }, (_, i) => [i % (COLS - 1), Math.floor(i / (COLS - 1))] as const);

/** Turn each arrow by its own angle; the links compensate if `follow`. */
export function turn(s: State, alpha: (i: number) => number, follow: boolean): State {
  return {
    theta: s.theta.map((t, i) => wrap(t + alpha(i))),
    a: follow ? s.a.map((a, l) => wrap(a + alpha(LINKS[l]!.from) - alpha(LINKS[l]!.to))) : s.a,
  };
}

/** The description in which every arrow points the same way (unitary gauge). */
export const aligned = (s: State) => turn(s, (i) => -s.theta[i]!, true);

/** All arrows equal, and one link angle that threads two loops. */
export const start = (withLinks: boolean): State => ({
  theta: new Array<number>(COLS * ROWS).fill(0),
  a: LINKS.map((_, l) => (withLinks && l === index.get("1,1,x") ? Math.PI / 3 : 0)),
});

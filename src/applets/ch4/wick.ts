/**
 * Wick contractions by brute force, grouped into Feynman diagrams.
 *
 * Fields: n external fields φ(x₁)…φ(xₙ) and k vertices, each a product of d
 * fields at one point (d = 4 for λφ⁴/4!, d = 3 for gφ³/3!). A contraction is
 * a perfect matching of all n + kd legs; each pair becomes a propagator.
 * Two contractions give the same diagram if they differ only by which leg of
 * a vertex is used, or by swapping whole vertices (vertices are integrated
 * over, so they are unlabelled). External points stay labelled.
 *
 * At order k the expansion carries 1/k! (from the exponential) and 1/(d!)^k
 * (from the coupling's normalisation). A diagram produced by M contractions
 * therefore comes with M/(k!(d!)^k) = 1/S, which defines its symmetry factor
 * S = k!(d!)^k / M.
 */

export interface WickDiagram {
  /** Canonical edge list: node indices, externals 0..n−1, vertices n..n+k−1. */
  edges: [number, number][];
  /** Number of contractions that produce this diagram. */
  count: number;
  /** Symmetry factor S = k!(d!)^k / count. */
  symmetry: number;
  connected: boolean;
  /** Has a component with no external point. */
  vacuumBubble: boolean;
  /** Independent loops: edges − nodes + components. */
  loops: number;
}

export interface WickResult {
  n: number;
  k: number;
  d: number;
  /** Total contractions, (n + kd − 1)!! */
  total: number;
  diagrams: WickDiagram[];
}

/** (m − 1)!! = number of perfect matchings of m objects (m even). */
export function doubleFactorial(m: number): number {
  let r = 1;
  for (let i = m - 1; i > 1; i -= 2) r *= i;
  return m % 2 === 0 ? r : 0;
}

export const factorial = (m: number) => {
  let r = 1;
  for (let i = 2; i <= m; i++) r *= i;
  return r;
};

/** Largest number of legs the applet will enumerate (13!! = 135 135 contractions). */
export const MAX_LEGS = 14;

function permutations(k: number): number[][] {
  if (k === 0) return [[]];
  const out: number[][] = [];
  for (const p of permutations(k - 1))
    for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), k - 1, ...p.slice(i)]);
  return out;
}

export function wickDiagrams(n: number, k: number, d: number): WickResult {
  const legs = n + k * d;
  if (legs % 2 || legs > MAX_LEGS) return { n, k, d, total: legs % 2 ? 0 : doubleFactorial(legs), diagrams: [] };
  // owner node of each leg
  const owner: number[] = [];
  for (let i = 0; i < n; i++) owner.push(i);
  for (let v = 0; v < k; v++) for (let j = 0; j < d; j++) owner.push(n + v);

  const perms = permutations(k);
  const canon = (edges: [number, number][]) => {
    let best: string | null = null;
    let bestEdges: [number, number][] = edges;
    for (const p of perms) {
      const map = (u: number) => (u < n ? u : n + p[u - n]!);
      const es = edges
        .map(([a, b]) => {
          const x = map(a), y = map(b);
          return (x <= y ? [x, y] : [y, x]) as [number, number];
        })
        .sort((e, f) => e[0] - f[0] || e[1] - f[1]);
      const key = es.map((e) => `${e[0]}-${e[1]}`).join(",");
      if (best === null || key < best) (best = key, bestEdges = es);
    }
    return { key: best!, edges: bestEdges };
  };

  const found = new Map<string, { edges: [number, number][]; count: number }>();
  const used = new Array<boolean>(legs).fill(false);
  const pairs: [number, number][] = [];
  // Many contractions share an edge multiset; cache canonical keys per multiset.
  const memo = new Map<string, string>();
  const rec = () => {
    let i = 0;
    while (i < legs && used[i]) i++;
    if (i === legs) {
      const edges = pairs.map(([a, b]) => {
        const x = owner[a]!, y = owner[b]!;
        return (x <= y ? [x, y] : [y, x]) as [number, number];
      });
      const raw = edges.map((e) => `${e[0]}-${e[1]}`).sort().join(",");
      let key = memo.get(raw);
      if (key === undefined) {
        const c = canon(edges);
        key = c.key;
        memo.set(raw, key);
        if (!found.has(key)) found.set(key, { edges: c.edges, count: 0 });
      }
      found.get(key)!.count++;
      return;
    }
    used[i] = true;
    for (let j = i + 1; j < legs; j++) {
      if (used[j]) continue;
      used[j] = true;
      pairs.push([i, j]);
      rec();
      pairs.pop();
      used[j] = false;
    }
    used[i] = false;
  };
  rec();

  const norm = factorial(k) * factorial(d) ** k;
  const N = n + k;
  const diagrams: WickDiagram[] = [...found.values()].map(({ edges, count }) => {
    const parent = Array.from({ length: N }, (_, i) => i);
    const find = (u: number): number => (parent[u] === u ? u : (parent[u] = find(parent[u]!)));
    for (const [a, b] of edges) parent[find(a)] = find(b);
    const roots = new Set(Array.from({ length: N }, (_, i) => find(i)));
    const withExt = new Set(Array.from({ length: n }, (_, i) => find(i)));
    return {
      edges,
      count,
      symmetry: norm / count,
      connected: roots.size === 1,
      vacuumBubble: [...roots].some((r) => !withExt.has(r)),
      loops: edges.length - N + roots.size,
    };
  });
  // Connected first, then fewer loops, then larger weight 1/S.
  diagrams.sort((a, b) => Number(b.connected) - Number(a.connected) || Number(a.vacuumBubble) - Number(b.vacuumBubble) || a.loops - b.loops || a.symmetry - b.symmetry);
  return { n, k, d, total: doubleFactorial(legs), diagrams };
}

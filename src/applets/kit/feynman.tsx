/**
 * Feynman diagrams as SVG, for the text (::feynman directive) and for applets.
 *
 *   <FeynmanDiagram graph={…} />     draws a graph whose nodes have positions
 *   layoutDiagram(nExt, nVert, edges) places the nodes of a generated diagram
 *   parseDiagram(nodes, edges)        reads the compact text form used in Markdown
 *
 * Nodes of degree 1 are external points (drawn as labels); the others are
 * vertices (drawn as dots). Several lines between the same two nodes become
 * arcs; a line from a node to itself is a loop, placed in the largest free gap.
 * Strokes use currentColor, so diagrams follow the theme.
 */
export interface DNode {
  id: string;
  x: number;
  y: number;
  label?: string;
}
export interface DEdge {
  a: string;
  b: string;
  /** Draw an arrow from a to b (momentum flow). */
  arrow?: boolean;
  label?: string;
}
export interface Diagram {
  nodes: DNode[];
  edges: DEdge[];
}

// ------------------------------------------------------------------ text form

/** Digits after letters become subscripts: "x1" → "x₁". */
export function prettyLabel(id: string): string {
  return id.replace(/(?<=[A-Za-z])(\d+)$/, (d) => [...d].map((c) => "₀₁₂₃₄₅₆₇₈₉"[Number(c)]).join(""));
}

/**
 * Text form: nodes="x1:-1,0 v:0,0 x2:1,0"  edges="x1-v v-x2 v-v"
 * An edge "a>b" has an arrow from a to b; "a>b:p" also labels it "p".
 * External points are labelled from their id ("x1" → "x₁"); vertices only when
 * given in labels="v:y". labels="x1:_" hides a label.
 */
export function parseDiagram(nodes: string, edges: string, labels = ""): Diagram {
  const lab = new Map(labels.split(/\s+/).filter(Boolean).map((s) => s.split(":") as [string, string]));
  const ns: DNode[] = nodes.split(/\s+/).filter(Boolean).map((s) => {
    const [id, xy] = s.split(":") as [string, string];
    const [x, y] = xy.split(",").map(Number) as [number, number];
    const l = lab.get(id);
    return { id, x, y, label: l === "_" ? "" : l };
  });
  const es: DEdge[] = edges.split(/\s+/).filter(Boolean).map((s) => {
    const [pair, label] = s.split(":") as [string, string | undefined];
    const arrow = pair.includes(">");
    const [a, b] = pair.split(/[->]/) as [string, string];
    return { a, b, arrow, label };
  });
  return { nodes: ns, edges: es };
}

// ------------------------------------------------------------------ layout

/**
 * Positions for a generated diagram: externals e0…e(n−1) fixed, half on the
 * left and half on the right; vertices v0…v(k−1) placed by a small spring
 * model. Components with no external point (vacuum bubbles) are laid out on
 * their own and set in a row below.
 */
export function layoutDiagram(nExt: number, nVert: number, edges: [number, number][]): Diagram {
  // node indices: 0..nExt-1 externals, nExt..nExt+nVert-1 vertices
  const N = nExt + nVert;
  const adj: number[][] = Array.from({ length: N }, () => []);
  for (const [a, b] of edges) if (a !== b) (adj[a]!.push(b), adj[b]!.push(a));
  const comp = new Array<number>(N).fill(-1);
  let nc = 0;
  for (let s = 0; s < N; s++) {
    if (comp[s]! >= 0) continue;
    const st = [s];
    comp[s] = nc;
    while (st.length) for (const u of adj[st.pop()!]!) if (comp[u]! < 0) (comp[u] = nc, st.push(u));
    nc++;
  }
  const pos: [number, number][] = new Array(N);
  const left = Math.ceil(nExt / 2), right = nExt - left;
  const H = Math.max(1, Math.max(left, right) - 1) * 0.9;
  for (let i = 0; i < nExt; i++) {
    const onLeft = i < left, j = onLeft ? i : i - left, m = onLeft ? left : right;
    pos[i] = [onLeft ? -1.3 : 1.3, m === 1 ? 0 : H / 2 - (H * j) / (m - 1)];
  }
  const withExt = new Set<number>();
  for (let i = 0; i < nExt; i++) withExt.add(comp[i]!);

  const relax = (ids: number[], fixed: Set<number>) => {
    const free = ids.filter((i) => !fixed.has(i));
    const anchored = ids.some((i) => fixed.has(i));
    free.forEach((v, j) => {
      const a = (2 * Math.PI * j) / Math.max(1, free.length) + 0.3;
      pos[v] =
        free.length === 1
          ? [0, 0]
          : anchored
            ? // along the line between the external points, slightly staggered
              [-0.7 + (1.4 * j) / (free.length - 1), j % 2 ? 0.12 : -0.12]
            : [0.5 * Math.cos(a), 0.5 * Math.sin(a)];
    });
    const inSet = new Set(ids);
    const es = edges.filter(([a, b]) => a !== b && inSet.has(a));
    for (let it = 0; it < 400; it++) {
      const f = new Map<number, [number, number]>(free.map((v) => [v, [0, 0]]));
      for (let i = 0; i < ids.length; i++)
        for (let j = i + 1; j < ids.length; j++) {
          const a = ids[i]!, b = ids[j]!;
          let dx = pos[a]![0] - pos[b]![0], dy = pos[a]![1] - pos[b]![1];
          let d2 = dx * dx + dy * dy;
          if (d2 < 1e-6) (dx = 0.01 * (i + 1), dy = 0.013 * (j + 1), d2 = dx * dx + dy * dy);
          const r = 0.12 / d2;
          f.get(a) && ((f.get(a)![0] += r * dx), (f.get(a)![1] += r * dy));
          f.get(b) && ((f.get(b)![0] -= r * dx), (f.get(b)![1] -= r * dy));
        }
      for (const [a, b] of es) {
        const dx = pos[b]![0] - pos[a]![0], dy = pos[b]![1] - pos[a]![1], d = Math.hypot(dx, dy) || 1e-3;
        const s = 0.5 * (d - 0.9) / d;
        f.get(a) && ((f.get(a)![0] += s * dx), (f.get(a)![1] += s * dy));
        f.get(b) && ((f.get(b)![0] -= s * dx), (f.get(b)![1] -= s * dy));
      }
      // with two external points, hold the vertices between them on the line
      for (const v of spine) if (f.has(v)) f.get(v)![1] -= 0.8 * pos[v]![1];
      const step = 0.2 * (1 - it / 400) + 0.02;
      for (const v of free) {
        const [fx, fy] = f.get(v)!;
        const n = Math.hypot(fx, fy), c = n > 0.5 ? 0.5 / n : 1;
        pos[v] = [pos[v]![0] + step * c * fx, pos[v]![1] + step * c * fy];
      }
    }
  };

  // "spine": vertices on a shortest path between the two external points of a 2-point diagram
  const spine = new Set<number>();
  if (nExt === 2) {
    const bfs = (s0: number) => {
      const d = new Array<number>(N).fill(Infinity);
      d[s0] = 0;
      const q = [s0];
      while (q.length) {
        const u = q.shift()!;
        for (const w of adj[u]!) if (d[w] === Infinity) (d[w] = d[u]! + 1, q.push(w));
      }
      return d;
    };
    const d0 = bfs(0), d1 = bfs(1);
    for (let v = 2; v < N; v++) if (d0[v]! + d1[v]! === d0[1]) spine.add(v);
  }
  const fixed = new Set(Array.from({ length: nExt }, (_, i) => i));
  const main = Array.from({ length: N }, (_, i) => i).filter((i) => withExt.has(comp[i]!));
  if (main.length) relax(main, fixed);

  // vacuum bubbles: each laid out alone, then placed in a row
  const bubbles = [...new Set(comp)].filter((c) => !withExt.has(c));
  const boxes = bubbles.map((c) => {
    const ids = Array.from({ length: N }, (_, i) => i).filter((i) => comp[i] === c);
    relax(ids, new Set());
    // lie the bubble flat: rotate its two farthest vertices onto a horizontal line
    let fa = ids[0]!, fb = ids[0]!, fd = -1;
    for (const a of ids)
      for (const b of ids) {
        const dd = Math.hypot(pos[a]![0] - pos[b]![0], pos[a]![1] - pos[b]![1]);
        if (dd > fd) (fd = dd, fa = a, fb = b);
      }
    const th = -Math.atan2(pos[fb]![1] - pos[fa]![1], pos[fb]![0] - pos[fa]![0]);
    for (const i of ids) {
      const [px, py] = pos[i]!;
      pos[i] = [px * Math.cos(th) - py * Math.sin(th), px * Math.sin(th) + py * Math.cos(th)];
    }
    const xs = ids.map((i) => pos[i]![0]), ys = ids.map((i) => pos[i]![1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    for (const i of ids) pos[i] = [pos[i]![0] - cx, pos[i]![1] - cy];
    // a vertex carries loops of radius ~0.3, so give each bubble room for them
    return { ids, w: Math.max(...xs) - Math.min(...xs) + 1.2 };
  });
  const total = boxes.reduce((s, b) => s + b.w, 0);
  const top = main.length ? Math.min(...main.map((i) => pos[i]![1])) - 0.9 - (nExt ? 0 : 0) : 0;
  let x = -total / 2;
  for (const b of boxes) {
    for (const i of b.ids) pos[i] = [pos[i]![0] + x + b.w / 2, pos[i]![1] + (main.length ? top - 0.3 : 0)];
    x += b.w;
  }

  return {
    nodes: pos.map(([px, py], i) => ({
      id: String(i),
      x: px,
      y: py,
      label: i < nExt ? `x${"₀₁₂₃₄₅₆₇₈₉"[i + 1] ?? i + 1}` : undefined,
    })),
    edges: edges.map(([a, b]) => ({ a: String(a), b: String(b) })),
  };
}

// ------------------------------------------------------------------ drawing

const LOOP_R = 0.32;

/** Control-point offset of the k-th parallel line from the middle one, per unit of the line's length. */
const ARC_BEND = 0.75;

export function FeynmanDiagram({
  graph,
  height = 110,
  scale = 46,
  className = "",
  title,
}: {
  graph: Diagram;
  /** Maximum height in px; the drawing keeps its aspect ratio. */
  height?: number;
  /** px per unit of the node coordinates, before fitting into `height`. */
  scale?: number;
  className?: string;
  title?: string;
}) {
  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const degree = new Map<string, number>();
  for (const e of graph.edges) {
    degree.set(e.a, (degree.get(e.a) ?? 0) + (e.a === e.b ? 2 : 1));
    if (e.a !== e.b) degree.set(e.b, (degree.get(e.b) ?? 0) + 1);
  }
  const isExt = (id: string) => (degree.get(id) ?? 0) === 1;

  // loops: choose directions in the largest free angular gaps around each node
  const loopDirs = new Map<string, number[]>();
  for (const n of graph.nodes) {
    const nl = graph.edges.filter((e) => e.a === n.id && e.b === n.id).length;
    if (!nl) continue;
    const taken = graph.edges
      .filter((e) => (e.a === n.id) !== (e.b === n.id))
      .map((e) => {
        const o = byId.get(e.a === n.id ? e.b : e.a)!;
        return Math.atan2(o.y - n.y, o.x - n.x);
      });
    const dirs: number[] = [];
    for (let l = 0; l < nl; l++) {
      let best = Math.PI / 2, bestScore = -1;
      for (let s = 0; s < 72; s++) {
        const a = (s * Math.PI) / 36;
        const all = [...taken, ...dirs];
        const d = all.length ? Math.min(...all.map((t) => Math.abs(Math.atan2(Math.sin(a - t), Math.cos(a - t))))) : Math.PI;
        // on ties prefer "up" next to other lines, and "sideways" on a lone vertex (the usual figure-eight)
        const score = d + 0.01 * (taken.length ? Math.sin(a) : Math.cos(a));
        if (score > bestScore + 1e-9) (bestScore = score, best = a);
      }
      dirs.push(best);
    }
    loopDirs.set(n.id, dirs);
  }

  // bounding box, including loops
  const pts: [number, number][] = graph.nodes.map((n) => [n.x, n.y]);
  for (const [id, dirs] of loopDirs) {
    const n = byId.get(id)!;
    for (const a of dirs) {
      const cx = n.x + LOOP_R * Math.cos(a), cy = n.y + LOOP_R * Math.sin(a);
      pts.push([cx - LOOP_R, cy - LOOP_R], [cx + LOOP_R, cy + LOOP_R]);
    }
  }
  // vertex labels: in the freest direction around the vertex (below on ties)
  const labelDirs = new Map<string, number>();
  for (const n of graph.nodes) {
    if (!n.label || isExt(n.id)) continue;
    const taken = [
      ...graph.edges
        .filter((e) => (e.a === n.id) !== (e.b === n.id))
        .map((e) => {
          const o = byId.get(e.a === n.id ? e.b : e.a)!;
          return Math.atan2(o.y - n.y, o.x - n.x);
        }),
      ...(loopDirs.get(n.id) ?? []),
    ];
    let la = -Math.PI / 2, bestScore = -1;
    for (let s = 0; s < 72; s++) {
      const a = (s * Math.PI) / 36;
      const d = taken.length ? Math.min(...taken.map((t) => Math.abs(Math.atan2(Math.sin(a - t), Math.cos(a - t))))) : Math.PI;
      const score = d - 0.01 * Math.sin(a);
      if (score > bestScore + 1e-9) (bestScore = score, la = a);
    }
    labelDirs.set(n.id, la);
  }
  // label boxes, in units: centre and half-size (text sizes are in px, so divide by the scale)
  const boxes: { x: number; y: number; hw: number; hh: number }[] = [];
  const textHalfWidth = (t: string) => (3.6 * [...t].length + 3) / scale;
  for (const [id, a] of labelDirs) {
    const n = byId.get(id)!;
    boxes.push({ x: n.x + (15 / scale) * Math.cos(a), y: n.y + (15 / scale) * Math.sin(a), hw: textHalfWidth(n.label!), hh: 10 / scale });
  }
  for (const n of graph.nodes) {
    if (!isExt(n.id)) continue;
    const text = n.label ?? prettyLabel(n.id);
    if (!text) continue;
    const e = graph.edges.find((g) => g.a === n.id || g.b === n.id)!;
    const o = byId.get(e.a === n.id ? e.b : e.a)!;
    const ux = n.x - o.x, uy = n.y - o.y, ul = Math.hypot(ux, uy) || 1;
    boxes.push({ x: n.x + ((13 / scale) * ux) / ul, y: n.y + ((13 / scale) * uy) / ul, hw: textHalfWidth(text) + 1 / scale, hh: 10 / scale });
  }
  // and the bulge of parallel lines: a quadratic curve peaks halfway to its control point
  const pairs = new Map<string, DEdge[]>();
  for (const e of graph.edges) {
    if (e.a === e.b) continue;
    const k = e.a < e.b ? `${e.a}|${e.b}` : `${e.b}|${e.a}`;
    pairs.set(k, [...(pairs.get(k) ?? []), e]);
  }
  for (const es of pairs.values()) {
    if (es.length < 2) continue;
    const A = byId.get(es[0]!.a)!, B = byId.get(es[0]!.b)!;
    const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1;
    const bulge = (((es.length - 1) / 2) * ARC_BEND * L) / 2;
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
    for (const sgn of [1, -1]) pts.push([mx - (dy / L) * bulge * sgn, my + (dx / L) * bulge * sgn]);
  }
  // lines get a fixed margin; labels must fit whole, with a few px to spare
  const pad = 0.42, m = 3 / scale;
  const x0 = Math.min(...pts.map((p) => p[0] - pad), ...boxes.map((b) => b.x - b.hw - m));
  const x1 = Math.max(...pts.map((p) => p[0] + pad), ...boxes.map((b) => b.x + b.hw + m));
  const y0 = Math.min(...pts.map((p) => p[1] - pad), ...boxes.map((b) => b.y - b.hh - m));
  const y1 = Math.max(...pts.map((p) => p[1] + pad), ...boxes.map((b) => b.y + b.hh + m));
  const W = (x1 - x0) * scale, Hh = (y1 - y0) * scale;
  const X = (x: number) => (x - x0) * scale, Y = (y: number) => (y1 - y) * scale; // y up

  // group parallel edges so they fan out as arcs
  const groups = new Map<string, DEdge[]>();
  for (const e of graph.edges) {
    if (e.a === e.b) continue;
    const k = e.a < e.b ? `${e.a}|${e.b}` : `${e.b}|${e.a}`;
    groups.set(k, [...(groups.get(k) ?? []), e]);
  }

  const paths: React.ReactNode[] = [];
  let key = 0;
  for (const es of groups.values()) {
    es.forEach((e, i) => {
      const A = byId.get(e.a)!, B = byId.get(e.b)!;
      // orient the bend relative to a fixed order of the pair, so arcs fan symmetrically
      const [P, Q] = e.a < e.b ? [A, B] : [B, A];
      const dx = X(Q.x) - X(P.x), dy = Y(Q.y) - Y(P.y), L = Math.hypot(dx, dy) || 1;
      const bend = (i - (es.length - 1) / 2) * ARC_BEND * L;
      const mx = (X(P.x) + X(Q.x)) / 2 - (dy / L) * bend, my = (Y(P.y) + Y(Q.y)) / 2 + (dx / L) * bend;
      const d = `M ${X(A.x)} ${Y(A.y)} Q ${mx} ${my} ${X(B.x)} ${Y(B.y)}`;
      paths.push(<path key={key++} d={d} fill="none" stroke="currentColor" strokeWidth={1.8} />);
      // midpoint of the quadratic curve, for arrows and labels
      const cx = 0.25 * X(A.x) + 0.5 * mx + 0.25 * X(B.x), cy = 0.25 * Y(A.y) + 0.5 * my + 0.25 * Y(B.y);
      const tx = X(B.x) - X(A.x), ty = Y(B.y) - Y(A.y), tl = Math.hypot(tx, ty) || 1;
      if (e.arrow) {
        const ux = tx / tl, uy = ty / tl, s = 6;
        paths.push(
          <path key={key++} d={`M ${cx + ux * s} ${cy + uy * s} L ${cx - ux * s - uy * s * 0.75} ${cy - uy * s + ux * s * 0.75} L ${cx - ux * s + uy * s * 0.75} ${cy - uy * s - ux * s * 0.75} Z`} fill="currentColor" />,
        );
      }
      if (e.label) {
        // put the label on the outer side of the arc (or above a straight line)
        let nx = -ty / tl, ny = tx / tl;
        if (bend !== 0 ? (mx - (X(A.x) + X(B.x)) / 2) * nx + (my - (Y(A.y) + Y(B.y)) / 2) * ny < 0 : ny > 0) (nx = -nx, ny = -ny);
        paths.push(
          <text key={key++} x={cx + nx * 13} y={cy + ny * 13 + 4} textAnchor="middle" fontSize={13} fill="currentColor" fontStyle="italic">
            {e.label}
          </text>,
        );
      }
    });
  }
  for (const [id, dirs] of loopDirs) {
    const n = byId.get(id)!;
    for (const a of dirs)
      paths.push(
        <circle key={key++} cx={X(n.x + LOOP_R * Math.cos(a))} cy={Y(n.y + LOOP_R * Math.sin(a))} r={LOOP_R * scale} fill="none" stroke="currentColor" strokeWidth={1.8} />,
      );
  }

  const fit = Math.min(1, height / Hh);
  return (
    <svg
      viewBox={`0 0 ${W} ${Hh}`}
      width={W * fit}
      height={Hh * fit}
      className={`feynman ${className}`}
      role="img"
      aria-label={title ?? "Feynman diagram"}
      style={{ overflow: "visible" }}
    >
      {title && <title>{title}</title>}
      {paths}
      {graph.nodes.map((n) => {
        if (isExt(n.id)) {
          const text = n.label ?? prettyLabel(n.id);
          if (!text) return null;
          // label beyond the end point, away from the line
          const e = graph.edges.find((g) => g.a === n.id || g.b === n.id)!;
          const o = byId.get(e.a === n.id ? e.b : e.a)!;
          const ux = n.x - o.x, uy = n.y - o.y, ul = Math.hypot(ux, uy) || 1;
          return (
            <text key={n.id} x={X(n.x) + (ux / ul) * 13} y={Y(n.y) - (uy / ul) * 13 + 5} textAnchor="middle" fontSize={14} fill="currentColor" fontStyle="italic">
              {text}
            </text>
          );
        }
        const la = labelDirs.get(n.id) ?? -Math.PI / 2;
        return (
          <g key={n.id}>
            <circle cx={X(n.x)} cy={Y(n.y)} r={4} fill="currentColor" />
            {n.label && (
              <text x={X(n.x) + 15 * Math.cos(la)} y={Y(n.y) - 15 * Math.sin(la) + 5} textAnchor="middle" fontSize={13} fill="currentColor" fontStyle="italic">
                {n.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

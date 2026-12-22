/**
 * φ⁴ theory on a 3 × 3 periodic lattice (spacing 1), solved exactly with at
 * most four quanta and total momentum zero. States are lists of occupation
 * numbers of the nine momentum modes; the interaction is normal ordered,
 * H = Σ ω a†a + (λ/4!) Σ_x :φ⁴:.
 */
import { linalg } from "numeric-2";

const V = 9;
/** The nine momenta, in units of 2π/3. */
export const MODES: [number, number][] = [-1, 0, 1].flatMap((y) => [-1, 0, 1].map((x): [number, number] => [x, y]));
const MAX_QUANTA = 4;

export type Start = "two" | "one" | "none";
export const mode = (x: number, y: number) => MODES.findIndex(([a, b]) => a === x && b === y);

export const omega = (m: number, i: number) => {
  const [x, y] = MODES[i]!;
  return Math.sqrt(m * m + 4 * Math.sin((Math.PI * x) / 3) ** 2 + 4 * Math.sin((Math.PI * y) / 3) ** 2);
};

export interface System {
  states: number[][];
  /** free energy of each state */
  energy: number[];
  /** interaction matrix for λ = 1 */
  W: number[][];
  start: number;
}

const occupied = (...modes: number[]) => {
  const n = new Array<number>(V).fill(0);
  for (const i of modes) n[i]!++;
  return n;
};
const mod3 = (x: number) => ((x % 3) + 3) % 3;

export function startState(s: Start) {
  if (s === "two") return occupied(mode(1, 0), mode(-1, 0));
  return s === "one" ? occupied(mode(0, 0)) : occupied();
}

/** Every state with zero total momentum and the same parity of the number of quanta as the start. */
function basis(parity: number) {
  const out: number[][] = [];
  const add = (from: number, picked: number[]) => {
    if (picked.length % 2 === parity) {
      const sum = (d: 0 | 1) => mod3(picked.reduce((s, i) => s + MODES[i]![d], 0));
      if (sum(0) === 0 && sum(1) === 0) out.push(occupied(...picked));
    }
    if (picked.length === MAX_QUANTA) return;
    for (let i = from; i < V; i++) add(i, [...picked, i]);
  };
  add(0, []);
  return out;
}

const BINOMIAL = [1, 4, 6, 4, 1];

export function build(m: number, start: Start): System {
  const first = startState(start);
  const states = basis(first.reduce((a, b) => a + b, 0) % 2);
  const index = new Map(states.map((s, i) => [s.join(), i]));
  const w = MODES.map((_, i) => omega(m, i));
  // Σ_x :φ⁴: as a list of (created | destroyed) modes with coefficients
  const terms = new Map<string, { up: number[]; down: number[]; c: number }>();
  for (let code = 0; code < V ** 4; code++) {
    const q = [code % V, Math.floor(code / V) % V, Math.floor(code / V ** 2) % V, Math.floor(code / V ** 3)];
    const norm = q.reduce((p, i) => p * Math.sqrt(2 * w[i]!), 1);
    for (let up = 0; up <= 4; up++) {
      const flow = (d: 0 | 1) => mod3(q.reduce((s, i, j) => s + (j < up ? 1 : -1) * MODES[i]![d], 0));
      if (flow(0) || flow(1)) continue;
      const a = q.slice(0, up).sort(), b = q.slice(up).sort();
      const key = `${a}|${b}`;
      const t = terms.get(key) ?? { up: a, down: b, c: 0 };
      t.c += BINOMIAL[up]! / norm / V / 24;
      terms.set(key, t);
    }
  }
  const W = states.map(() => new Array<number>(states.length).fill(0));
  states.forEach((s, i) => {
    for (const { up, down, c } of terms.values()) {
      const n = [...s];
      let x = c;
      for (const k of down) x *= Math.sqrt(Math.max(0, n[k]!--));
      if (x === 0) continue;
      for (const k of up) x *= Math.sqrt(++n[k]!);
      const j = index.get(n.join());
      if (j !== undefined) W[j]![i]! += x;
    }
  });
  return { states, energy: states.map((s) => s.reduce((e, n, i) => e + n * w[i]!, 0)), W, start: index.get(first.join())! };
}

/** Exact evolution: probabilities of every state at time t. */
export function evolver(sys: System, lam: number): (t: number) => Float64Array {
  const D = sys.states.length;
  const H = sys.W.map((r, i) => r.map((x, j) => lam * x + (i === j ? sys.energy[i]! : 0)));
  const { lambda, E: vectors } = linalg.eigh(H);
  const E = (lambda.real as number[]).slice();
  // U[i][n]·U[start][n]
  const U = vectors.real as number[][];
  const C = Float64Array.from({ length: D * D }, (_, k) => U[Math.floor(k / D)]![k % D]! * U[sys.start]![k % D]!);
  return (t) => {
    const cos = E.map((e) => Math.cos(e * t)), sin = E.map((e) => Math.sin(e * t));
    const P = new Float64Array(D);
    for (let i = 0; i < D; i++) {
      let re = 0, im = 0;
      for (let n = 0; n < D; n++) {
        re += C[i * D + n]! * cos[n]!;
        im += C[i * D + n]! * sin[n]!;
      }
      P[i] = re * re + im * im;
    }
    return P;
  };
}

type Complex = [number, number];
/** ∫₀ᵗ e^{iωs} ds */
const ramp = (w: number, t: number): Complex => (Math.abs(w) < 1e-9 ? [t, 0] : [Math.sin(w * t) / w, (1 - Math.cos(w * t)) / w]);
/** ∫₀ᵗ s e^{iωs} ds */
const ramp1 = (w: number, t: number): Complex =>
  Math.abs(w) < 1e-9 ? [(t * t) / 2, 0] : [(t * Math.sin(w * t)) / w + (Math.cos(w * t) - 1) / w ** 2, (-t * Math.cos(w * t)) / w + Math.sin(w * t) / w ** 2];

/** Dyson series for the probability of ending in state f ≠ start, with terms up to λ (order 1) or λ² (order 2). */
export function dyson(sys: System, lam: number, f: number, order: 1 | 2, t: number) {
  const { W, energy: E, start: i } = sys;
  const [r1, i1] = ramp(E[f]! - E[i]!, t);
  // −iλW × integral
  let re = lam * W[f]![i]! * i1, im = -lam * W[f]![i]! * r1;
  if (order === 2) {
    for (let n = 0; n < E.length; n++) {
      const c = lam * lam * W[f]![n]! * W[n]![i]!;
      if (c === 0) continue;
      const a = E[f]! - E[n]!, b = E[n]! - E[i]!;
      let z: Complex;
      if (Math.abs(b) < 1e-9) z = ramp1(a, t);
      else {
        const p = ramp(a + b, t), q = ramp(a, t);
        z = [(p[1] - q[1]) / b, -(p[0] - q[0]) / b];
      }
      re -= c * z[0];
      im -= c * z[1];
    }
  }
  return re * re + im * im;
}

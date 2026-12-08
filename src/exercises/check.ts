/**
 * Answer checking for exercise steps.
 *
 * - LaTeX: both expressions are parsed with the Cortex Compute Engine and
 *   evaluated at several random points. Equal values at all points = equivalent.
 *   This accepts any algebraically equal form (\omega n + \omega/2 == \omega(n+1/2)).
 * - Numbers: relative or absolute tolerance.
 * - Text: case/space/diacritic-insensitive match against alternatives.
 */
import type { ComputeEngine as CEType } from "@cortex-js/compute-engine";

let cePromise: Promise<CEType> | null = null;

/** Lazily load the compute engine (it is large) and declare symbols as plain variables. */
export function getEngine(): Promise<CEType> {
  cePromise ??= import("@cortex-js/compute-engine").then(({ ComputeEngine }) => {
    const ce = new ComputeEngine();
    // Declared variables make `x(1+y)` a product, not a function call.
    const names = [
      ..."abcdfghjklmnopqrstuvwxyzABCDFGHJKLMNOPQRSTUVWXYZ".split(""),
      "alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta", "kappa", "lambda",
      "mu", "nu", "xi", "rho", "sigma", "tau", "phi", "chi", "psi", "omega",
      "Gamma", "Delta", "Lambda", "Sigma", "Phi", "Psi", "Omega",
    ];
    for (const n of names) {
      try {
        ce.declare(n, "real");
      } catch {
        /* already defined by the engine: ignore */
      }
    }
    return ce;
  });
  return cePromise;
}

/** Rewrite physics notation into something the engine treats as plain symbols. */
export function normaliseLatex(src: string): string {
  let s = src;
  s = s.replace(/\\(left|right|big|Big|bigg|Bigg)(?![a-zA-Z])/g, "");
  s = s.replace(/\\[,;!:]|\\quad|\\qquad|~/g, " ");
  s = s.replace(/\\[td]frac/g, "\\frac");
  s = s.replace(/\\(mathrm|text|operatorname)\{([^}]*)\}/g, "$2");
  // Decorations that only mark a symbol as an operator or vector.
  // (a leading space stops "\\omega\\hat a" from gluing into "\\omegaa")
  s = s.replace(/\\(hat|vec|mathbf|boldsymbol|bm|widehat)\s*\{([^{}]*)\}/g, " $2");
  s = s.replace(/\\(hat|vec|mathbf|boldsymbol|bm|widehat)\s*(\\[a-zA-Z]+|[a-zA-Z])/g, " $2");
  // Daggers / conjugates become a distinct symbol: a^\dagger -> a_{dag}
  s = s.replace(/\^\s*\{\s*\\dagger\s*\}|\^\s*\\dagger/g, "_{dag}");
  s = s.replace(/\^\s*\{\s*\*\s*\}|\^\s*\*/g, "_{star}");
  // The book writes log for the natural logarithm; the parser reads \log as base 10.
  s = s.replace(/\\log(?![a-zA-Z])/g, "\\ln");
  s = s.replace(/\\cdot|\\times/g, "\\cdot ");
  s = s.replace(/\\hbar/g, "\\hbar ");
  // Differential operators become opaque symbols: answers that use them are
  // compared as products of symbols (fine for "-\\nabla^2\\psi/2m"-type answers).
  s = s.replace(/\\nabla/g, " N_{abla} ").replace(/\\Box/g, " B_{ox} ").replace(/\\partial/g, " D_{part} ");
  return s.replace(/\s+/g, " ").trim();
}

/** Split "lhs = rhs" (top-level only). */
function splitEq(s: string): string[] {
  let depth = 0;
  const parts: string[] = [];
  let cur = "";
  for (const ch of s) {
    if (ch === "{" || ch === "(" || ch === "[") depth++;
    if (ch === "}" || ch === ")" || ch === "]") depth--;
    if (ch === "=" && depth === 0) {
      parts.push(cur);
      cur = "";
    } else cur += ch;
  }
  parts.push(cur);
  return parts.map((p) => p.trim()).filter(Boolean);
}

type Value = { re: number; im: number };

function evaluate(ce: CEType, latex: string, vars: Record<string, number>): Value | null {
  try {
    const expr = ce.parse(latex);
    const v = expr.subs(vars).N();
    const re = Number(v.re);
    const im = Number(v.im ?? 0);
    if (!Number.isFinite(re) || !Number.isFinite(im)) return null;
    return { re, im };
  } catch {
    return null;
  }
}

function unknowns(ce: CEType, latex: string): string[] {
  try {
    return [...ce.parse(latex).unknowns];
  } catch {
    return [];
  }
}

function close(a: Value, b: Value): boolean {
  const scale = 1 + Math.hypot(a.re, a.im) + Math.hypot(b.re, b.im);
  return Math.hypot(a.re - b.re, a.im - b.im) <= 1e-7 * scale;
}

function squash(s: string) {
  return s.replace(/\s+/g, "").replace(/\{(\w)\}/g, "$1");
}

/** Deterministic pseudo-random numbers so a check gives the same result every time. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/** Are two single expressions (no '=') equivalent? */
export function sameExpression(ce: CEType, a: string, b: string): boolean {
  const na = normaliseLatex(a);
  const nb = normaliseLatex(b);
  if (squash(na) === squash(nb)) return true;
  const vars = [...new Set([...unknowns(ce, na), ...unknowns(ce, nb)])];
  const rand = rng(12345);
  let valid = 0;
  for (let trial = 0; trial < 8; trial++) {
    const point: Record<string, number> = {};
    // Positive values in [0.35, 1.85]: keeps square roots and logs real.
    for (const v of vars) point[v] = 0.35 + 1.5 * rand();
    const va = evaluate(ce, na, point);
    const vb = evaluate(ce, nb, point);
    if (!va && !vb) continue;
    if (!va || !vb) return false;
    if (!close(va, vb)) return false;
    valid++;
  }
  return valid >= 3;
}

/**
 * Check a LaTeX answer against the accepted alternatives.
 * If the expected answer is an equation, the user must give an equivalent
 * equation (each side matched, in either order). Otherwise the user may type
 * just the expression, or "something = expression" (the last side is used).
 */
export async function checkLatex(input: string, accepted: string[]): Promise<boolean> {
  if (!input.trim()) return false;
  const ce = await getEngine();
  const userSides = splitEq(input);
  for (const ans of accepted) {
    const ansSides = splitEq(ans);
    if (ansSides.length >= 2) {
      if (userSides.length !== ansSides.length) continue;
      const fwd = ansSides.every((s, i) => sameExpression(ce, userSides[i]!, s));
      const rev = ansSides.every((s, i) => sameExpression(ce, userSides[userSides.length - 1 - i]!, s));
      if (fwd || rev) return true;
    } else if (sameExpression(ce, userSides[userSides.length - 1]!, ansSides[0] ?? "")) {
      return true;
    }
  }
  return false;
}

/** Parse "3.0e-10", "3×10^-10", "3*10^(-10)", "1,87" etc. */
export function parseNumber(input: string): number | null {
  let s = input.trim().replace(/\s+/g, "").replace(/−/g, "-");
  if (/^-?\d+,\d+$/.test(s)) s = s.replace(",", ".");
  s = s.replace(/(?:[x×*]|\\times|\\cdot)10\^\{?\(?([-+]?\d+)\)?\}?/i, "e$1");
  if (/^[-+]?\d+\/\d+$/.test(s)) {
    const [a, b] = s.split("/").map(Number);
    return b ? a! / b! : null;
  }
  const v = Number(s);
  return Number.isFinite(v) && s !== "" ? v : null;
}

/** tol: "2%" (relative) or "0.01" (absolute). Default 1% relative. */
export function checkNumber(input: string, accepted: string[], tol: string): boolean {
  const v = parseNumber(input);
  if (v === null) return false;
  return accepted.some((a) => {
    const target = parseNumber(a);
    if (target === null) return false;
    if (tol.endsWith("%")) return Math.abs(v - target) <= (Number(tol.slice(0, -1)) / 100) * Math.abs(target);
    if (tol) return Math.abs(v - target) <= Number(tol);
    return Math.abs(v - target) <= 0.01 * Math.abs(target) + 1e-12;
  });
}

function normText(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** Each accepted entry may hold alternatives separated by "|". */
export function checkText(input: string, accepted: string[]): boolean {
  const u = normText(input);
  if (!u) return false;
  return accepted.flatMap((a) => a.split("|")).some((a) => normText(a) === u);
}

/** Human-readable tolerance for the UI: "±2%", "±0.01", "exact". Must match checkNumber. */
export function describeTolerance(tol: string): string {
  if (!tol) return "±1%";
  if (tol.endsWith("%")) return `±${tol}`;
  return Number(tol) === 0 ? "exact" : `±${tol}`;
}

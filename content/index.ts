/**
 * Content registry. To add a chapter: write `chapters/NN-slug.md` with
 * front matter, import it here, and add it to `chapterSources`.
 */
import { parse as parseYaml } from "yaml";
import ch00 from "./chapters/00-oscillators.md" with { type: "text" };
import ch01 from "./chapters/01-classical-fields.md" with { type: "text" };
import ch02 from "./chapters/02-canonical-quantisation.md" with { type: "text" };
import home from "./home.md" with { type: "text" };
import glossary from "./glossary.md" with { type: "text" };
import bibliography from "./bibliography.md" with { type: "text" };
import constants from "./constants.md" with { type: "text" };

export interface ChapterMeta {
  number: number;
  slug: string;
  title: string;
  /** Short title for navigation. */
  short: string;
  part: string;
  summary: string;
}

export interface Chapter extends ChapterMeta {
  body: string;
}

export function splitFrontMatter(src: string): { meta: Record<string, unknown>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!m) return { meta: {}, body: src };
  return { meta: (parseYaml(m[1]!) ?? {}) as Record<string, unknown>, body: src.slice(m[0].length) };
}

const chapterSources = [ch00, ch01, ch02];

export const chapters: Chapter[] = chapterSources
  .map((src) => {
    const { meta, body } = splitFrontMatter(src);
    return { ...(meta as unknown as ChapterMeta), body };
  })
  .sort((a, b) => a.number - b.number);

/** Chapters in the course plan that are not written yet. */
export const plannedChapters: ChapterMeta[] = [
  { number: 3, slug: "causality-propagators", part: "I. Free scalar fields", title: "Causality and propagators", short: "Propagators", summary: "Commutators vanish outside the light cone; Green's functions, the Feynman propagator and the iε prescription." },
  { number: 4, slug: "feynman-diagrams", part: "II. Interactions", title: "Perturbation theory and Feynman diagrams", short: "Feynman diagrams", summary: "Interaction picture, Dyson series, Wick's theorem, Feynman rules and symmetry factors." },
  { number: 5, slug: "scattering", part: "II. Interactions", title: "Scattering", short: "Scattering", summary: "S-matrix, LSZ reduction, cross sections, decay rates and phase space." },
  { number: 6, slug: "path-integrals", part: "II. Interactions", title: "Path integrals", short: "Path integrals", summary: "From the quantum-mechanical path integral to Z[J]; Euclidean time and statistical mechanics." },
  { number: 7, slug: "renormalisation", part: "II. Interactions", title: "Loops and renormalisation", short: "Renormalisation", summary: "Divergent loops, regularisation, counterterms, running couplings and the renormalisation group." },
  { number: 8, slug: "symmetry-breaking", part: "II. Interactions", title: "Symmetries and their breaking", short: "Symmetry breaking", summary: "Global U(1), spontaneous symmetry breaking, Goldstone bosons and the Higgs mechanism." },
  { number: 9, slug: "fermions", part: "III. Spin and gauge fields", title: "Fermions", short: "Fermions", summary: "Spinors, the Dirac equation, anticommutators and the spin–statistics connection." },
  { number: 10, slug: "qed", part: "III. Spin and gauge fields", title: "Quantum electrodynamics", short: "QED", summary: "Photons, gauge invariance, QED Feynman rules and e⁺e⁻ → μ⁺μ⁻." },
  { number: 11, slug: "qed-one-loop", part: "III. Spin and gauge fields", title: "QED at one loop", short: "QED loops", summary: "Vacuum polarisation, the running of α, and the electron's g − 2." },
  { number: 12, slug: "beyond", part: "IV. Outlook", title: "Beyond", short: "Beyond", summary: "Non-abelian gauge theory, the Standard Model, lattice gauge theory and effective field theory." },
];

export const pages = { home, bibliography, constants };

// ---------------------------------------------------------------- glossary

export interface GlossaryEntry {
  id: string;
  term: string;
  aliases: string[];
  /** Internal link to where the concept is taught, e.g. "/chapter/units-spacetime-oscillators#natural-units". */
  see: string;
  /** Markdown body of the definition. */
  body: string;
}

/**
 * Parse `glossary.md`: a list of blocks
 *   :::define{#id term="Name" aliases="a, b" see="/chapter/slug#section"}
 *   Definition in Markdown.
 *   :::
 * (A regex is enough here: definitions must not contain nested ::: blocks.)
 */
function parseGlossary(src: string): GlossaryEntry[] {
  const re = /^:::define\{([^}\n]*)\}\s*\n([\s\S]*?)^:::\s*$/gm;
  const out: GlossaryEntry[] = [];
  for (const m of src.replace(/<!--[\s\S]*?-->/g, "").matchAll(re)) {
    const attrs: Record<string, string> = {};
    for (const a of m[1]!.matchAll(/#([\w-]+)|([\w-]+)="([^"]*)"/g)) {
      if (a[1]) attrs.id = a[1];
      else attrs[a[2]!] = a[3]!;
    }
    out.push({
      id: attrs.id ?? "",
      term: attrs.term ?? attrs.id ?? "",
      aliases: (attrs.aliases ?? "").split(",").map((s) => s.trim()).filter(Boolean),
      see: attrs.see ?? "",
      body: m[2]!.trim(),
    });
  }
  return out.sort((a, b) => a.term.localeCompare(b.term));
}

export const glossaryEntries = parseGlossary(glossary);

const norm = (s: string) =>
  s.toLowerCase().replace(/[‘’'"]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

const glossaryIndex = new Map<string, GlossaryEntry>();
for (const e of glossaryEntries) {
  glossaryIndex.set(e.id, e);
  for (const name of [e.term, ...e.aliases]) glossaryIndex.set(norm(name), e);
}

/** Find an entry by explicit id, or by the visible text (with a simple plural fallback). */
export function lookupTerm(id: string, text: string): GlossaryEntry | undefined {
  if (id) return glossaryIndex.get(id);
  const t = norm(text);
  return glossaryIndex.get(t) ?? glossaryIndex.get(t.replace(/(es|s)$/, "")) ?? glossaryIndex.get(t.replace(/s$/, ""));
}

export function chapterBySlug(slug: string) {
  return chapters.find((c) => c.slug === slug);
}

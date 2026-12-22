/**
 * The content as the browser sees it: compiled at build time by
 * `scripts/md-plugin.ts` (the raw-text registry for tests and the build is
 * `index.ts`). Chapter trees are separate chunks, loaded when first shown.
 * To add a chapter, import its file here as well as in `index.ts`.
 */
import type { Root } from "hast";
import { termLookup, type ChapterMeta, type GlossaryEntry } from "./parse";
import type { ExerciseInfo } from "../src/markdown/compile";
import ch00 from "./chapters/00-oscillators.md";
import ch01 from "./chapters/01-classical-fields.md";
import ch02 from "./chapters/02-canonical-quantisation.md";
import ch03 from "./chapters/03-causality-propagators.md";
import ch04 from "./chapters/04-feynman-diagrams.md";
import ch05 from "./chapters/05-scattering.md";
import ch06 from "./chapters/06-path-integrals.md";
import ch07 from "./chapters/07-renormalisation.md";
import ch08 from "./chapters/08-symmetry-breaking.md";
import home from "./home.md";
import glossary from "./glossary.md";
import bibliography from "./bibliography.md";
import constants from "./constants.md";
import changelog from "./changelog.md";

export { plannedChapters, type ChapterMeta } from "./parse";
export type { ExerciseInfo };

interface CompiledChapter {
  meta: ChapterMeta;
  exercises: ExerciseInfo[];
  load: () => Promise<Root>;
}

export interface ChapterInfo extends ChapterMeta {
  exercises: ExerciseInfo[];
}

export interface SiteGlossaryEntry extends GlossaryEntry {
  tree: Root;
}

// The .md typings say "string" (the raw text, as tests see it); in the bundle they are compiled.
const compiled = [ch00, ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08] as unknown as CompiledChapter[];

export const chapters: ChapterInfo[] = compiled
  .map((c) => ({ ...c.meta, exercises: c.exercises }))
  .sort((a, b) => a.number - b.number);

const loaders = new Map(compiled.map((c) => [c.meta.slug, c.load]));
const loaded = new Map<string, Promise<Root>>();

/** The chapter's tree; the same promise every time, so React's `use` can suspend on it. */
export function loadChapter(slug: string): Promise<Root> {
  let p = loaded.get(slug);
  if (!p) {
    const load = loaders.get(slug);
    p = load ? load() : Promise.reject(new Error(`No chapter "${slug}"`));
    // Tag the promise when it settles, as React's `use` does for promises it has
    // seen. A prefetched chapter then renders at once, instead of suspending and
    // waiting out React's ~300 ms throttle on revealing suspended content.
    const tagged = p as Promise<Root> & { status?: string; value?: Root; reason?: unknown };
    p.then(
      (v) => ((tagged.status = "fulfilled"), (tagged.value = v)),
      (e) => ((tagged.status = "rejected"), (tagged.reason = e)),
    );
    loaded.set(slug, p);
  }
  return p;
}

/**
 * Fetch every chapter in the background, one after another, starting with the
 * one in the URL and then by distance from it (from Chapter 0 on the home page
 * and other pages), so later visits find them ready.
 * Skipped when the reader has asked the browser to save data.
 */
export async function prefetchChapters(path: string) {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return;
  const at = chapters.findIndex((c) => path.includes(`/chapter/${c.slug}`));
  const from = at < 0 ? 0 : at;
  const order = chapters.map((c, i) => [Math.abs(i - from) + (i < from ? 0.5 : 0), c.slug] as const).sort((a, b) => a[0] - b[0]);
  for (const [, slug] of order) await loadChapter(slug).catch(() => {});
}

export function chapterBySlug(slug: string) {
  return chapters.find((c) => c.slug === slug);
}

export const pages = { home, bibliography, constants, changelog } as unknown as Record<"home" | "bibliography" | "constants" | "changelog", Root>;

export const glossaryEntries = glossary as unknown as SiteGlossaryEntry[];

export const lookupTerm = termLookup(glossaryEntries);

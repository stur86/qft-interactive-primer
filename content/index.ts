/**
 * Content registry with the raw Markdown, for tests and the build. The browser
 * uses `site.ts`, which gets the same files compiled by `scripts/md-plugin.ts`.
 *
 * Content registry. To add a chapter: write `chapters/NN-slug.md` with
 * front matter, import it here, and add it to `chapterSources`.
 */
import { splitFrontMatter, parseGlossary, termLookup, type ChapterMeta } from "./parse";
import ch00 from "./chapters/00-oscillators.md" with { type: "text" };
import ch01 from "./chapters/01-classical-fields.md" with { type: "text" };
import ch02 from "./chapters/02-canonical-quantisation.md" with { type: "text" };
import ch03 from "./chapters/03-causality-propagators.md" with { type: "text" };
import ch04 from "./chapters/04-feynman-diagrams.md" with { type: "text" };
import ch05 from "./chapters/05-scattering.md" with { type: "text" };
import ch06 from "./chapters/06-path-integrals.md" with { type: "text" };
import ch07 from "./chapters/07-renormalisation.md" with { type: "text" };
import ch08 from "./chapters/08-symmetry-breaking.md" with { type: "text" };
import home from "./home.md" with { type: "text" };
import glossary from "./glossary.md" with { type: "text" };
import bibliography from "./bibliography.md" with { type: "text" };
import constants from "./constants.md" with { type: "text" };
import changelog from "./changelog.md" with { type: "text" };

export * from "./parse";

export interface Chapter extends ChapterMeta {
  body: string;
}

const chapterSources = [ch00, ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08];

export const chapters: Chapter[] = chapterSources
  .map((src) => {
    const { meta, body } = splitFrontMatter(src);
    return { ...(meta as unknown as ChapterMeta), body };
  })
  .sort((a, b) => a.number - b.number);

export const pages = { home, bibliography, constants, changelog };

export const glossaryEntries = parseGlossary(glossary);

export const lookupTerm = termLookup(glossaryEntries);

export function chapterBySlug(slug: string) {
  return chapters.find((c) => c.slug === slug);
}

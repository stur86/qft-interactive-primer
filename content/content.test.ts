/**
 * Content lint: catches authoring mistakes in the Markdown before a reader does.
 * Run with `bun test`.
 */
import { test, expect, describe } from "bun:test";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import { visit } from "unist-util-visit";
import { chapters, plannedChapters, glossaryEntries, lookupTerm, pages } from "./index";
import { version } from "../package.json";
import { remarkBookDirectives } from "../src/markdown/directives";
import { applets } from "../src/applets/registry";
import { getEngine, normaliseLatex, checkLatex, parseNumber } from "../src/exercises/check";

async function hast(source: string, idPrefix: string) {
  const proc = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkDirective)
    .use(remarkBookDirectives, { idPrefix })
    .use(remarkRehype)
    .use(rehypeSlug);
  return proc.run(proc.parse(source));
}

const docs = [
  ...chapters.map((c) => ({ name: `chapter ${c.number}`, slug: c.slug, body: c.body })),
  { name: "home", slug: "home", body: pages.home },
  { name: "bibliography", slug: "bib", body: pages.bibliography },
  { name: "constants", slug: "constants", body: pages.constants },
  { name: "changelog", slug: "changelog", body: pages.changelog },
  ...glossaryEntries.map((g) => ({ name: `glossary:${g.id}`, slug: `gl-${g.id}`, body: g.body })),
];

const trees = await Promise.all(docs.map(async (d) => ({ ...d, tree: await hast(d.body, d.slug) })));

function elements(tree: any, tag: string) {
  const out: any[] = [];
  visit(tree, "element", (n: any) => {
    if (n.tagName === tag) out.push(n);
  });
  return out;
}

const text = (n: any): string => (n.value ?? "") + (n.children ?? []).map(text).join("");

describe("glossary", () => {
  test("every :term resolves to an entry", () => {
    const missing: string[] = [];
    for (const d of trees)
      for (const t of elements(d.tree, "x-term"))
        if (!lookupTerm(t.properties.termId, t.properties.text)) missing.push(`${d.name}: ${t.properties.text}`);
    expect(missing).toEqual([]);
  });

  test("every glossary 'see' link points to an existing chapter section", () => {
    const ids = new Map(trees.filter((d) => chapters.some((c) => c.slug === d.slug)).map((d) => [d.slug, new Set(elements(d.tree, "h2").concat(elements(d.tree, "h3")).map((h) => h.properties.id))]));
    const bad: string[] = [];
    for (const g of glossaryEntries) {
      if (!g.see || !g.see.startsWith("/chapter/")) continue;
      const [path, hash] = g.see.slice("/chapter/".length).split("#");
      const set = ids.get(path!);
      if (!set || (hash && !set.has(hash))) bad.push(`${g.id} -> ${g.see}`);
    }
    expect(bad).toEqual([]);
  });

  test("glossary ids are unique", () => {
    const ids = glossaryEntries.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("links and applets", () => {
  test("internal links point to existing pages and sections", () => {
    // what a link can land on: headings and exercises of a page, entries of the glossary
    const targets = new Map<string, Set<string>>([
      ["/", new Set()],
      ["/glossary", new Set(glossaryEntries.map((g) => g.id))],
      ["/bibliography", new Set()],
    ]);
    const pageOf = (slug: string) => (slug === "home" ? "/" : slug === "bib" ? "/bibliography" : slug.startsWith("gl-") ? "/glossary" : `/chapter/${slug}`);
    for (const d of trees) {
      const page = pageOf(d.slug);
      if (page.startsWith("/chapter/") && !chapters.some((c) => c.slug === d.slug)) continue;
      const ids = targets.get(page) ?? new Set();
      targets.set(page, ids);
      visit(d.tree, "element", (n: any) => {
        const id = n.tagName === "x-exercise" ? n.properties.exerciseId : n.properties.id;
        if (id) ids.add(id);
      });
    }
    const bad: string[] = [];
    for (const d of trees)
      for (const a of elements(d.tree, "a")) {
        const href: string = a.properties.href ?? "";
        if (!href.startsWith("/") && !href.startsWith("#")) continue;
        const [page, hash] = href.split("#") as [string, string?];
        const ids = targets.get(page || pageOf(d.slug));
        if (!ids || (hash && !ids.has(decodeURIComponent(hash)))) bad.push(`${d.name}: ${href}`);
      }
    expect(bad).toEqual([]);
  });

  test("presets sit inside applet notes and use only keys the applet declares", () => {
    const bad: string[] = [];
    for (const d of trees) {
      const inside = new Set<unknown>();
      for (const a of elements(d.tree, "x-applet")) {
        const params = applets[a.properties.appletId]?.params ?? [];
        for (const p of elements(a, "x-preset")) {
          inside.add(p);
          const keys = Object.keys(JSON.parse(p.properties.values) as Record<string, string>);
          if (!keys.length) bad.push(`${d.name}: empty preset in ${a.properties.appletId}`);
          for (const k of keys) if (!params.includes(k)) bad.push(`${d.name}: ${a.properties.appletId} has no preset key "${k}"`);
        }
      }
      for (const p of elements(d.tree, "x-preset")) if (!inside.has(p)) bad.push(`${d.name}: preset outside an applet`);
    }
    expect(bad).toEqual([]);
  });

  test("every applet is registered", () => {
    const bad: string[] = [];
    for (const d of trees) for (const a of elements(d.tree, "x-applet")) if (!applets[a.properties.appletId]) bad.push(`${d.name}: ${a.properties.appletId}`);
    expect(bad).toEqual([]);
  });
});

describe("exercises", () => {
  const all = trees.flatMap((d) => elements(d.tree, "x-exercise").map((e) => ({ doc: d.name, e })));

  test("exercise ids are unique", () => {
    const ids = all.map((x) => x.e.properties.exerciseId);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  test("every exercise has at least one step", () => {
    expect(all.filter((x) => x.e.properties.totalSteps < 1).map((x) => x.e.properties.exerciseId)).toEqual([]);
  });

  const steps = all.flatMap(({ doc, e }) =>
    elements(e, "x-step").map((s) => ({ where: `${doc} ${e.properties.exerciseId}#${s.properties.stepIndex}`, s, answers: JSON.parse(s.properties.answers) as string[] })),
  );

  test("choice steps have at least one correct option", () => {
    const bad = steps.filter((x) => x.s.properties.stepType === "choice" && !elements(x.s, "x-choice").some((c) => c.properties.correct));
    expect(bad.map((x) => x.where)).toEqual([]);
  });

  test("non-choice steps have an answer", () => {
    const bad = steps.filter((x) => x.s.properties.stepType !== "choice" && x.answers.length === 0);
    expect(bad.map((x) => x.where)).toEqual([]);
  });

  test("number answers parse", () => {
    const bad = steps.filter((x) => x.s.properties.stepType === "number" && x.answers.some((a) => parseNumber(a) === null));
    expect(bad.map((x) => x.where)).toEqual([]);
  });

  test("LaTeX answers parse, evaluate, and accept themselves", async () => {
    const ce = await getEngine();
    const bad: string[] = [];
    for (const x of steps.filter((x) => x.s.properties.stepType === "latex")) {
      for (const a of x.answers) {
        for (const side of a.split("=")) {
          const expr = ce.parse(normaliseLatex(side));
          if (JSON.stringify(expr.json).includes("Error")) bad.push(`${x.where}: cannot parse ${side}`);
        }
        if (!(await checkLatex(a, x.answers))) bad.push(`${x.where}: does not accept itself: ${a}`);
      }
    }
    expect(bad).toEqual([]);
  });

  test("steps have a prompt", () => {
    const bad = steps.filter((x) => text(x.s).trim().length < 5);
    expect(bad.map((x) => x.where)).toEqual([]);
  });
});

describe("version (rules in CLAUDE.md §7)", () => {
  const [major, minor] = version.split(".").map(Number) as [number, number, number];

  test("0.x while chapters are still planned, 1.0 or later once all are written", () => {
    expect(major).toBe(plannedChapters.length > 0 ? 0 : Math.max(1, major));
  });

  test("before 1.0, the minor version is the number of finished chapters", () => {
    if (major === 0) expect(minor).toBe(chapters.length);
  });

  test("the changelog's first (newest) entry is the current version", () => {
    const first = /^## (\d+\.\d+\.\d+)/m.exec(pages.changelog);
    expect(first?.[1]).toBe(version);
  });
});

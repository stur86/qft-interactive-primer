/**
 * Build-time Markdown compiler: book Markdown → a compact hast tree, ready for
 * `Markdown.tsx` to turn into React elements. Runs in `scripts/md-plugin.ts`
 * (dev server and build) and in tests, never in the browser: parsing, the
 * directives and KaTeX cost 100–200 ms per chapter, and their code ~0.5 MB.
 *
 * The tree is what react-markdown would render, with three changes:
 *  - each KaTeX formula becomes one `x-tex` element holding its HTML string
 *    (KaTeX's span trees are most of the size of a chapter);
 *  - source positions are dropped;
 *  - raw HTML becomes text, and URLs are sanitised, as react-markdown does.
 */
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import { visit, SKIP } from "unist-util-visit";
import { toHtml } from "hast-util-to-html";
import { defaultUrlTransform } from "react-markdown";
import type { Root, Element } from "hast";
import { remarkBookDirectives } from "./directives";
import { katexOptions } from "./katex";

export interface ExerciseInfo {
  id: string;
  title: string;
  kind: string;
  steps: number;
}

/** URL-valued attributes that react-markdown passes through its URL check. */
const URL_ATTRS: Record<string, string[] | null> = { href: ["a", "area", "base", "link"], src: null, cite: null, poster: ["video"] };

export function compileMarkdown(source: string, { idPrefix = "page", slugs = false } = {}): Root {
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkDirective)
    .use(remarkBookDirectives, { idPrefix })
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(slugs ? [rehypeSlug, [rehypeKatex, katexOptions]] : [[rehypeKatex, katexOptions]]);
  const tree = processor.runSync(processor.parse(source)) as Root;
  visit(tree, (node, index, parent) => {
    delete node.position;
    if (node.type === "raw" && parent && typeof index === "number") {
      parent.children[index] = { type: "text", value: node.value };
      return index;
    }
    if (node.type !== "element") return;
    const el = node as Element;
    const cls = el.properties.className;
    const classes = Array.isArray(cls) ? cls.map(String) : [];
    if (parent && typeof index === "number" && (classes.includes("katex") || classes.includes("katex-display"))) {
      parent.children[index] = {
        type: "element",
        tagName: "x-tex",
        properties: { html: toHtml(el), mode: classes.includes("katex-display") ? "display" : "inline" },
        children: [],
      };
      return SKIP;
    }
    for (const [attr, tags] of Object.entries(URL_ATTRS))
      if (attr in el.properties && (tags === null || tags.includes(el.tagName)))
        el.properties[attr] = defaultUrlTransform(String(el.properties[attr] ?? ""));
  });
  return tree;
}

/** The exercises in a compiled tree, in order, with their number of steps. */
export function exercisesOf(tree: Root): ExerciseInfo[] {
  const out: ExerciseInfo[] = [];
  visit(tree, "element", (el: Element) => {
    if (el.tagName !== "x-exercise") return;
    const p = el.properties;
    out.push({ id: String(p.exerciseId), title: String(p.title), kind: String(p.kind), steps: Number(p.totalSteps) });
  });
  return out;
}

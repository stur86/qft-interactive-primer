import { test, expect } from "bun:test";
import path from "node:path";
import { visit } from "unist-util-visit";
import type { Element } from "hast";
import { compileMarkdown, exercisesOf } from "./compile";

const tags = (src: string) => {
  const out: Element[] = [];
  visit(compileMarkdown(src), "element", (e: Element) => void out.push(e));
  return out;
};

test("formulas become x-tex elements holding KaTeX's HTML", () => {
  const els = tags("Energy $E = mc^2$.\n\n$$\np^2 = m^2\n$$\n");
  const tex = els.filter((e) => e.tagName === "x-tex");
  expect(tex.map((e) => e.properties.mode)).toEqual(["inline", "display"]);
  expect(String(tex[0]!.properties.html)).toStartWith('<span class="katex">');
  expect(els.some((e) => String(e.properties.className ?? "").includes("katex"))).toBe(false);
});

test("no source positions are kept", () => {
  let n = 0;
  visit(compileMarkdown("# A\n\nSome *text*."), (node) => void (node.position && n++));
  expect(n).toBe(0);
});

test("steps carry their TeX rendered, and exercises are listed", () => {
  const src = '::::exercise{#e1 title="T"}\n:::step{answer="2x" prefix="y ="}\nWhat is y?\n:::\n::::\n';
  const t2 = compileMarkdown(src, { idPrefix: "p" });
  let step: Element | undefined;
  visit(t2, "element", (e: Element) => void (e.tagName === "x-step" && (step = e)));
  expect(String(step!.properties.prefixHtml)).toContain("katex");
  expect(String(step!.properties.answerHtml)).toContain("katex");
  expect(exercisesOf(t2)).toEqual([{ id: "e1", title: "T", kind: "exercise", steps: 1 }]);
});

test("the browser registry (site.ts) imports every chapter of the raw registry (index.ts)", async () => {
  const dir = path.join(import.meta.dir, "../../content");
  const files = (s: string) => [...s.matchAll(/from "\.\/(chapters\/[^"]+\.md)"/g)].map((m) => m[1]).sort();
  const index = await Bun.file(path.join(dir, "index.ts")).text();
  const site = await Bun.file(path.join(dir, "site.ts")).text();
  expect(files(index).length).toBeGreaterThan(0);
  expect(files(site)).toEqual(files(index));
});

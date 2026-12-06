/** Static analysis of a chapter's Markdown: which exercises it contains, and how many steps each has. */
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import { visit } from "unist-util-visit";
import { remarkBookDirectives } from "./directives";

export interface ExerciseInfo {
  id: string;
  title: string;
  kind: string;
  steps: number;
}

const cache = new Map<string, ExerciseInfo[]>();

export function exercisesIn(source: string, idPrefix: string): ExerciseInfo[] {
  const key = idPrefix + "\0" + source;
  const hit = cache.get(key);
  if (hit) return hit;
  const proc = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkDirective)
    .use(remarkBookDirectives, { idPrefix });
  const tree = proc.runSync(proc.parse(source));
  const out: ExerciseInfo[] = [];
  visit(tree, (node: any) => {
    if (node.data?.hName === "x-exercise") {
      const p = node.data.hProperties;
      out.push({ id: p.exerciseId, title: p.title, kind: p.kind, steps: p.totalSteps });
    }
  });
  cache.set(key, out);
  return out;
}

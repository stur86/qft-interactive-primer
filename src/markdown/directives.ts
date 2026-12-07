/**
 * remark plugin: maps the book's Markdown extensions (remark-directive syntax)
 * to custom hast elements, which `Markdown.tsx` renders with React components.
 *
 * Dialect summary (see docs/AUTHORING.md for the full reference):
 *
 *   :term[text]{#id}            glossary term (id optional: looked up from text)
 *   :::key{title="..."}         "Key idea" callout
 *   :::aside{title="..."}       side note callout
 *   :::applet{#id title="..."}  applet card; body = "what to look for" notes
 *   ::::exercise{#id title="..." kind="derivation|exercise"}
 *     :::step{type="latex|choice|number|text" answer="..." ...}
 *       prompt…  (choice: GFM task list, [x] = correct)
 *       :::hint … :::      :::explain … :::
 *       ```answer   (latex alternatives, one per line)
 *     :::
 *     :::solution … :::
 *   ::::
 *   ::chapter-list              list of chapters (home page)
 */
import { renderTex } from "./katex";
import { visit, SKIP } from "unist-util-visit";
import type { Root, RootContent, Parent, Code, List } from "mdast";

type AnyNode = RootContent & {
  type: string;
  name?: string;
  attributes?: Record<string, string | null | undefined> | null;
  children?: AnyNode[];
  data?: Record<string, unknown>;
};

const CONTAINERS = new Set([
  "key",
  "aside",
  "applet",
  "exercise",
  "step",
  "hint",
  "explain",
  "solution",
  "define",
  "diagrams",
]);
const LEAVES = new Set(["chapter-list", "applet", "hint", "explain", "feynman"]);
const TEXTS = new Set(["term", "preset"]);

function setH(node: AnyNode, hName: string, props: Record<string, string | number | boolean>) {
  node.data = node.data ?? {};
  node.data.hName = hName;
  (node.data as Record<string, unknown>).hProperties = props;
}

/** Text of a directive label/children, used for unknown-directive fallback. */
function plain(node: AnyNode): string {
  if ("value" in node && typeof node.value === "string") return node.value;
  return (node.children ?? []).map(plain).join("");
}

function attrsToString(attrs: AnyNode["attributes"]): string {
  if (!attrs) return "";
  const parts = Object.entries(attrs).map(([k, v]) =>
    k === "id" ? `#${v}` : k === "class" ? `.${v}` : `${k}="${v ?? ""}"`,
  );
  return parts.length ? `{${parts.join(" ")}}` : "";
}

export interface DirectiveOptions {
  /** Prefix for auto-generated exercise ids (usually the chapter slug). */
  idPrefix?: string;
}

export function remarkBookDirectives(options: DirectiveOptions = {}) {
  const prefix = options.idPrefix ?? "page";
  return (tree: Root) => {
    let exerciseCounter = 0;
    let appletCounter = 0;

    visit(tree, (raw, index, parent) => {
      const node = raw as AnyNode;
      const attrs = (node.attributes ?? {}) as Record<string, string>;

      // ----- inline -------------------------------------------------------
      if (node.type === "textDirective") {
        if (!TEXTS.has(node.name!)) {
          // Not ours (e.g. "10:30" or "a:b"): restore the literal text.
          const label = node.children?.length ? `[${plain(node)}]` : "";
          const text = `:${node.name}${label}${attrsToString(node.attributes)}`;
          (parent as Parent).children.splice(index!, 1, { type: "text", value: text } as RootContent);
          return SKIP;
        }
        if (node.name === "preset") {
          // :preset[Try it]{m=0.5 lam=12}: a button in applet notes that sets the controls
          const values: Record<string, string> = {};
          for (const [k, v] of Object.entries(attrs)) if (k !== "id" && k !== "class") values[k] = String(v ?? "");
          setH(node, "x-preset", { values: JSON.stringify(values) });
          return;
        }
        setH(node, "x-term", { termId: attrs.id ?? "", text: plain(node) });
        return;
      }

      if (node.type === "leafDirective") {
        if (!LEAVES.has(node.name!)) {
          const text = `::${node.name}${node.children?.length ? `[${plain(node)}]` : ""}${attrsToString(node.attributes)}`;
          (parent as Parent).children.splice(index!, 1, {
            type: "paragraph",
            children: [{ type: "text", value: text }],
          } as RootContent);
          return SKIP;
        }
        if (node.name === "chapter-list") setH(node, "x-chapter-list", {});
        // ::feynman[caption]{nodes="x1:-1,0 v:0,0 x2:1,0" edges="x1-v v-x2 v-v" labels="v:y" height=90}
        if (node.name === "feynman")
          setH(node, "x-feynman", {
            nodes: attrs.nodes ?? "",
            edges: attrs.edges ?? "",
            labels: attrs.labels ?? "",
            height: Number(attrs.height ?? 100),
          });
        // One-line forms: ::hint[Use $[x,p]=i$.]  and  ::explain[...]
        if (node.name === "hint") setH(node, "x-hint", { inline: true });
        if (node.name === "explain") setH(node, "x-explain", { inline: true });
        if (node.name === "applet") {
          setH(node, "x-applet", {
            appletId: attrs.id ?? `applet-${++appletCounter}`,
            title: attrs.title ?? plain(node),
          });
        }
        return;
      }

      if (node.type !== "containerDirective") return;
      if (!CONTAINERS.has(node.name!)) return;

      // Strip the optional [label] paragraph remark-directive adds as first child.
      let label: string | undefined;
      const first = node.children?.[0] as AnyNode | undefined;
      if (first?.data && (first.data as { directiveLabel?: boolean }).directiveLabel) {
        label = plain(first);
        node.children!.shift();
      }
      const title = attrs.title ?? label;

      switch (node.name) {
        case "diagrams":
          // a row of ::feynman figures
          setH(node, "x-diagrams", {});
          break;
        case "key":
          setH(node, "x-callout", { variant: "key", title: title ?? "Key idea" });
          break;
        case "aside":
          setH(node, "x-callout", { variant: "aside", title: title ?? "Aside" });
          break;
        case "applet":
          setH(node, "x-applet", {
            appletId: attrs.id ?? `applet-${++appletCounter}`,
            title: title ?? "Interactive",
          });
          break;
        case "define":
          setH(node, "x-define", {
            termId: attrs.id ?? "",
            term: attrs.term ?? title ?? "",
            aliases: attrs.aliases ?? "",
            see: attrs.see ?? "",
          });
          break;
        case "exercise": {
          exerciseCounter++;
          const id = attrs.id ?? `${prefix}-ex${exerciseCounter}`;
          let stepIndex = 0;
          for (const child of node.children ?? []) {
            if (child.type === "containerDirective" && child.name === "step") {
              prepareStep(child, stepIndex++);
            }
          }
          setH(node, "x-exercise", {
            exerciseId: id,
            title: title ?? `Exercise ${exerciseCounter}`,
            kind: attrs.kind ?? "exercise",
            totalSteps: stepIndex,
          });
          break;
        }
        case "step":
          // Steps outside an exercise are not supported; render as a plain div.
          if (!node.data?.hName) setH(node, "div", {});
          break;
        case "hint":
          setH(node, "x-hint", {});
          break;
        case "explain":
          setH(node, "x-explain", {});
          break;
        case "solution":
          setH(node, "x-solution", { title: title ?? "Full solution" });
          break;
      }
    });
  };
}

/** Pull answer data out of a step's body and tag it for rendering. */
function prepareStep(step: AnyNode, index: number) {
  const attrs = (step.attributes ?? {}) as Record<string, string>;
  const type = attrs.type ?? "latex";
  const answers: string[] = [];
  if (attrs.answer) answers.push(...attrs.answer.split("||").map((s) => s.trim()));

  const kept: AnyNode[] = [];
  let choiceCount = 0;
  for (const child of step.children ?? []) {
    if (child.type === "code" && (child as unknown as Code).lang === "answer") {
      for (const line of (child as unknown as Code).value.split("\n")) {
        if (line.trim()) answers.push(line.trim());
      }
      continue;
    }
    if (type === "choice" && child.type === "list") {
      const list = child as unknown as List;
      if (list.children.some((li) => li.checked !== null && li.checked !== undefined)) {
        setH(child, "x-choices", {});
        for (const li of list.children) {
          const liNode = li as unknown as AnyNode;
          setH(liNode, "x-choice", { choiceIndex: choiceCount++, correct: li.checked === true });
          li.checked = null; // stop GFM from rendering a checkbox
        }
      }
    }
    kept.push(child);
  }
  step.children = kept;
  setH(step, "x-step", {
    stepIndex: index,
    stepType: type,
    answers: JSON.stringify(answers),
    prefix: attrs.prefix ?? "",
    suffix: attrs.suffix ?? "",
    tol: attrs.tol ?? "",
    unit: attrs.unit ?? "",
    multiple: attrs.multiple !== undefined,
    display: attrs.display ?? "",
    // KaTeX is not loaded in the browser: render the static TeX of the step here
    prefixHtml: attrs.prefix ? renderTex(attrs.prefix) : "",
    suffixHtml: attrs.suffix ? renderTex(attrs.suffix) : "",
    answerHtml: type === "latex" ? renderTex(`${attrs.prefix ?? ""} ${attrs.display || answers[0] || ""} ${attrs.suffix ?? ""}`) : "",
  });
}

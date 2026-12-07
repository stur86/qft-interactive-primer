/**
 * Renders a compiled Markdown tree (see `compile.ts`, run at build time by
 * `scripts/md-plugin.ts`) to React. Every custom element produced by
 * `directives.ts` is mapped to a component here.
 */
import { createContext, memo, useContext, useMemo, type ComponentProps } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { toJsxRuntime, type Components } from "hast-util-to-jsx-runtime";
import type { Root } from "hast";
import { Link } from "wouter";
import { Callout } from "../components/Callout";
import { Term } from "../components/Term";
import { AppletCard } from "../components/AppletCard";
import { Exercise, Step, Choices, Choice, Hint, Explain, Solution } from "../components/Exercise";
import { ChapterList } from "../components/ChapterList";
import { PresetButton } from "../components/PresetButton";
import { Feynman, Diagrams } from "../components/Feynman";

/** Set inside glossary popups so terms there render as plain text (no nested popups). */
export const NestedMarkdown = createContext(false);

function SmartLink({ href = "", children, node: _n, ...rest }: ComponentProps<"a"> & { node?: unknown }) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  if (href.startsWith("#")) return <a href={href}>{children}</a>;
  return (
    <a href={href} target="_blank" rel="noreferrer" {...rest}>
      {children}
    </a>
  );
}

/** A formula, rendered by KaTeX at build time. */
function Tex({ html, mode }: { html: string; mode: "inline" | "display" }) {
  return <span className={mode === "display" ? "tex-display" : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
}

function PlainTerm({ children }: { children?: React.ReactNode }) {
  return <em>{children}</em>;
}

const components = {
  a: SmartLink,
  table: ({ node: _n, ...p }: ComponentProps<"table"> & { node?: unknown }) => (
    <div className="overflow-x-auto">
      <table {...p} />
    </div>
  ),
  "x-callout": Callout,
  "x-term": Term,
  "x-applet": AppletCard,
  "x-exercise": Exercise,
  "x-step": Step,
  "x-choices": Choices,
  "x-choice": Choice,
  "x-hint": Hint,
  "x-explain": Explain,
  "x-solution": Solution,
  "x-chapter-list": ChapterList,
  "x-preset": PresetButton,
  "x-feynman": Feynman,
  "x-diagrams": Diagrams,
  "x-tex": Tex,
} as unknown as Partial<Components>;

const nestedComponents = { ...components, "x-term": PlainTerm } as unknown as Partial<Components>;

interface MarkdownProps {
  tree: Root;
  className?: string;
}

/** Memoised: re-renders of the page around it (sidebar, dialogs) do not rebuild the elements. */
export const Markdown = memo(function Markdown({ tree, className }: MarkdownProps) {
  const nested = useContext(NestedMarkdown);
  const md = useMemo(
    () =>
      toJsxRuntime(tree, {
        Fragment,
        jsx,
        jsxs,
        components: nested ? nestedComponents : components,
        ignoreInvalidStyle: true,
        passKeys: true,
        passNode: true,
      }),
    [tree, nested],
  );
  return className ? <div className={className}>{md}</div> : md;
});

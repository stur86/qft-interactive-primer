/**
 * Renders book Markdown (GFM + math + directives) to React.
 * Every custom element produced by `directives.ts` is mapped to a component here.
 */
import { createContext, useContext, useMemo, type ComponentProps } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import { Link } from "wouter";
import { remarkBookDirectives } from "./directives";
import { katexOptions } from "./katex";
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
} as unknown as Components;

const nestedComponents = { ...components, "x-term": PlainTerm } as unknown as Components;

interface MarkdownProps {
  source: string;
  /** Prefix for auto-generated exercise ids; must be stable per page. */
  idPrefix?: string;
  /** Add id attributes to headings (for the table of contents). */
  slugs?: boolean;
  className?: string;
}

export function Markdown({ source, idPrefix = "page", slugs = false, className }: MarkdownProps) {
  const nested = useContext(NestedMarkdown);
  const remarkPlugins = useMemo(
    () => [remarkGfm, remarkMath, remarkDirective, [remarkBookDirectives, { idPrefix }]] as any,
    [idPrefix],
  );
  const rehypePlugins = useMemo(
    () => (slugs ? [rehypeSlug, [rehypeKatex, katexOptions]] : [[rehypeKatex, katexOptions]]) as any,
    [slugs],
  );
  const md = (
    <ReactMarkdown
      remarkPlugins={remarkPlugins}
      rehypePlugins={rehypePlugins}
      components={nested ? nestedComponents : components}
    >
      {source}
    </ReactMarkdown>
  );
  return className ? <div className={className}>{md}</div> : md;
}

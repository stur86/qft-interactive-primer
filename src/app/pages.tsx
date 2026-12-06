import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { chapters, chapterBySlug, glossaryEntries, pages } from "../../content";
import { Markdown } from "../markdown/Markdown";
import type { TocItem } from "./App";

function Prose({ children }: { children: React.ReactNode }) {
  return <article className="prose book-prose mx-auto px-4 sm:px-6 py-8">{children}</article>;
}

export function HomePage() {
  useEffect(() => void (document.title = "QFT: an interactive primer"), []);
  return (
    <Prose>
      <Markdown source={pages.home} idPrefix="home" />
    </Prose>
  );
}

export function BibliographyPage() {
  useEffect(() => void (document.title = "Bibliography · QFT primer"), []);
  return (
    <Prose>
      <Markdown source={pages.bibliography} idPrefix="bib" />
    </Prose>
  );
}

export function NotFound() {
  return (
    <Prose>
      <h1>Page not found</h1>
      <p>
        <Link href="/">Back to the course outline</Link>
      </p>
    </Prose>
  );
}

export function ChapterPage({ slug, onToc }: { slug: string; onToc: (t: TocItem[]) => void }) {
  const ch = chapterBySlug(slug);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ch) return;
    document.title = `${ch.number}. ${ch.title} · QFT primer`;
    // Build the sidebar table of contents from the rendered h2 headings.
    const hs = ref.current?.querySelectorAll("h2[id]") ?? [];
    onToc([...hs].map((h) => ({ id: h.id, text: h.textContent ?? "" })));
    return () => onToc([]);
  }, [ch, onToc]);

  if (!ch) return <NotFound />;
  const idx = chapters.indexOf(ch);
  const prev = chapters[idx - 1];
  const next = chapters[idx + 1];

  return (
    <article ref={ref} className="prose book-prose chapter mx-auto px-4 sm:px-6 py-8">
      <div className="not-prose font-ui text-sm opacity-70 mb-1">
        Part {ch.part} · Chapter {ch.number}
      </div>
      <h1 className="chapter-title">{ch.title}</h1>
      <Markdown source={ch.body} idPrefix={ch.slug} slugs />
      <nav className="not-prose flex justify-between gap-4 mt-12 pt-6 border-t border-base-300 font-ui">
        {prev ? (
          <Link href={`/chapter/${prev.slug}`} className="btn btn-ghost">
            <ArrowLeft size={16} /> {prev.number}. {prev.short}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/chapter/${next.slug}`} className="btn btn-primary">
            {next.number}. {next.short} <ArrowRight size={16} />
          </Link>
        ) : (
          <Link href="/" className="btn btn-ghost">
            Course outline <ArrowRight size={16} />
          </Link>
        )}
      </nav>
    </article>
  );
}

export function GlossaryPage() {
  const [q, setQ] = useState("");
  useEffect(() => void (document.title = "Glossary · QFT primer"), []);
  const needle = q.trim().toLowerCase();
  const shown = glossaryEntries.filter(
    (e) => !needle || e.term.toLowerCase().includes(needle) || e.aliases.some((a) => a.toLowerCase().includes(needle)) || e.body.toLowerCase().includes(needle),
  );
  return (
    <Prose>
      <h1>Glossary</h1>
      <p className="lead">
        Short definitions of the key terms. In the text, highlighted terms open these definitions when you hover over or tap them.
      </p>
      <label className="input not-prose w-full mb-6">
        <Search size={16} className="opacity-60" />
        <input type="search" placeholder="Search terms" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <dl className="glossary-list">
        {shown.map((e) => (
          <div key={e.id} id={e.id} className="glossary-item">
            <dt>{e.term}</dt>
            <dd>
              <Markdown source={e.body} idPrefix={`gl-${e.id}`} />
              {e.see && (
                <Link href={e.see} className="font-ui text-sm">
                  Where this is taught →
                </Link>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Prose>
  );
}

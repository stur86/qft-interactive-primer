import { Link } from "wouter";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { chapters, plannedChapters } from "../../content/site";
import { useChapterProgress } from "../app/progress";

function ProgressBadge({ slug }: { slug: string }) {
  const p = useChapterProgress(slug);
  if (!p || p.total === 0) return null;
  const Icon = p.done === p.total ? CheckCircle2 : Circle;
  return (
    <span className="inline-flex items-center gap-1 text-xs opacity-75 font-ui">
      <Icon size={13} className={p.done === p.total ? "text-success" : ""} /> {p.done}/{p.total} steps
    </span>
  );
}

/** Course contents with progress; used on the home page via `::chapter-list`. */
export function ChapterList() {
  const all = [...chapters.map((c) => ({ ...c, ready: true })), ...plannedChapters.map((c) => ({ ...c, ready: false }))];
  const parts = [...new Set(all.map((c) => c.part))];
  return (
    <div className="not-prose flex flex-col gap-6 my-6">
      {parts.map((part) => (
        <section key={part}>
          <h3 className="font-ui text-sm uppercase tracking-wider opacity-70 mb-2">Part {part}</h3>
          <ul className="flex flex-col gap-2">
            {all
              .filter((c) => c.part === part)
              .map((c) => (
                <li key={c.slug}>
                  {c.ready ? (
                    <Link href={`/chapter/${c.slug}`} className="chapter-row chapter-row-ready">
                      <span className="chapter-num">{c.number}</span>
                      <span className="flex-1 min-w-0">
                        <span className="block font-ui font-semibold">{c.title}</span>
                        <span className="block text-sm opacity-80">{c.summary}</span>
                        <ProgressBadge slug={c.slug} />
                      </span>
                    </Link>
                  ) : (
                    <div className="chapter-row opacity-60">
                      <span className="chapter-num">{c.number}</span>
                      <span className="flex-1 min-w-0">
                        <span className="block font-ui font-semibold">
                          {c.title} <span className="badge badge-ghost badge-sm align-middle"><Clock size={11} /> planned</span>
                        </span>
                        <span className="block text-sm opacity-80">{c.summary}</span>
                      </span>
                    </div>
                  )}
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

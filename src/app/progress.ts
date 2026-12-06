import { useMemo } from "react";
import { chapterBySlug } from "../../content";
import { exercisesIn } from "../markdown/outline";
import { useBook, stepKey } from "./store";

/** Steps completed (answered or revealed) out of all exercise steps in a chapter. */
export function useChapterProgress(slug: string) {
  const steps = useBook((s) => s.steps);
  const ch = chapterBySlug(slug);
  const exercises = useMemo(() => (ch ? exercisesIn(ch.body, ch.slug) : []), [ch]);
  if (!ch) return null;
  let total = 0;
  let done = 0;
  for (const e of exercises) {
    total += e.steps;
    for (let i = 0; i < e.steps; i++) if (steps[stepKey(e.id, i)]) done++;
  }
  return { total, done };
}

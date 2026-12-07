/** A "Try it" button in an applet's notes (:preset[label]{key=value …}); sets the applet's controls. */
import type { ReactNode } from "react";
import { Wand2 } from "lucide-react";
import { usePresetDispatch } from "../applets/kit/presets";

export function PresetButton({ values, children }: { values: string; children?: ReactNode }) {
  const dispatch = usePresetDispatch();
  const label = children ?? "Try it";
  return (
    <button
      type="button"
      className="btn btn-xs btn-outline btn-primary font-ui align-baseline mx-0.5 not-prose"
      disabled={!dispatch}
      onClick={() => dispatch?.(JSON.parse(values) as Record<string, string>)}
    >
      <Wand2 size={12} aria-hidden /> {label}
    </button>
  );
}

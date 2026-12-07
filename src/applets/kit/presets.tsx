/**
 * Presets: "Try it" buttons in an applet's "What to look for" notes that set
 * the applet's controls. Markdown:  :preset[Try it]{m=0.5 lam=12}
 *
 *   overlay   <PresetProvider onApplied>…applet…notes…</PresetProvider>
 *   button    usePresetDispatch()(values)
 *   applet    usePreset((p) => { if (p.m) setM(Number(p.m)); … })
 *
 * Values arrive as strings; each applet parses the keys it declares in the
 * registry (`params`), which `bun test` checks against every preset.
 */
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";

export type Preset = Record<string, string>;
type Listener = (p: Preset) => void;

interface PresetBus {
  dispatch: (p: Preset) => void;
  subscribe: (l: Listener) => () => void;
}

const PresetContext = createContext<PresetBus | null>(null);

export function PresetProvider({ onApplied, children }: { onApplied?: () => void; children: ReactNode }) {
  const applied = useRef(onApplied);
  applied.current = onApplied;
  const bus = useMemo<PresetBus>(() => {
    const listeners = new Set<Listener>();
    return {
      dispatch: (p) => {
        listeners.forEach((l) => l(p));
        applied.current?.();
      },
      subscribe: (l) => {
        listeners.add(l);
        return () => void listeners.delete(l);
      },
    };
  }, []);
  return <PresetContext.Provider value={bus}>{children}</PresetContext.Provider>;
}

/** For the button: a function that sends a preset to the applet, or null outside an overlay. */
export function usePresetDispatch() {
  return useContext(PresetContext)?.dispatch ?? null;
}

/** For applets: call `apply` whenever the reader presses a preset button. */
export function usePreset(apply: (p: Preset) => void) {
  const bus = useContext(PresetContext);
  const ref = useRef(apply);
  ref.current = apply;
  useEffect(() => bus?.subscribe((p) => ref.current(p)), [bus]);
}

/** Parse a numeric preset value, or undefined if absent. */
export function presetNumber(p: Preset, key: string): number | undefined {
  if (!(key in p)) return undefined;
  const v = Number(p[key]);
  return Number.isFinite(v) ? v : undefined;
}

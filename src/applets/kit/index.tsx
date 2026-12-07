/**
 * Applet kit: the shared building blocks every applet uses, so all
 * simulations look and behave the same.
 *
 *   <AppletLayout views={…} controls={…} />   two-column stage (stacks on mobile)
 *   <View label legend>                       framed plot area
 *   <Slider>, <Segmented>, <PlayControls>     controls (daisyUI)
 *   <Readouts items>                          numeric outputs
 *   useAnimationFrame, useCanvas, useColors, useSize, usePlaying
 *   <Plot>                                    Mafs plot with theme colours
 */
import { useEffect, useLayoutEffect, useRef, useState, useCallback, type ReactNode } from "react";
import { Mafs, Coordinates } from "mafs";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useResolvedTheme } from "../../app/theme";

// ------------------------------------------------------------------ layout

export function AppletLayout({ views, controls }: { views: ReactNode; controls: ReactNode }) {
  return (
    <div className="applet">
      <div className="applet-views">{views}</div>
      <div className="applet-controls">{controls}</div>
    </div>
  );
}

export interface LegendItem {
  label: ReactNode;
  color: string;
  dashed?: boolean;
  dot?: boolean;
}

export function View({ label, legend, children }: { label?: ReactNode; legend?: LegendItem[]; children: ReactNode }) {
  return (
    <div className="applet-view">
      {label && <div className="applet-view-label">{label}</div>}
      {children}
      {legend && <Legend items={legend} />}
    </div>
  );
}

export function Legend({ items }: { items: LegendItem[] }) {
  return (
    <div className="legend">
      {items.map((it, i) => (
        <span key={i}>
          <span
            className="legend-swatch"
            style={
              it.dot
                ? { background: it.color, width: "0.55rem", height: "0.55rem", borderRadius: "999px" }
                : it.dashed
                  ? { background: `repeating-linear-gradient(90deg, ${it.color} 0 4px, transparent 4px 7px)` }
                  : { background: it.color }
            }
          />
          {it.label}
        </span>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------ controls

interface SliderProps {
  label: ReactNode;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format?: (v: number) => string;
  /** Logarithmic track: equal distances are equal ratios. `step` is then a step in log10 of the value. */
  log?: boolean;
}

export function Slider({ label, value, onChange, min, max, step, format, log }: SliderProps) {
  const to = (v: number) => (log ? Math.log10(v) : v);
  // round to 3 significant figures, so log steps give readable values
  const from = (u: number) => (log ? Number((10 ** u).toPrecision(3)) : u);
  return (
    <label className="flex flex-col gap-1">
      <span className="flex justify-between text-xs opacity-80">
        <span>{label}</span>
        <span className="font-mono">{format ? format(value) : value}</span>
      </span>
      <input
        type="range"
        className="range range-xs range-primary w-full"
        min={to(min)}
        max={to(max)}
        step={step}
        value={to(value)}
        aria-valuetext={format ? format(value) : String(value)}
        onChange={(e) => onChange(from(Number(e.target.value)))}
      />
    </label>
  );
}

export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label?: ReactNode;
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      {label && <span className="text-xs opacity-80">{label}</span>}
      <div className="join w-full" role="group">
        {options.map((o) => (
          <button
            key={String(o.value)}
            className={`btn btn-xs join-item flex-1 min-w-0 h-auto min-h-6 py-0.5 px-1 whitespace-normal break-words leading-tight ${o.value === value ? "btn-primary" : "btn-outline border-base-300"}`}
            aria-pressed={o.value === value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function PlayControls({ playing, onToggle, onRestart, children }: { playing: boolean; onToggle: () => void; onRestart?: () => void; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      <button className="btn btn-sm btn-primary" onClick={onToggle}>
        {playing ? <Pause size={14} /> : <Play size={14} />} {playing ? "Pause" : "Play"}
      </button>
      {onRestart && (
        <button className="btn btn-sm btn-outline border-base-300" onClick={onRestart}>
          <RotateCcw size={14} /> Restart
        </button>
      )}
      {children}
    </div>
  );
}

export function Readouts({ items }: { items: { label: ReactNode; value: ReactNode }[] }) {
  return (
    <div className="readouts">
      {items.map((it, i) => (
        <div className="readout" key={i}>
          <span className="readout-label">{it.label}</span>
          <span className="readout-value">{it.value}</span>
        </div>
      ))}
    </div>
  );
}

export function ControlGroup({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 p-3 rounded-box border border-base-300 bg-base-200">
      {title && <div className="text-xs font-semibold uppercase tracking-wide opacity-70">{title}</div>}
      {children}
    </div>
  );
}

// ------------------------------------------------------------------ hooks

export function usePrefersReducedMotion() {
  const [r] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  return r;
}

/** Play/pause state that starts paused if the reader prefers reduced motion. */
export function usePlaying() {
  const reduced = usePrefersReducedMotion();
  return useState(!reduced);
}

/** Calls cb(dt in seconds, capped at 50 ms) every frame while active. */
export function useAnimationFrame(cb: (dt: number) => void, active = true) {
  const ref = useRef(cb);
  ref.current = cb;
  useEffect(() => {
    if (!active) return;
    let last: number | null = null;
    let id = 0;
    const loop = (ts: number) => {
      const dt = last === null ? 0 : Math.min(0.05, (ts - last) / 1000);
      last = ts;
      ref.current(dt);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [active]);
}

/** Size of an element, tracked with ResizeObserver. */
export function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const r = e!.contentRect;
      setSize({ width: r.width, height: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

export interface Colors {
  fg: string;
  muted: string;
  line: string;
  bg: string;
  bg2: string;
  primary: string;
  secondary: string;
  accent: string;
  error: string;
  success: string;
  /** Same colours as [r, g, b] for pixel work (heat maps). */
  rgb: Record<"fg" | "bg" | "bg2" | "primary" | "secondary" | "accent", [number, number, number]>;
  /** rgba() string with alpha. */
  alpha: (c: keyof Colors["rgb"], a: number) => string;
}

function toRgb(css: string): [number, number, number] {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillStyle = css;
  g.fillRect(0, 0, 1, 1);
  const d = g.getImageData(0, 0, 1, 1).data;
  return [d[0]!, d[1]!, d[2]!];
}

/** Theme colours resolved from daisyUI's CSS variables; updates on theme change. */
export function useColors(): Colors {
  const theme = useResolvedTheme();
  const [colors, setColors] = useState<Colors>(() => readColors());
  useEffect(() => {
    // data-theme is applied in an effect; read after it lands.
    const id = requestAnimationFrame(() => setColors(readColors()));
    return () => cancelAnimationFrame(id);
  }, [theme]);
  return colors;
}

function readColors(): Colors {
  const s = getComputedStyle(document.documentElement);
  const v = (k: string) => s.getPropertyValue(k).trim() || "#888";
  const rgb = {
    fg: toRgb(v("--color-base-content")),
    bg: toRgb(v("--color-base-100")),
    bg2: toRgb(v("--color-base-200")),
    primary: toRgb(v("--color-primary")),
    secondary: toRgb(v("--color-secondary")),
    accent: toRgb(v("--color-accent")),
  };
  const str = (c: [number, number, number], a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  return {
    fg: str(rgb.fg),
    muted: str(rgb.fg, 0.6),
    line: str(rgb.fg, 0.16),
    bg: str(rgb.bg),
    bg2: str(rgb.bg2),
    primary: str(rgb.primary),
    secondary: str(rgb.secondary),
    accent: str(rgb.accent),
    error: str(toRgb(v("--color-error"))),
    success: str(toRgb(v("--color-success"))),
    rgb,
    alpha: (c, a) => str(rgb[c], a),
  };
}

export type DrawFn = (g: CanvasRenderingContext2D, w: number, h: number) => void;

/**
 * A canvas that redraws whenever `draw` changes or the element resizes.
 * Handles device pixel ratio. Call the returned `redraw()` from animation loops.
 */
export function useCanvas(draw: DrawFn) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  const redraw = useCallback(() => {
    const c = ref.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth;
    const h = c.clientHeight;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    const g = c.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    drawRef.current(g, w, h);
  }, []);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ro = new ResizeObserver(() => redraw());
    ro.observe(c);
    return () => ro.disconnect();
  }, [redraw]);
  useEffect(() => redraw(), [draw, redraw]);
  return [ref, redraw] as const;
}

export const MONO = '11px "IBM Plex Mono", ui-monospace, monospace';

// ------------------------------------------------------------------ plots

/**
 * A non-interactive (no pan/zoom) Mafs plot with fixed axes.
 * Children are Mafs elements (Plot.OfX, Point, Line.Segment, …).
 */
export function Plot({
  x,
  y,
  height = 280,
  grid = true,
  xLabels,
  yLabels,
  xStep = 1,
  yStep = 1,
  children,
}: {
  x: [number, number];
  y: [number, number];
  height?: number;
  grid?: boolean;
  xLabels?: false | ((n: number) => string);
  yLabels?: false | ((n: number) => string);
  xStep?: number;
  yStep?: number;
  children?: ReactNode;
}) {
  return (
    <Mafs height={height} viewBox={{ x, y, padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
      {grid && (
        <Coordinates.Cartesian
          xAxis={{ lines: xStep, labels: xLabels ?? ((n) => fmt(n)) }}
          yAxis={{ lines: yStep, labels: yLabels ?? ((n) => fmt(n)) }}
        />
      )}
      {children}
    </Mafs>
  );
}

export function fmt(n: number, digits = 2) {
  if (Math.abs(n) < 1e-9) return "0";
  return Number(n.toFixed(digits)).toString();
}

export { usePreset, presetNumber, PresetProvider, usePresetDispatch, type Preset } from "./presets";

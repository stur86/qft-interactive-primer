/**
 * Every path has an arrow: a free particle with one intermediate position u.
 * The fan of paths with their arrows exp(iS/ħ), the arrows laid end to end
 * (a Cornu spiral), and the brightness at the detector, with walls that block
 * some of the paths.
 */
import { useMemo, useRef, useState } from "react";
import { AppletLayout, View, Slider, Segmented, PlayControls, ControlGroup, Readouts, useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO, type Colors } from "../kit";
import { L, amplitude, brightness, clip, isOpen, openings, phase, quarterTurn, spiral, straightPhase, turn, type Complex, type Opening, type Wall } from "./paths";

const WALLS: { value: Wall; label: string }[] = [
  { value: "none", label: "No wall" },
  { value: "one", label: "One slit" },
  { value: "two", label: "Two slits" },
  { value: "zones", label: "Block cancelling" },
];
const XV = 3.25; // half-width of the pictures
type Bracket = "near" | "left" | "right" | "custom";
const SAMPLES = 1201; // points along the screen
const screenX = (i: number) => -L + (2 * L * i) / (SAMPLES - 1);
const ARROWS_H = 40; // strip of arrows under the paths
const endName = (x: number) => (x <= -L ? "far left" : x >= L ? "far right" : x.toFixed(2));
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function PhasePaths() {
  const C = useColors();
  const [hbar, setHbar] = useState(0.3);
  const [wall, setWall] = useState<Wall>("none");
  const [width, setWidth] = useState(0.4);
  const [gap, setGap] = useState(1.5);
  const [xf, setXf] = useState(0);
  const [u, setU] = useState(-1.2);
  const [keep, setKeep] = useState(false); // keep the phase of the straight path?
  const [bracket, setBracket] = useState<Bracket>("near");
  const [custom, setCustom] = useState<Opening>([-1, 1]);
  const [playing, setPlaying] = usePlaying();
  usePreset((p) => {
    const h = presetNumber(p, "hbar"), w = presetNumber(p, "width"), g = presetNumber(p, "gap"), x = presetNumber(p, "xf"), uu = presetNumber(p, "u");
    const wl = WALLS.find((o) => o.value === p.wall);
    if (h !== undefined) setHbar(h);
    if (w !== undefined) setWidth(w);
    if (g !== undefined) setGap(g);
    if (x !== undefined) setXf(x);
    if (wl) setWall(wl.value);
    if (p.bracket === "near" || p.bracket === "left" || p.bracket === "right") setBracket(p.bracket);
    const f = presetNumber(p, "from"), t = presetNumber(p, "to");
    if (f !== undefined && t !== undefined) {
      setBracket("custom");
      setCustom([f, t]);
    }
    if (p.phase === "kept" || p.phase === "out") setKeep(p.phase === "kept");
    if (uu !== undefined) {
      setU(uu);
      setPlaying(false);
    }
  });
  // sweep the chosen path from left to right
  useAnimationFrame((dt) => setU((v) => (v + dt * 0.6 > L ? -L : v + dt * 0.6)), playing);

  const w = wall === "two" ? Math.min(width, gap * 0.9) : width;
  const open = useMemo(() => openings(wall, w, gap, hbar), [wall, w, gap, hbar]);
  // the bracketed paths; an end at the edge of the picture takes in everything beyond it
  const middle = wall === "two" ? 0 : xf / 2, band = quarterTurn(hbar);
  const ends: Opening =
    bracket === "near" ? [Math.max(-L, xf / 2 - band), Math.min(L, xf / 2 + band)]
    : bracket === "left" ? [-L, middle]
    : bracket === "right" ? [middle, L]
    : custom;
  const from = ends[0] <= -L ? -Infinity : ends[0], to = ends[1] >= L ? Infinity : ends[1];
  const setEnds = (a: number, b: number) => {
    setBracket("custom");
    setCustom([clamp(a, -L, L), clamp(b, -L, L)]);
  };
  const common = keep ? straightPhase(xf, hbar) : 0;
  const curl = useMemo(() => spiral(open, xf, hbar).map((q) => ({ u: q.u, z: turn(q.z, common) })), [open, xf, hbar, common]);
  const screen = useMemo(() => {
    const at = (o: Opening[]) => Array.from({ length: SAMPLES }, (_, i) => brightness(o, screenX(i), hbar));
    // what adding probabilities instead of arrows would give
    const parts = wall === "two" ? open.map((o) => at([o])) : null;
    return { total: at(open), part: at(clip(open, [from, to])), sum: parts && parts[0]!.map((v, i) => v + parts[1]![i]!) };
  }, [open, hbar, wall, from, to]);

  const wave = useMemo(
    () => (keep ? Array.from({ length: SAMPLES }, (_, i) => turn(amplitude(open, screenX(i), hbar), straightPhase(screenX(i), hbar))) : null),
    [keep, open, hbar],
  );

  const total = turn(amplitude(open, xf, hbar), common);
  const running = turn(amplitude(open, xf, hbar, u), common);
  const before = turn(amplitude(open, xf, hbar, from), common);
  const after = turn(amplitude(open, xf, hbar, to), common);
  const part = Math.hypot(after[0] - before[0], after[1] - before[1]);
  const pass = isOpen(open, u);
  const ph = phase(u, xf, hbar);

  const [pathsRef] = useCanvas((g, W, H) => drawPaths(g, W, H, C, open, xf, u, hbar, common, ends));
  const [spiralRef] = useCanvas((g, W, H) => drawSpiral(g, W, H, C, curl, u, [from, to], running, before, after, total, keep));
  const [screenRef] = useCanvas((g, W, H) => drawScreen(g, W, H, C, screen.total, screen.part, screen.sum, xf));
  const [waveRef] = useCanvas((g, W, H) => wave && drawWave(g, W, H, C, wave, xf));

  // drag the detector (top), the middle of the chosen path, or the bracket round the arrows (bottom)
  const drag = useRef<"u" | "xf" | "from" | "to" | "both" | null>(null);
  const grab = useRef({ x: 0, a: 0, b: 0 });
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = clamp(((e.clientX - r.left) / r.width - 0.5) * 2 * XV, -L, L);
    if (e.type === "pointerdown") {
      const y = e.clientY - r.top, [a, b] = ends, tol = (12 / r.width) * 2 * XV;
      if (y > r.height - ARROWS_H - 4) {
        const inside = x > a + tol && x < b - tol;
        drag.current = inside ? "both" : Math.abs(x - a) < Math.abs(x - b) ? "from" : "to";
        grab.current = { x, a, b };
      } else {
        drag.current = y < (r.height - ARROWS_H) * 0.25 ? "xf" : "u";
        setPlaying(false);
      }
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (drag.current === "u") setU(x);
    if (drag.current === "xf") setXf(x);
    if (e.type === "pointerdown") return; // a click on the bracket alone changes nothing
    const { x: x0, a, b } = grab.current;
    if (drag.current === "from") setEnds(Math.min(x, b - 0.05), b);
    if (drag.current === "to") setEnds(a, Math.max(x, a + 0.05));
    if (drag.current === "both") {
      const d = clamp(x - x0, -L - a, L - b);
      setEnds(a + d, b + d);
    }
  };
  const drop = () => (drag.current = null);
  // on the plots of the screen, dragging anywhere moves the detector
  const slide = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = e.currentTarget.getBoundingClientRect();
    setXf(clamp(((e.clientX - r.left) / r.width - 0.5) * 2 * XV, -L, L));
  };

  return (
    <AppletLayout
      views={
        <>
          <View
            label="Paths from the source (bottom) to the detector (top): x across, t up. Below: the arrow of each path. Drag the detector to choose a destination, the middle of the chosen path, or the bracket round the arrows."
            legend={[
              { label: "bracketed paths", color: C.primary },
              { label: "other paths", color: C.muted },
              { label: "chosen path", color: C.secondary },
              ...(wall === "none" ? [] : [{ label: "wall", color: C.fg }]),
            ]}
          >
            <div className="relative">
              <canvas
                ref={pathsRef}
                className="w-full h-72 block cursor-grab"
                style={{ touchAction: "pan-y" }}
                onPointerDown={move}
                onPointerMove={move}
                onPointerUp={drop}
                onPointerCancel={drop}
                aria-label="Fan of paths between source and detector, each with its arrow"
              />
              {/* the ends of the bracket for the keyboard; the canvas handles the pointer */}
              {([0, 1] as const).map((k) => (
                <div
                  key={k}
                  role="slider"
                  tabIndex={0}
                  aria-label={k === 0 ? "Left end of the bracket" : "Right end of the bracket"}
                  aria-valuemin={-L}
                  aria-valuemax={L}
                  aria-valuenow={Number(ends[k].toFixed(2))}
                  aria-valuetext={endName(ends[k])}
                  className="absolute w-4 -ml-2 rounded pointer-events-none focus-visible:outline-2 focus-visible:outline-primary"
                  style={{ left: `${(0.5 + ends[k] / (2 * XV)) * 100}%`, bottom: 2, height: ARROWS_H - 4 }}
                  onKeyDown={(e) => {
                    const d = { ArrowLeft: -0.05, ArrowDown: -0.05, ArrowRight: 0.05, ArrowUp: 0.05, PageDown: -0.5, PageUp: 0.5, Home: -2 * L, End: 2 * L }[e.key];
                    if (d === undefined) return;
                    e.preventDefault();
                    if (k === 0) setEnds(Math.min(ends[0] + d, ends[1] - 0.05), ends[1]);
                    else setEnds(ends[0], Math.max(ends[1] + d, ends[0] + 0.05));
                  }}
                />
              ))}
            </div>
          </View>
          <View
            label="The complex plane: all the arrows laid end to end, from the leftmost path to the rightmost. Real part across, imaginary part up."
            legend={[
              { label: "bracketed paths, and their sum", color: C.primary },
              { label: "other paths, and their sum", color: C.muted },
              { label: "sum up to the chosen path", color: C.secondary, dot: true },
              { label: "total: the amplitude", color: C.accent },
            ]}
          >
            <canvas ref={spiralRef} className="w-full h-60 block" aria-label="Running sum of the arrows in the complex plane" />
          </View>
          <View
            label="Brightness along the detector screen, |total|² (1 = no wall). Drag to move the detector."
            legend={[
              { label: "add arrows, then square", color: C.accent },
              { label: "bracketed paths alone", color: C.primary },
              ...(wall === "two" ? [{ label: "one slit at a time, probabilities added", color: C.muted, dashed: true }] : []),
              { label: "detector", color: C.fg, dot: true },
            ]}
          >
            <canvas ref={screenRef} className="w-full h-36 block cursor-ew-resize" style={{ touchAction: "pan-y" }} onPointerDown={slide} onPointerMove={slide} aria-label="Brightness against detector position" />
          </View>
          {keep && (
            <View
              label="The total arrow at every point of the screen: its real part (curve), its length (shaded), and the arrow itself where it turns slowly enough to draw"
              legend={[
                { label: "real part of the total", color: C.accent },
                { label: "detector", color: C.fg, dot: true },
              ]}
            >
              <canvas ref={waveRef} className="w-full h-44 block cursor-ew-resize" style={{ touchAction: "pan-y" }} onPointerDown={slide} onPointerMove={slide} aria-label="Real part of the amplitude against detector position" />
            </View>
          )}
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="Size of ħ (units of mX²/T)" value={hbar} onChange={setHbar} min={0.02} max={1} step={0.01} log format={(v) => v.toPrecision(2)} />
            <Segmented label="Wall at half time" value={wall} onChange={setWall} options={WALLS} />
            {(wall === "one" || wall === "two") && <Slider label="Slit width" value={width} onChange={setWidth} min={0.05} max={5} step={0.01} log format={(v) => (wall === "two" ? w : v).toFixed(2)} />}
            {wall === "two" && <Slider label="Distance between slits" value={gap} onChange={setGap} min={0.5} max={4} step={0.05} format={(v) => v.toFixed(2)} />}
            <Slider label="Detector position" value={xf} onChange={setXf} min={-L} max={L} step={0.01} format={(v) => v.toFixed(2)} />
            <Segmented label="Phase of the straight path" value={keep ? "kept" : "out"} onChange={(v) => setKeep(v === "kept")} options={[{ value: "out", label: "Left out" }, { value: "kept", label: "Kept" }]} />
            <Slider label="Chosen path: x at half time" value={u} onChange={(v) => { setPlaying(false); setU(v); }} min={-L} max={L} step={0.01} format={(v) => v.toFixed(2)} />
            <Segmented
              label="Bracketed paths (or drag the bracket)"
              value={bracket}
              onChange={setBracket}
              options={[
                { value: "near" as Bracket, label: "Near straight" },
                { value: "left" as Bracket, label: wall === "two" ? "Left slit" : "Left half" },
                { value: "right" as Bracket, label: wall === "two" ? "Right slit" : "Right half" },
              ]}
            />
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Chosen path: turns of its arrow", value: pass ? `${(ph / (2 * Math.PI)).toFixed(2)} from the straight path` : "blocked by the wall" },
              { label: `Bracket, ${endName(ends[0])} to ${endName(ends[1])}: length of its arrow`, value: part.toFixed(2) },
              { label: "Bracket alone: brightness", value: `${(part * part).toFixed(2)} × no wall` },
              { label: "Length of the total arrow (1 = no wall)", value: Math.hypot(...total).toFixed(2) },
              ...(keep && wall === "none" ? [{ label: "Wavelength at the detector, 2πħ/p", value: Math.abs(xf) < 0.005 ? "infinite: p = 0" : ((2 * Math.PI * hbar) / Math.abs(xf)).toPrecision(3) }] : []),
              { label: "Brightness at the detector", value: `${(total[0] ** 2 + total[1] ** 2).toFixed(2)} × no wall` },
            ]}
          />
        </>
      }
    />
  );
}

function arrow(g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, color: string, w: number) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  if (len < 1) return;
  const h = Math.min(len * 0.45, 3 + 2.5 * w), a = Math.atan2(y1 - y0, x1 - x0);
  g.strokeStyle = g.fillStyle = color;
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(x0, y0);
  g.lineTo(x1 - 0.7 * h * Math.cos(a), y1 - 0.7 * h * Math.sin(a));
  g.stroke();
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45));
  g.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45));
  g.fill();
}

function drawPaths(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, open: Opening[], xf: number, u: number, hbar: number, common: number, [from, to]: Opening) {
  const X = (x: number) => (0.5 + x / (2 * XV)) * W;
  const top = 18, bottom = H - ARROWS_H - 12, mid = (top + bottom) / 2, row = H - ARROWS_H / 2;
  const near = (v: number) => v >= from && v <= to;
  const path = (v: number, color: string, w: number) => {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(X(0), bottom);
    g.lineTo(X(v), mid);
    g.lineTo(X(xf), top);
    g.stroke();
  };
  const wall = Number.isFinite(open[0]![0]);
  const n = W < 460 ? 25 : 41;
  const len = Math.min(11, (W / n) * 0.45);
  const ray = (v: number) => path(v, near(v) ? C.alpha("primary", 0.7) : C.alpha("fg", wall ? 0.4 : 0.22), near(v) ? 1.4 : 1);
  const dial = (v: number) => {
    const a = phase(v, xf, hbar) + common, dx = len * Math.cos(a), dy = -len * Math.sin(a);
    arrow(g, X(v) - dx, row - dy, X(v) + dx, row + dy, near(v) ? C.primary : C.muted, 1.4);
  };
  // the bracket round the arrows
  g.fillStyle = C.alpha("primary", 0.1);
  g.fillRect(X(from), row - 15, X(to) - X(from), 30);
  g.strokeStyle = C.primary;
  g.lineWidth = 2.5;
  g.beginPath();
  for (const [x, s] of [[X(from), 1], [X(to), -1]] as const) {
    g.moveTo(x + s * 6, row - 15);
    g.lineTo(x, row - 15);
    g.lineTo(x, row + 15);
    g.lineTo(x + s * 6, row + 15);
  }
  g.stroke();
  for (let i = 0; i < n; i++) {
    const v = -L + (2 * L * i) / (n - 1);
    if (!isOpen(open, v)) {
      // a blocked path stops at the wall
      g.strokeStyle = C.line;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(X(0), bottom);
      g.lineTo(X(v), mid);
      g.stroke();
      continue;
    }
    ray(v);
    dial(v);
  }
  // narrow slits that the grid of paths hits less than three times
  for (const [a, b] of open) {
    if (b - a > (6 * L) / (n - 1)) continue;
    for (const s of [0.1, 0.5, 0.9]) ray(a + s * (b - a));
  }
  if (wall) {
    g.fillStyle = C.fg;
    let from = -XV;
    for (const [a, b] of [...open, [XV, XV] as Opening]) {
      if (a > from) g.fillRect(X(from), mid - 2.5, X(a) - X(from), 5);
      from = b;
    }
  }
  if (isOpen(open, u)) path(u, C.secondary, 2.5);
  else {
    g.strokeStyle = C.secondary;
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(X(0), bottom);
    g.lineTo(X(u), mid);
    g.stroke();
  }
  const dot = (x: number, y: number, r: number, color: string) => {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    g.fill();
  };
  dot(X(u), mid, 6, C.secondary);
  dot(X(0), bottom, 4.5, C.fg);
  // the detector is a handle: a dot between two arrowheads
  dot(X(xf), top, 6.5, C.accent);
  g.fillStyle = C.accent;
  for (const s of [-1, 1]) {
    g.beginPath();
    g.moveTo(X(xf) + s * 18, top);
    g.lineTo(X(xf) + s * 11, top - 5);
    g.lineTo(X(xf) + s * 11, top + 5);
    g.fill();
  }
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillText("source", X(0) + 10, bottom + 4);
  g.textAlign = xf > 1.5 ? "right" : "left";
  g.fillStyle = C.accent;
  g.fillText("detector: drag me", X(xf) + (xf > 1.5 ? -24 : 24), top);
}

/** Real and imaginary axes through the start of the chain, with ticks. */
function drawAxes(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, X: (x: number) => number, Y: (y: number) => number, s: number) {
  const ox = X(0), oy = Y(0);
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.fillStyle = C.muted;
  g.font = MONO;
  g.beginPath();
  g.moveTo(0, oy);
  g.lineTo(W, oy);
  g.moveTo(ox, 0);
  g.lineTo(ox, H);
  const step = [0.1, 0.2, 0.5, 1].find((v) => v * s >= 40) ?? 2;
  for (let k = -50; k <= 50; k++) {
    if (k === 0) continue;
    const v = k * step, x = X(v), y = Y(v), text = String(Number(v.toFixed(1)));
    if (x > 24 && x < W - 40) {
      g.moveTo(x, oy - 3);
      g.lineTo(x, oy + 3);
      g.textAlign = "center";
      g.textBaseline = "top";
      g.fillText(text, x, oy + 6);
    }
    if (y > 24 && y < H - 10) {
      g.moveTo(ox - 3, y);
      g.lineTo(ox + 3, y);
      g.textAlign = "right";
      g.textBaseline = "middle";
      g.fillText(text + "i", ox - 7, y);
    }
  }
  g.stroke();
  g.textAlign = "right";
  g.textBaseline = "bottom";
  g.fillText("real", W - 4, oy - 4);
  g.textAlign = "left";
  g.textBaseline = "top";
  g.fillText("imaginary", ox + 6, 3);
}

function drawSpiral(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, curl: { u: number; z: Complex }[], u: number, [from, to]: Opening, now: Complex, before: Complex, after: Complex, total: Complex, keep: boolean) {
  let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
  for (const { z } of curl) {
    x0 = Math.min(x0, z[0]);
    x1 = Math.max(x1, z[0]);
    y0 = Math.min(y0, z[1]);
    y1 = Math.max(y1, z[1]);
  }
  if (keep) {
    // the picture turns with the destination: keep the scale and the origin still
    x1 = y1 = Math.max(...curl.map(({ z }) => Math.hypot(...z)));
    x0 = y0 = -x1;
  }
  const pad = keep ? 8 : 22, s = Math.min((W - 2 * pad) / Math.max(0.25, x1 - x0), (H - 2 * pad) / Math.max(0.25, y1 - y0));
  const X = (x: number) => W / 2 + (x - (x0 + x1) / 2) * s;
  const Y = (y: number) => H / 2 - (y - (y0 + y1) / 2) * s;
  drawAxes(g, W, H, C, X, Y, s);
  const stroke = (near: boolean, done: boolean) => {
    g.strokeStyle = near ? C.primary : C.fg;
    g.globalAlpha = done ? (near ? 1 : 0.6) : near ? 0.4 : 0.22;
    g.lineWidth = near ? 2.4 : 1.2;
    g.beginPath();
    for (let i = 1; i < curl.length; i++) {
      const p = curl[i - 1]!, q = curl[i]!;
      const v = Number.isFinite(q.u) ? q.u : p.u;
      if ((v > from && v <= to) !== near || v <= u !== done) continue;
      g.moveTo(X(p.z[0]), Y(p.z[1]));
      g.lineTo(X(q.z[0]), Y(q.z[1]));
    }
    g.stroke();
    g.globalAlpha = 1;
  };
  for (const near of [false, true]) for (const done of [false, true]) stroke(near, done);
  // the total is the sum of three arrows: before, inside and after the bracket
  arrow(g, X(0), Y(0), X(before[0]), Y(before[1]), C.muted, 1.8);
  arrow(g, X(after[0]), Y(after[1]), X(total[0]), Y(total[1]), C.muted, 1.8);
  arrow(g, X(before[0]), Y(before[1]), X(after[0]), Y(after[1]), C.primary, 2.6);
  arrow(g, X(0), Y(0), X(total[0]), Y(total[1]), C.accent, 3);
  g.fillStyle = C.secondary;
  g.beginPath();
  g.arc(X(now[0]), Y(now[1]), 5, 0, 2 * Math.PI);
  g.fill();
}

function drawScreen(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, total: number[], part: number[], sum: number[] | null, xf: number) {
  const X = (x: number) => (0.5 + x / (2 * XV)) * W;
  const top = 1.2 * Math.max(...total, ...part, ...(sum ?? []));
  const base = H - 18;
  const Y = (v: number) => base - (v / top) * (base - 6);
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.beginPath();
  for (const v of top > 1 ? [0, 1] : [0]) {
    g.moveTo(X(-L), Y(v));
    g.lineTo(X(L), Y(v));
  }
  g.stroke();
  const line = (ys: number[], color: string, w: number, dash: number[]) => {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.setLineDash(dash);
    g.beginPath();
    ys.forEach((v, i) => g.lineTo(X(screenX(i)), Y(v)));
    g.stroke();
    g.setLineDash([]);
  };
  line(part, C.primary, 1.5, []);
  line(total, C.accent, 2, []);
  if (sum) line(sum, C.muted, 1.5, [5, 4]);
  g.fillStyle = C.fg;
  g.beginPath();
  g.arc(X(xf), Y(total[Math.round(((xf + L) / L) * 600)]!), 4.5, 0, 2 * Math.PI);
  g.fill();
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textBaseline = "top";
  g.textAlign = "center";
  for (let v = -L; v <= L; v++) g.fillText(String(v), X(v), base + 5);
  g.textBaseline = "bottom";
  g.textAlign = "left";
  if (top > 1) g.fillText("1", X(-L) + 2, Y(1) - 1);
  else g.fillText(`max ${Math.max(...total).toPrecision(2)}`, X(-L) + 2, 18);
}

/** Real part and length of the total along the screen, with a row of arrows below. */
function drawWave(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, wave: Complex[], xf: number) {
  const X = (x: number) => (0.5 + x / (2 * XV)) * W;
  const base = H - 18, row = base - 18, bottom = row - 18;
  const size = wave.map((z) => Math.hypot(...z));
  const top = 1.05 * Math.max(...size);
  const mid = bottom / 2 + 2;
  const Y = (v: number) => mid - (v / top) * (mid - 4);
  g.fillStyle = C.alpha("fg", 0.07);
  g.beginPath();
  size.forEach((v, i) => g.lineTo(X(screenX(i)), Y(v)));
  for (let i = size.length - 1; i >= 0; i--) g.lineTo(X(screenX(i)), Y(-size[i]!));
  g.fill();
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(X(-L), Y(0));
  g.lineTo(X(L), Y(0));
  g.stroke();
  g.strokeStyle = C.accent;
  g.lineWidth = 1.8;
  g.beginPath();
  wave.forEach((z, i) => g.lineTo(X(screenX(i)), Y(z[0])));
  g.stroke();
  // skip the arrows that turn by more than a quarter turn from one to the next
  const n = W < 460 ? 25 : 41, every = (wave.length - 1) / (n - 1);
  const r = Math.min(13, (W / n) * 0.48);
  for (let k = 0; k < n; k++) {
    const i = Math.round(k * every), z = wave[i]!, j = i > 0 ? i - 1 : i + 1, w = wave[j]!;
    const turning = Math.abs(Math.atan2(z[1] * w[0] - z[0] * w[1], z[0] * w[0] + z[1] * w[1])) * every;
    if (turning > Math.PI / 2) continue;
    const f = r / top, x = X(screenX(i));
    arrow(g, x - f * z[0], row + f * z[1], x + f * z[0], row - f * z[1], C.accent, 1.4);
  }
  g.fillStyle = C.fg;
  g.beginPath();
  g.arc(X(xf), Y(wave[Math.round(((xf + L) / (2 * L)) * (wave.length - 1))]![0]), 4.5, 0, 2 * Math.PI);
  g.fill();
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textBaseline = "top";
  g.textAlign = "center";
  for (let v = -L; v <= L; v++) g.fillText(String(v), X(v), base + 5);
}

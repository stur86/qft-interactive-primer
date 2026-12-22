/**
 * A line of arrows, each in its own Mexican hat. Pull one place (or all of
 * them): the stretch and the twist move as two separate waves, one massive and
 * one massless.
 */
import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  AppletLayout, View, Slider, Segmented, ControlGroup, PlayControls, Readouts,
  useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO,
} from "../kit";
import { LENGTH, N, bump, cost, masses2, omega, positions, potential, release, vacuum, waveNumber } from "./hat";

type Shape = "bump" | "wave" | "all";
interface Pull {
  x0: number;
  h: number;
  twist: number;
}

const ARROWS = 32, SPEED = 2.5;
const MAX_H = 0.4, MAX_TWIST = 1;
const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
const START: Pull = { x0: LENGTH / 2, h: 0.3, twist: 0.8 };
const SHAPES: { value: Shape; label: string }[] = [
  { value: "bump", label: "One place" },
  { value: "wave", label: "Long wave" },
  { value: "all", label: "All together" },
];

function profile(shape: Shape, x0: number): number[] {
  if (shape === "all") return new Array<number>(N).fill(1);
  if (shape === "wave") return positions.map((x) => Math.cos(waveNumber(1) * (x - x0)));
  return bump(x0);
}

export default function HatLine() {
  const C = useColors();
  const [eps, setEps] = useState(0);
  const [shape, setShape] = useState<Shape>("bump");
  const [pull, setPull] = useState<Pull>(START);
  const [playing, setPlaying] = usePlaying();
  const [held, setHeld] = useState(false);
  const [, setTick] = useState(0);
  const t = useRef(0);
  const grabbed = useRef(0);

  const v = vacuum(eps), m2 = masses2(eps);
  const run = useMemo(() => {
    const s = profile(shape, pull.x0), m = masses2(eps), w = vacuum(eps);
    const h0 = s.map((a) => a * pull.h), th0 = s.map((a) => a * pull.twist);
    return { h: release(h0, m.stretch), twist: release(th0, m.twist), costH: cost(h0, m.stretch), costTwist: w * w * cost(th0, m.twist) };
  }, [shape, pull, eps]);

  usePreset((p) => {
    const e = presetNumber(p, "eps"), h = presetNumber(p, "stretch"), a = presetNumber(p, "twist");
    if (e !== undefined) setEps(Math.max(0, Math.min(0.3, e)));
    if (p.shape === "bump" || p.shape === "wave" || p.shape === "all") setShape(p.shape);
    setPull({ x0: LENGTH / 2, h: clamp(h ?? 0, MAX_H), twist: clamp(a ?? 0, MAX_TWIST) });
    t.current = 0;
    setPlaying(true);
  });

  const h = run.h(t.current), tw = run.twist(t.current);

  // the line of arrows
  const geometry = (W: number, H: number) => ({ base: H - 34, unit: (H - 60) / 1.5, dx: W / ARROWS });
  const [lineRef, redrawLine] = useCanvas((g, W, H) => {
    const { base, unit, dx } = geometry(W, H);
    g.strokeStyle = C.line;
    g.setLineDash([4, 4]);
    g.beginPath();
    g.moveTo(0, base - v * unit);
    g.lineTo(W, base - v * unit);
    g.stroke();
    g.setLineDash([]);
    g.beginPath();
    g.moveTo(0, base);
    g.lineTo(W, base);
    g.stroke();
    const hot = Math.round((pull.x0 / LENGTH) * ARROWS) % ARROWS;
    for (let i = 0; i < ARROWS; i++) {
      const j = (i * N) / ARROWS, r = (v + h[j]!) * unit, a = tw[j]!;
      const x = (i + 0.5) * dx, X = x + r * Math.sin(a), Y = base - r * Math.cos(a);
      g.strokeStyle = g.fillStyle = i === hot ? C.secondary : C.primary;
      g.lineWidth = i === hot ? 3 : 2;
      g.beginPath();
      g.moveTo(x, base);
      g.lineTo(X, Y);
      g.stroke();
      g.beginPath();
      g.arc(X, Y, i === hot ? 6 : 3.5, 0, 2 * Math.PI);
      g.fill();
    }
    g.fillStyle = C.muted;
    g.font = MONO;
    g.textAlign = "left";
    g.fillText("position x →", 6, H - 8);
  });

  // field space, seen from above
  const [hatRef, redrawHat] = useCanvas((g, W, H) => {
    const R = 1.6, unit = H / (2 * R), cx = W / 2, cy = H / 2, cell = 4;
    const lo = potential(v, 0, eps), hi = lo + 0.45;
    const x0 = Math.max(0, cx - R * unit), x1 = Math.min(W, cx + R * unit);
    for (let x = x0; x < x1; x += cell)
      for (let y = 0; y < H; y += cell) {
        const V = potential((cy - y - cell / 2) / unit, (x + cell / 2 - cx) / unit, eps);
        g.fillStyle = C.alpha("fg", 0.45 * Math.min(1, (V - lo) / (hi - lo)));
        g.fillRect(x, y, cell, cell);
      }
    g.strokeStyle = C.muted;
    g.setLineDash([4, 4]);
    g.beginPath();
    g.arc(cx, cy, unit, 0, 2 * Math.PI);
    g.stroke();
    g.setLineDash([]);
    g.strokeStyle = C.line;
    g.beginPath();
    g.moveTo(cx, 0);
    g.lineTo(cx, H);
    g.moveTo(x0, cy);
    g.lineTo(x1, cy);
    g.stroke();
    g.strokeStyle = C.primary;
    g.lineWidth = 2;
    g.beginPath();
    for (let j = 0; j <= N; j++) {
      const i = j % N, r = (v + h[i]!) * unit;
      g.lineTo(cx + r * Math.sin(tw[i]!), cy - r * Math.cos(tw[i]!));
    }
    g.stroke();
    const j = Math.round((pull.x0 / LENGTH) * N) % N, r = (v + h[j]!) * unit;
    g.fillStyle = C.secondary;
    g.beginPath();
    g.arc(cx + r * Math.sin(tw[j]!), cy - r * Math.cos(tw[j]!), 6, 0, 2 * Math.PI);
    g.fill();
    g.fillStyle = C.fg;
    g.font = MONO;
    g.textAlign = "left";
    g.fillText("φ₁", cx + 5, 12);
    g.fillText("φ₂", x1 - 18, cy - 6);
    // colour bar
    const top = H - 26;
    for (let k = 0; k < 60; k++) {
      g.fillStyle = C.alpha("fg", (0.45 * k) / 60);
      g.fillRect(x0 + 8 + k, top, 1, 8);
    }
    g.strokeStyle = C.line;
    g.strokeRect(x0 + 8, top, 60, 8);
    g.fillStyle = C.fg;
    g.fillText("V low → high", x0 + 8, H - 6);
  });

  // stretch and twist as functions of x
  const [waveRef, redrawWave] = useCanvas((g, W, H) => {
    const mid = (H - 18) / 2, unit = (mid - 8) / 1.05;
    g.strokeStyle = C.line;
    g.beginPath();
    g.moveTo(0, mid);
    g.lineTo(W, mid);
    g.stroke();
    const curve = (f: ArrayLike<number>, scale: number, color: string) => {
      g.strokeStyle = color;
      g.lineWidth = 2;
      g.beginPath();
      for (let j = 0; j <= N; j++) g.lineTo((j / N) * W, mid - f[j % N]! * scale * unit);
      g.stroke();
    };
    curve(h, 1, C.accent);
    curve(tw, v, C.primary);
    g.fillStyle = C.muted;
    g.font = MONO;
    g.textAlign = "left";
    g.fillText("+1", 4, mid - unit + 10);
    g.fillText("−1", 4, mid + unit);
    g.textAlign = "right";
    for (const x of [0, 6, 12, 18, 24]) {
      g.textAlign = x === 0 ? "left" : x === LENGTH ? "right" : "center";
      g.fillText(x === 0 ? "x = 0" : String(x), (x / LENGTH) * W, H - 4);
    }
  });

  const redraw = () => (redrawLine(), redrawHat(), redrawWave());
  useAnimationFrame((dt) => {
    t.current += dt * SPEED;
    setTick((n) => n + 1);
    redraw();
  }, playing && !held);

  const set = (p: Pull) => {
    t.current = 0;
    setPull(p);
  };
  const drag = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), { base, unit, dx } = geometry(r.width, r.height);
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (e.type === "pointerdown") {
      e.currentTarget.setPointerCapture(e.pointerId);
      grabbed.current = Math.max(0, Math.min(ARROWS - 1, Math.floor(x / dx)));
      setHeld(true);
    } else if (!held) return;
    const px = x - (grabbed.current + 0.5) * dx, py = Math.max(1, base - y);
    set({
      x0: (grabbed.current * LENGTH) / ARROWS,
      h: clamp(Math.hypot(px, py) / unit - v, MAX_H),
      twist: clamp(Math.atan2(px, py), MAX_TWIST),
    });
  };
  const drop = () => {
    if (!held) return;
    setHeld(false);
    setPlaying(true);
  };
  const keys = (e: KeyboardEvent) => {
    const d = { ArrowLeft: [0, -0.1], ArrowRight: [0, 0.1], ArrowUp: [0.05, 0], ArrowDown: [-0.05, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    set({ ...pull, h: clamp(pull.h + d[0]!, MAX_H), twist: clamp(pull.twist + d[1]!, MAX_TWIST) });
  };

  const k = shape === "wave" ? waveNumber(1) : 0;
  const period = (m: number) => {
    const w = omega(k, m);
    return w < 1e-9 ? "never returns" : (2 * Math.PI / w).toFixed(1);
  };

  return (
    <AppletLayout
      views={
        <>
          <View
            label="The field at 32 places along a line. Drag the tip of any arrow (or use the arrow keys), then let go."
            legend={[
              { label: "arrow you pulled", color: C.secondary, dot: true },
              { label: "length at the minimum", color: C.muted, dashed: true },
            ]}
          >
            <canvas
              ref={lineRef}
              className="w-full h-48 block cursor-grab"
              style={{ touchAction: "none" }}
              tabIndex={0}
              onPointerDown={drag}
              onPointerMove={drag}
              onPointerUp={drop}
              onPointerCancel={drop}
              onKeyDown={keys}
              aria-label="Line of arrows. Left and right arrow keys twist, up and down stretch."
            />
          </View>
          <View
            label={`Stretch and twist against x, t = ${t.current.toFixed(1)}`}
            legend={[
              { label: "stretch h", color: C.accent },
              { label: "twist vθ", color: C.primary },
            ]}
          >
            <canvas ref={waveRef} className="w-full h-40 block" aria-label="Stretch and twist of the field against position" />
          </View>
          <View
            label="The same field in its hat, seen from above: one point (φ₁, φ₂) for each x"
            legend={[
              { label: "all places x", color: C.primary },
              { label: "circle |φ| = 1", color: C.muted, dashed: true },
            ]}
          >
            <canvas ref={hatRef} className="w-full h-56 block" aria-label="Field values drawn over the potential in field space" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} onRestart={() => ((t.current = 0), redraw(), setTick((n) => n + 1))} />
            <Segmented label="A pull moves" value={shape} options={SHAPES} onChange={(s) => ((t.current = 0), setShape(s))} />
            <Slider label="Tilt of the hat, ε" value={eps} onChange={(e) => ((t.current = 0), setEps(e))} min={0} max={0.3} step={0.01} format={(x) => x.toFixed(2)} />
          </ControlGroup>
          <p className="text-xs opacity-80">Each wave has ω² = k² + m². Only m differs.</p>
          <Readouts
            items={[
              { label: "Mass of the stretch wave", value: Math.sqrt(m2.stretch).toFixed(3) },
              { label: "Mass of the twist wave, √(ε/v)", value: Math.sqrt(m2.twist).toFixed(3) },
              { label: "Energy put into the stretch", value: run.costH.toFixed(3) },
              { label: "Energy put into the twist", value: run.costTwist.toFixed(3) },
              ...(shape === "bump"
                ? []
                : [
                    { label: "Period of the stretch", value: period(m2.stretch) },
                    { label: "Period of the twist", value: period(m2.twist) },
                  ]),
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Quanta scattering between the momentum modes of a small two-dimensional
 * field: mode occupation, probabilities against time, and probability against
 * the energy mismatch, with the Dyson series on top.
 */
import { useMemo, useRef, useState } from "react";
import { AppletLayout, View, Slider, Segmented, PlayControls, ControlGroup, Readouts, useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO, type Colors } from "../kit";
import { MODES, build, dyson, evolver, type Start } from "./modes";

const T = 80; // length of the run
const STEPS = 640;
const FLOOR = 1e-5; // bottom of the logarithmic axes
type Order = 0 | 1 | 2;
/** Where a state sits relative to the initial one. */
type Kind = "start" | "same" | "pair" | "number";

const pct = (p: number) => (p >= 0.1 ? `${(100 * p).toFixed(0)} %` : p >= 0.001 ? `${(100 * p).toFixed(1)} %` : p > 0 && p < 1e-5 ? "< 0.001 %" : `${(100 * p).toFixed(3)} %`);

export default function ModeCollider() {
  const C = useColors();
  const [start, setStart] = useState<Start>("two");
  const [lam, setLam] = useState(4);
  const [m, setM] = useState(0.8);
  const [order, setOrder] = useState<Order>(0);
  const [scale, setScale] = useState<"log" | "lin">("log");
  const [t, setT] = useState(12);
  const [playing, setPlaying] = usePlaying();
  usePreset((p) => {
    const l = presetNumber(p, "lam"), mm = presetNumber(p, "m"), o = presetNumber(p, "order"), tt = presetNumber(p, "t");
    if (l !== undefined) setLam(l);
    if (mm !== undefined) setM(mm);
    if (o === 0 || o === 1 || o === 2) setOrder(o);
    if (p.start === "two" || p.start === "one" || p.start === "none") setStart(p.start);
    if (p.scale === "log" || p.scale === "lin") setScale(p.scale);
    if (tt !== undefined) {
      setT(tt);
      setPlaying(false);
    }
  });
  useAnimationFrame((dt) => setT((v) => (v + 4 * dt) % T), playing);

  const sys = useMemo(() => build(m, start), [m, start]);
  const kinds = useMemo(() => {
    const count = (s: number[]) => s.reduce((a, b) => a + b, 0);
    const n0 = count(sys.states[sys.start]!), e0 = sys.energy[sys.start]!;
    return sys.states.map((s, i): Kind => (i === sys.start ? "start" : Math.abs(sys.energy[i]! - e0) < 1e-9 ? "same" : count(s) === n0 ? "pair" : "number"));
  }, [sys]);
  const evolve = useMemo(() => evolver(sys, lam), [sys, lam]);
  const run = useMemo(() => {
    const group: Record<Kind, number[]> = { start: [], same: [], pair: [], number: [] };
    const max = new Float64Array(sys.states.length);
    for (let i = 0; i <= STEPS; i++) {
      const sums: Record<Kind, number> = { start: 0, same: 0, pair: 0, number: 0 };
      evolve((i * T) / STEPS).forEach((p, k) => {
        sums[kinds[k]!] += p;
        max[k] = Math.max(max[k]!, p);
      });
      for (const k of Object.keys(sums) as Kind[]) group[k].push(sums[k]);
    }
    return { group, max };
  }, [evolve, kinds, sys]);
  // the series is drawn for the main thing that can happen from this start
  const target: Kind = kinds.includes("same") ? "same" : "number";
  const series = useMemo(() => {
    if (order === 0) return null;
    const finals = kinds.flatMap((k, i) => (k === target ? [i] : []));
    return Array.from({ length: STEPS / 2 + 1 }, (_, i) => finals.reduce((s, f) => s + dyson(sys, lam, f, order, (2 * i * T) / STEPS), 0));
  }, [sys, lam, order, kinds, target]);

  const P = evolve(t);
  const now = (k: Kind) => P.reduce((s, p, i) => s + (kinds[i] === k ? p : 0), 0);
  const occupation = MODES.map((_, q) => sys.states.reduce((s, n, i) => s + n[q]! * P[i]!, 0));

  const colour: Record<Kind, string> = { start: C.fg, same: C.primary, pair: C.secondary, number: C.accent };
  const label: Record<Kind, string> = {
    start: "the initial state",
    same: "same energy (quanta along ±y)",
    pair: "two quanta, wrong energy",
    number: `another number of quanta${start === "two" ? "" : ", wrong energy"}`,
  };
  const present = (["start", "same", "pair", "number"] as Kind[]).filter((k) => kinds.includes(k));

  const [gridRef] = useCanvas((g, W, H) => drawGrid(g, W, H, C, occupation));
  const [timeRef] = useCanvas((g, W, H) => drawTime(g, W, H, C, present, colour, run.group, series, t, scale === "log"));
  const [energyRef] = useCanvas((g, W, H) => drawEnergy(g, W, H, C, sys.energy, sys.energy[sys.start]!, kinds, colour, P, run.max));
  const scrub = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.type === "pointermove" && e.buttons === 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    setPlaying(false);
    setT(Math.min(T, Math.max(0, ((e.clientX - r.left - LEFT) / (r.width - LEFT - RIGHT)) * T)));
  };

  return (
    <AppletLayout
      views={
        <>
          <View label="The nine momentum modes of the 3 × 3 lattice (momenta, not positions). Area of a disc: the average number of quanta in that mode now.">
            <canvas ref={gridRef} className="w-full h-60 block" aria-label="Average occupation of each momentum mode" />
          </View>
          <View
            label="Probability of finding the field in each kind of state, against time. Click or drag to choose the time."
            legend={[
              ...present.map((k) => ({ label: label[k], color: colour[k] })),
              ...(series ? [{ label: `Dyson series to order λ${order === 2 ? "²" : ""} for ${target === "same" ? "±y" : "other numbers"}`, color: C.error, dashed: true }] : []),
            ]}
          >
            <canvas ref={timeRef} className="w-full h-60 block cursor-crosshair" style={{ touchAction: "pan-y" }} onPointerDown={scrub} onPointerMove={scrub} aria-label="Probabilities against time" />
          </View>
          <View label="Each state: its energy minus the initial energy (across), and its probability (up, log scale). Solid dot: now. Ring: the most it reaches in this run.">
            <canvas ref={energyRef} className="w-full h-48 block" aria-label="Probability of each state against its energy mismatch" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented
              label="Start with"
              value={start}
              onChange={setStart}
              options={[
                { value: "two" as const, label: "Two, head-on" },
                { value: "one" as const, label: "One, at rest" },
                { value: "none" as const, label: "Nothing" },
              ]}
            />
            <Slider label="Interaction λ" value={lam} onChange={setLam} min={0} max={6} step={0.25} format={(v) => v.toFixed(2)} />
            <Slider label="Mass m" value={m} onChange={setM} min={0.6} max={2} step={0.05} format={(v) => v.toFixed(2)} />
            <Segmented label="Overlay the Dyson series" value={order} onChange={setOrder} options={[{ value: 0 as Order, label: "Off" }, { value: 1 as Order, label: "Order λ" }, { value: 2 as Order, label: "Order λ²" }]} />
            <Segmented label="Probability axis" value={scale} onChange={setScale} options={[{ value: "log" as const, label: "Logarithmic" }, { value: "lin" as const, label: "Linear" }]} />
            <Slider label="Time t" value={t} onChange={(v) => { setPlaying(false); setT(v); }} min={0} max={T} step={0.1} format={(v) => v.toFixed(1)} />
            <PlayControls playing={playing} onToggle={() => setPlaying((v) => !v)} onRestart={() => setT(0)} />
          </ControlGroup>
          <Readouts
            items={[
              ...present.map((k) => ({ label: `Now: ${label[k]}`, value: pct(now(k)) })),
              { label: "Average number of quanta", value: occupation.reduce((a, b) => a + b, 0).toFixed(3) },
              { label: "States in the calculation", value: `${sys.states.length} (up to ${start === "one" ? 3 : 4} quanta, total momentum 0)` },
            ]}
          />
        </>
      }
    />
  );
}

const LEFT = 44, RIGHT = 12;

function drawGrid(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, n: number[]) {
  const cx = W / 2, cy = H / 2, s = Math.min(H * 0.29, W * 0.28);
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.beginPath();
  for (const d of [-1, 0, 1]) {
    g.moveTo(cx - 1.4 * s, cy + d * s);
    g.lineTo(cx + 1.4 * s, cy + d * s);
    g.moveTo(cx + d * s, cy - 1.45 * s);
    g.lineTo(cx + d * s, cy + 1.45 * s);
  }
  g.stroke();
  g.font = MONO;
  g.textBaseline = "middle";
  MODES.forEach(([x, y], i) => {
    const X = cx + x * s, Y = cy - y * s;
    g.fillStyle = C.bg;
    g.strokeStyle = C.muted;
    g.beginPath();
    g.arc(X, Y, 4, 0, 2 * Math.PI);
    g.fill();
    g.stroke();
    g.fillStyle = C.primary;
    g.beginPath();
    g.arc(X, Y, 0.36 * s * Math.sqrt(n[i]!), 0, 2 * Math.PI);
    g.fill();
    g.fillStyle = C.muted;
    g.textAlign = "left";
    g.fillText(n[i]! < 0.0005 ? "0" : n[i]!.toFixed(n[i]! < 0.1 ? 3 : 2), X + 5, Y + 0.36 * s + 9);
  });
  g.textAlign = "left";
  g.fillText("pₓ →", cx + 1.45 * s, cy);
  const top = cy - 1.45 * s;
  g.fillText("p  ↑", cx + 6, top);
  g.font = MONO.replace("11px", "8px");
  g.fillText("y", cx + 13, top + 4);
}

function logY(p: number, top: number, base: number) {
  return base - (1 - Math.log10(Math.max(FLOOR, p)) / Math.log10(FLOOR)) * (base - top);
}

function logAxis(g: CanvasRenderingContext2D, W: number, C: Colors, top: number, base: number) {
  g.font = MONO;
  g.textAlign = "right";
  g.textBaseline = "middle";
  for (let e = 0; e >= -5; e--) {
    const y = logY(10 ** e, top, base);
    g.strokeStyle = C.line;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(LEFT, y);
    g.lineTo(W - RIGHT, y);
    g.stroke();
    g.fillStyle = C.muted;
    g.fillText(e === 0 ? "1" : `10⁻${"⁰¹²³⁴⁵"[-e]}`, LEFT - 5, y);
  }
}

function drawTime(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, kinds: Kind[], colour: Record<Kind, string>, group: Record<Kind, number[]>, series: number[] | null, t: number, log: boolean) {
  const top = 12, base = H - 20;
  const X = (time: number) => LEFT + (time / T) * (W - LEFT - RIGHT);
  const Y = (p: number) => (log ? logY(p, top, base) : base - (p / 1.05) * (base - top));
  if (log) logAxis(g, W, C, top, base);
  else {
    g.font = MONO;
    g.textAlign = "right";
    g.textBaseline = "middle";
    for (const p of [0, 0.5, 1]) {
      g.strokeStyle = C.line;
      g.beginPath();
      g.moveTo(LEFT, Y(p));
      g.lineTo(W - RIGHT, Y(p));
      g.stroke();
      g.fillStyle = C.muted;
      g.fillText(String(p), LEFT - 5, Y(p));
    }
  }
  g.save();
  g.beginPath();
  g.rect(LEFT, 0, W - LEFT - RIGHT, base + 1);
  g.clip();
  const line = (ys: number[], color: string, w: number, dash: number[] = []) => {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.setLineDash(dash);
    g.beginPath();
    ys.forEach((p, i) => g.lineTo(X((i * T) / (ys.length - 1)), Y(p)));
    g.stroke();
    g.setLineDash([]);
  };
  for (const k of [...kinds].reverse()) line(group[k], colour[k], k === "same" || k === "start" ? 2.2 : 1.4);
  if (series) line(series, C.error, 2, [6, 4]);
  g.restore();
  g.strokeStyle = C.muted;
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(X(t), top);
  g.lineTo(X(t), base);
  g.stroke();
  g.fillStyle = C.muted;
  g.font = MONO;
  g.textBaseline = "bottom";
  g.textAlign = "center";
  for (let v = 0; v <= T; v += 20) g.fillText(v === 0 ? "t = 0" : String(v), X(v) - (v === T ? 6 : 0), H - 2);
}

function drawEnergy(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, energy: number[], e0: number, kinds: Kind[], colour: Record<Kind, string>, P: Float64Array, max: Float64Array) {
  const top = 14, base = H - 20;
  const lo = Math.min(-0.6, Math.min(...energy) - e0 - 0.4), hi = Math.max(...energy) - e0 + 0.4;
  const X = (e: number) => LEFT + ((e - lo) / (hi - lo)) * (W - LEFT - RIGHT);
  logAxis(g, W, C, top, base);
  g.strokeStyle = C.muted;
  g.setLineDash([4, 4]);
  g.beginPath();
  g.moveTo(X(0), top);
  g.lineTo(X(0), base);
  g.stroke();
  g.setLineDash([]);
  energy.forEach((e, i) => {
    if (max[i]! < FLOOR) return;
    const x = X(e - e0), c = colour[kinds[i]!];
    g.strokeStyle = c;
    g.lineWidth = 1.2;
    g.beginPath();
    g.arc(x, logY(max[i]!, top, base), 4.5, 0, 2 * Math.PI);
    g.stroke();
    if (P[i]! < FLOOR) return;
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, logY(P[i]!, top, base), 3.2, 0, 2 * Math.PI);
    g.fill();
  });
  g.fillStyle = C.muted;
  g.font = MONO;
  g.textBaseline = "bottom";
  g.textAlign = "center";
  for (let v = Math.ceil(lo / 2) * 2; v <= hi; v += 2) g.fillText(v === 0 ? "ΔE = 0" : String(v), X(v), H - 2);
}

/**
 * Chain of N masses with fixed ends: a kick or pluck at one mass, evolved
 * exactly as a sum of normal modes (computed numerically, see chainModel.ts). Tap a mode bar or a dispersion dot to
 * isolate one mode. The space–time map (masses across, time up) is computed
 * for the whole window up front; Play moves a "now" line through it.
 */
import { useMemo, useRef, useState } from "react";
import { buildChain, displacement, type ChainModel as Model } from "./chainModel";
import { AppletLayout, View, Slider, Segmented, PlayControls, ControlGroup, Readouts, useAnimationFrame, useCanvas, useColors, usePlaying, MONO, type Colors, usePreset, presetNumber } from "../kit";

const ROWS = 240;
/** Margins of the space–time map (the bottom one holds the labels and colour bar). */
const ST = { L: 8, R: 8, T: 4, B: 22 };

export default function Chain() {
  const C = useColors();
  const [N, setN] = useState(24);
  const [j0, setJ0] = useState(12);
  const [mu, setMu] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [kick, setKick] = useState(true);
  const [iso, setIso] = useState<number | null>(null);
  const [playing, setPlaying] = usePlaying();
  const [epoch, setEpoch] = useState(0); // bump to restart
  usePreset((p) => {
    const pN = presetNumber(p, "N"), pj = presetNumber(p, "j0"), pm = presetNumber(p, "mu"), pmode = presetNumber(p, "mode");
    if (pN !== undefined) setN(pN);
    if (pj !== undefined) setJ0(pj);
    if (pm !== undefined) setMu(pm);
    if (p.init === "kick" || p.init === "pluck") setKick(p.init === "kick");
    setIso(pmode !== undefined && pmode >= 1 ? pmode - 1 : null); // preset counts modes from 1
    setEpoch((e) => e + 1);
  });
  const [tShown, setTShown] = useState(0);

  const model = useMemo(() => buildChain(N, mu, Math.min(j0, N), kick, iso), [N, mu, j0, kick, iso, epoch]);
  // The whole history window, one row per time step (exact mode sum).
  const history = useMemo(() => {
    const dt = (2.2 * (N + 1)) / ROWS;
    return { dt, tEnd: dt * (ROWS - 1), rows: Array.from({ length: ROWS }, (_, r) => displacement(model, r * dt)) };
  }, [model, N]);
  const sim = useRef({ t: 0 });
  const last = useRef<Model | null>(null);
  if (last.current !== model) {
    last.current = model;
    sim.current = { t: 0 };
  }

  const [chainRef, redrawChain] = useCanvas((g, W, H) => drawChain(g, W, H, model, displacement(model, sim.current.t), C, j0));
  const [stRef, redrawST] = useCanvas((g, W, H) => drawSpaceTime(g, W, H, model, history, sim.current.t, C));
  const [modesRef] = useCanvas((g, W, H) => drawModes(g, W, H, model, C));
  const [dispRef] = useCanvas((g, W, H) => drawDispersion(g, W, H, model, mu, C));

  useAnimationFrame((dt) => {
    const s = sim.current;
    if (playing) {
      s.t += dt * speed * 6;
      if (s.t > history.tEnd) s.t = 0;
    }
    redrawChain();
    redrawST();
    if (Math.abs(s.t - tShown) > 0.09) setTShown(s.t);
  });

  const onHistory = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.type === "pointermove" && !e.buttons) return;
    const r = e.currentTarget.getBoundingClientRect();
    const f = 1 - (e.clientY - r.top - ST.T) / (r.height - ST.T - ST.B);
    sim.current.t = Math.max(0, Math.min(1, f)) * history.tEnd;
  };
  const pick = (n: number) => setIso((cur) => (cur === n ? null : n));
  const onModesClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const n = Math.floor((e.clientX - r.left - 8) / ((r.width - 16) / N));
    if (n >= 0 && n < N) pick(n);
  };
  const onDispClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const q = ((e.clientX - r.left - 28) / (r.width - 38)) * Math.PI;
    const n = Math.round((q * (N + 1)) / Math.PI) - 1;
    if (n >= 0 && n < N) pick(n);
  };

  const showing =
    iso === null
      ? `${kick ? "kick" : "pluck"} at j₀ = ${Math.min(j0, N)}, all ${N} modes`
      : `mode n = ${iso + 1} alone, ω = ${model.om[iso]!.toFixed(3)}`;

  return (
    <AppletLayout
      views={
        <>
          <View label="The chain (displacement drawn vertically)">
            <canvas ref={chainRef} className="w-full h-36 block" />
          </View>
          <View label="Space–time map: mass j across, time upwards. The line is now; click or drag to move it.">
            <canvas ref={stRef} className="w-full h-60 block cursor-row-resize touch-none" onPointerDown={onHistory} onPointerMove={onHistory} aria-label="Space–time map of the chain; click to set the time" />
          </View>
          <div className="grid sm:grid-cols-2 gap-3">
            <View label="Mode content (tap a bar)">
              <canvas ref={modesRef} className="w-full h-36 block cursor-pointer" onClick={onModesClick} />
            </View>
            <View label="Dispersion ω(q) · dashed: √(μ² + q²) (tap a dot)">
              <canvas ref={dispRef} className="w-full h-36 block cursor-pointer" onClick={onDispClick} />
            </View>
          </div>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="Masses N" value={N} onChange={(v) => (setN(v), setJ0((j) => Math.min(j, v)), setIso(null))} min={4} max={80} step={1} />
            <Slider label="Kicked mass j₀" value={Math.min(j0, N)} onChange={(v) => (setJ0(v), setIso(null))} min={1} max={N} step={1} />
            <Slider label="Spring to ground μ" value={mu} onChange={setMu} min={0} max={2} step={0.05} format={(v) => v.toFixed(2)} />
            <Slider label="Playback speed" value={speed} onChange={setSpeed} min={0.25} max={3} step={0.25} format={(v) => `${v}×`} />
            <Segmented
              label="Initial condition"
              value={kick ? "kick" : "pluck"}
              onChange={(v) => (setKick(v === "kick"), setIso(null))}
              options={[
                { value: "kick", label: "Kick (velocity)" },
                { value: "pluck", label: "Pluck (position)" },
              ]}
            />
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} onRestart={() => (sim.current.t = 0)}>
              {iso !== null && (
                <button className="btn btn-sm btn-ghost" onClick={() => setIso(null)}>
                  Back to the kick
                </button>
              )}
            </PlayControls>
          </ControlGroup>
          <Readouts
            items={[
              { label: "Showing", value: showing },
              { label: "Time", value: `t = ${tShown.toFixed(1)}` },
            ]}
          />
        </>
      }
    />
  );
}

// ------------------------------------------------------------------ drawing

function drawChain(g: CanvasRenderingContext2D, W: number, H: number, m: Model, x: Float64Array, C: Colors, j0: number) {
  const N = m.N;
  const pad = 16;
  const y0 = H / 2;
  const A = H * 0.38;
  const px = (j: number) => pad + ((W - 2 * pad) * j) / (N + 1);
  g.fillStyle = C.muted;
  g.fillRect(pad - 4, y0 - 16, 3, 32);
  g.fillRect(W - pad + 1, y0 - 16, 3, 32);
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.setLineDash([3, 4]);
  g.beginPath();
  g.moveTo(pad, y0);
  g.lineTo(W - pad, y0);
  g.stroke();
  g.setLineDash([]);
  const ys = [y0];
  for (let j = 0; j < N; j++) ys.push(y0 - (A * x[j]!) / m.scale);
  ys.push(y0);
  g.strokeStyle = C.muted;
  g.lineWidth = 1.3;
  g.beginPath();
  g.moveTo(px(0), ys[0]!);
  for (let j = 1; j <= N + 1; j++) g.lineTo(px(j), ys[j]!);
  g.stroke();
  const r = Math.max(2.5, Math.min(7, ((W - 2 * pad) / (N + 1)) * 0.3));
  for (let j = 1; j <= N; j++) {
    g.beginPath();
    g.arc(px(j), ys[j]!, r, 0, 2 * Math.PI);
    g.fillStyle = m.iso === null && j === Math.min(j0, N) ? C.secondary : C.primary;
    g.fill();
  }
}

const off = typeof document !== "undefined" ? document.createElement("canvas") : null;

/** Diverging heat-map colour: blue down, orange up. */
function heat(v: number, C: Colors): [number, number, number] {
  const p = C.rgb.bg;
  v = Math.max(-1, Math.min(1, v));
  const a = Math.abs(v) ** 0.7, tg = v >= 0 ? C.rgb.secondary : C.rgb.primary;
  return [p[0] + (tg[0] - p[0]) * a, p[1] + (tg[1] - p[1]) * a, p[2] + (tg[2] - p[2]) * a];
}

function drawSpaceTime(
  g: CanvasRenderingContext2D, W: number, H: number, m: Model,
  hist: { dt: number; tEnd: number; rows: Float64Array[] }, t: number, C: Colors,
) {
  const N = m.N;
  const { L, R, T, B } = ST, w = W - L - R, h = H - T - B;
  off!.width = N;
  off!.height = ROWS;
  const octx = off!.getContext("2d")!;
  const img = octx.createImageData(N, ROWS);
  for (let r = 0; r < ROWS; r++) {
    const row = hist.rows[ROWS - 1 - r]!; // top row is the latest time
    for (let j = 0; j < N; j++) {
      const k = 4 * (r * N + j);
      const [cr, cg, cb] = heat(row[j]! / m.scale, C);
      img.data[k] = cr; img.data[k + 1] = cg; img.data[k + 2] = cb; img.data[k + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  g.imageSmoothingEnabled = false;
  g.drawImage(off!, L, T, w, h);
  const yNow = T + h - (h * (t / hist.dt + 0.5)) / ROWS;
  g.fillStyle = C.alpha("bg", 0.55);
  g.fillRect(L, T, w, yNow - T);
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.strokeRect(L + 0.5, T + 0.5, w - 1, h - 1);
  g.strokeStyle = C.fg;
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(L, yNow);
  g.lineTo(L + w, yNow);
  g.stroke();
  const yb = H - 6;
  g.fillStyle = C.muted;
  g.font = MONO;
  g.textAlign = "left";
  g.fillText("j = 1", L, yb);
  g.textAlign = "right";
  g.fillText(`t: 0 → ${hist.tEnd.toFixed(0)} (up) · j = ${N}`, L + w, yb);
  const bw = Math.min(110, w * 0.22), bx = L + w * 0.36 - bw / 2;
  for (let i = 0; i < bw; i++) {
    const [cr, cg, cb] = heat(-1 + (2 * (i + 0.5)) / bw, C);
    g.fillStyle = `rgb(${cr},${cg},${cb})`;
    g.fillRect(bx + i, yb - 8, 1, 8);
  }
  g.strokeStyle = C.line;
  g.strokeRect(bx + 0.5, yb - 7.5, bw - 1, 8);
  g.fillStyle = C.muted;
  g.textAlign = "right";
  g.fillText("down", bx - 4, yb);
  g.textAlign = "left";
  g.fillText("up", bx + bw + 4, yb);
}

function drawModes(g: CanvasRenderingContext2D, W: number, H: number, m: Model, C: Colors) {
  const N = m.N;
  const L = 8, R = 8, T = 8, B = 18;
  const w = W - L - R, h = H - T - B;
  let mx = 1e-12;
  for (const a of m.amp) mx = Math.max(mx, Math.abs(a));
  const bw = w / N;
  for (let n = 0; n < N; n++) {
    const bh = (Math.abs(m.amp[n]!) / mx) * h;
    g.fillStyle = m.iso === null ? C.primary : n === m.iso ? C.secondary : C.line;
    g.fillRect(L + n * bw + bw * 0.15, T + h - bh, Math.max(1, bw * 0.7), bh);
  }
  g.strokeStyle = C.line;
  g.beginPath();
  g.moveTo(L, T + h + 0.5);
  g.lineTo(L + w, T + h + 0.5);
  g.stroke();
  g.fillStyle = C.muted;
  g.font = MONO;
  g.textAlign = "left";
  g.fillText("n=1", L, H - 4);
  g.textAlign = "right";
  g.fillText(`n=${N}`, L + w, H - 4);
  g.textAlign = "center";
  g.fillText(m.kick ? "|uₙ(j₀)|/ωₙ" : "|uₙ(j₀)|", L + w / 2, H - 4);
}

function drawDispersion(g: CanvasRenderingContext2D, W: number, H: number, m: Model, mu: number, C: Colors) {
  const N = m.N;
  const L = 28, R = 10, T = 8, B = 18;
  const w = W - L - R, h = H - T - B;
  const ymax = Math.sqrt(mu * mu + 4) * 1.08;
  const X = (q: number) => L + (w * q) / Math.PI;
  const Y = (o: number) => T + h - (h * o) / ymax;
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(L, T);
  g.lineTo(L, T + h);
  g.lineTo(L + w, T + h);
  g.stroke();
  g.save();
  g.beginPath();
  g.rect(L, T, w, h);
  g.clip();
  g.setLineDash([4, 4]);
  g.strokeStyle = C.muted;
  g.beginPath();
  for (let i = 0; i <= 100; i++) {
    const q = (Math.PI * i) / 100;
    const o = Math.sqrt(mu * mu + q * q);
    i ? g.lineTo(X(q), Y(o)) : g.moveTo(X(q), Y(o));
  }
  g.stroke();
  g.setLineDash([]);
  g.strokeStyle = C.alpha("primary", 0.4);
  g.beginPath();
  for (let i = 0; i <= 100; i++) {
    const q = (Math.PI * i) / 100;
    const o = Math.sqrt(mu * mu + 4 * Math.sin(q / 2) ** 2);
    i ? g.lineTo(X(q), Y(o)) : g.moveTo(X(q), Y(o));
  }
  g.stroke();
  g.restore();
  const r = N > 50 ? 2 : 3;
  for (let n = 0; n < N; n++) {
    const q = ((n + 1) * Math.PI) / (N + 1);
    g.beginPath();
    g.arc(X(q), Y(m.om[n]!), n === m.iso ? r + 2.5 : r, 0, 2 * Math.PI);
    g.fillStyle = m.iso === null ? C.primary : n === m.iso ? C.secondary : C.line;
    g.fill();
  }
  g.fillStyle = C.muted;
  g.font = MONO;
  g.textAlign = "center";
  g.fillText("0", X(0) + 4, H - 4);
  g.fillText("q = π/2", X(Math.PI / 2), H - 4);
  g.fillText("π", X(Math.PI) - 4, H - 4);
  g.textAlign = "right";
  g.fillText("0", L - 5, T + h);
  g.fillText("2", L - 5, Y(2) + 4);
  if (mu > 0.15) {
    g.fillText("μ", L - 5, Y(mu) + 4);
    g.strokeStyle = C.line;
    g.setLineDash([2, 3]);
    g.beginPath();
    g.moveTo(L, Y(mu));
    g.lineTo(L + w, Y(mu));
    g.stroke();
    g.setLineDash([]);
  }
  g.textAlign = "left";
  g.fillText("ω", L + 4, T + 10);
}

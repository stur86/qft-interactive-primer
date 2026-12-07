/**
 * Klein–Gordon field on a ring, evolved exactly: wave packets and pulses,
 * space–time history, lattice dispersion with phase/group slopes, E and P.
 * The whole history window is computed up front (the evolution is exact), and
 * Play moves a "now" line through it; click the history to jump in time.
 */
import { useEffect, useRef, useState } from "react";
import { AppletLayout, View, Slider, Segmented, PlayControls, ControlGroup, Readouts, useAnimationFrame, useCanvas, useColors, usePlaying, MONO, type Colors, usePreset, presetNumber } from "../kit";
import { kgBuild, kgCompute, latticeOmega, type KGState } from "./kg";

const LDOM = 120;
const ROWS = 200;

interface Params {
  mode: "packet" | "pulse";
  show: "field" | "energy";
  m: number;
  k0: number;
  sig: number;
  a: number;
}

interface Sim {
  S: KGState;
  t: number;
  ed0: number;
  rowsF: Float32Array[];
  rowsE: Float32Array[];
  dtRow: number;
  /** Last time in the window; Play loops back to 0 after it. */
  tEnd: number;
  cols: number;
  track: { x0: number; xu: number } | null;
}

const wrap = (x: number) => ((x % LDOM) + LDOM) % LDOM;

function preds(p: Params, S: KGState) {
  const a = S.a, k = p.k0, m = p.m, w = latticeOmega(m, a, k);
  const vg = Math.abs(k) < 1e-12 ? 0 : Math.sin(k * a) / (a * w);
  const vp = Math.abs(k) < 1e-12 ? Infinity : w / k;
  const vgc = k / Math.sqrt(k * k + m * m || 1e-30);
  return { w, vg, vp, vgc };
}

function peakX(S: KGState) {
  let bj = 0, bv = -1;
  for (let j = 0; j < S.N; j++) {
    const v = S.phi[j]! ** 2 + S.phiI[j]! ** 2;
    if (v > bv) { bv = v; bj = j; }
  }
  return bj * S.a;
}

function pushRow(sim: Sim, t: number) {
  const { S, cols } = sim;
  const rf = new Float32Array(cols), re = new Float32Array(cols);
  for (let c = 0; c < cols; c++) {
    const j = Math.floor(((c + 0.5) * S.N) / cols);
    rf[c] = S.phi[j]!;
    re[c] = S.ed[j]! / sim.ed0;
  }
  sim.rowsF.push(rf); sim.rowsE.push(re);
}

function setup(p: Params, aspect: number): Sim {
  const S = kgBuild({ mode: p.mode, m: p.m, k0: p.k0, sig: p.sig, a: p.a, Ldom: LDOM });
  kgCompute(S, 0);
  let mx = 1e-12;
  for (let j = 0; j < S.N; j++) mx = Math.max(mx, S.ed[j]!);
  // Scale time so that light rays are at 45° in the history plot.
  const Tw = LDOM * aspect;
  const sim: Sim = {
    S, t: 0, ed0: mx, rowsF: [], rowsE: [], dtRow: Tw / ROWS, tEnd: (Tw * (ROWS - 1)) / ROWS, cols: Math.min(S.N, 400),
    track: p.mode === "packet" ? { x0: peakX(S), xu: peakX(S) } : null,
  };
  for (let r = 0; r < ROWS; r++) {
    kgCompute(S, r * sim.dtRow);
    pushRow(sim, r * sim.dtRow);
  }
  kgCompute(S, 0);
  return sim;
}

/** Jump to time t, restarting the envelope tracker from t = 0 when going back. */
function seek(sim: Sim, t: number) {
  if (sim.track) {
    let from = sim.t;
    if (t < sim.t) {
      sim.track.xu = sim.track.x0;
      from = 0;
    }
    // walk in steps shorter than the packet width so the tracker follows it
    for (let tt = from + 1; tt < t; tt += 1) advance(sim, tt);
  }
  sim.t = t;
  advance(sim, t);
}

function advance(sim: Sim, t: number) {
  kgCompute(sim.S, t);
  if (sim.track) {
    let d = peakX(sim.S) - wrap(sim.track.xu);
    if (d > LDOM / 2) d -= LDOM;
    if (d < -LDOM / 2) d += LDOM;
    sim.track.xu += d;
  }
}

export default function LatticeKG() {
  const C = useColors();
  const [p, setP] = useState<Params>({ mode: "packet", show: "field", m: 1, k0: 1.5, sig: 6, a: 0.25 });
  const sigMemo = useRef({ packet: 6, pulse: 1 });
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = usePlaying();
  const [epoch, setEpoch] = useState(0);
  const [, force] = useState(0);
  const sim = useRef<Sim | null>(null);
  const aspect = useRef(0.5);

  const set = (patch: Partial<Params>) => setP((old) => ({ ...old, ...patch }));
  usePreset((q) => {
    const patch: Partial<Params> = {};
    if (q.mode === "packet" || q.mode === "pulse") patch.mode = q.mode;
    if (q.show === "field" || q.show === "energy") patch.show = q.show;
    for (const k of ["m", "k0", "sig", "a"] as const) {
      const v = presetNumber(q, k);
      if (v !== undefined) patch[k] = v;
    }
    set(patch);
    setEpoch((e) => e + 1);
  });
  const setMode = (mode: Params["mode"]) => {
    sigMemo.current[p.mode] = p.sig;
    set({ mode, sig: sigMemo.current[mode] });
  };

  useEffect(() => {
    sim.current = setup(p, aspect.current);
    force((x) => x + 1);
  }, [p.mode, p.m, p.k0, p.sig, p.a, epoch]);
  if (!sim.current) sim.current = setup(p, aspect.current);

  const [fieldRef, redrawField] = useCanvas((g, W, H) => sim.current && drawField(g, W, H, sim.current, p, C));
  const [stRef, redrawST] = useCanvas((g, W, H) => {
    const ratio = (H - 22) / Math.max(1, W - 16);
    if (Math.abs(ratio - aspect.current) > 0.01) {
      aspect.current = ratio;
      sim.current = setup(p, ratio);
    }
    if (sim.current) drawSpaceTime(g, W, H, sim.current, p, C);
  });
  const [dispRef] = useCanvas((g, W, H) => sim.current && drawDispersion(g, W, H, sim.current.S, p, C));

  const frame = useRef(0);
  useAnimationFrame((dt) => {
    const s = sim.current;
    if (!s || !playing) return;
    const t = s.t + dt * speed * 5;
    if (t > s.tEnd) seek(s, 0);
    else { s.t = t; advance(s, t); }
    redrawField();
    redrawST();
    if (++frame.current % 6 === 0) force((x) => x + 1); // refresh readouts ~10×/s
  }, playing);

  const s = sim.current!;
  const pr = preds(p, s.S);
  const onHistory = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.type === "pointermove" && !e.buttons) return;
    const r = e.currentTarget.getBoundingClientRect();
    const f = 1 - (e.clientY - r.top - ST.T) / (r.height - ST.T - ST.B);
    seek(s, Math.max(0, Math.min(1, f)) * s.tEnd);
    redrawField();
    redrawST();
    force((x) => x + 1);
  };
  const packet = p.mode === "packet";

  return (
    <AppletLayout
      views={
        <>
          <View
            label={`The field now (t = ${s.t.toFixed(1)})`}
            legend={
              packet
                ? [
                    { label: "field φ", color: C.primary },
                    { label: "envelope |Φ|", color: C.muted, dashed: true },
                    { label: "▲ predicted centre x₀ + v_g t", color: C.secondary },
                    { label: "● one crest, moving at v_p", color: C.primary },
                  ]
                : [
                    { label: "field φ", color: C.primary },
                    { label: "light cone x₀ ± t", color: C.secondary, dashed: true },
                  ]
            }
          >
            <canvas ref={fieldRef} className="w-full h-40 block" />
          </View>
          <View label={`History: x across, t upwards (45° = speed of light) · ${p.show === "energy" ? "energy density" : "field φ"}. The line is now; click or drag to move it.`}>
            <canvas ref={stRef} className="w-full h-60 block cursor-row-resize touch-none" onPointerDown={onHistory} onPointerMove={onHistory} aria-label="Space–time history of the field; click to set the time" />
          </View>
          <View label="Lattice ω(k) (solid) · continuum (dashed) · light line ω = k (dotted)">
            <canvas ref={dispRef} className="w-full h-40 block" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented label="Initial condition" value={p.mode} onChange={setMode} options={[{ value: "packet", label: "Wave packet" }, { value: "pulse", label: "Pulse at rest" }]} />
            <Segmented label="Show" value={p.show} onChange={(show) => set({ show })} options={[{ value: "field", label: "Field φ" }, { value: "energy", label: "Energy density" }]} />
            <Slider label="Mass m" value={p.m} onChange={(m) => set({ m })} min={0} max={2} step={0.05} format={(v) => v.toFixed(2)} />
            {packet && <Slider label="Central wavenumber k₀" value={p.k0} onChange={(k0) => set({ k0 })} min={0} max={3} step={0.05} format={(v) => v.toFixed(2)} />}
            {packet ? (
              <Slider label="Width σ" value={p.sig} onChange={(sig) => set({ sig })} min={2} max={15} step={0.5} format={(v) => v.toFixed(1)} />
            ) : (
              <Slider label="Width σ" value={p.sig} onChange={(sig) => set({ sig })} min={0.5} max={4} step={0.1} format={(v) => v.toFixed(1)} />
            )}
            <Slider label="Lattice spacing a" value={p.a} onChange={(a) => set({ a })} min={0.1} max={1} step={0.05} format={(v) => v.toFixed(2)} />
            <Slider label="Playback speed" value={speed} onChange={setSpeed} min={0.25} max={3} step={0.25} format={(v) => `${v}×`} />
            <PlayControls playing={playing} onToggle={() => setPlaying((x) => !x)} onRestart={() => (seek(s, 0), redrawField(), redrawST(), force((x) => x + 1))} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "ω(k₀)", value: packet ? pr.w.toFixed(3) : "—" },
              { label: "Phase velocity ω/k", value: packet ? (pr.vp === Infinity ? "∞" : pr.vp.toFixed(3)) : "—" },
              { label: "Group velocity (continuum)", value: packet ? `${pr.vg.toFixed(3)} (${pr.vgc.toFixed(3)})` : "—" },
              { label: "Measured envelope speed", value: packet && s.track ? (s.t > 4 ? ((s.track.xu - s.track.x0) / s.t).toFixed(3) : "measuring…") : "—" },
              { label: "Total energy E", value: s.S.E.toFixed(5) },
              { label: "Momentum P, and P/E", value: `${s.S.P.toFixed(5)} · ${(s.S.P / s.S.E).toFixed(3)}` },
            ]}
          />
        </>
      }
    />
  );
}

// ------------------------------------------------------------------ drawing

function drawField(g: CanvasRenderingContext2D, W: number, H: number, sim: Sim, p: Params, C: Colors) {
  const { S, t } = sim;
  const L = 8, R = 8, T = 8, B = 16, w = W - L - R, h = H - T - B, N = S.N, a = S.a;
  const X = (x: number) => L + (w * x) / LDOM;
  const Y = (v: number) => T + h / 2 - (v * h) / 2 / 1.15;
  g.strokeStyle = C.line; g.lineWidth = 1;
  g.beginPath(); g.moveTo(L, Y(0)); g.lineTo(L + w, Y(0)); g.stroke();
  if (p.show === "energy") {
    const base = T + h;
    const Ys = (v: number) => base - Math.min(1.2, v) * h * 0.8;
    g.beginPath(); g.moveTo(X(0), base);
    for (let j = 0; j < N; j++) g.lineTo(X(j * a), Ys(S.ed[j]! / sim.ed0));
    g.lineTo(X(LDOM), base); g.closePath();
    g.fillStyle = C.alpha("secondary", 0.35); g.fill();
  }
  if (p.mode === "packet") {
    g.setLineDash([4, 3]); g.strokeStyle = C.muted; g.lineWidth = 1;
    for (const sg of [1, -1]) {
      g.beginPath();
      for (let j = 0; j < N; j++) {
        const y = Y(sg * Math.hypot(S.phi[j]!, S.phiI[j]!));
        j ? g.lineTo(X(j * a), y) : g.moveTo(X(j * a), y);
      }
      g.stroke();
    }
    g.setLineDash([]);
  }
  g.strokeStyle = p.show === "energy" ? C.alpha("primary", 0.5) : C.primary; g.lineWidth = 1.5;
  g.beginPath();
  for (let j = 0; j < N; j++) {
    const y = Y(S.phi[j]!);
    j ? g.lineTo(X(j * a), y) : g.moveTo(X(j * a), y);
  }
  g.stroke();
  if (N <= 160) {
    g.fillStyle = C.primary;
    for (let j = 0; j < N; j++) { g.beginPath(); g.arc(X(j * a), Y(S.phi[j]!), 2, 0, 2 * Math.PI); g.fill(); }
  }
  if (p.mode === "packet") {
    const P = preds(p, S);
    const xe = wrap(S.x0 + P.vg * t);
    g.fillStyle = C.secondary;
    const bx = X(xe), by = T + h + 2;
    g.beginPath(); g.moveTo(bx, by - 9); g.lineTo(bx - 6, by + 1); g.lineTo(bx + 6, by + 1); g.closePath(); g.fill();
    if (P.vp !== Infinity && p.k0 > 0.05) {
      const lam = (2 * Math.PI) / p.k0;
      let xc = S.x0 + P.vp * t;
      const xenv = S.x0 + P.vg * t;
      xc -= lam * Math.round((xc - xenv) / lam);
      xc = wrap(xc);
      const j = Math.round(xc / a) % N;
      g.fillStyle = C.primary; g.strokeStyle = C.bg; g.lineWidth = 2;
      g.beginPath(); g.arc(X(xc), Y(S.phi[j]!), 5, 0, 2 * Math.PI); g.fill(); g.stroke();
    }
  } else if (t < LDOM / 2) {
    g.setLineDash([4, 3]); g.strokeStyle = C.secondary; g.lineWidth = 1.2;
    for (const sg of [1, -1]) {
      const x = wrap(S.x0 + sg * t);
      g.beginPath(); g.moveTo(X(x), T); g.lineTo(X(x), T + h); g.stroke();
    }
    g.setLineDash([]);
  }
  g.fillStyle = C.muted; g.font = MONO;
  g.textAlign = "left"; g.fillText("0", L, H - 3);
  g.textAlign = "right"; g.fillText(String(LDOM), L + w, H - 3);
}

const off = typeof document !== "undefined" ? document.createElement("canvas") : null;
/** Margins of the history plot (the bottom one holds the axis labels and colour bar). */
const ST = { L: 8, R: 8, T: 6, B: 22 };

/** Heat-map colour: field φ diverging (blue −, orange +), energy density sequential. */
function heat(v: number, show: Params["show"], C: Colors): [number, number, number] {
  const bg = C.rgb.bg;
  let tg: [number, number, number];
  if (show === "energy") { v = Math.max(0, Math.min(1, v)) ** 0.6; tg = C.rgb.secondary; }
  else { v = Math.max(-1, Math.min(1, v)); tg = v >= 0 ? C.rgb.secondary : C.rgb.primary; v = Math.abs(v) ** 0.6; }
  return [bg[0] + (tg[0] - bg[0]) * v, bg[1] + (tg[1] - bg[1]) * v, bg[2] + (tg[2] - bg[2]) * v];
}

function drawSpaceTime(g: CanvasRenderingContext2D, W: number, H: number, sim: Sim, p: Params, C: Colors) {
  const { L, R, T, B } = ST, w = W - L - R, h = H - T - B;
  const COLS = sim.cols;
  off!.width = COLS; off!.height = ROWS;
  const octx = off!.getContext("2d")!;
  const img = octx.createImageData(COLS, ROWS);
  const rows = p.show === "energy" ? sim.rowsE : sim.rowsF;
  for (let r = 0; r < ROWS; r++) {
    const row = rows[ROWS - 1 - r]; // r = 0 (top) is the latest time
    for (let c = 0; c < COLS; c++) {
      const k = 4 * (r * COLS + c);
      const [cr, cg, cb] = heat(row ? row[c]! : 0, p.show, C);
      img.data[k] = cr; img.data[k + 1] = cg; img.data[k + 2] = cb; img.data[k + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  g.imageSmoothingEnabled = false;
  g.drawImage(off!, L, T, w, h);
  const X = (x: number) => L + (w * x) / LDOM;
  const Yt = (tt: number) => T + h - (h * (tt / sim.dtRow + 0.5)) / ROWS;
  // the future (above now) is faded
  const yNow = Yt(sim.t);
  g.fillStyle = C.alpha("bg", 0.55); g.fillRect(L, T, w, yNow - T);
  g.strokeStyle = C.line; g.lineWidth = 1; g.strokeRect(L + 0.5, T + 0.5, w - 1, h - 1);
  const path = (v: number, col: string, dash: number[]) => {
    g.save(); g.beginPath(); g.rect(L, T, w, h); g.clip();
    g.setLineDash(dash); g.strokeStyle = col; g.lineWidth = 1.3; g.beginPath();
    let prev: number | null = null;
    for (let i = 0; i <= 120; i++) {
      const tt = (sim.tEnd * i) / 120;
      const x = wrap(sim.S.x0 + v * tt);
      if (prev === null || Math.abs(x - prev) > LDOM / 2) g.moveTo(X(x), Yt(tt));
      else g.lineTo(X(x), Yt(tt));
      prev = x;
    }
    g.stroke(); g.setLineDash([]); g.restore();
  };
  path(1, C.muted, [2, 3]); path(-1, C.muted, [2, 3]);
  if (p.mode === "packet") path(preds(p, sim.S).vg, C.alpha("fg", 0.55), [6, 4]);
  g.strokeStyle = C.fg; g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(L, yNow); g.lineTo(L + w, yNow); g.stroke();
  // labels and colour bar
  const yb = H - 6;
  g.fillStyle = C.muted; g.font = MONO; g.textBaseline = "alphabetic";
  g.textAlign = "left"; g.fillText("x = 0", L, yb);
  g.textAlign = "right"; g.fillText(`t: 0 → ${sim.tEnd.toFixed(0)} (up)`, L + w, yb);
  const bw = Math.min(140, w * 0.3), bx = L + w / 2 - bw / 2, lo = p.show === "energy" ? 0 : -1;
  for (let i = 0; i < bw; i++) {
    const [cr, cg, cb] = heat(lo + ((1 - lo) * (i + 0.5)) / bw, p.show, C);
    g.fillStyle = `rgb(${cr},${cg},${cb})`; g.fillRect(bx + i, yb - 8, 1, 8);
  }
  g.strokeStyle = C.line; g.strokeRect(bx + 0.5, yb - 7.5, bw - 1, 8);
  g.fillStyle = C.muted;
  g.textAlign = "right"; g.fillText(p.show === "energy" ? "0" : "φ −", bx - 4, yb);
  g.textAlign = "left"; g.fillText(p.show === "energy" ? "peak" : "+", bx + bw + 4, yb);
}

function drawDispersion(g: CanvasRenderingContext2D, W: number, H: number, S: KGState, p: Params, C: Colors) {
  const L = 28, R = 10, T = 8, B = 18, w = W - L - R, h = H - T - B, KM = 3.3, m = p.m, a = S.a;
  const ymax = Math.sqrt(m * m + KM * KM) * 1.05;
  const X = (k: number) => L + (w * k) / KM;
  const Y = (o: number) => T + h - (h * o) / ymax;
  g.strokeStyle = C.line; g.lineWidth = 1;
  g.beginPath(); g.moveTo(L, T); g.lineTo(L, T + h); g.lineTo(L + w, T + h); g.stroke();
  g.save(); g.beginPath(); g.rect(L, T, w, h); g.clip();
  g.setLineDash([1, 3]); g.strokeStyle = C.muted;
  g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(KM), Y(KM)); g.stroke();
  g.setLineDash([4, 4]); g.beginPath();
  for (let i = 0; i <= 150; i++) { const k = (KM * i) / 150; const y = Y(Math.sqrt(m * m + k * k)); i ? g.lineTo(X(k), y) : g.moveTo(X(k), y); }
  g.stroke(); g.setLineDash([]);
  const ze = Math.PI / a;
  g.strokeStyle = C.primary; g.lineWidth = 2; g.beginPath();
  for (let i = 0; i <= 200; i++) { const k = (Math.min(KM, ze) * i) / 200; const y = Y(latticeOmega(m, a, k)); i ? g.lineTo(X(k), y) : g.moveTo(X(k), y); }
  g.stroke();
  if (ze < KM) { g.setLineDash([2, 3]); g.strokeStyle = C.muted; g.lineWidth = 1; g.beginPath(); g.moveTo(X(ze), T); g.lineTo(X(ze), T + h); g.stroke(); g.setLineDash([]); }
  if (p.mode === "packet") {
    const P = preds(p, S), k0 = p.k0, w0 = P.w;
    g.strokeStyle = C.primary; g.lineWidth = 1.2; g.setLineDash([5, 3]);
    g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(k0), Y(w0)); g.stroke(); g.setLineDash([]);
    const dk = 0.7;
    g.strokeStyle = C.secondary; g.lineWidth = 2;
    g.beginPath(); g.moveTo(X(k0 - dk), Y(w0 - P.vg * dk)); g.lineTo(X(k0 + dk), Y(w0 + P.vg * dk)); g.stroke();
    g.fillStyle = C.secondary; g.beginPath(); g.arc(X(k0), Y(w0), 5, 0, 2 * Math.PI); g.fill();
  } else {
    g.fillStyle = C.alpha("secondary", 0.25); g.beginPath(); g.moveTo(X(0), T + h);
    for (let i = 0; i <= 150; i++) { const k = (KM * i) / 150; g.lineTo(X(k), T + h - 0.35 * h * Math.exp((-k * k * p.sig * p.sig) / 2)); }
    g.lineTo(X(KM), T + h); g.closePath(); g.fill();
  }
  g.restore();
  g.fillStyle = C.muted; g.font = MONO; g.textAlign = "center";
  for (const k of [0, 1, 2, 3]) g.fillText(String(k), X(k), H - 4);
  if (ze < KM) g.fillText("π/a", Math.min(X(ze), L + w - 14), T + 10);
  g.textAlign = "left";
  if (p.mode === "packet") {
    g.fillStyle = C.primary; g.fillText("dashed chord: slope ω/k = v_p", L + 6, T + 10);
    g.fillStyle = C.secondary; g.fillText("tangent: slope dω/dk = v_g", L + 6, T + 24);
  } else {
    g.fillStyle = C.secondary; g.fillText("shaded: wavenumbers in the pulse", L + 6, T + 10);
  }
  g.fillStyle = C.muted; g.textAlign = "right"; g.fillText("k", L + w, H - 4);
}

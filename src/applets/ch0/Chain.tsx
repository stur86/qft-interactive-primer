/**
 * Chain of N masses with fixed ends: a kick or pluck at one mass, evolved
 * exactly as a sum of normal modes. Tap a mode bar or a dispersion dot to
 * isolate one mode.
 */
import { useMemo, useRef, useState } from "react";
import { AppletLayout, View, Slider, Segmented, PlayControls, ControlGroup, Readouts, useAnimationFrame, useCanvas, useColors, usePlaying, MONO, type Colors } from "../kit";

const COLS = 260;

interface Model {
  N: number;
  om: number[];
  U: Float64Array[];
  amp: number[];
  scale: number;
  kick: boolean;
  iso: number | null;
}

function buildModel(N: number, mu: number, j0: number, kick: boolean, iso: number | null): Model {
  const om: number[] = [];
  const U: Float64Array[] = [];
  const norm = Math.sqrt(2 / (N + 1));
  for (let n = 1; n <= N; n++) {
    const q = (n * Math.PI) / (N + 1);
    om.push(Math.sqrt(mu * mu + 4 * Math.sin(q / 2) ** 2));
    const row = new Float64Array(N);
    for (let j = 1; j <= N; j++) row[j - 1] = norm * Math.sin(q * j);
    U.push(row);
  }
  const amp = U.map((row, n) => (kick ? row[j0 - 1]! / om[n]! : row[j0 - 1]!));
  const m: Model = { N, om, U, amp, scale: 1, kick, iso };
  if (iso !== null) m.scale = norm;
  else {
    let mx = 1e-9;
    const T = 2 * (N + 1);
    for (let s = 0; s <= 240; s++) for (const v of displacement(m, (T * s) / 240)) mx = Math.max(mx, Math.abs(v));
    m.scale = mx;
  }
  return m;
}

function displacement(m: Model, t: number) {
  const x = new Float64Array(m.N);
  if (m.iso !== null) {
    const c = Math.cos(m.om[m.iso]! * t);
    const r = m.U[m.iso]!;
    for (let j = 0; j < m.N; j++) x[j] = r[j]! * c;
    return x;
  }
  for (let n = 0; n < m.N; n++) {
    const a = m.amp[n]! * (m.kick ? Math.sin(m.om[n]! * t) : Math.cos(m.om[n]! * t));
    const r = m.U[n]!;
    for (let j = 0; j < m.N; j++) x[j]! += a * r[j]!;
  }
  return x;
}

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
  const [tShown, setTShown] = useState(0);

  const model = useMemo(() => buildModel(N, mu, Math.min(j0, N), kick, iso), [N, mu, j0, kick, iso, epoch]);
  const sim = useRef({ t: 0, cols: [] as Float64Array[], next: 0, colDt: 0.1 });
  const last = useRef<Model | null>(null);
  if (last.current !== model) {
    last.current = model;
    sim.current = { t: 0, cols: [], next: 0, colDt: (2.2 * (N + 1)) / COLS };
  }

  const [chainRef, redrawChain] = useCanvas((g, W, H) => drawChain(g, W, H, model, displacement(model, sim.current.t), C, j0));
  const [stRef, redrawST] = useCanvas((g, W, H) => drawSpaceTime(g, W, H, model, sim.current.cols, sim.current.colDt, C));
  const [modesRef] = useCanvas((g, W, H) => drawModes(g, W, H, model, C));
  const [dispRef] = useCanvas((g, W, H) => drawDispersion(g, W, H, model, mu, C));

  useAnimationFrame((dt) => {
    const s = sim.current;
    if (playing) {
      s.t += dt * speed * 6;
      while (s.next <= s.t) {
        s.cols.push(displacement(model, s.next));
        if (s.cols.length > COLS) s.cols.shift();
        s.next += s.colDt;
      }
    }
    redrawChain();
    redrawST();
    if (Math.abs(s.t - tShown) > 0.09) setTShown(s.t);
  });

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
          <View label="Space–time map: mass index j down the side, time across (now at the right). Orange = up, blue = down.">
            <canvas ref={stRef} className="w-full h-48 block" />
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
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} onRestart={() => setEpoch((e) => e + 1)}>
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

function drawSpaceTime(g: CanvasRenderingContext2D, W: number, H: number, m: Model, cols: Float64Array[], colDt: number, C: Colors) {
  const N = m.N;
  const L = 26, R = 6, T = 4, B = 16;
  const w = W - L - R, h = H - T - B;
  off!.width = COLS;
  off!.height = N;
  const octx = off!.getContext("2d")!;
  const img = octx.createImageData(COLS, N);
  const p = C.rgb.bg, wa = C.rgb.secondary, co = C.rgb.primary;
  const start = COLS - cols.length;
  for (let i = 0; i < COLS; i++) {
    const col = cols[i - start];
    for (let j = 0; j < N; j++) {
      const k = 4 * (j * COLS + i);
      let v = col ? col[j]! / m.scale : 0;
      v = Math.max(-1, Math.min(1, v));
      const a = Math.abs(v) ** 0.7;
      const tg = v >= 0 ? wa : co;
      img.data[k] = p[0] + (tg[0] - p[0]) * a;
      img.data[k + 1] = p[1] + (tg[1] - p[1]) * a;
      img.data[k + 2] = p[2] + (tg[2] - p[2]) * a;
      img.data[k + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  g.imageSmoothingEnabled = false;
  g.drawImage(off!, L, T, w, h);
  g.strokeStyle = C.line;
  g.strokeRect(L + 0.5, T + 0.5, w - 1, h - 1);
  g.fillStyle = C.muted;
  g.font = MONO;
  g.textAlign = "right";
  g.fillText("1", L - 5, T + 10);
  g.fillText(String(N), L - 5, T + h);
  g.textAlign = "left";
  g.fillText("← past", L + 2, H - 3);
  g.textAlign = "right";
  g.fillText("now", L + w, H - 3);
  g.textAlign = "center";
  g.fillText(`window ${(COLS * colDt).toFixed(0)} time units`, L + w / 2, H - 3);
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

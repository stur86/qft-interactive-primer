/**
 * What does a quantum field look like? Prepare a state, measure the field
 * everywhere at once, repeat: single readings, their average and spread, and
 * the distribution of the reading in the middle.
 */
import { useRef, useState } from "react";
import { defaultRng } from "numeric-2";
import { AppletLayout, View, Slider, Segmented, PlayControls, ControlGroup, Readouts, useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO, type Colors } from "../kit";
import { LENGTH, N, density, mean, measure, setup, spread, type Setup, type State } from "./snapshot";

const START = 400; // measurements already made when the settings change
const KEEP = 6; // earlier readings still drawn
const BINS = 48;
const MID = N / 2;

interface Data {
  st: Setup;
  range: number; // vertical range of the plots
  count: number;
  sum: Float64Array;
  sum2: Float64Array;
  hist: Float64Array;
  recent: Float64Array[]; // newest first
}

const rng = defaultRng(11);

function record(d: Data, state: State, quanta: number, times: number) {
  for (let i = 0; i < times; i++) {
    const phi = measure(d.st, state, quanta, rng);
    d.count++;
    for (let j = 0; j < N; j++) {
      d.sum[j]! += phi[j]!;
      d.sum2[j]! += phi[j]! ** 2;
    }
    const b = Math.floor(((phi[MID]! / d.range + 1) / 2) * BINS);
    if (b >= 0 && b < BINS) d.hist[b]!++;
    d.recent.unshift(phi);
    d.recent.length = Math.min(d.recent.length, KEEP + 1);
  }
}

function fresh(m: number, ell: number, state: State, quanta: number): Data {
  const st = setup(m, ell);
  const range = 3.6 * Math.max(spread(st, state, MID), st.sigma) + mean(st, state, quanta, MID);
  const d: Data = { st, range, count: 0, sum: new Float64Array(N), sum2: new Float64Array(N), hist: new Float64Array(BINS), recent: [] };
  record(d, state, quanta, START);
  return d;
}

export default function QuantumSnapshot() {
  const C = useColors();
  const [state, setState] = useState<State>("one");
  const [ell, setEll] = useState(0.4);
  const [m, setM] = useState(1);
  const [quanta, setQuanta] = useState(4);
  const [playing, setPlaying] = usePlaying();
  const [, tick] = useState(0);
  usePreset((p) => {
    const l = presetNumber(p, "ell"), mm = presetNumber(p, "m"), q = presetNumber(p, "quanta");
    if (l !== undefined) setEll(l);
    if (mm !== undefined) setM(mm);
    if (q !== undefined) setQuanta(q);
    if (p.state === "vacuum" || p.state === "one" || p.state === "coherent") setState(p.state);
  });

  const data = useRef<Data>(null as never);
  const lastKey = useRef("");
  const key = `${m}|${ell}|${state}|${state === "coherent" ? quanta : ""}`;
  if (lastKey.current !== key) {
    lastKey.current = key;
    data.current = fresh(m, ell, state, quanta);
  }
  const d = data.current;
  const shoot = (times: number) => {
    record(data.current, state, quanta, times);
    tick((k) => k + 1);
  };
  const wait = useRef(0);
  useAnimationFrame((dt) => {
    wait.current += dt;
    if (wait.current < 0.7) return;
    wait.current = 0;
    shoot(1);
  }, playing);

  const [shotRef] = useCanvas((g, W, H) => drawShots(g, W, H, C, d, state, quanta));
  const [statRef] = useCanvas((g, W, H) => drawStats(g, W, H, C, d, state, quanta));
  const [histRef] = useCanvas((g, W, H) => drawHist(g, W, H, C, d, state, quanta));
  const avg = d.sum[MID]! / d.count;
  const rms = Math.sqrt(Math.max(0, d.sum2[MID]! / d.count - avg * avg));

  return (
    <AppletLayout
      views={
        <>
          <View
            label={`Measurement ${d.count.toLocaleString()}: the field everywhere, at one instant. Each measurement prepares the state again, so these are not frames of a film.`}
            legend={[
              { label: "latest measurement", color: C.primary },
              { label: "the ones before it", color: C.alpha("primary", 0.3) },
              { label: "exact average ± spread", color: C.alpha("fg", 0.2) },
            ]}
          >
            <canvas ref={shotRef} className="w-full h-56 block" aria-label="Measured field values against position" />
          </View>
          <View
            label={`Average and spread over all ${d.count.toLocaleString()} measurements`}
            legend={[
              { label: "average ⟨φ⟩", color: C.secondary },
              { label: "spread Δφ", color: C.accent },
              { label: "spread in the vacuum", color: C.muted, dashed: true },
            ]}
          >
            <canvas ref={statRef} className="w-full h-44 block" aria-label="Average and standard deviation of the field against position" />
          </View>
          <View
            label="How often each value turns up in the middle, at x = 0"
            legend={[
              { label: "measured", color: C.primary },
              { label: "exact", color: C.fg },
              { label: "vacuum", color: C.muted, dashed: true },
            ]}
          >
            <canvas ref={histRef} className="w-full h-40 block" aria-label="Histogram of the field value at the centre" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented
              label="State"
              value={state}
              onChange={setState}
              options={[
                { value: "vacuum" as const, label: "Vacuum" },
                { value: "one" as const, label: "One particle" },
                { value: "coherent" as const, label: "Coherent" },
              ]}
            />
            {state === "coherent" && <Slider label="Average number of quanta" value={quanta} onChange={setQuanta} min={0} max={16} step={0.5} />}
            <Slider label="Detector size ℓ" value={ell} onChange={setEll} min={0} max={1.5} step={0.05} format={(v) => (v === 0 ? "one site (0.125)" : v.toFixed(2))} />
            <Slider label="Mass m" value={m} onChange={setM} min={0.3} max={3} step={0.1} format={(v) => v.toFixed(1)} />
            <PlayControls playing={playing} onToggle={() => setPlaying((v) => !v)}>
              <button className="btn btn-sm btn-outline border-base-300" onClick={() => { setPlaying(false); shoot(1); }}>Measure once</button>
              <button className="btn btn-sm btn-outline border-base-300" onClick={() => shoot(1000)}>× 1,000</button>
            </PlayControls>
          </ControlGroup>
          <Readouts
            items={[
              { label: "Latest reading at x = 0", value: d.recent[0]![MID]!.toFixed(2) },
              { label: "Average at x = 0 (exact)", value: `${avg.toFixed(2)} (${mean(d.st, state, quanta, MID).toFixed(2)})` },
              { label: "Spread at x = 0 (exact)", value: `${rms.toFixed(2)} (${spread(d.st, state, MID).toFixed(2)})` },
              { label: "Spread in the vacuum", value: d.st.sigma.toFixed(2) },
              { label: "Particles in the state", value: state === "vacuum" ? "0" : state === "one" ? "exactly 1" : `${quanta} ± ${Math.sqrt(quanta).toFixed(1)}` },
            ]}
          />
        </>
      }
    />
  );
}

const PAD = 14;
const px = (W: number) => (j: number) => PAD + (j / N) * (W - 2 * PAD);

function xLabels(g: CanvasRenderingContext2D, W: number, H: number, C: Colors) {
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "center";
  g.textBaseline = "bottom";
  for (let x = -6; x <= 6; x += 2) g.fillText(x === 0 ? "x = 0" : String(x), px(W)(N / 2 + (x * N) / LENGTH), H - 2);
}

function curve(g: CanvasRenderingContext2D, X: (j: number) => number, y: (j: number) => number, color: string, w: number, dash: number[] = []) {
  g.strokeStyle = color;
  g.lineWidth = w;
  g.setLineDash(dash);
  g.beginPath();
  for (let j = 0; j < N; j++) g.lineTo(X(j), y(j));
  g.stroke();
  g.setLineDash([]);
}

function hline(g: CanvasRenderingContext2D, W: number, y: number, color: string) {
  g.strokeStyle = color;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(PAD, y);
  g.lineTo(W - PAD, y);
  g.stroke();
}

function drawShots(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, d: Data, state: State, quanta: number) {
  const X = px(W), h = H - 16, Y = (v: number) => (h / 2) * (1 - v / d.range);
  g.fillStyle = C.alpha("fg", 0.12);
  g.beginPath();
  for (let j = 0; j < N; j++) g.lineTo(X(j), Y(mean(d.st, state, quanta, j) + spread(d.st, state, j)));
  for (let j = N - 1; j >= 0; j--) g.lineTo(X(j), Y(mean(d.st, state, quanta, j) - spread(d.st, state, j)));
  g.fill();
  hline(g, W, Y(0), C.line);
  for (let i = d.recent.length - 1; i > 0; i--) curve(g, X, (j) => Y(d.recent[i]![j]!), C.alpha("primary", 0.32 - 0.04 * i), 1);
  curve(g, X, (j) => Y(d.recent[0]![j]!), C.primary, 2.2);
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "left";
  g.textBaseline = "top";
  g.fillText("φ", PAD, 4);
  xLabels(g, W, H, C);
}

function drawStats(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, d: Data, state: State, quanta: number) {
  const X = px(W), h = H - 18;
  const top = 1.25 * Math.max(spread(d.st, state, MID), mean(d.st, state, quanta, MID));
  const low = -0.22 * top;
  const Y = (v: number) => h * (1 - (v - low) / (top - low));
  hline(g, W, Y(0), C.line);
  curve(g, X, () => Y(d.st.sigma), C.muted, 1.5, [5, 4]);
  curve(g, X, (j) => Y(d.sum[j]! / d.count), C.secondary, 2);
  curve(g, X, (j) => Y(Math.sqrt(Math.max(0, d.sum2[j]! / d.count - (d.sum[j]! / d.count) ** 2))), C.accent, 2);
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "left";
  g.textBaseline = "bottom";
  g.fillText("0", PAD, Y(0) - 2);
  g.fillText(d.st.sigma.toFixed(2), PAD, Y(d.st.sigma) - 3);
  xLabels(g, W, H, C);
}

function drawHist(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, d: Data, state: State, quanta: number) {
  const base = H - 18, width = (2 * d.range) / BINS;
  const X = (v: number) => PAD + ((v / d.range + 1) / 2) * (W - 2 * PAD);
  const pts = Array.from({ length: 241 }, (_, i) => d.range * (i / 120 - 1));
  const exact = pts.map((v) => density(d.st, state, quanta, MID, v)), vac = pts.map((v) => density(d.st, "vacuum", 0, MID, v));
  const bars = Array.from(d.hist, (c) => c / (d.count * width));
  const top = 1.08 * Math.max(...exact, ...vac, ...bars);
  const Y = (v: number) => base - (v / top) * (base - 4);
  g.fillStyle = C.alpha("primary", 0.4);
  bars.forEach((v, i) => g.fillRect(X(-d.range + i * width) + 0.5, Y(v), X(width) - X(0) - 1, base - Y(v)));
  hline(g, W, base, C.line);
  const line = (ys: number[], color: string, w: number, dash: number[]) => {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.setLineDash(dash);
    g.beginPath();
    pts.forEach((v, i) => g.lineTo(X(v), Y(ys[i]!)));
    g.stroke();
    g.setLineDash([]);
  };
  if (state !== "vacuum") line(vac, C.muted, 1.5, [5, 4]);
  line(exact, C.fg, 1.8, []);
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textBaseline = "bottom";
  g.textAlign = "center";
  const step = d.range > 3 ? 2 : d.range > 1.5 ? 1 : 0.5;
  for (let v = -Math.floor(d.range / step) * step; v <= d.range; v += step) g.fillText(v === 0 ? "φ = 0" : String(v), X(v), H - 2);
}

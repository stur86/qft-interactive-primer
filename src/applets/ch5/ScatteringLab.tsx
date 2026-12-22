/**
 * Fire a beam at a heavy target, count hits by angle, and infer the mass of
 * the exchanged particle. In mystery mode the mass is hidden.
 */
import { useEffect, useRef, useState } from "react";
import { Line, Point, Text, Plot as MPlot } from "mafs";
import { defaultRng } from "numeric-2";
import { AppletLayout, View, Slider, Segmented, PlayControls, ControlGroup, Readouts, Plot, useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO, type Colors } from "../kit";
import { HBARC } from "../ch3/propagator";
import { BEAM_AREA, BINS, KAPPA, binOf, misfit, mysteryTarget, relativeRate, sampleAngle, sigma, solidFraction, type Target } from "./target";

type Mode = "open" | "mystery";
const START = 300; // hits already recorded when a run begins
const MAX_HITS = 200000;
const MAX_MARKS = 2500; // marks kept on the ring
const RATE = 40; // hits per second

interface Flight {
  theta: number;
  side: number;
  y: number; // where it crossed the beam, −1…1
  age: number;
}

interface Run {
  counts: Float64Array;
  hits: number;
  shots: number;
  marks: { theta: number; side: number; r: number }[];
  flights: Flight[];
  owed: number;
}

const rng = defaultRng(1);
const rand = () => rng.random() as number;
const newRun = (): Run => ({ counts: new Float64Array(BINS), hits: 0, shots: 0, marks: [], flights: [], owed: 0 });

/** Record one hit; the number of beam particles it took is random too. */
function hit(run: Run, t: Target, p: number): Flight {
  const theta = sampleAngle(t.m, p, rand());
  const side = rand() < 0.5 ? 1 : -1;
  run.counts[binOf(theta)]!++;
  run.hits++;
  run.shots += (-Math.log(1 - rand()) * BEAM_AREA) / sigma(t, p);
  const mark = { theta, side, r: rand() };
  if (run.marks.length < MAX_MARKS) run.marks.push(mark);
  else run.marks[Math.floor(rand() * MAX_MARKS)] = mark;
  return { theta, side, y: (rand() - 0.5) * 0.2, age: 0 };
}

function fire(run: Run, t: Target, p: number, n: number) {
  for (let i = 0; i < n && run.hits < MAX_HITS; i++) hit(run, t, p);
}

/** Log-uniform between 80 and 600 MeV. */
const hidden = () => mysteryTarget(Math.round(80 * 7.5 ** Math.random()));

export default function ScatteringLab() {
  const C = useColors();
  const [mode, setMode] = useState<Mode>("open");
  const [p, setP] = useState(200);
  const [m, setM] = useState(140); // the mediator in open mode, the reader's guess in mystery mode
  const [secret, setSecret] = useState<Target>(hidden);
  const [shown, setShown] = useState(false);
  const [playing, setPlaying] = usePlaying();
  const [, tick] = useState(0);
  const [extra, setExtra] = useState({ n: 0 });
  usePreset((q) => {
    const pp = presetNumber(q, "p"), mm = presetNumber(q, "m"), n = presetNumber(q, "hits");
    if (pp !== undefined) setP(pp);
    if (mm !== undefined) setM(mm);
    if (q.mode === "mystery") newTarget();
    if (q.mode === "open") setMode("open");
    if (n !== undefined) setExtra({ n });
  });
  const newTarget = () => {
    setMode("mystery");
    setSecret(hidden());
    setShown(false);
  };

  const target: Target = mode === "open" ? { m, kappa: KAPPA } : secret;
  const run = useRef<Run>(null as never);
  const key = `${target.m}|${target.kappa}|${p}`;
  const lastKey = useRef("");
  if (lastKey.current !== key) {
    // new conditions: a new run, with a few hits already in
    lastKey.current = key;
    run.current = newRun();
    fire(run.current, target, p, START);
  }
  const R = run.current;
  // extra hits asked for by a preset, once its other settings are in place
  useEffect(() => {
    if (extra.n) fire(run.current, target, p, extra.n);
    tick((k) => k + 1);
  }, [extra]); // eslint-disable-line react-hooks/exhaustive-deps

  const clock = useRef({ t: 0, last: 0 });
  const [ref, redraw] = useCanvas((g, W, H) => drawLab(g, W, H, C, run.current, clock.current.t));
  useAnimationFrame((dt) => {
    const c = clock.current, r = run.current;
    c.t += dt;
    r.owed += dt * RATE;
    while (r.owed >= 1) {
      r.owed--;
      if (r.hits < MAX_HITS) r.flights.push(hit(r, target, p));
    }
    for (const f of r.flights) f.age += dt;
    r.flights = r.flights.filter((f) => f.age < 1.6);
    redraw();
    if (c.t - c.last > 0.2) {
      c.last = c.t;
      tick((k) => k + 1);
    }
  }, playing);

  const sig = (BEAM_AREA * R.hits) / R.shots;
  const chi = misfit(R.counts, m, p);
  const qMax = 2 * p;
  const kneeDeg = m < qMax ? (2 * Math.asin(m / qMax) * 180) / Math.PI : null; // where |q| = m
  const mystery = mode === "mystery";

  return (
    <AppletLayout
      views={
        <>
          <View
            label="A beam from the left, a heavy target in the middle, detectors all round. Beam particles that miss are drawn faintly."
            legend={[
              { label: "beam", color: C.primary, dot: true },
              { label: "scattered", color: C.secondary, dot: true },
              { label: "recorded hits", color: C.accent, dot: true },
            ]}
          >
            <canvas ref={ref} className="w-full h-72 block" aria-label="Beam, target and ring of detectors with recorded hits" />
          </View>
          <View
            label="Hits per unit solid angle, relative to scattering equally in all directions (log scale), against the angle θ. Second row of numbers: the momentum transfer |q| at that angle, in MeV."
            legend={[
              { label: "measured, ±1σ", color: C.accent, dot: true },
              { label: mystery ? `your guess, m = ${m} MeV` : "tree-level prediction", color: C.primary },
              { label: "equal in all directions", color: C.muted, dashed: true },
            ]}
          >
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 px-3 pt-2 text-sm" aria-label="Reminder: the angle gives the momentum transfer, and the momentum transfer gives the probability">
              <span>
                |<b>q</b>| = 2<i>p</i> sin(<i>θ</i>/2)
              </span>
              <span>
                probability per solid angle ∝ 1/(<b>q</b>² + <i>m</i>²)²
              </span>
            </div>
            <Plot x={[-16, 194]} y={[-4.7, 3.6]} height={280} xStep={30} yStep={1} xLabels={false} yLabels={false}>
              {[0, 30, 60, 90, 120, 150, 180].map((d) => <Text key={d} x={d} y={-3.8} size={11} color={C.muted}>{`${d}°`}</Text>)}
              {[0, 30, 60, 90, 120, 150, 180].map((d) => <Text key={d} x={d} y={-4.3} size={11} color={C.primary}>{String(Math.round(qMax * Math.sin((d * Math.PI) / 360)))}</Text>)}
              <Text x={-8} y={-3.8} size={11} color={C.muted}>θ</Text>
              <Text x={-8} y={-4.3} size={11} color={C.primary}>|q|</Text>
              {kneeDeg !== null && (
                <>
                  <Line.Segment point1={[kneeDeg, -3.5]} point2={[kneeDeg, 2.9]} color={C.primary} style="dashed" weight={1} />
                  <Text x={kneeDeg} y={3.2} size={11} color={C.primary} attach={kneeDeg < 10 ? "e" : undefined}>|q| = m</Text>
                </>
              )}
              {[-3, -2, -1, 0, 1, 2, 3].map((v) => <Text key={v} x={-2} y={v} size={11} color={C.muted} attach="w">{v === 0 ? "1" : v === 1 ? "10" : `10${v < 0 ? "⁻" : ""}${"⁰¹²³"[Math.abs(v)]}`}</Text>)}
              <Line.Segment point1={[0, 0]} point2={[180, 0]} color={C.muted} style="dashed" weight={1.5} />
              <MPlot.OfX y={(d) => Math.log10(relativeRate(m, p, (d * Math.PI) / 180))} domain={[0, 180]} color={C.primary} weight={2} />
              {Array.from(R.counts, (n, i) => {
                if (n === 0) return null;
                const x = ((i + 0.5) * 180) / BINS, norm = R.hits * solidFraction(i);
                const lo = Math.max(-3.5, n > 1 ? Math.log10((n - Math.sqrt(n)) / norm) : -3.5);
                const hi = Math.log10((n + Math.sqrt(n)) / norm);
                return (
                  <g key={i}>
                    <Line.Segment point1={[x, lo]} point2={[x, hi]} color={C.accent} weight={1.5} />
                    <Point x={x} y={Math.log10(n / norm)} color={C.accent} svgCircleProps={{ r: 3.5 }} />
                  </g>
                );
              })}
            </Plot>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented
              label="Target"
              value={mode}
              onChange={(v) => (v === "mystery" ? newTarget() : setMode("open"))}
              options={[{ value: "open" as const, label: "You choose m" }, { value: "mystery" as const, label: "Mystery target" }]}
            />
            <Slider label="Beam momentum p" value={p} onChange={setP} min={10} max={1000} step={0.01} log format={(v) => `${Math.round(v)} MeV`} />
            <Slider label={mystery ? "Your guess for m" : "Mass m of the exchanged particle"} value={m} onChange={setM} min={50} max={1000} step={0.005} log format={(v) => `${Math.round(v)} MeV`} />
            <PlayControls playing={playing} onToggle={() => setPlaying((v) => !v)}>
              <button className="btn btn-sm btn-outline border-base-300" onClick={() => setExtra({ n: 2000 })}>+2,000 hits</button>
            </PlayControls>
            {mystery && (
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-sm btn-outline border-base-300" onClick={() => setShown(true)}>Reveal m</button>
                <button className="btn btn-sm btn-outline border-base-300" onClick={newTarget}>New target</button>
              </div>
            )}
          </ControlGroup>
          <Readouts
            items={[
              ...(mystery
                ? [
                    { label: "Hidden mass", value: shown ? `${secret.m} MeV (you: ${Math.round(m)})` : "?" },
                    { label: "Misfit of your guess (about 1 = fits)", value: chi === null ? "too few hits" : chi.toFixed(chi < 10 ? 2 : 0) },
                  ]
                : [{ label: "Range of the force, 1/m", value: `${(HBARC / m).toPrecision(3)} fm` }]),
              { label: "Finest detail the beam resolves, 1/2p", value: `${(HBARC / qMax).toPrecision(3)} fm` },
              { label: `Hits / beam particles over ${BEAM_AREA.toLocaleString()} fm²`, value: `${R.hits.toLocaleString()} / ${compact(R.shots)}` },
              { label: "Cross section σ = area × hits / beam", value: `${area(sig)} ± ${area(sig / Math.sqrt(R.hits))} fm²` },
              ...(mystery ? [] : [{ label: "σ, tree level", value: `${area(sigma(target, p))} fm²` }]),
              { label: "As a disc: radius", value: `${Math.sqrt(sig / Math.PI).toPrecision(3)} fm` },
            ]}
          />
        </>
      }
    />
  );
}

const compact = (n: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumSignificantDigits: 3 }).format(n);
const area = (v: number) => (v < 0.001 ? v.toExponential(1) : v.toPrecision(v < 1 ? 2 : 3));

function drawLab(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, run: Run, t: number) {
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 22;
  const dot = (x: number, y: number, r: number, color: string) => {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    g.fill();
  };
  g.strokeStyle = C.line;
  g.lineWidth = 12;
  g.beginPath();
  g.arc(cx, cy, R + 6, 0, 2 * Math.PI);
  g.stroke();
  for (const k of run.marks) {
    const r = R + 1 + 10 * k.r;
    dot(cx + r * Math.cos(k.theta), cy - k.side * r * Math.sin(k.theta), 1.3, C.alpha("accent", 0.55));
  }
  // the beam: most particles miss
  const v = W / 2.4, gap = 26, half = R * 0.42;
  for (let lane = 0; lane < 9; lane++) {
    const y = cy + ((lane - 4) / 4) * half;
    for (let x = ((t * v + lane * 47) % gap) - gap; x < W; x += gap) dot(x, y, 1.5, C.alpha("primary", x < cx ? 0.45 : 0.18));
  }
  for (const f of run.flights) {
    // the first 0.5 s towards the target, then out along θ
    const y0 = cy + f.y * half, s = f.age - 0.5;
    if (s < 0) dot(cx + s * v, y0, 2.6, C.primary);
    else if (s * v < R) dot(cx + s * v * Math.cos(f.theta), y0 + (cy - y0) * Math.min(1, s * 4) - f.side * s * v * Math.sin(f.theta), 2.6, C.secondary);
  }
  dot(cx, cy, 7, C.fg);
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textBaseline = "middle";
  g.textAlign = "left";
  g.fillText("0°", cx + R + 16, cy);
  g.textAlign = "right";
  g.fillText("180°", cx - R - 16, cy);
}

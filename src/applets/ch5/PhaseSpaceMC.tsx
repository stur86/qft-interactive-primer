/**
 * Monte Carlo integration of three-body phase space on the Dalitz plane:
 * the sampled points, the running estimate with its error bar, and a
 * histogram of an invariant mass.
 */
import { useMemo, useState } from "react";
import { Polygon, Line, Point, Text, Plot as MPlot } from "mafs";
import { AppletLayout, View, Slider, Segmented, ControlGroup, Readouts, Plot, useCanvas, useColors, usePreset, presetNumber, MONO, type Colors } from "../kit";
import { box, yRange, exactArea, phaseSpace3, runMc, estimate, weight, type McRun, type Resonance } from "./dalitz";

const NMAX = 100000;
const DRAW_MAX = 30000; // points drawn on the Dalitz plot
const BINS = 30;
const LOGN0 = 1; // running-estimate plot starts at N = 10

type Me = "flat" | "res";

export default function PhaseSpaceMC() {
  const C = useColors();
  const [N, setN] = useState(2000);
  const [m, setM] = useState(0.1);
  const [me, setMe] = useState<Me>("flat");
  const [mr, setMr] = useState(0.6);
  const [seed, setSeed] = useState(1);
  usePreset((p) => {
    const n = presetNumber(p, "N"), mm = presetNumber(p, "m"), r = presetNumber(p, "mr");
    if (n !== undefined) setN(n);
    if (mm !== undefined) setM(mm);
    if (r !== undefined) setMr(r);
    if (p.me === "flat" || p.me === "res") setMe(p.me);
  });

  // keep the resonance inside the allowed m₁₂ range
  const [mlo, mhi] = [2 * m, 1 - m];
  const mrUsed = Math.min(mhi - 0.02, Math.max(mlo + 0.02, mr));
  const res: Resonance | null = me === "res" ? { mass: mrUsed, width: 0.03 } : null;
  const resKey = res ? `${res.mass}` : "";

  const exact = useMemo(() => exactArea(m, res), [m, resKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = useMemo(() => runMc(m, res, NMAX, seed), [m, resKey, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const n = Math.max(10, Math.min(NMAX, Math.round(N)));
  const est = estimate(run, m, n);

  // running estimate on a log grid
  const running = useMemo(() => {
    const pts: { lg: number; v: number; e: number }[] = [];
    for (let lg = LOGN0; lg <= 5 + 1e-9; lg += 0.05) {
      const k = Math.round(10 ** lg);
      const e = estimate(run, m, k);
      pts.push({ lg, v: e.value / exact, e: e.error / exact });
    }
    return pts;
  }, [run, m, exact]);

  // histogram of m₁₂ over the events among the first n samples, and the expected curve
  const hist = useMemo(() => histogram(run, n, m), [run, n, m]);
  const events = hist.reduce((a, b) => a + b, 0);
  const expected = useMemo(() => expectedHistogram(m, res, events), [m, resKey, events]); // eslint-disable-line react-hooks/exhaustive-deps
  // leave room above the highest tick label, and below the axis for the x labels
  const hMax = Math.max(1, ...hist, ...expected) * 1.1;
  const hStep = niceStep(hMax);
  const hTop = Math.ceil(hMax / hStep) * hStep + hStep * 0.4;

  const [dalitzRef] = useCanvas((g, W, H) => drawDalitz(g, W, H, C, run, n, m, res));
  const binW = (mhi - mlo) / BINS;

  return (
    <AppletLayout
      views={
        <>
          <View
            label={`Dalitz plane, x = m₁₂², y = m₂₃² (units of M²): the first ${n.toLocaleString()} points, drawn uniformly in the box`}
            legend={[
              { label: "allowed region", color: C.fg },
              { label: me === "res" ? "kept as events (probability |M|²)" : "inside: kept", color: C.primary, dot: true },
              ...(me === "res" ? [{ label: "inside, not kept", color: C.alpha("fg", 0.45), dot: true }] : []),
              { label: "outside: rejected", color: C.alpha("fg", 0.2), dot: true },
            ]}
          >
            <canvas ref={dalitzRef} className="w-full h-72 block" aria-label="Dalitz plot of the sampled points" />
          </View>
          <View
            label="Running estimate of the (weighted) area divided by the exact value, against log₁₀ N, with its ±1σ error bar"
            legend={[
              { label: "estimate / exact", color: C.primary },
              { label: "±1σ", color: C.primary, dashed: true },
              { label: "your N", color: C.muted },
            ]}
          >
            <Plot x={[LOGN0 - 0.35, 5.35]} y={[0.32, 1.6]} height={190} xStep={1} yStep={0.2} xLabels={false} yLabels={false}>
              {/* both axes are outside the window: label them by hand */}
              {[1, 2, 3, 4, 5].map((v) => (
                <Text key={v} x={v} y={0.36} size={11} color={C.muted}>{`N = 10${"⁰¹²³⁴⁵"[v]}`}</Text>
              ))}
              {[0.6, 0.8, 1, 1.2, 1.4].map((v) => (
                <Text key={v} x={LOGN0 - 0.33} y={v} size={11} color={C.muted} attach="e">{v.toFixed(1)}</Text>
              ))}
              <Polygon
                points={[...running.map((p) => [p.lg, Math.min(1.6, p.v + p.e)] as [number, number]), ...[...running].reverse().map((p) => [p.lg, Math.max(0.4, p.v - p.e)] as [number, number])]}
                color={C.primary}
                fillOpacity={0.15}
                weight={0}
              />
              <Line.Segment point1={[LOGN0 - 0.1, 1]} point2={[5.35, 1]} color={C.fg} weight={1} />
              <MPlot.OfX y={(lg) => clampRun(running, lg)} domain={[LOGN0, 5]} color={C.primary} weight={2} />
              <Line.Segment point1={[Math.log10(n), 0.4]} point2={[Math.log10(n), 1.6]} color={C.muted} style="dashed" />
              <Point x={Math.log10(n)} y={Math.max(0.4, Math.min(1.6, est.value / exact))} color={C.secondary} />
            </Plot>
          </View>
          <View
            label={`Invariant mass m₁₂ of the ${events.toLocaleString()} events (units of M), and what infinitely many events would give`}
            legend={[
              { label: "events per bin", color: C.primary },
              { label: "expected", color: C.secondary },
            ]}
          >
            <Plot x={[-0.04, 1.02]} y={[-hTop * 0.16, hTop]} height={170} xStep={0.1} yStep={hStep} yLabels={(v) => (v < 0 ? "" : String(Math.round(v)))}>
              {hist.map((c, i) =>
                c > 0 ? (
                  <Polygon
                    key={i}
                    points={[
                      [mlo + i * binW, 0],
                      [mlo + (i + 1) * binW, 0],
                      [mlo + (i + 1) * binW, c],
                      [mlo + i * binW, c],
                    ]}
                    color={C.primary}
                    fillOpacity={0.35}
                    weight={1}
                  />
                ) : null,
              )}
              {expected.map((e, i) => (
                <Line.Segment key={i} point1={[mlo + i * binW, e]} point2={[mlo + (i + 1) * binW, e]} color={C.secondary} weight={2} />
              ))}
            </Plot>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="Samples N (log scale)" value={n} onChange={(v) => setN(Math.round(v))} min={10} max={NMAX} step={0.02} log format={(v) => Math.round(v).toLocaleString()} />
            <Slider label="Daughter mass m (units of M)" value={m} onChange={setM} min={0} max={0.3} step={0.01} format={(v) => v.toFixed(2)} />
            <Segmented label="|M|²" value={me} onChange={setMe} options={[{ value: "flat" as const, label: "Constant" }, { value: "res" as const, label: "Resonance in m₁₂" }]} />
            {me === "res" && <Slider label="Resonance mass (units of M)" value={mrUsed} onChange={setMr} min={mlo + 0.02} max={mhi - 0.02} step={0.01} format={(v) => v.toFixed(2)} />}
            <button className="btn btn-sm btn-outline border-base-300 self-start" onClick={() => setSeed((s) => s + 1)}>
              New random sample
            </button>
          </ControlGroup>
          <Readouts
            items={[
              { label: "Estimate of the area", value: `${est.value.toFixed(5)} ± ${est.error.toFixed(5)}` },
              { label: "Exact (quadrature)", value: exact.toFixed(5) },
              { label: "Relative error, and √N × relative error", value: `${((100 * est.error) / exact).toFixed(2)}%,  ${((Math.sqrt(n) * est.error) / exact).toFixed(2)}` },
              { label: "∫dΠ₃ |M|² = area / 128π³", value: `${phaseSpace3(est.value).toExponential(3)} M²` },
              { label: "Massless, constant |M|²: M²/256π³", value: `${(1 / (256 * Math.PI ** 3)).toExponential(3)} M²` },
            ]}
          />
        </>
      }
    />
  );
}

function clampRun(pts: { lg: number; v: number }[], lg: number) {
  const i = Math.max(0, Math.min(pts.length - 2, Math.floor((lg - LOGN0) / 0.05)));
  const a = pts[i]!, b = pts[i + 1]!;
  const f = (lg - a.lg) / (b.lg - a.lg);
  return Math.max(0.4, Math.min(1.6, a.v * (1 - f) + b.v * f));
}

function histogram(run: McRun, n: number, m: number): number[] {
  const lo = 2 * m, hi = 1 - m;
  const h = new Array<number>(BINS).fill(0);
  for (let i = 0; i < n; i++) {
    if (!run.event[i]) continue;
    const b = Math.floor(((Math.sqrt(run.xy[2 * i]!) - lo) / (hi - lo)) * BINS);
    if (b >= 0 && b < BINS) h[b]!++;
  }
  return h;
}

/** Expected events per m₁₂ bin: density ∝ |M|²(x) × (y range) × 2m₁₂, scaled to the number of events. */
function expectedHistogram(m: number, res: Resonance | null, events: number): number[] {
  const lo = 2 * m, hi = 1 - m;
  const sub = 20;
  const raw = Array.from({ length: BINS }, (_, b) => {
    let s = 0;
    for (let j = 0; j < sub; j++) {
      const m12 = lo + ((b + (j + 0.5) / sub) * (hi - lo)) / BINS;
      const x = m12 * m12;
      const r = yRange(x, m);
      if (r) s += weight(x, res) * (r[1] - r[0]) * 2 * m12;
    }
    return s;
  });
  const tot = raw.reduce((a, b) => a + b, 0) || 1;
  return raw.map((v) => (v / tot) * events);
}

function niceStep(top: number) {
  const raw = top / 4;
  const e = 10 ** Math.floor(Math.log10(Math.max(raw, 1e-9)));
  const f = raw / e;
  return Math.max(1, (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e);
}

function drawDalitz(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, run: McRun, n: number, m: number, res: Resonance | null) {
  const [lo, hi] = box(m);
  const pad = { l: 44, r: 12, t: 10, b: 30 };
  const S = Math.min(W - pad.l - pad.r, H - pad.t - pad.b);
  const x0 = pad.l + (W - pad.l - pad.r - S) / 2, y0 = pad.t;
  // the plot shows [0, 1] × [0, 1] in units of M², so the box moves as m changes
  const X = (x: number) => x0 + x * S, Y = (y: number) => y0 + (1 - y) * S;
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.strokeRect(x0, y0, S, S);
  g.setLineDash([4, 3]);
  g.strokeRect(X(lo), Y(hi), (hi - lo) * S, (hi - lo) * S);
  g.setLineDash([]);
  // points
  const k = Math.min(n, DRAW_MAX);
  const r = k > 5000 ? 1 : 1.6;
  // three classes: outside the region, inside but not kept (only with a resonance), kept
  const cls = (i: number, x: number, y: number) => {
    if (run.event[i] === 1) return 2;
    const rr = yRange(x, m);
    return rr && y >= rr[0] && y <= rr[1] ? 1 : 0;
  };
  const fills = [C.alpha("fg", 0.13), C.alpha("fg", 0.4), C.primary];
  for (let pass = 0; pass < 3; pass++) {
    g.fillStyle = fills[pass]!;
    for (let i = 0; i < k; i++) {
      const x = run.xy[2 * i]!, y = run.xy[2 * i + 1]!;
      if (cls(i, x, y) !== pass) continue;
      g.fillRect(X(x) - r / 2, Y(y) - r / 2, r, r);
    }
  }
  // boundary of the Dalitz region
  const up: [number, number][] = [], dn: [number, number][] = [];
  for (let i = 0; i <= 300; i++) {
    const x = lo + ((hi - lo) * i) / 300;
    const rr = yRange(Math.min(hi, Math.max(lo, x)), m);
    if (rr) (up.push([x, rr[1]]), dn.push([x, rr[0]]));
  }
  g.strokeStyle = C.fg;
  g.lineWidth = 1.5;
  g.beginPath();
  [...dn, ...up.reverse()].forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))));
  g.closePath();
  g.stroke();
  // resonance band
  if (res) {
    g.strokeStyle = C.secondary;
    g.setLineDash([5, 4]);
    g.beginPath();
    g.moveTo(X(res.mass ** 2), Y(0));
    g.lineTo(X(res.mass ** 2), Y(1));
    g.stroke();
    g.setLineDash([]);
  }
  // axes
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "center";
  for (const v of [0, 0.25, 0.5, 0.75, 1]) {
    g.fillText(String(v), X(v), y0 + S + 14);
    g.textAlign = "right";
    g.fillText(String(v), x0 - 5, Y(v) + 4);
    g.textAlign = "center";
  }
  g.fillText("x = m₁₂²", x0 + S / 2, y0 + S + 27);
  g.save();
  g.translate(x0 - 36, y0 + S / 2); // just left of the tick labels
  g.rotate(-Math.PI / 2);
  g.fillText("y = m₂₃²", 0, 0);
  g.restore();
}

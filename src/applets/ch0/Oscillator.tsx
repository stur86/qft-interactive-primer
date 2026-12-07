/** Number states and coherent states of the quantum harmonic oscillator (m = ω = ħ = 1). */
import { useState } from "react";
import { Mafs, Coordinates, Plot as MPlot, Line, Polygon, Point, Text } from "mafs";
import { AppletLayout, View, Slider, Segmented, PlayControls, Readouts, ControlGroup, useAnimationFrame, useColors, usePlaying, usePreset, presetNumber } from "../kit";

const XR = 6.2;
const EMAX = 13;
const SC = 3.2; // vertical scale of |ψ|² drawn on top of its energy level
const NBARS = 21;

/** Normalised Hermite functions ψ_0 … ψ_nmax at x (stable recurrence). */
function hermiteFunctions(x: number, nmax: number) {
  const out = new Float64Array(nmax + 1);
  out[0] = Math.PI ** -0.25 * Math.exp((-x * x) / 2);
  if (nmax >= 1) out[1] = Math.SQRT2 * x * out[0]!;
  for (let k = 1; k < nmax; k++) out[k + 1] = Math.sqrt(2 / (k + 1)) * x * out[k]! - Math.sqrt(k / (k + 1)) * out[k - 1]!;
  return out;
}

function sample(f: (x: number) => number, n = 300): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const x = -XR + (2 * XR * i) / n;
    pts.push([x, f(x)]);
  }
  return pts;
}

export default function Oscillator() {
  const C = useColors();
  const [mode, setMode] = useState<"num" | "coh">("num");
  const [n, setN] = useState(3);
  const [alpha, setAlpha] = useState(2);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = usePlaying();
  usePreset((p) => {
    if (p.state === "number" || p.state === "coherent") setMode(p.state === "number" ? "num" : "coh");
    const pn = presetNumber(p, "n"), pa = presetNumber(p, "alpha");
    if (pn !== undefined) setN(pn);
    if (pa !== undefined) setAlpha(pa);
  });
  useAnimationFrame((dt) => setT((x) => x + dt * 1.8), playing);

  let shapes: React.ReactNode;
  let probs: number[];
  let stats: { label: string; value: string }[];

  if (mode === "num") {
    const E = n + 0.5;
    const xt = Math.sqrt(2 * E);
    const dens = sample((x) => E + hermiteFunctions(x, n)[n]! ** 2 * SC);
    const phase = Math.cos(E * t);
    shapes = (
      <>
        <Polygon points={[[-XR, E], ...dens, [XR, E]]} color={C.primary} fillOpacity={0.25} strokeOpacity={0} />
        <MPlot.OfX y={(x) => E + hermiteFunctions(x, n)[n]! ** 2 * SC} color={C.primary} weight={2} />
        <MPlot.OfX y={(x) => E + hermiteFunctions(x, n)[n]! * phase * SC * 0.55} color={C.secondary} weight={1.2} />
        <MPlot.OfX
          y={(x) => E + Math.min(SC / (Math.PI * Math.sqrt(Math.max(1e-6, 2 * E - x * x))), 2.5)}
          domain={[-xt + 1e-3, xt - 1e-3]}
          color={C.muted}
          style="dashed"
          weight={1.2}
        />
        <Text x={XR - 0.2} y={E + 0.35} attach="w" size={12} color={C.muted}>{`E = ${E.toFixed(1)} ω`}</Text>
      </>
    );
    probs = Array.from({ length: NBARS }, (_, k) => (k === n ? 1 : 0));
    stats = [
      { label: "⟨N⟩", value: String(n) },
      { label: "ΔN", value: "0" },
      { label: "⟨x⟩", value: "0 (always)" },
    ];
  } else {
    const a2 = alpha * alpha;
    const E = a2 + 0.5;
    const xc = Math.SQRT2 * alpha * Math.cos(t);
    const g = (x: number) => E + (Math.exp(-((x - xc) ** 2)) / Math.sqrt(Math.PI)) * SC;
    shapes = (
      <>
        <Polygon points={[[-XR, E], ...sample(g), [XR, E]]} color={C.primary} fillOpacity={0.25} strokeOpacity={0} />
        <MPlot.OfX y={g} color={C.primary} weight={2} />
        <Point x={xc} y={(xc * xc) / 2} color={C.secondary} />
        <Text x={XR - 0.2} y={E + 0.35} attach="w" size={12} color={C.muted}>{`⟨E⟩ = ${E.toFixed(2)} ω`}</Text>
      </>
    );
    probs = [];
    let f = Math.exp(-a2);
    for (let k = 0; k < NBARS; k++) {
      probs.push(f);
      f *= a2 / (k + 1);
    }
    stats = [
      { label: "⟨N⟩ = |α|²", value: a2.toFixed(2) },
      { label: "ΔN = |α|", value: alpha.toFixed(2) },
      { label: "⟨x⟩", value: xc.toFixed(2) },
    ];
  }
  const pmax = Math.max(...probs, 1e-9);

  return (
    <AppletLayout
      views={
        <>
          <View
            label="Parabola: V(x) = x²/2. Faint lines: levels Eₙ = n + ½. Filled: |ψ(x,t)|², drawn at the state's mean energy."
            legend={
              mode === "num"
                ? [
                    { label: "|ψ|²", color: C.primary },
                    { label: "Re ψ (rotating phase)", color: C.secondary },
                    { label: "classical probability", color: C.muted, dashed: true },
                  ]
                : [
                    { label: "|ψ|²", color: C.primary },
                    { label: "classical particle", color: C.secondary, dot: true },
                  ]
            }
          >
            <Mafs height={340} viewBox={{ x: [-XR, XR], y: [0, EMAX], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 1, labels: (v) => (v % 2 === 0 ? String(v) : "") }} yAxis={false} />
              {Array.from({ length: 13 }, (_, k) => {
                const E = k + 0.5;
                const xt = Math.sqrt(2 * E);
                return <Line.Segment key={k} point1={[-xt, E]} point2={[xt, E]} color={C.fg} opacity={0.15} weight={1} />;
              })}
              <MPlot.OfX y={(x) => (x * x) / 2} color={C.muted} weight={1.5} />
              {shapes}
            </Mafs>
          </View>
          <View label="Probability of finding n quanta, P(n)">
            <Mafs height={130} viewBox={{ x: [-0.5, NBARS - 0.5], y: [0, 1.08], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 5, labels: (v) => String(v) }} yAxis={false} />
              {probs.map((p, k) =>
                p / pmax > 1e-3 ? (
                  <Polygon
                    key={k}
                    points={[
                      [k - 0.32, 0],
                      [k + 0.32, 0],
                      [k + 0.32, p / pmax],
                      [k - 0.32, p / pmax],
                    ]}
                    color={C.primary}
                    fillOpacity={0.85}
                    strokeOpacity={0}
                  />
                ) : null,
              )}
            </Mafs>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented
              label="State"
              value={mode}
              onChange={setMode}
              options={[
                { value: "num", label: "Number |n⟩" },
                { value: "coh", label: "Coherent |α⟩" },
              ]}
            />
            {mode === "num" ? (
              <Slider label="n" value={n} onChange={setN} min={0} max={12} step={1} />
            ) : (
              <Slider label="α (amplitude)" value={alpha} onChange={setAlpha} min={0} max={3} step={0.1} format={(v) => v.toFixed(1)} />
            )}
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} />
          </ControlGroup>
          <Readouts items={stats} />
        </>
      }
    />
  );
}

/**
 * The one-loop bubble of φ⁴ theory with a momentum cutoff Λ, in Euclidean
 * space, for two external momenta: each grows like log Λ, their difference
 * converges. Everything is shown as 16π²B, so the slope per e-fold of Λ is 2.
 */
import { useMemo, useState } from "react";
import { Polyline, Line, Plot as MPlot } from "mafs";
import { AppletLayout, View, Slider, ControlGroup, Readouts, Plot, useColors, usePreset, presetNumber } from "../kit";
import { bubbleCurve, bubbleAsymptotic, bubbleDifference, radial } from "./loops";

const M = 1;
const XMAX = 6;
const N = 241;
const S = 16 * Math.PI ** 2;
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const pow10 = (e: number) => (e === 0 ? "1" : `10${e < 0 ? "⁻" : ""}${[...String(Math.abs(e))].map((c) => SUP[Number(c)]).join("")}`);

export default function LoopIntegral() {
  const C = useColors();
  const [p1, setP1] = useState(0);
  const [p2, setP2] = useState(10);
  const [lg, setLg] = useState(3);
  usePreset((p) => {
    const a = presetNumber(p, "p1"), b = presetNumber(p, "p2"), l = presetNumber(p, "L");
    if (a !== undefined) setP1(a);
    if (b !== undefined) setP2(b);
    if (l !== undefined) setLg(l);
  });

  const c1 = useMemo(() => bubbleCurve(p1, M, 1, 10 ** XMAX, N), [p1]);
  const c2 = useMemo(() => bubbleCurve(p2, M, 1, 10 ** XMAX, N), [p2]);
  const exact = bubbleDifference(p1, M, p2) * S;
  const at = (c: { B: number[] }) => {
    const u = (lg / XMAX) * (N - 1), i = Math.min(N - 2, Math.floor(u)), f = u - i;
    return S * (c.B[i]! * (1 - f) + c.B[i + 1]! * f);
  };
  const b1 = at(c1), b2 = at(c2);
  const pts = (c: { logL: number[]; B: number[] }, g: (B: number, i: number) => number): [number, number][] =>
    c.logL.map((x, i) => [x, g(c.B[i]!, i)]);
  const diff = c1.B.map((b, i) => S * (b - c2.B[i]!));
  const dLo = Math.min(0, exact, ...diff) - 0.5, dHi = Math.max(0, exact, ...diff) + 0.5;
  const dStep = dHi - dLo > 6 ? 2 : dHi - dLo > 2.5 ? 1 : 0.5;
  const per = (p: number) => (x: number) => S * radial(10 ** x, p, M);
  const fmtP = (p: number) => `${p.toFixed(p < 10 ? 1 : 0)} m`;

  return (
    <AppletLayout
      views={
        <>
          <View
            label="How much each scale of loop momentum k contributes: 16π² dB/d(log k). It levels off at 2, so every factor of e in k adds the same amount"
            legend={[
              { label: `p = ${fmtP(p1)}`, color: C.primary },
              { label: `p = ${fmtP(p2)}`, color: C.secondary },
              { label: "large-k value 2", color: C.muted, dashed: true },
            ]}
          >
            <Plot x={[-2.2, XMAX + 0.2]} y={[-0.3, 2.6]} height={150} xStep={1} yStep={1} xLabels={(n) => pow10(n)}>
              <Line.Segment point1={[-2.2, 2]} point2={[XMAX + 0.2, 2]} color={C.muted} style="dashed" />
              <MPlot.OfX y={per(p1)} domain={[-2.2, XMAX]} color={C.primary} weight={2} />
              <MPlot.OfX y={per(p2)} domain={[-2.2, XMAX]} color={C.secondary} weight={2} />
              <Line.Segment point1={[lg, -0.3]} point2={[lg, 2.6]} color={C.muted} style="dashed" />
            </Plot>
          </View>
          <View
            label="The bubble 16π²B(p, Λ) against the cutoff Λ (in units of m): it grows without limit, like log Λ²"
            legend={[
              { label: `p = ${fmtP(p1)}`, color: C.primary },
              { label: `p = ${fmtP(p2)}`, color: C.secondary },
              { label: "large-Λ form log(Λ²/Δ) − 1", color: C.fg, dashed: true },
              { label: "your Λ", color: C.muted },
            ]}
          >
            <Plot x={[-0.2, XMAX + 0.2]} y={[-2, 28]} height={210} xStep={1} yStep={5} xLabels={(n) => pow10(n)}>
              {[p1, p2].map((p) => (
                <MPlot.OfX key={p} y={(x) => S * bubbleAsymptotic(p, M, 10 ** x)} domain={[0.6, XMAX]} color={C.fg} style="dashed" weight={1.5} />
              ))}
              <Polyline points={pts(c1, (b) => S * b)} color={C.primary} weight={2} fillOpacity={0} />
              <Polyline points={pts(c2, (b) => S * b)} color={C.secondary} weight={2} fillOpacity={0} />
              <Line.Segment point1={[lg, -2]} point2={[lg, 28]} color={C.muted} style="dashed" />
            </Plot>
          </View>
          <View
            label="The difference 16π²[B(p₁) − B(p₂)] against Λ: it settles to a finite value"
            legend={[
              { label: "difference", color: C.accent },
              { label: "exact limit −∫dx log(Δ₁/Δ₂)", color: C.fg, dashed: true },
            ]}
          >
            <Plot x={[-0.2, XMAX + 0.2]} y={[dLo, dHi]} height={160} xStep={1} yStep={dStep} xLabels={(n) => pow10(n)}>
              <Line.Segment point1={[-0.2, exact]} point2={[XMAX + 0.2, exact]} color={C.fg} style="dashed" />
              <Polyline points={c1.logL.map((x, i) => [x, diff[i]!] as [number, number])} color={C.accent} weight={2} fillOpacity={0} />
              <Line.Segment point1={[lg, dLo]} point2={[lg, dHi]} color={C.muted} style="dashed" />
            </Plot>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="External momentum p₁ (Euclidean, units of m)" value={p1} onChange={setP1} min={0} max={30} step={0.5} format={(v) => v.toFixed(1)} />
            <Slider label="External momentum p₂" value={p2} onChange={setP2} min={0} max={30} step={0.5} format={(v) => v.toFixed(1)} />
            <Slider label="Cutoff Λ (units of m)" value={lg} onChange={setLg} min={0} max={XMAX} step={0.05} format={(v) => (v < 4 ? Number((10 ** v).toPrecision(3)).toString() : (10 ** v).toExponential(1))} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "16π²B(p₁, Λ)", value: b1.toFixed(4) },
              { label: "16π²B(p₂, Λ)", value: b2.toFixed(4) },
              { label: "Difference at this Λ", value: (b1 - b2).toFixed(4) },
              { label: "Difference as Λ → ∞", value: exact.toFixed(4) },
              { label: "Growth of 16π²B per factor 10 in Λ", value: `2 log 10 = ${(2 * Math.LN10).toFixed(3)}` },
            ]}
          />
        </>
      }
    />
  );
}

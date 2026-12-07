/**
 * The zero-dimensional integral Z(λ) = ∫dφ e^{−φ²/2 − λφ⁴/4!}/√2π, exact
 * (quadrature) against its perturbation series truncated at order N.
 */
import { useMemo, useState } from "react";
import { Plot as MPlot, Point, Line, Text } from "mafs";
import { AppletLayout, View, Slider, ControlGroup, Readouts, Plot, useColors, usePreset, presetNumber } from "../kit";
import { babyExact, babyCoefficient, babyPartialSums } from "./baby";

const NMAX = 30;
const LOGMIN = -16;
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const pow10 = (e: number) => `10${e < 0 ? "⁻" : ""}${[...String(Math.abs(e))].map((c) => SUP[Number(c)]).join("")}`;

export default function BabyIntegral() {
  const C = useColors();
  const [lam, setLam] = useState(0.2);
  const [N, setN] = useState(3);
  usePreset((p) => {
    const l = presetNumber(p, "lam"), n = presetNumber(p, "N");
    if (l !== undefined) setLam(l);
    if (n !== undefined) setN(n);
  });

  const Z = useMemo(() => babyExact(lam), [lam]);
  const sums = useMemo(() => babyPartialSums(lam, NMAX), [lam]);
  const errs = sums.map((s) => Math.max(LOGMIN, Math.log10(Math.abs(s - Z) || 1e-300)));
  let best = 0;
  errs.forEach((e, k) => e < errs[best]! && (best = k));
  // exact Z on a grid in λ, interpolated for the curve
  const grid = useMemo(() => Array.from({ length: 121 }, (_, i) => babyExact((1.5 * i) / 120)), []);
  const exactAt = (x: number) => {
    const u = Math.max(0, Math.min(119.999, (x / 1.5) * 120)), i = Math.floor(u), f = u - i;
    return grid[i]! * (1 - f) + grid[i + 1]! * f;
  };
  const series = (x: number) => {
    let s = 0;
    for (let k = 0; k <= N; k++) s += babyCoefficient(k) * x ** k;
    return s;
  };

  return (
    <AppletLayout
      views={
        <>
          <View
            label={`How far the series truncated at order N is from the exact Z, at λ = ${lam < 0.1 ? lam.toFixed(3) : lam.toFixed(2)} (log scale)`}
            legend={[
              { label: "error |S_N − Z|", color: C.primary, dot: true },
              { label: "best order", color: C.secondary, dot: true },
              { label: "your N", color: C.muted },
            ]}
          >
            <Plot x={[-0.8, NMAX + 0.8]} y={[LOGMIN - 0.5, 3]} height={230} xStep={5} yStep={4} yLabels={(n) => pow10(n)}>
              <Line.Segment point1={[N, LOGMIN - 0.5]} point2={[N, 3]} color={C.muted} style="dashed" />
              {errs.map((e, k) => (
                <Point key={k} x={k} y={Math.min(3, e)} color={k === best ? C.secondary : C.primary} svgCircleProps={{ r: k === best ? 6 : 4 }} />
              ))}
            </Plot>
          </View>
          <View
            label="Z against λ: exact (solid) and the series truncated at order N (dashed)"
            legend={[
              { label: "exact Z(λ)", color: C.fg },
              { label: `series to order ${N}`, color: C.primary, dashed: true },
              { label: "your λ", color: C.muted },
            ]}
          >
            <Plot x={[-0.06, 1.5]} y={[0.47, 1.06]} height={200} xStep={0.25} yStep={0.1} xLabels={false}>
              {/* the x axis (y = 0) is off screen, so label λ along the bottom */}
              {[0.25, 0.5, 0.75, 1, 1.25].map((v) => (
                <Text key={v} x={v} y={0.49} size={12} color={C.muted}>
                  {`λ = ${v}`}
                </Text>
              ))}
              <MPlot.OfX y={exactAt} domain={[0, 1.5]} color={C.fg} weight={2} />
              <MPlot.OfX y={(x) => Math.max(0.3, Math.min(1.3, series(x)))} domain={[0, 1.5]} color={C.primary} style="dashed" weight={2} />
              <Line.Segment point1={[lam, 0.47]} point2={[lam, 1.06]} color={C.muted} style="dashed" />
            </Plot>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="Coupling λ (log scale)" value={lam} onChange={setLam} min={0.01} max={1.5} step={0.01} log format={(v) => (v < 0.1 ? v.toFixed(3) : v.toFixed(2))} />
            <Slider label="Order N (terms up to λᴺ)" value={N} onChange={setN} min={0} max={NMAX} step={1} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Exact Z(λ)", value: Z.toFixed(10) },
              { label: `Series to order ${N}`, value: Math.abs(sums[N]!) < 1e6 ? sums[N]!.toFixed(10) : sums[N]!.toExponential(3) },
              { label: "Its error", value: Math.abs(sums[N]! - Z).toExponential(2) },
              { label: "Best order, and its error", value: `N = ${best}, ${Math.abs(sums[best]! - Z).toExponential(2)} (≈ 3/2λ = ${(1.5 / lam).toFixed(1)})` },
              { label: "First coefficients", value: "1 − λ/8 + 35λ²/384 − …" },
            ]}
          />
        </>
      }
    />
  );
}

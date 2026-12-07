/** Boosting a set of momentum states along the mass shell (1+1 D, m = 1): why dp/2E. */
import { useState } from "react";
import { Mafs, Coordinates, Plot as MPlot, Line, Point, Text } from "mafs";
import { AppletLayout, View, Slider, Segmented, Readouts, ControlGroup, useColors, usePreset, presetNumber } from "../kit";

const PM = 4.2;

export default function InvariantMeasure() {
  const C = useColors();
  const [set, setSet] = useState<"p" | "zeta">("p");
  const [boost, setBoost] = useState(0.8);
  usePreset((p) => {
    if (p.set === "p" || p.set === "zeta") setSet(p.set);
    const b = presetNumber(p, "boost");
    if (b !== undefined) setBoost(b);
  });
  // Rapidities of the original set.
  const base = Array.from({ length: 25 }, (_, i) => i - 12).map((i) => (set === "p" ? Math.asinh(0.25 * i) : 0.15 * i));
  const col = set === "p" ? C.secondary : C.accent;

  const near = base.map((e) => e + boost).filter((e) => Math.abs(Math.sinh(e)) < 2.5);
  const dp: number[] = [], dz: number[] = [];
  for (let i = 1; i < near.length; i++) {
    dp.push(Math.sinh(near[i]!) - Math.sinh(near[i - 1]!));
    dz.push(near[i]! - near[i - 1]!);
  }
  const range = (a: number[]) => (a.length ? `${Math.min(...a).toFixed(2)} – ${Math.max(...a).toFixed(2)}` : "–");

  return (
    <AppletLayout
      views={
        <>
          <View label="The mass shell E = √(p² + m²), m = 1. Grey: the original states. Colour: after the boost.">
            <Mafs height={340} viewBox={{ x: [-PM, PM], y: [0, PM * 0.75 + 1], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 1, labels: (v) => String(v) }} yAxis={{ lines: 1, labels: (v) => String(v) }} />
              <Line.Segment point1={[0, 0]} point2={[6, 6]} color={C.muted} style="dashed" weight={1} />
              <Line.Segment point1={[0, 0]} point2={[-6, 6]} color={C.muted} style="dashed" weight={1} />
              <MPlot.Parametric xy={(e) => [Math.sinh(e), Math.cosh(e)]} domain={[-3, 3]} color={C.fg} weight={1.6} />
              {base.map((e, i) => (
                <Point key={`o${i}`} x={Math.sinh(e)} y={Math.cosh(e)} color={C.muted} opacity={0.45} />
              ))}
              {base.map((e, i) => (
                <Point key={`b${i}`} x={Math.sinh(e + boost)} y={Math.cosh(e + boost)} color={col} />
              ))}
              <Text x={-PM + 0.1} y={PM * 0.75 + 0.7} attach="e" size={12} color={C.muted}>mass shell E² − p² = m²</Text>
            </Mafs>
          </View>
          <View label="Momenta of the states: grey ticks above = original, coloured ticks below = boosted">
            <Mafs height={90} viewBox={{ x: [-PM, PM], y: [-1.2, 1.2], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 1, labels: (v) => (v % 2 === 0 ? String(v) : "") }} yAxis={false} />
              {base.map((e, i) => {
                const p = Math.sinh(e);
                return Math.abs(p) < PM ? <Line.Segment key={`go${i}`} point1={[p, 0]} point2={[p, 1]} color={C.muted} opacity={0.6} weight={1.5} /> : null;
              })}
              {base.map((e, i) => {
                const p = Math.sinh(e + boost);
                return Math.abs(p) < PM ? <Line.Segment key={`gb${i}`} point1={[p, 0]} point2={[p, -1]} color={col} weight={2.5} /> : null;
              })}
            </Mafs>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented
              label="States spaced evenly in"
              value={set}
              onChange={setSet}
              options={[
                { value: "p", label: "p (measure dp)" },
                { value: "zeta", label: "dp/2E (rapidity)" },
              ]}
            />
            <Slider label="Boost rapidity Δζ" value={boost} onChange={setBoost} min={-1.5} max={1.5} step={0.01} format={(v) => v.toFixed(2)} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Gaps in p (states with |p| < 2.5)", value: range(dp) },
              { label: "Gaps in rapidity ζ", value: range(dz) },
            ]}
          />
        </>
      }
    />
  );
}

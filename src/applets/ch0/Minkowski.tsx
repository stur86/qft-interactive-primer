/** Minkowski diagram under a boost: drag the event P, change the boost velocity. */
import { useState } from "react";
import { Mafs, Coordinates, Line, Plot as MPlot, Text, useMovablePoint } from "mafs";
import { AppletLayout, View, Slider, Readouts, ControlGroup, useColors, useSize } from "../kit";

const R = 3;
const BIG = 12;

export default function Minkowski() {
  const C = useColors();
  const [v, setV] = useState(0.4);
  const [box, size] = useSize<HTMLDivElement>();
  // Point is [x, t]: space across, time up.
  const P = useMovablePoint([0.8, 1.5], {
    color: C.fg,
    constrain: ([x, t]) => [Math.max(-R, Math.min(R, x)), Math.max(-R, Math.min(R, t))],
  });
  const [x, t] = P.point;
  const gam = 1 / Math.sqrt(1 - v * v);
  // Boosted-frame coordinates of P, and a map from (t', x') back to the plot.
  const tp = gam * (t - v * x);
  const xp = gam * (x - v * t);
  const pt = (tB: number, xB: number): [number, number] => [gam * (xB + v * tB), gam * (tB + v * xB)];
  const s2 = t * t - x * x;
  const s2p = tp * tp - xp * xp;
  const kind = Math.abs(s2) < 0.02 ? "lightlike" : s2 > 0 ? "timelike" : "spacelike";
  const height = Math.max(320, Math.min(size.width, window.innerHeight - 140));

  const boosted = [];
  for (let k = -6; k <= 6; k++) {
    if (k === 0) continue;
    boosted.push(<Line.Segment key={`t${k}`} point1={pt(k, -BIG)} point2={pt(k, BIG)} color={C.primary} opacity={0.25} weight={1} />);
    boosted.push(<Line.Segment key={`x${k}`} point1={pt(-BIG, k)} point2={pt(BIG, k)} color={C.primary} opacity={0.25} weight={1} />);
  }
  const hyperbolas = [];
  for (const s of [1, 2])
    for (const sg of [1, -1]) {
      hyperbolas.push(<MPlot.Parametric key={`ht${s}${sg}`} xy={(e) => [s * Math.sinh(e), sg * s * Math.cosh(e)]} domain={[-3, 3]} color={C.muted} style="dashed" weight={1} />);
      hyperbolas.push(<MPlot.Parametric key={`hx${s}${sg}`} xy={(e) => [sg * s * Math.cosh(e), s * Math.sinh(e)]} domain={[-3, 3]} color={C.muted} style="dashed" weight={1} />);
    }

  return (
    <AppletLayout
      views={
        <View label="Grey: original frame. Blue: lines of constant t′ and x′. Orange: light cone. Dashed: hyperbolas of constant s². Drag P.">
          <div ref={box}>
            {size.width > 0 && (
              <Mafs height={height} viewBox={{ x: [-R, R], y: [-R, R], padding: 0 }} pan={false} zoom={false}>
                <Coordinates.Cartesian xAxis={{ lines: 1, labels: false }} yAxis={{ lines: 1, labels: false }} />
                {hyperbolas}
                {boosted}
                <Line.Segment point1={pt(0, -BIG)} point2={pt(0, BIG)} color={C.primary} weight={2.5} />
                <Line.Segment point1={pt(-BIG, 0)} point2={pt(BIG, 0)} color={C.primary} weight={2.5} />
                <Line.Segment point1={[-BIG, -BIG]} point2={[BIG, BIG]} color={C.secondary} weight={2} />
                <Line.Segment point1={[-BIG, BIG]} point2={[BIG, -BIG]} color={C.secondary} weight={2} />
                {/* projections of P onto the boosted axes */}
                <Line.Segment point1={[x, t]} point2={pt(tp, 0)} color={C.primary} style="dashed" weight={1.2} />
                <Line.Segment point1={[x, t]} point2={pt(0, xp)} color={C.primary} style="dashed" weight={1.2} />
                <Text x={0.1} y={R * 0.92} attach="e" color={C.muted}>t</Text>
                <Text x={R * 0.92} y={0.12} attach="n" color={C.muted}>x</Text>
                <Text x={pt(2.4 / gam, 0)[0]} y={pt(2.4 / gam, 0)[1]} attach="e" color={C.primary}>t′</Text>
                <Text x={pt(0, 2.4 / gam)[0]} y={pt(0, 2.4 / gam)[1]} attach="n" color={C.primary}>x′</Text>
                <Text x={x} y={t} attach="ne" attachDistance={14} color={C.fg}>P</Text>
                {P.element}
              </Mafs>
            )}
          </div>
        </View>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="Boost velocity v" value={v} onChange={setV} min={-0.95} max={0.95} step={0.01} format={(n) => n.toFixed(2)} />
            <button className="btn btn-sm btn-outline border-base-300" onClick={() => P.setPoint([1.6, 0.6])}>
              Put P outside the cone
            </button>
          </ControlGroup>
          <Readouts
            items={[
              { label: "Original frame", value: `t = ${t.toFixed(2)}, x = ${x.toFixed(2)}` },
              { label: "Boosted frame", value: `t′ = ${tp.toFixed(2)}, x′ = ${xp.toFixed(2)}` },
              { label: "Interval s² (both frames)", value: `${s2.toFixed(3)} = ${s2p.toFixed(3)}` },
              { label: "Separation from origin", value: kind },
              { label: "γ, rapidity η", value: `γ = ${gam.toFixed(3)}, η = ${Math.atanh(v).toFixed(3)}` },
            ]}
          />
        </>
      }
    />
  );
}

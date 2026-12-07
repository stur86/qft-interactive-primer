/**
 * Minkowski diagram under a boost, with two observers: A at rest and B moving
 * at velocity v. A "now" slice of simultaneity for the chosen observer sweeps
 * forward in that observer's proper time; a strip below shows the slice as that
 * observer sees it (positions and clock readings at that instant).
 */
import { useState } from "react";
import { Mafs, Coordinates, Line, Plot as MPlot, Point, Text, useMovablePoint } from "mafs";
import {
  AppletLayout, View, Slider, Segmented, PlayControls, Readouts, ControlGroup,
  useAnimationFrame, useColors, usePlaying, useSize, usePreset, presetNumber,
} from "../kit";

const R = 3;
const BIG = 12;
const TAU_MAX = 2.8;
const SPEED = 0.5; // proper time per second of animation
const NOW = 0.06; // |Δt| below which P counts as "happening now"

type Frame = "A" | "B";

export default function Minkowski() {
  const C = useColors();
  const [v, setV] = useState(0.5);
  const [frame, setFrame] = useState<Frame>("A");
  const [tau, setTau] = useState(0.8);
  const [playing, setPlaying] = usePlaying();
  const [box, size] = useSize<HTMLDivElement>();
  // Point is [x, t]: space across, time up.
  const P = useMovablePoint([0.8, 1.5], {
    color: C.fg,
    constrain: ([x, t]) => [Math.max(-R, Math.min(R, x)), Math.max(-R, Math.min(R, t))],
  });

  usePreset((p) => {
    const pv = presetNumber(p, "v"), px = presetNumber(p, "px"), pt = presetNumber(p, "pt"), pa = presetNumber(p, "tau");
    if (pv !== undefined) setV(pv);
    if (p.frame === "A" || p.frame === "B") setFrame(p.frame);
    if (px !== undefined || pt !== undefined) P.setPoint([px ?? P.point[0], pt ?? P.point[1]]);
    if (pa !== undefined) setTau(pa);
  });

  useAnimationFrame((dt) => setTau((s) => (s + SPEED * dt > TAU_MAX ? 0 : s + SPEED * dt)), playing);

  const [x, t] = P.point;
  const gam = 1 / Math.sqrt(1 - v * v);
  // B's coordinates of P, and a map from B's (t′, x′) back to the plot (A's x, t).
  const tp = gam * (t - v * x);
  const xp = gam * (x - v * t);
  const pt = (tB: number, xB: number): [number, number] => [gam * (xB + v * tB), gam * (tB + v * xB)];
  const s2 = t * t - x * x;
  const s2p = tp * tp - xp * xp;
  const kind = Math.abs(s2) < 0.02 ? "lightlike" : s2 > 0 ? "timelike" : "spacelike";
  const height = Math.max(300, Math.min(size.width, window.innerHeight - 420));

  // The slice "now = τ" in the chosen frame, and where things sit on it.
  const me = frame === "A" ? "A" : "B";
  const other = frame === "A" ? "B" : "A";
  const sliceEnds: [[number, number], [number, number]] = frame === "A" ? [[-BIG, tau], [BIG, tau]] : [pt(tau, -BIG), pt(tau, BIG)];
  const meAt: [number, number] = frame === "A" ? [0, tau] : pt(tau, 0);
  const otherAt: [number, number] = frame === "A" ? [v * tau, tau] : [0, tau / gam];
  const otherX = frame === "A" ? v * tau : -v * tau; // in the chosen frame's coordinates
  const otherClock = tau / gam; // symmetric: each sees the other's clock run slow
  const lightAt: [number, number][] = tau > 0 ? (frame === "A" ? [[-tau, tau], [tau, tau]] : [pt(tau, -tau), pt(tau, tau)]) : [];
  const Pnow = frame === "A" ? { t, x } : { t: tp, x: xp };
  const Phappening = Math.abs(Pnow.t - tau) < NOW;
  const meColor = frame === "A" ? C.fg : C.primary;
  const otherColor = frame === "A" ? C.primary : C.fg;
  const xName = frame === "A" ? "x" : "x′";

  const boosted = [];
  for (let k = -6; k <= 6; k++) {
    if (k === 0) continue;
    boosted.push(<Line.Segment key={`t${k}`} point1={pt(k, -BIG)} point2={pt(k, BIG)} color={C.primary} opacity={0.18} weight={1} />);
    boosted.push(<Line.Segment key={`x${k}`} point1={pt(-BIG, k)} point2={pt(BIG, k)} color={C.primary} opacity={0.18} weight={1} />);
  }
  const hyperbolas = [];
  for (const s of [1, 2])
    for (const sg of [1, -1]) {
      hyperbolas.push(<MPlot.Parametric key={`ht${s}${sg}`} xy={(e) => [s * Math.sinh(e), sg * s * Math.cosh(e)]} domain={[-3, 3]} color={C.muted} style="dashed" weight={1} />);
      hyperbolas.push(<MPlot.Parametric key={`hx${s}${sg}`} xy={(e) => [sg * s * Math.cosh(e), s * Math.sinh(e)]} domain={[-3, 3]} color={C.muted} style="dashed" weight={1} />);
    }
  // Clock ticks: one per unit of proper time on each worldline.
  const ticks = [];
  for (let k = 1; k <= 4; k++) {
    ticks.push(<Point key={`a${k}`} x={0} y={k} color={C.fg} svgCircleProps={{ r: 3 }} />);
    const b = pt(k, 0);
    ticks.push(<Point key={`b${k}`} x={b[0]} y={b[1]} color={C.primary} svgCircleProps={{ r: 3 }} />);
  }

  return (
    <AppletLayout
      views={
        <>
          <View
            label={`Drawn in A's coordinates (grey grid). A sits at x = 0; B moves at v along the blue t′ axis. Dots: one per unit of each clock's proper time. Green: ${me}'s "now" at its time ${tau.toFixed(2)}. Drag P.`}
            legend={[
              { label: "A (at rest)", color: C.fg },
              { label: "B and its axes t′, x′", color: C.primary },
              { label: `${me}'s now`, color: C.success },
              { label: "light", color: C.secondary },
            ]}
          >
            <div ref={box}>
              {size.width > 0 && (
                <Mafs height={height} viewBox={{ x: [-R, R], y: [-R, R], padding: 0 }} pan={false} zoom={false}>
                  <Coordinates.Cartesian xAxis={{ lines: 1, labels: false }} yAxis={{ lines: 1, labels: false }} />
                  {hyperbolas}
                  {boosted}
                  <Line.Segment point1={[-BIG, -BIG]} point2={[BIG, BIG]} color={C.secondary} weight={1.5} opacity={0.7} />
                  <Line.Segment point1={[-BIG, BIG]} point2={[BIG, -BIG]} color={C.secondary} weight={1.5} opacity={0.7} />
                  <Line.Segment point1={[0, -BIG]} point2={[0, BIG]} color={C.fg} weight={2.5} />
                  <Line.Segment point1={pt(0, -BIG)} point2={pt(0, BIG)} color={C.primary} weight={2.5} />
                  <Line.Segment point1={pt(-BIG, 0)} point2={pt(BIG, 0)} color={C.primary} weight={1.5} />
                  {ticks}
                  {/* the slice of simultaneity and what lies on it */}
                  <Line.Segment point1={sliceEnds[0]} point2={sliceEnds[1]} color={C.success} weight={3} />
                  {lightAt.map((q, i) => (
                    <Point key={i} x={q[0]} y={q[1]} color={C.secondary} />
                  ))}
                  <Point x={meAt[0]} y={meAt[1]} color={meColor} svgCircleProps={{ r: 6 }} />
                  <Point x={otherAt[0]} y={otherAt[1]} color={otherColor} svgCircleProps={{ r: 6 }} />
                  {/* projections of P onto B's axes */}
                  <Line.Segment point1={[x, t]} point2={pt(tp, 0)} color={C.primary} style="dashed" weight={1.2} />
                  <Line.Segment point1={[x, t]} point2={pt(0, xp)} color={C.primary} style="dashed" weight={1.2} />
                  <Text x={0.1} y={R * 0.92} attach="e" color={C.fg}>t (A)</Text>
                  <Text x={R * 0.92} y={0.12} attach="n" color={C.muted}>x</Text>
                  <Text x={pt(2.4 / gam, 0)[0]} y={pt(2.4 / gam, 0)[1]} attach="e" color={C.primary}>t′ (B)</Text>
                  <Text x={pt(0, 2.4 / gam)[0]} y={pt(0, 2.4 / gam)[1]} attach="n" color={C.primary}>x′</Text>
                  <Text x={x} y={t} attach="ne" attachDistance={14} color={C.fg}>P</Text>
                  {P.element}
                </Mafs>
              )}
            </div>
          </View>
          <View label={`What ${me} sees at its time ${tau.toFixed(2)}: the green slice laid flat, in ${me}'s own coordinate ${xName}.`}>
            <Mafs height={110} viewBox={{ x: [-R, R], y: [-1, 1], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 1, labels: (n) => String(n) }} yAxis={false} />
              {tau > 0 && (
                <>
                  <Line.Segment point1={[-tau, 0]} point2={[tau, 0]} color={C.secondary} opacity={0.25} weight={6} />
                  <Point x={-tau} y={0} color={C.secondary} />
                  <Point x={tau} y={0} color={C.secondary} />
                </>
              )}
              <Point x={0} y={0} color={meColor} svgCircleProps={{ r: 7 }} />
              <Text x={0} y={0.35} attach="n" size={13} color={meColor}>{`${me} (clock ${tau.toFixed(2)})`}</Text>
              <Point x={otherX} y={0} color={otherColor} svgCircleProps={{ r: 7 }} />
              <Text x={otherX} y={-0.35} attach="s" size={13} color={otherColor}>{`${other} (clock ${otherClock.toFixed(2)})`}</Text>
              {Math.abs(Pnow.x) < R && (
                <Point
                  x={Pnow.x}
                  y={0.55}
                  color={C.fg}
                  svgCircleProps={{ r: Phappening ? 7 : 4, style: { opacity: Phappening ? 1 : 0.35 } }}
                />
              )}
              {Math.abs(Pnow.x) < R && (
                <Text x={Pnow.x} y={0.55} attach={Pnow.x > 0 ? "w" : "e"} attachDistance={10} size={12} color={C.fg}>
                  {Phappening ? "P now!" : `P at ${xName === "x" ? "t" : "t′"} = ${Pnow.t.toFixed(2)}`}
                </Text>
              )}
            </Mafs>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="B's velocity v (relative to A)" value={v} onChange={setV} min={-0.95} max={0.95} step={0.01} format={(n) => n.toFixed(2)} />
            <Segmented
              label="Whose now?"
              value={frame}
              onChange={setFrame}
              options={[
                { value: "A" as const, label: "A (at rest)" },
                { value: "B" as const, label: "B (moving)" },
              ]}
            />
            <Slider label={`${me}'s proper time`} value={tau} onChange={(s) => (setTau(s), setPlaying(false))} min={0} max={TAU_MAX} step={0.01} format={(n) => n.toFixed(2)} />
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} onRestart={() => setTau(0)} />
            <button className="btn btn-sm btn-outline border-base-300" onClick={() => P.setPoint([1.6, 0.6])}>
              Put P outside the cone
            </button>
          </ControlGroup>
          <Readouts
            items={[
              { label: `${other} seen by ${me}`, value: `at ${xName} = ${otherX.toFixed(2)}, clock ${otherClock.toFixed(2)} (= ${tau.toFixed(2)}/γ)` },
              { label: "P in A's frame", value: `t = ${t.toFixed(2)}, x = ${x.toFixed(2)}` },
              { label: "P in B's frame", value: `t′ = ${tp.toFixed(2)}, x′ = ${xp.toFixed(2)}` },
              { label: "Interval s² (both frames)", value: `${s2.toFixed(3)} = ${s2p.toFixed(3)}` },
              { label: "Separation of P from origin", value: kind },
              { label: "γ, rapidity η", value: `γ = ${gam.toFixed(3)}, η = ${Math.atanh(v).toFixed(3)}` },
            ]}
          />
        </>
      }
    />
  );
}

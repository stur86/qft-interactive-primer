/**
 * Two-to-two scattering of equal masses: the CM picture, the physical region
 * in the (s, t) plane, and the angular dependence of |M|² in φ⁴ and φ³.
 */
import { useMemo, useState } from "react";
import { Vector, Polygon, Line, Point, Text, Plot as MPlot } from "mafs";
import { AppletLayout, View, Slider, Segmented, ControlGroup, Readouts, Plot, useColors, usePreset, presetNumber, fmt } from "../kit";
import { mandelstam, ampSquared } from "./kinematics";

type Theory = "phi4" | "phi3";
const deg = (r: number) => (r * 180) / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;

export default function Mandelstam() {
  const C = useColors();
  const [rs, setRs] = useState(3);
  const [thDeg, setThDeg] = useState(50);
  const [theory, setTheory] = useState<Theory>("phi3");
  usePreset((p) => {
    const r = presetNumber(p, "rs"), t = presetNumber(p, "theta");
    if (r !== undefined) setRs(r);
    if (t !== undefined) setThDeg(t);
    if (p.theory === "phi4" || p.theory === "phi3") setTheory(p.theory);
  });

  const th = rad(thDeg);
  const k = mandelstam(rs, th);
  const P = 4; // half-width of the CM picture
  const scale = k.p > P * 0.95 ? (P * 0.95) / k.p : 1;
  const out: [number, number] = [k.p * Math.cos(th) * scale, k.p * Math.sin(th) * scale];
  const inc = k.p * scale;

  // |M|² against angle at this energy
  const curve = useMemo(() => {
    const pts = Array.from({ length: 181 }, (_, d) => ampSquared(theory, mandelstam(rs, rad(d))));
    return { max: Math.max(...pts) };
  }, [theory, rs]);
  const yTop = curve.max * 1.15 || 1;
  const m2 = ampSquared(theory, k);
  // the (s, t) window follows the energy, so the gap between the region and the poles stays visible
  const V = Math.max(12, Math.ceil((k.s * 1.25) / 4) * 4);
  const stepST = V <= 16 ? 2 : V <= 40 ? 5 : 10;

  return (
    <AppletLayout
      views={
        <>
          <View
            label="Centre-of-mass frame: particles 1 and 2 come in along the axis, 3 and 4 leave at angle θ"
            legend={[
              { label: "in (p₁, p₂)", color: C.primary },
              { label: "out (p₃, p₄)", color: C.secondary },
            ]}
          >
            <Plot x={[-P - 0.6, P + 0.6]} y={[-P * 0.62, P * 0.62]} height={200} xStep={1} yStep={1} xLabels={false} yLabels={false}>
              <Vector tail={[-inc, 0]} tip={[0, 0]} color={C.primary} />
              <Vector tail={[inc, 0]} tip={[0, 0]} color={C.primary} />
              <Vector tail={[0, 0]} tip={out} color={C.secondary} />
              <Vector tail={[0, 0]} tip={[-out[0], -out[1]]} color={C.secondary} />
              {k.p > 0.3 && (
                <>
                  <Text x={-inc} y={0.35} size={13} color={C.primary}>p₁</Text>
                  <Text x={inc} y={0.35} size={13} color={C.primary}>p₂</Text>
                  <Text x={out[0] * 1.12} y={out[1] * 1.12 + 0.2} size={13} color={C.secondary}>p₃</Text>
                  <Text x={-out[0] * 1.12} y={-out[1] * 1.12 - 0.2} size={13} color={C.secondary}>p₄</Text>
                </>
              )}
              {k.p <= 0.3 && <Text x={0} y={1} size={12} color={C.muted}>at threshold: all four particles at rest</Text>}
            </Plot>
          </View>
          <View
            label="The (s, t) plane: the physical region (shaded) and the φ³ poles, where an exchanged particle would be on shell"
            legend={[
              { label: "physical region", color: C.primary },
              { label: "your (s, t)", color: C.secondary, dot: true },
              { label: "s, t or u = m²", color: C.error, dashed: true },
            ]}
          >
            <Plot x={[-V * 0.12, V]} y={[-V, V * 0.12]} height={260} xStep={stepST} yStep={stepST}>
              <Polygon points={[[4, 0], [V, 0], [V, -(V - 4)]]} color={C.primary} fillOpacity={0.18} weight={1} />
              {/* the poles: s = m², t = m², u = m² (u = 4 − s − t) */}
              <Line.Segment point1={[1, -V]} point2={[1, V * 0.12]} color={C.error} style="dashed" />
              <Line.Segment point1={[-V * 0.12, 1]} point2={[V, 1]} color={C.error} style="dashed" />
              <Line.Segment point1={[3 - V * 0.12 - V * 0.12, V * 0.12]} point2={[3 + V, -V]} color={C.error} style="dashed" />
              <Line.Segment point1={[k.s, 0]} point2={[k.s, -(k.s - 4)]} color={C.primary} weight={2} />
              <Point x={k.s} y={k.t} color={C.secondary} />
              <Text x={V * 0.6} y={-V * 0.14} size={12} color={C.muted}>t = 0: forward</Text>
              <Text x={V * 0.62} y={-V * 0.5} size={12} color={C.muted} attach="e">u = 0: backward</Text>
              <Text x={1} y={-V * 0.7} size={12} color={C.error} attach="e" attachDistance={6}>s = m²</Text>
              <Text x={V * 0.25} y={1} size={12} color={C.error} attach="n" attachDistance={8}>t = m²</Text>
              <Text x={V * 0.3} y={3 - V * 0.3} size={12} color={C.error} attach="sw" attachDistance={8}>u = m²</Text>
            </Plot>
          </View>
          <View
            label={`|M|² against the angle at √s = ${rs.toFixed(2)} m (${theory === "phi4" ? "in units of λ²" : "in units of g⁴/m⁴"})`}
            legend={[
              { label: theory === "phi4" ? "φ⁴: |M|² = λ²" : "φ³: s + t + u channels", color: C.primary },
              { label: "your θ", color: C.muted },
            ]}
          >
            <Plot x={[-6, 186]} y={[-yTop * 0.08, yTop]} height={170} xStep={30} yStep={niceStep(yTop)} yLabels={(n) => fmtSmall(n)}>
              <MPlot.OfX y={(d) => ampSquared(theory, mandelstam(rs, rad(d)))} domain={[0, 180]} color={C.primary} weight={2} />
              <Line.Segment point1={[thDeg, -yTop * 0.08]} point2={[thDeg, yTop]} color={C.muted} style="dashed" />
              <Point x={thDeg} y={m2} color={C.secondary} />
            </Plot>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="Energy √s (units of m)" value={rs} onChange={setRs} min={2} max={8} step={0.01} format={(v) => v.toFixed(2)} />
            <Slider label="Scattering angle θ" value={thDeg} onChange={setThDeg} min={0} max={180} step={1} format={(v) => `${v}°`} />
            <Segmented label="Theory (for |M|²)" value={theory} onChange={setTheory} options={[{ value: "phi4" as const, label: "λφ⁴/4!" }, { value: "phi3" as const, label: "gφ³/3!" }]} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "|p| in the CM frame", value: `${k.p.toFixed(3)} m` },
              { label: "s = (p₁+p₂)²", value: `${fmt(k.s, 3)} m²` },
              { label: "t = (p₁−p₃)²", value: `${fmt(k.t, 3)} m²` },
              { label: "u = (p₁−p₄)²", value: `${fmt(k.u, 3)} m²` },
              { label: "s + t + u", value: `${fmt(k.s + k.t + k.u, 3)} m² (= 4m²)` },
              { label: "θ from t: cos θ = 1 + t/2p²", value: k.p > 0 ? `${deg(Math.acos(Math.max(-1, Math.min(1, 1 + k.t / (2 * k.p * k.p))))).toFixed(0)}°` : "–" },
            ]}
          />
        </>
      }
    />
  );
}

function niceStep(top: number) {
  const raw = top / 4;
  const e = 10 ** Math.floor(Math.log10(raw));
  const f = raw / e;
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e;
}

function fmtSmall(n: number) {
  if (Math.abs(n) < 1e-12) return "0";
  return Math.abs(n) >= 0.01 ? String(Number(n.toPrecision(2))) : n.toExponential(0);
}

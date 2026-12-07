/**
 * The Yukawa potential between two static sources, for an adjustable mediator
 * mass, compared with the massless (Coulomb-like) 1/r case.
 */
import { useState } from "react";
import { Mafs, Coordinates, Plot as MPlot, Line, Text } from "mafs";
import { AppletLayout, View, Slider, ControlGroup, Readouts, useColors, usePreset, presetNumber } from "../kit";
import { HBARC, yukawa, yukawaForce } from "./propagator";

const MARKERS = [
  { name: "W boson", mass: 80377 },
  { name: "pion", mass: 139.57 },
  { name: "ρ meson", mass: 775.3 },
];
const PRESETS = [{ name: "massless", mass: 0 }, ...MARKERS];

// log10(mass / MeV) slider range
const UMIN = -1, UMAX = 5;

export default function Yukawa() {
  const C = useColors();
  const [massless, setMassless] = useState(false);
  const [u, setU] = useState(Math.log10(139.57));
  usePreset((p) => {
    const pm = presetNumber(p, "mass");
    if (pm !== undefined) choose(pm);
  });
  const mass = massless ? 0 : 10 ** u; // MeV
  const mInv = mass / HBARC; // fm⁻¹
  const range = mass > 0 ? HBARC / mass : Infinity; // fm

  // Linear plot: 0–6 fm for light mediators, 0–4 ranges for heavy ones.
  const rMax = mass > 0 ? Math.min(6, 4 * range) : 6;
  const unitLabel = "fm";

  const choose = (m: number) => {
    if (m === 0) setMassless(true);
    else {
      setMassless(false);
      setU(Math.log10(m));
    }
  };

  return (
    <AppletLayout
      views={
        <>
          <View
            label="Strength relative to the massless case, V/V_massless = exp(−r/range), on a logarithmic r axis"
            legend={[
              { label: "this mediator", color: C.primary },
              { label: "massless mediator (1/r)", color: C.muted, dashed: true },
              { label: "ranges of known mediators", color: C.secondary },
            ]}
          >
            <Mafs height={230} viewBox={{ x: [-4, 1.5], y: [-0.2, 1.18], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 1, labels: (v) => pow10(v) }} yAxis={{ lines: 0.5, labels: (v) => String(v) }} />
              <Line.Segment point1={[-4, 1]} point2={[1.5, 1]} color={C.muted} style="dashed" />
              <MPlot.OfX y={(lx) => Math.exp(-(10 ** lx) * mInv)} color={C.primary} weight={2.5} />
              {MARKERS.map((mk) => {
                const lx = Math.log10(HBARC / mk.mass);
                return (
                  <g key={mk.name}>
                    <Line.Segment point1={[lx, 0]} point2={[lx, 1.05]} color={C.secondary} style="dashed" weight={1.2} />
                    <Text x={lx} y={1.11} size={11} color={C.secondary}>{mk.name}</Text>
                  </g>
                );
              })}
              <Text x={1.45} y={0.12} attach="w" size={12} color={C.muted}>r (fm)</Text>
            </Mafs>
          </View>
          <View
            label={`Potential and force between the two sources, in units of g²/4π (r from 0 to ${rMax.toPrecision(2)} fm)`}
            legend={[
              { label: "V(r) = −exp(−mr)/r", color: C.primary },
              { label: "F(r) = −dV/dr, rescaled (negative = attractive)", color: C.accent },
              { label: "massless: −1/r", color: C.muted, dashed: true },
            ]}
          >
            <PotentialPlot rMax={rMax} m={mInv} colors={{ v: C.primary, f: C.accent, c: C.muted }} unit={unitLabel} />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup title="Mediator mass">
            <Slider
              label="Mass (log scale)"
              value={u}
              onChange={(v) => { setMassless(false); setU(v); }}
              min={UMIN}
              max={UMAX}
              step={0.01}
              format={(v) => (massless ? "0" : fmtMass(10 ** v))}
            />
            <div className="flex flex-wrap gap-1">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  className={`btn btn-xs ${(p.mass === 0 ? massless : !massless && Math.abs(10 ** u - p.mass) / p.mass < 1e-3) ? "btn-primary" : "btn-outline border-base-300"}`}
                  onClick={() => choose(p.mass)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </ControlGroup>
          <Readouts
            items={[
              { label: "Mediator mass", value: massless ? "0" : fmtMass(mass) },
              { label: "Range 1/m = ħc/mc²", value: Number.isFinite(range) ? `${fmtLen(range)}` : "∞ (pure 1/r)" },
              { label: "V / V_massless at r = 1 fm", value: Math.exp(-mInv).toExponential(2) },
              { label: "V / V_massless at r = 0.01 fm", value: Math.exp(-0.01 * mInv).toFixed(3) },
            ]}
          />
        </>
      }
    />
  );
}

function PotentialPlot({ rMax, m, colors, unit }: { rMax: number; m: number; colors: { v: string; f: string; c: string }; unit: string }) {
  // Scale the y axis to the value of the massless potential at r = rMax/6.
  const ys = 6 / rMax;
  return (
    <Mafs height={220} viewBox={{ x: [0, rMax], y: [-1.6 * ys, 0.25 * ys], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
      <Coordinates.Cartesian xAxis={{ lines: niceStep(rMax / 5), labels: (v) => Number(v.toPrecision(3)).toString() }} yAxis={{ lines: 0.5 * ys, labels: () => "" }} />
      <MPlot.OfX y={(r) => Math.max(-3 * ys, -1 / r)} color={colors.c} style="dashed" domain={[rMax / 400, rMax]} />
      <MPlot.OfX y={(r) => Math.max(-3 * ys, yukawa(m, r))} color={colors.v} weight={2.5} domain={[rMax / 400, rMax]} />
      <MPlot.OfX y={(r) => Math.max(-3 * ys, yukawaForce(m, r) * (rMax / 6))} color={colors.f} weight={2} domain={[rMax / 400, rMax]} />
      <Text x={rMax * 0.98} y={0.15 * ys} attach="w" size={12} color={colors.c}>r ({unit})</Text>
      {m > 0 && 1 / m < rMax && <Line.Segment point1={[1 / m, -1.6 * ys]} point2={[1 / m, 0.25 * ys]} color={colors.c} weight={1} />}
      {m > 0 && 1 / m < rMax && <Text x={1 / m} y={-1.45 * ys} attach="e" size={11} color={colors.c}>r = 1/m</Text>}
    </Mafs>
  );
}

const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const pow10 = (v: number) => (v === 0 ? "1" : v === 1 ? "10" : "10" + [...String(v)].map((c) => SUP[c] ?? c).join(""));

/** 1, 2 or 5 times a power of ten, close to x. */
function niceStep(x: number) {
  const p = 10 ** Math.floor(Math.log10(x)), f = x / p;
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p;
}

function fmtMass(mev: number) {
  if (mev >= 1000) return `${(mev / 1000).toPrecision(3)} GeV`;
  if (mev >= 1) return `${mev.toPrecision(3)} MeV`;
  return `${(mev * 1000).toPrecision(3)} keV`;
}

function fmtLen(fm: number) {
  if (fm >= 1e5) return `${(fm * 1e-15).toExponential(2)} m`;
  return fm >= 0.1 ? `${fm.toPrecision(3)} fm` : `${fm.toExponential(2)} fm`;
}

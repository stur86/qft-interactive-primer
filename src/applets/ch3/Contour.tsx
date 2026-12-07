/**
 * The complex p⁰ plane of one mode: two poles at ±E, a contour that passes
 * above or below each, and the Green's function G(t) it produces (by residues).
 */
import { useState } from "react";
import { Mafs, Coordinates, Plot as MPlot, Line, Point, Polyline, Text } from "mafs";
import { AppletLayout, View, Slider, Segmented, ControlGroup, Readouts, useColors, usePreset, presetNumber } from "../kit";
import { modePropagator, prescriptionOf, prescriptionSides, type PoleSides, type Prescription } from "./propagator";

const PX = 4; // half-width of the p⁰ window
const BUMP = 0.32; // radius of the small detours
const EPS = 0.35; // displayed size of iε
const TMAX = 12;

const NAMES: Record<Prescription, string> = {
  retarded: "Retarded",
  advanced: "Advanced",
  feynman: "Feynman",
  "anti-feynman": "Anti-Feynman",
};

const MEANING: Record<Prescription, string> = {
  retarded: "Zero before the kick: cause precedes effect. Classical response.",
  advanced: "Zero after t = 0: the field 'knows' the kick in advance.",
  feynman: "Positive frequency exp(−iEt) forward in time, negative frequency exp(+iEt) backward.",
  "anti-feynman": "The time-reverse of Feynman: frequencies the wrong way round.",
};

/** Points of the contour along the real axis with semicircular detours around ±E. */
function contourPoints(E: number, s: PoleSides): [number, number][] {
  const pts: [number, number][] = [[-PX, 0]];
  const detour = (c: number, above: boolean) => {
    pts.push([c - BUMP, 0]);
    for (let i = 1; i < 24; i++) {
      const a = Math.PI - (Math.PI * i) / 24;
      pts.push([c + BUMP * Math.cos(a), (above ? 1 : -1) * BUMP * Math.sin(a)]);
    }
    pts.push([c + BUMP, 0]);
  };
  detour(-E, s.minusAbove);
  detour(E, s.plusAbove);
  pts.push([PX, 0]);
  return pts;
}

function arrow(x: number, y: number, dir: 1 | -1, color: string) {
  return <Polyline points={[[x - 0.14 * dir, y + 0.1], [x, y], [x - 0.14 * dir, y - 0.1]]} color={color} weight={2} fillOpacity={0} />;
}

export default function Contour() {
  const C = useColors();
  const [sides, setSides] = useState<PoleSides>(prescriptionSides.feynman);
  const [E, setE] = useState(1.5);
  const [t, setT] = useState(3);
  const [view, setView] = useState<"contour" | "ieps">("contour");
  usePreset((p) => {
    if (p.presc && p.presc in prescriptionSides) setSides(prescriptionSides[p.presc as Prescription]);
    if (p.view === "contour" || p.view === "ieps") setView(p.view);
    const pE = presetNumber(p, "E"), pt = presetNumber(p, "t");
    if (pE !== undefined) setE(pE);
    if (pt !== undefined) setT(pt);
  });
  const name = prescriptionOf(sides);

  // Which poles the closed loop encloses for this sign of t
  const closeBelow = t > 0;
  const plusIn = t === 0 ? false : closeBelow ? sides.plusAbove : !sides.plusAbove;
  const minusIn = t === 0 ? false : closeBelow ? sides.minusAbove : !sides.minusAbove;
  const g = modePropagator(sides, E, t === 0 ? 1e-9 : t);

  const col = C.primary;
  // In the iε picture the contour is the real axis and each pole moves to the opposite side.
  const poleY = (above: boolean) => (view === "ieps" ? (above ? -EPS : EPS) : 0);
  // Label on the side away from the detour (contour view) or beyond the shifted pole (iε view).
  const labelY = (above: boolean) => (view === "ieps" ? (above ? -EPS - 0.45 : EPS + 0.45) : above ? -0.5 : 0.5);
  const R = PX - 0.2;

  return (
    <AppletLayout
      views={
        <>
          <View
            label="Complex p⁰ plane: G(t) = ∫ dp⁰/2π · i exp(−ip⁰t) / ((p⁰)² − E²)"
            legend={[
              { label: view === "contour" ? "contour along the real axis" : "contour = real axis", color: col },
              { label: `closing arc for t ${t >= 0 ? "> 0 (below)" : "< 0 (above)"}`, color: C.muted, dashed: true },
              { label: "pole enclosed", color: C.secondary, dot: true },
              { label: "pole not enclosed", color: C.muted, dot: true },
            ]}
          >
            <Mafs height={260} viewBox={{ x: [-PX, PX], y: [-2.2, 2.2], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 1, labels: (v) => (v === 0 ? "" : String(v)) }} yAxis={{ lines: 1, labels: () => "" }} />
              {t !== 0 && (
                <MPlot.Parametric
                  xy={(a) => [R * Math.cos(a), (closeBelow ? -1 : 1) * Math.min(2.1, R * Math.sin(a) * 0.55)]}
                  domain={[0, Math.PI]}
                  color={C.muted}
                  style="dashed"
                  weight={1.5}
                />
              )}
              {view === "contour" ? (
                <Polyline points={contourPoints(E, sides)} color={col} weight={3} fillOpacity={0} />
              ) : (
                <Line.Segment point1={[-PX, 0]} point2={[PX, 0]} color={col} weight={3} />
              )}
              {arrow(-PX / 2 - 0.4, 0, 1, col)}
              {arrow(PX / 2 + 0.4, 0, 1, col)}
              <Point x={E} y={poleY(sides.plusAbove)} color={plusIn ? C.secondary : C.muted} />
              <Point x={-E} y={poleY(sides.minusAbove)} color={minusIn ? C.secondary : C.muted} />
              <Text x={E} y={labelY(sides.plusAbove)} size={12} color={C.fg}>
                {view === "contour" ? "+E" : sides.plusAbove ? "+E − iε" : "+E + iε"}
              </Text>
              <Text x={-E} y={labelY(sides.minusAbove)} size={12} color={C.fg}>
                {view === "contour" ? "−E" : sides.minusAbove ? "−E − iε" : "−E + iε"}
              </Text>
              <Text x={PX - 0.15} y={1.9} attach="w" size={12} color={C.muted}>Im p⁰ ↑</Text>
              <Text x={PX - 0.15} y={0.25} attach="w" size={12} color={C.muted}>Re p⁰</Text>
            </Mafs>
          </View>
          <View
            label={`${NAMES[name]} propagator of one mode, G(t)`}
            legend={[
              { label: "Re G", color: C.primary },
              { label: "Im G", color: C.secondary },
              { label: "current t", color: C.muted, dashed: true },
            ]}
          >
            <Mafs height={220} viewBox={{ x: [-TMAX, TMAX], y: [-1.15 / E, 1.15 / E], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 2, labels: (v) => String(v) }} yAxis={{ lines: 0.5 / E, labels: () => "" }} />
              <MPlot.OfX y={(x) => modePropagator(sides, E, x).re} color={C.primary} weight={2.5} minSamplingDepth={10} />
              <MPlot.OfX y={(x) => modePropagator(sides, E, x).im} color={C.secondary} weight={2.5} minSamplingDepth={10} />
              <Line.Segment point1={[t, -2 / E]} point2={[t, 2 / E]} color={C.muted} style="dashed" />
              <Text x={-TMAX + 0.3} y={1.0 / E} attach="e" size={12} color={C.muted}>t &lt; 0</Text>
              <Text x={TMAX - 0.3} y={1.0 / E} attach="w" size={12} color={C.muted}>t &gt; 0</Text>
            </Mafs>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup title="Prescription">
            <Segmented
              value={name}
              onChange={(p: Prescription) => setSides(prescriptionSides[p])}
              options={(Object.keys(NAMES) as Prescription[]).map((p) => ({ value: p, label: NAMES[p] }))}
            />
            <Segmented
              label="Contour passes the pole at +E"
              value={sides.plusAbove ? "above" : "below"}
              onChange={(v) => setSides({ ...sides, plusAbove: v === "above" })}
              options={[{ value: "above", label: "above" }, { value: "below", label: "below" }]}
            />
            <Segmented
              label="Contour passes the pole at −E"
              value={sides.minusAbove ? "above" : "below"}
              onChange={(v) => setSides({ ...sides, minusAbove: v === "above" })}
              options={[{ value: "above", label: "above" }, { value: "below", label: "below" }]}
            />
            <Segmented
              label="Draw as"
              value={view}
              onChange={setView}
              options={[{ value: "contour", label: "Deformed contour" }, { value: "ieps", label: "Shifted poles (iε)" }]}
            />
          </ControlGroup>
          <ControlGroup>
            <Slider label="Mode energy E" value={E} onChange={setE} min={0.4} max={3} step={0.05} format={(v) => v.toFixed(2)} />
            <Slider label="Time t" value={t} onChange={setT} min={-TMAX} max={TMAX} step={0.1} format={(v) => v.toFixed(1)} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Prescription", value: NAMES[name] },
              { label: "Poles enclosed at this t", value: [plusIn && "+E", minusIn && "−E"].filter(Boolean).join(", ") || "none → G = 0" },
              { label: "G(t)", value: `${g.re.toFixed(3)} ${g.im < 0 ? "−" : "+"} ${Math.abs(g.im).toFixed(3)} i` },
              { label: "Boundary condition", value: MEANING[name] },
            ]}
          />
        </>
      }
    />
  );
}

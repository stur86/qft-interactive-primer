/** A travelling wave on a lattice versus the continuum: dispersion error and aliasing. */
import { useState } from "react";
import { Mafs, Coordinates, Plot as MPlot, Line, Point, Polyline, Text } from "mafs";
import { AppletLayout, View, Slider, PlayControls, Readouts, ControlGroup, useAnimationFrame, useColors, usePlaying, usePreset, presetNumber } from "../kit";

const XR = 16;
const KMAX = 6.4;

export default function ContinuumLimit() {
  const C = useColors();
  const [a, setA] = useState(0.5);
  const [k, setK] = useState(1.5);
  const [m, setM] = useState(0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = usePlaying();
  usePreset((p) => {
    const pa = presetNumber(p, "a"), pk = presetNumber(p, "k"), pm = presetNumber(p, "m");
    if (pa !== undefined) setA(pa);
    if (pk !== undefined) setK(pk);
    if (pm !== undefined) setM(pm);
  });
  useAnimationFrame((dt) => setT((x) => x + dt * 1.2), playing);

  const wl = (q: number) => Math.sqrt(m * m + (4 / (a * a)) * Math.sin((q * a) / 2) ** 2);
  const wc = (q: number) => Math.sqrt(m * m + q * q);
  const K = (2 * Math.PI) / a;
  const aliasK = k - K * Math.round(k / K);
  const oc = wc(k);
  const ol = wl(k);
  const n = Math.floor(XR / a + 1e-9);
  const sites: [number, number][] = Array.from({ length: n + 1 }, (_, j) => [j * a, Math.cos(k * j * a - ol * t)]);
  const zone = Math.PI / a;
  const ka = k * a;

  return (
    <AppletLayout
      views={
        <>
          <View
            label="A travelling wave cos(kx − ωt), for 0 ≤ x ≤ 16"
            legend={[
              { label: "continuum field, ω = √(k² + m²)", color: C.muted },
              { label: "lattice sites, lattice ω", color: C.primary, dot: true },
              ...(Math.abs(aliasK - k) > 1e-9 ? [{ label: "the longer wave the sites actually trace", color: C.secondary, dashed: true }] : []),
            ]}
          >
            <Mafs height={220} viewBox={{ x: [0, XR], y: [-1.3, 1.3], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 2, labels: false }} yAxis={false} />
              <MPlot.OfX y={(x) => Math.cos(k * x - oc * t)} color={C.muted} weight={1.3} />
              {Math.abs(aliasK - k) > 1e-9 && <MPlot.OfX y={(x) => Math.cos(aliasK * x - ol * t)} color={C.secondary} style="dashed" weight={1.6} />}
              <Polyline points={sites} color={C.primary} strokeOpacity={0.5} fillOpacity={0} weight={1} />
              {n <= 200 && sites.map(([x, y], j) => <Point key={j} x={x} y={y} color={C.primary} />)}
            </Mafs>
          </View>
          <View
            label="Dispersion ω(k)"
            legend={[
              { label: "lattice", color: C.primary },
              { label: "continuum √(k² + m²)", color: C.muted, dashed: true },
              { label: "zone edge π/a", color: C.fg, dashed: true },
            ]}
          >
            <Mafs height={220} viewBox={{ x: [-0.35, KMAX], y: [-0.6, wc(KMAX) * 1.04], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
              <Coordinates.Cartesian xAxis={{ lines: 1, labels: (v) => String(v) }} yAxis={{ lines: 1, labels: (v) => String(v) }} />
              <MPlot.OfX y={wc} color={C.muted} style="dashed" weight={1.5} />
              <MPlot.OfX y={wl} domain={[0, Math.min(zone, KMAX)]} color={C.primary} weight={2.5} />
              {zone < KMAX && (
                <>
                  <MPlot.OfX y={wl} domain={[zone, KMAX]} color={C.primary} opacity={0.3} weight={1.2} />
                  <Line.Segment point1={[zone, 0]} point2={[zone, 100]} color={C.fg} style="dashed" opacity={0.5} weight={1} />
                  <Text x={zone} y={wc(KMAX) * 0.95} attach="e" size={12} color={C.muted}>π/a</Text>
                </>
              )}
              <Point x={k} y={oc} color={C.muted} />
              <Point x={k} y={ol} color={C.secondary} />
            </Mafs>
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Slider label="Lattice spacing a" value={a} onChange={setA} min={0.1} max={1.5} step={0.01} format={(v) => v.toFixed(2)} />
            <Slider label="Wavenumber k" value={k} onChange={setK} min={0.1} max={KMAX} step={0.01} format={(v) => v.toFixed(2)} />
            <Slider label="Mass m" value={m} onChange={setM} min={0} max={3} step={0.05} format={(v) => v.toFixed(2)} />
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "k·a (radians per site)", value: `${ka.toFixed(2)}${ka > Math.PI ? " (> π: beyond zone edge)" : ""}` },
              { label: "Wavelength in sites, λ/a", value: `${((2 * Math.PI) / ka).toFixed(1)} sites` },
              { label: "ω continuum / lattice", value: `${oc.toFixed(3)} / ${ol.toFixed(3)}` },
              { label: "Lattice error", value: `${((100 * (ol - oc)) / oc).toFixed(1)} %` },
            ]}
          />
        </>
      }
    />
  );
}

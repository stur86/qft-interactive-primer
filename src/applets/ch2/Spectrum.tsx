/**
 * Exact spectrum of a six-site lattice scalar field (optionally with λφ⁴),
 * from exact diagonalisation precomputed offline (spectra.json), compared
 * with the free-particle predictions.
 */
import { useState } from "react";
import { Mafs, Coordinates, Plot as MPlot, Line, Point, Text } from "mafs";
import { AppletLayout, View, Slider, Segmented, Readouts, ControlGroup, useColors } from "../kit";
import data from "./spectra.json";

interface Spectra {
  N: number;
  ms: number[];
  lams: number[];
  ntots: number[];
  spec: Record<string, { E0: number; lv: Record<string, number[]> }>;
}
const D = data as Spectra;
const NS = D.N;
const om = (m: number, k: number) => Math.sqrt(m * m + 4 * Math.sin(k / 2) ** 2);
const keyOf = (m: number, lam: number, nt: number) => `${Number.isInteger(m) ? m.toFixed(1) : m}|${lam}|${nt}`;
const QS = [0, 1, 2, 3];
const KLABEL = ["0", "π/3", "2π/3", "π"];

function binom(n: number, k: number) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}

export default function Spectrum() {
  const C = useColors();
  const [m, setM] = useState(1);
  const [lam, setLam] = useState(0);
  const [ni, setNi] = useState(D.ntots.length - 1);
  const nt = D.ntots[ni]!;
  const R = D.spec[keyOf(m, lam, nt)]!;
  const ymax = 2 * Math.sqrt(m * m + 4) + 0.5;
  const gap = R.lv["0"]?.[0] ?? NaN;
  const showPhys = lam > 0 && Number.isFinite(gap);
  // Plot x coordinate: momentum k in [0, π], with a little margin.
  const X = (k: number) => k; // k = 0 column sits on the y axis line

  const twoParticle: { x: number; E: number }[] = [];
  QS.forEach((q) => {
    const seen = new Set<string>();
    for (let q1 = 0; q1 < NS; q1++) {
      const q2 = (((q - q1) % NS) + NS) % NS;
      const key = `${Math.min(q1, q2)},${Math.max(q1, q2)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const E = om(m, (2 * Math.PI * q1) / NS) + om(m, (2 * Math.PI * q2) / NS);
      if (E <= ymax) twoParticle.push({ x: X((2 * Math.PI * q) / NS) + 0.16, E });
    }
  });

  let e0free = 0;
  for (let q = 0; q < NS; q++) e0free += om(m, (2 * Math.PI * q) / NS) / 2;

  return (
    <AppletLayout
      views={
        <View
          label="Energies above the ground state, E − E₀, against lattice momentum k. Blue bars: exact eigenvalues (no modes assumed)."
          legend={[
            { label: "computed level", color: C.primary },
            { label: "one particle, ω(k) = √(m² + 4 sin²(k/2))", color: C.secondary },
            { label: "○ two free particles, ω(k₁) + ω(k₂)", color: C.muted },
            ...(showPhys ? [{ label: "one particle with the measured mass", color: C.secondary, dashed: true }] : []),
          ]}
        >
          <Mafs height={Math.min(560, window.innerHeight - 180)} viewBox={{ x: [-0.55, Math.PI + 0.45], y: [-0.45, ymax], padding: 0 }} preserveAspectRatio={false} pan={false} zoom={false}>
            <Coordinates.Cartesian
              xAxis={{ lines: Math.PI / 3, labels: (v) => KLABEL[Math.round(v / (Math.PI / 3))] ?? "" }}
              yAxis={{ lines: ymax > 8 ? 2 : 1, labels: false }}
            />
            {/* y labels drawn left of the k = 0 column so they do not cover the levels */}
            {Array.from({ length: Math.floor(ymax / (ymax > 8 ? 2 : 1)) + 1 }, (_, i) => i * (ymax > 8 ? 2 : 1)).map((E) => (
              <Text key={E} x={-0.3} y={E} attach="w" size={12} color={C.muted}>
                {String(E)}
              </Text>
            ))}
            <MPlot.OfX y={(k) => om(m, k)} domain={[0, Math.PI]} color={C.secondary} weight={2} />
            {showPhys && <MPlot.OfX y={(k) => om(gap, k)} domain={[0, Math.PI]} color={C.secondary} style="dashed" weight={1.5} />}
            {twoParticle.map((p, i) => (
              // Point has a pixel radius, so the marker stays round although x and y scales differ.
              <Point key={i} x={p.x} y={p.E} svgCircleProps={{ r: 4.5, style: { fill: "none", stroke: C.muted, strokeWidth: 1.3 } }} />
            ))}
            {QS.flatMap((q) =>
              (R.lv[String(q)] ?? [])
                .filter((E) => E <= ymax)
                .map((E, i) => {
                  const x = X((2 * Math.PI * q) / NS);
                  return <Line.Segment key={`${q}-${i}`} point1={[x - 0.14, E]} point2={[x + 0.08, E]} color={C.primary} weight={4} />;
                }),
            )}
          </Mafs>
        </View>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented label="Mass m" value={m} onChange={setM} options={D.ms.map((v) => ({ value: v, label: String(v) }))} />
            <Segmented label="Interaction λ" value={lam} onChange={setLam} options={D.lams.map((v) => ({ value: v, label: String(v) }))} />
            <Slider label="Truncation: total quanta ≤" value={ni} onChange={setNi} min={0} max={D.ntots.length - 1} step={1} format={(i) => String(D.ntots[i])} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Basis states kept", value: `${binom(NS + nt, NS).toLocaleString()} (6 sites, ≤ ${nt} quanta)` },
              { label: "Ground-state energy E₀", value: R.E0.toFixed(4) },
              { label: "Free prediction Σ ω(k)/2", value: `${e0free.toFixed(4)}${lam > 0 ? " (free theory only)" : ""}` },
              { label: "Lowest gap at k = 0 (the mass)", value: Number.isFinite(gap) ? `${gap.toFixed(4)} (bare m = ${m})` : "–" },
            ]}
          />
        </>
      }
    />
  );
}

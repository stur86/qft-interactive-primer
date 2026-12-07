/**
 * Exact spectrum of a six-site lattice scalar field (optionally with λφ⁴),
 * from exact diagonalisation precomputed offline (spectra.json, written by
 * scripts/data/six_site_spectrum.py), compared with the free-particle predictions.
 * Each level is coloured by ⟨N⟩, its number of bare (free-field) quanta, and
 * can be selected to read its spectral weight.
 */
import { useState } from "react";
import { Mafs, Coordinates, Plot as MPlot, Line, Point, Polygon, Text } from "mafs";
import { AppletLayout, View, Slider, Segmented, Readouts, ControlGroup, useColors, usePreset, presetNumber, type Colors } from "../kit";
import data from "./spectra.json";

/** One level: [E − E₀, ⟨N⟩ bare quanta, spectral weight ρ = 2(E−E₀)|⟨n|φ̃_k|0⟩|²]. */
type Level = [number, number, number];
interface Spectra {
  N: number;
  ms: number[];
  lams: number[];
  ntots: number[];
  spec: Record<string, { E0: number; N0: number; lv: Record<string, Level[]> }>;
}
const D = data as unknown as Spectra;
const NS = D.N;
const om = (m: number, k: number) => Math.sqrt(m * m + 4 * Math.sin(k / 2) ** 2);
const keyOf = (m: number, lam: number, nt: number) => `${m.toFixed(1)}|${lam}|${nt}`;
const QS = [0, 1, 2, 3];
const KLABEL = ["0", "π/3", "2π/3", "π"];
const BAR = { left: 0.14, right: 0.08 };

function binom(n: number, k: number) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}

/** Colour for ⟨N⟩: 1, 2, 3, 4+ get distinct theme colours; values in between are mixed. */
function numberColor(C: Colors, n: number) {
  const stops = [C.primary, C.secondary, C.accent, C.fg];
  const x = Math.min(4, Math.max(1, n)) - 1;
  const i = Math.min(2, Math.floor(x)), f = x - i;
  if (f < 0.02) return stops[i]!;
  if (f > 0.98) return stops[i + 1]!;
  return `color-mix(in oklab, ${stops[i]} ${Math.round((1 - f) * 100)}%, ${stops[i + 1]})`;
}

const fmtRho = (r: number) => (r < 5e-5 ? "0 (none)" : r < 1e-3 ? r.toExponential(1) : r.toFixed(4));

export default function Spectrum() {
  const C = useColors();
  const [m, setM] = useState(1);
  const [lam, setLam] = useState(0);
  const [ni, setNi] = useState(D.ntots.length - 1);
  const [sel, setSel] = useState({ q: 0, i: 0 });

  usePreset((p) => {
    const pm = presetNumber(p, "m"), pl = presetNumber(p, "lam"), pn = presetNumber(p, "nmax");
    if (pm !== undefined && D.ms.includes(pm)) setM(pm);
    if (pl !== undefined && D.lams.includes(pl)) setLam(pl);
    if (pn !== undefined && D.ntots.includes(pn)) setNi(D.ntots.indexOf(pn));
    setSel({ q: 0, i: 0 });
  });

  const nt = D.ntots[ni]!;
  const R = D.spec[keyOf(m, lam, nt)]!;
  const ymax = 2 * Math.sqrt(m * m + 4) + 0.5;
  const gap = R.lv["0"]?.[0]?.[0] ?? NaN;
  const showPhys = lam > 0 && Number.isFinite(gap);
  const levels = (q: number) => (R.lv[String(q)] ?? []).filter((l) => l[0] <= ymax);
  const selLevel = levels(sel.q)[sel.i] ?? levels(0)[0];
  const selQ = levels(sel.q)[sel.i] ? sel.q : 0;
  const Z = R.lv["0"]?.[0]?.[2] ?? NaN;
  const kOf = (q: number) => (2 * Math.PI * q) / NS;
  const dy = ymax * 0.012; // half-height of the clickable area around a bar

  const twoParticle: { x: number; E: number }[] = [];
  QS.forEach((q) => {
    const seen = new Set<string>();
    for (let q1 = 0; q1 < NS; q1++) {
      const q2 = (((q - q1) % NS) + NS) % NS;
      const key = `${Math.min(q1, q2)},${Math.max(q1, q2)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const E = om(m, kOf(q1)) + om(m, kOf(q2));
      if (E <= ymax) twoParticle.push({ x: kOf(q) + 0.16, E });
    }
  });

  let e0free = 0;
  for (let q = 0; q < NS; q++) e0free += om(m, kOf(q)) / 2;

  return (
    <AppletLayout
      views={
        <View
          label="Energies above the ground state, E − E₀, against lattice momentum k. Bars: exact eigenvalues of a Hamiltonian written in terms of sites. Tap a bar to read it."
          legend={[
            { label: "bare quanta ⟨N⟩ = 1", color: numberColor(C, 1) },
            { label: "2", color: numberColor(C, 2) },
            { label: "3", color: numberColor(C, 3) },
            { label: "4+", color: numberColor(C, 4) },
            { label: "one free particle ω(k)", color: C.muted },
            { label: "○ two free particles", color: C.muted, dot: false },
            ...(showPhys ? [{ label: "one particle with the measured mass", color: C.muted, dashed: true }] : []),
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
            <MPlot.OfX y={(k) => om(m, k)} domain={[0, Math.PI]} color={C.muted} weight={1.5} />
            {showPhys && <MPlot.OfX y={(k) => om(gap, k)} domain={[0, Math.PI]} color={C.muted} style="dashed" weight={1.5} />}
            {twoParticle.map((p, i) => (
              // Point has a pixel radius, so the marker stays round although x and y scales differ.
              <Point key={i} x={p.x} y={p.E} svgCircleProps={{ r: 4.5, style: { fill: "none", stroke: C.muted, strokeWidth: 1.3 } }} />
            ))}
            {selLevel && (
              <Polygon
                points={[
                  [kOf(selQ) - BAR.left - 0.05, selLevel[0] - dy],
                  [kOf(selQ) + BAR.right + 0.05, selLevel[0] - dy],
                  [kOf(selQ) + BAR.right + 0.05, selLevel[0] + dy],
                  [kOf(selQ) - BAR.left - 0.05, selLevel[0] + dy],
                ]}
                color={C.fg}
                fillOpacity={0.08}
                weight={1.5}
              />
            )}
            {QS.flatMap((q) =>
              levels(q).map(([E, N, rho], i) => {
                const x = kOf(q);
                const select = () => setSel({ q, i });
                return (
                  <g key={`${q}-${i}`}>
                    <Line.Segment point1={[x - BAR.left, E]} point2={[x + BAR.right, E]} color={numberColor(C, N)} weight={4} />
                    <Polygon
                      points={[[x - BAR.left, E - dy], [x + BAR.right, E - dy], [x + BAR.right, E + dy], [x - BAR.left, E + dy]]}
                      color="transparent"
                      fillOpacity={0}
                      weight={0}
                      svgPolygonProps={{
                        role: "button",
                        tabIndex: 0,
                        "aria-label": `Level at k = ${KLABEL[q]}, energy ${E.toFixed(3)}, ${N.toFixed(2)} bare quanta, spectral weight ${fmtRho(rho)}`,
                        style: { cursor: "pointer", pointerEvents: "all" },
                        onClick: select,
                        onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), select()),
                      }}
                    />
                  </g>
                );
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
              { label: "Selected level", value: selLevel ? `k = ${KLABEL[selQ]}, E − E₀ = ${selLevel[0].toFixed(4)}` : "–" },
              { label: "Its bare quanta ⟨N⟩", value: selLevel ? selLevel[1].toFixed(3) : "–" },
              { label: "Its share of φ̃ₖ|0⟩ (spectral weight)", value: selLevel ? fmtRho(selLevel[2]) : "–" },
              { label: "Vacuum: bare quanta ⟨N⟩₀", value: R.N0.toFixed(3) },
              { label: "Lowest gap at k = 0 (the mass), and its share Z", value: Number.isFinite(gap) ? `${gap.toFixed(4)} (bare m = ${m}) · Z = ${Z.toFixed(4)}` : "–" },
              { label: "Ground-state energy E₀ (free Σ ω(k)/2)", value: `${R.E0.toFixed(4)} (${e0free.toFixed(4)})` },
              { label: "Basis states kept", value: `${binom(NS + nt, NS).toLocaleString()} (6 sites, ≤ ${nt} quanta)` },
            ]}
          />
        </>
      }
    />
  );
}

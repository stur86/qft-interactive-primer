/**
 * One-loop running couplings: μ dg/dμ = b g², solved exactly,
 * g(μ) = g₀/(1 − b g₀ log(μ/μ₀)). φ⁴ and QED (b > 0) grow towards a Landau
 * pole; QCD (b < 0) shrinks at high energy and blows up at low energy.
 */
import { useState } from "react";
import { Line, Point, Plot as MPlot } from "mafs";
import { AppletLayout, View, Slider, Segmented, ControlGroup, Readouts, Plot, useColors, usePreset, presetNumber } from "../kit";
import { runOneLoop, fixedOrder, landauLog, B_PHI4, QED_B, QCD_B } from "./loops";

type Theory = "phi4" | "qed" | "qcd";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const pow10 = (e: number) => (e === 0 ? "1" : `10${e < 0 ? "⁻" : ""}${[...String(Math.abs(e))].map((c) => SUP[Number(c)]).join("")}`);
const M_E = 0.000511, M_Z = 91.1876;

interface Setup {
  /** log10 of the reference scale (GeV, or 0 for φ⁴ where μ is in units of μ₀). */
  x0: number;
  g0: number;
  b: number;
  x: [number, number];
  y: [number, number];
  xStep: number;
  yStep: number;
  name: string;
  unit: string;
}

function setup(theory: Theory, lam: number): Setup {
  if (theory === "qed") {
    return { x0: Math.log10(M_E), g0: 1 / 137.036, b: QED_B(1), x: [-4, 290], y: [0, 0.0315], xStep: 50, yStep: 0.01, name: "α", unit: " GeV" };
  }
  if (theory === "qcd") {
    return { x0: Math.log10(M_Z), g0: 0.118, b: QCD_B(5), x: [-1.5, 19], y: [0, 1.05], xStep: 5, yStep: 0.2, name: "αₛ", unit: " GeV" };
  }
  const pole = landauLog(lam, B_PHI4) / Math.LN10;
  const xmax = Math.min(60, Math.max(3, Math.ceil(1.15 * pole)));
  const xStep = xmax > 40 ? 20 : xmax > 20 ? 10 : xmax > 8 ? 2 : 1;
  const ymax = 4 * lam;
  return { x0: 0, g0: lam, b: B_PHI4, x: [-4, xmax], y: [0, 1.05 * ymax], xStep, yStep: niceStep(ymax), name: "λ", unit: " μ₀" };
}

function niceStep(span: number) {
  const raw = span / 5, p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : 5) * p;
}

export default function RunningCoupling() {
  const C = useColors();
  const [theory, setTheory] = useState<Theory>("phi4");
  const [lam, setLam] = useState(3);
  const [mu, setMu] = useState<Record<Theory, number>>({ phi4: 3, qed: Math.log10(M_Z), qcd: Math.log10(M_Z) });
  usePreset((p) => {
    const t: Theory = p.theory === "qed" || p.theory === "qcd" || p.theory === "phi4" ? p.theory : theory;
    const g = presetNumber(p, "g"), m = presetNumber(p, "mu");
    setTheory(t);
    if (g !== undefined) setLam(g);
    if (m !== undefined) setMu((s) => ({ ...s, [t]: m }));
  });

  const S = setup(theory, lam);
  const ln = (x: number) => (x - S.x0) * Math.LN10;
  const g = (x: number) => runOneLoop(S.g0, S.b, ln(x));
  const fo = (x: number) => fixedOrder(S.g0, S.b, ln(x));
  const pole = S.x0 + landauLog(S.g0, S.b) / Math.LN10;
  const cursor = Math.min(S.x[1], Math.max(S.x[0], mu[theory]));
  const ymax = S.y[1];
  const clamp = (v: number) => Math.max(S.y[0] - ymax, Math.min(2 * ymax, v));
  // the resummed curve exists only on the near side of the pole
  const dom: [number, number] = S.b > 0 ? [S.x[0], Math.min(S.x[1], pole - 1e-3)] : [Math.max(S.x[0], pole + 1e-3), S.x[1]];
  const gc = g(cursor);
  const fmtG = (v: number) => (Number.isNaN(v) ? "beyond the pole" : theory === "qed" ? `${v.toFixed(5)} = 1/${(1 / v).toFixed(2)}` : v.toPrecision(4));
  const fmtX = (x: number) => (theory === "phi4" ? `μ = ${fmtScale(x)} μ₀` : `μ = ${fmtScale(x)} GeV`);

  return (
    <AppletLayout
      views={
        <View
          label={
            theory === "phi4"
              ? `λ(μ) in φ⁴ theory against the scale μ, starting from λ = ${lam} at μ₀ (log scale across)`
              : theory === "qed"
                ? "QED with the electron only: α(μ) from α = 1/137.036 at the electron mass, against μ in GeV"
                : "QCD with five quarks: αₛ(μ) from αₛ = 0.118 at the Z mass, against μ in GeV"
          }
          legend={[
            { label: "one loop, solved exactly", color: C.primary },
            { label: "first correction only", color: C.secondary, dashed: true },
            { label: S.b > 0 ? "Landau pole" : "where αₛ blows up", color: C.error, dashed: true },
            ...(theory === "qed" ? [{ label: "measured at m_Z (all charged particles)", color: C.accent, dot: true }] : []),
            { label: "your μ", color: C.muted },
          ]}
        >
          <Plot x={S.x} y={S.y} height={320} xStep={S.xStep} yStep={S.yStep} xLabels={(n) => pow10(n)}>
            <MPlot.OfX y={(x) => clamp(fo(x))} domain={S.x} color={C.secondary} style="dashed" weight={2} />
            <MPlot.OfX y={(x) => clamp(g(x))} domain={dom} color={C.primary} weight={2.5} />
            {pole > S.x[0] && pole < S.x[1] && <Line.Segment point1={[pole, S.y[0]]} point2={[pole, S.y[1]]} color={C.error} style="dashed" />}
            <Point x={S.x0} y={S.g0} color={C.primary} />
            {theory === "qed" && <Point x={Math.log10(M_Z)} y={1 / 128} color={C.accent} />}
            <Line.Segment point1={[cursor, S.y[0]]} point2={[cursor, S.y[1]]} color={C.muted} style="dashed" />
          </Plot>
        </View>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented
              label="Theory"
              value={theory}
              onChange={setTheory}
              options={[
                { value: "phi4" as const, label: "φ⁴" },
                { value: "qed" as const, label: "QED" },
                { value: "qcd" as const, label: "QCD" },
              ]}
            />
            {theory === "phi4" && (
              <Slider label="Coupling at the reference scale, λ(μ₀)" value={lam} onChange={setLam} min={0.2} max={12} step={0.1} format={(v) => v.toFixed(1)} />
            )}
            <Slider
              label={`Scale μ (log scale, ${theory === "phi4" ? "units of μ₀" : "GeV"})`}
              value={cursor}
              onChange={(v) => setMu((s) => ({ ...s, [theory]: v }))}
              min={S.x[0]}
              max={S.x[1]}
              step={theory === "qed" ? 0.5 : 0.05}
              format={fmtScale}
            />
          </ControlGroup>
          <Readouts
            items={[
              { label: `${S.name} at ${fmtX(cursor)}`, value: fmtG(gc) },
              { label: `First correction only, g + bg² log(μ/μ₀), g = ${S.name}(μ₀)`, value: fmtG(fo(cursor)) },
              {
                label: S.b > 0 ? "Landau pole" : "Where αₛ blows up (one loop)",
                value: `μ ≈ ${fmtScale(pole)}${S.unit}`,
              },
              { label: "b in μ dg/dμ = b g²", value: theory === "phi4" ? "3/16π² = 0.0190" : theory === "qed" ? "2/3π = 0.212" : "−(11 − 10/3)/2π = −1.220" },
              ...(theory === "qed" ? [{ label: "Measured α(m_Z)", value: "≈ 1/128 (muon, tau and quarks also contribute)" }] : []),
            ]}
          />
        </>
      }
    />
  );
}

/** 10^x written readably, for scales that span hundreds of decades. */
function fmtScale(x: number) {
  if (x > -3 && x < 4) return Number((10 ** x).toPrecision(3)).toString();
  const e = Math.floor(x), m = 10 ** (x - e);
  return `${m.toFixed(1)}×${pow10(e)}`;
}

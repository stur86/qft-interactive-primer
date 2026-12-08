/**
 * The Euclidean path integral of one particle, by Metropolis Monte Carlo:
 * live paths x(τ), the histogram of x against the exact |ψ|², and the
 * correlator ⟨x(τ)x(0)⟩, whose decay gives E₁ − E₀.
 */
import { useMemo, useRef, useState } from "react";
import {
  AppletLayout, View, Slider, Segmented, ControlGroup, PlayControls, Readouts,
  useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO, type Colors,
} from "../kit";
import {
  PathMC, spectrum, thermalDensity, thermalCorrelator, thermalEnergy, gapFromRatio, V,
  HIST_LO, HIST_HI, HIST_BINS, THERMALISE, type Potential, type Spectrum,
} from "./euclidean";

const NMAX = 400;
/** Time per frame spent sweeping, in ms. */
const BUDGET = 7;
const SNAPSHOTS = 4;
/** Times between which the gap is read off the correlator. */
const T1 = 0.5, T2 = 1.5;

type Kind = Potential["kind"];

export default function EuclideanOscillator() {
  const C = useColors();
  const [kind, setKind] = useState<Kind>("harmonic");
  const [f, setF] = useState(1.4);
  const [a, setA] = useState(0.25);
  const [beta, setBeta] = useState(20);
  const [seed, setSeed] = useState(1);
  const [playing, setPlaying] = usePlaying();
  const [, setTick] = useState(0);
  usePreset((p) => {
    if (p.pot === "harmonic" || p.pot === "double") setKind(p.pot);
    const ff = presetNumber(p, "f"), aa = presetNumber(p, "a"), bb = presetNumber(p, "beta");
    if (ff !== undefined) setF(ff);
    if (aa !== undefined) setA(aa);
    if (bb !== undefined) setBeta(bb);
    setPlaying(true);
  });

  const pot: Potential = useMemo(() => (kind === "harmonic" ? { kind } : { kind, f }), [kind, f]);
  const N = Math.max(4, Math.min(NMAX, Math.round(beta / a)));
  const betaUsed = N * a;

  // a new simulation whenever the parameters change
  const sim = useRef<{ mc: PathMC; snaps: Float64Array[]; key: string } | null>(null);
  const key = `${kind}|${f}|${a}|${N}|${seed}`;
  if (!sim.current || sim.current.key !== key) sim.current = { mc: new PathMC(pot, N, a, seed), snaps: [], key };
  const { mc, snaps } = sim.current;

  const spec = useMemo(() => spectrum(pot), [pot]);
  const rho = useMemo(() => thermalDensity(spec, betaUsed), [spec, betaUsed]);
  const exactE = useMemo(() => thermalEnergy(spec, betaUsed), [spec, betaUsed]);
  const tauMax = (mc.nTau - 1) * a;
  const exactC = useMemo(() => Array.from({ length: 121 }, (_, i) => thermalCorrelator(spec, betaUsed, (tauMax * i) / 120)), [spec, betaUsed, tauMax]);

  const [pathRef, redrawPath] = useCanvas((g, W, H) => drawPaths(g, W, H, C, mc, snaps, spec, rho, pot));
  const [corrRef, redrawCorr] = useCanvas((g, W, H) => drawCorrelator(g, W, H, C, mc, exactC, tauMax));

  useAnimationFrame(() => {
    const t0 = performance.now();
    do {
      mc.sweep();
      if (mc.sweeps % 25 === 0) {
        snaps.push(Float64Array.from(mc.x));
        if (snaps.length > SNAPSHOTS) snaps.shift();
      }
    } while (performance.now() - t0 < BUDGET);
    redrawPath();
    redrawCorr();
    setTick((t) => t + 1);
  }, playing);

  // the gap, read off the correlator at two times (the same estimate on the exact curve)
  const i1 = Math.round(T1 / a), i2 = Math.round(T2 / a);
  const canGap = i2 < mc.nTau && i2 > i1;
  const gapMc = canGap && mc.corr[i2]!.count > 1 ? gapFromRatio(mc.corr[i1]!.mean, mc.corr[i2]!.mean, i1 * a, i2 * a, betaUsed) : null;
  const gapCurve = canGap ? gapFromRatio(thermalCorrelator(spec, betaUsed, i1 * a), thermalCorrelator(spec, betaUsed, i2 * a), i1 * a, i2 * a, betaUsed) : null;
  const thermalising = mc.sweeps <= THERMALISE;
  const pm = (b: { mean: number; error: number; count: number }, d = 3) =>
    thermalising ? "thermalising…" : b.count < 2 ? "…" : `${b.mean.toFixed(d)} ± ${b.error.toFixed(d)}`;

  return (
    <AppletLayout
      views={
        <>
          <View
            label={`Paths x(τ) on ${N} time slices, τ from 0 to β = ${betaUsed.toFixed(1)} (periodic), and where x is found`}
            legend={[
              { label: "current path", color: C.primary },
              { label: "earlier paths", color: C.alpha("primary", 0.3) },
              { label: "histogram of x, all slices", color: C.alpha("primary", 0.45) },
              { label: "exact probability density", color: C.secondary },
              { label: "V(x)", color: C.muted, dashed: true },
            ]}
          >
            <canvas ref={pathRef} className="w-full block" style={{ height: 380 }} aria-label="Sampled paths and the histogram of positions" />
          </View>
          <View
            label="Correlator ⟨x(τ) x(0)⟩ (log scale): its slope is −(E₁ − E₀)"
            legend={[
              { label: "Monte Carlo, ±1σ", color: C.primary, dot: true },
              { label: "exact, continuous τ", color: C.secondary },
            ]}
          >
            <canvas ref={corrRef} className="w-full block" style={{ height: 200 }} aria-label="Correlator against Euclidean time" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} onRestart={() => setSeed((s) => s + 1)} />
            <Segmented
              label="Potential"
              value={kind}
              onChange={setKind}
              options={[
                { value: "harmonic" as const, label: "Harmonic, ω = 1" },
                { value: "double" as const, label: "Double well" },
              ]}
            />
            {kind === "double" && <Slider label="Well position f (minima at ±f)" value={f} onChange={setF} min={0} max={2} step={0.05} format={(v) => v.toFixed(2)} />}
            <Slider label="Slice spacing a" value={a} onChange={setA} min={0.05} max={1} step={0.05} format={(v) => v.toFixed(2)} />
            <Slider label="Total Euclidean time β" value={beta} onChange={setBeta} min={1} max={40} step={0.5} format={(v) => v.toFixed(1)} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Sweeps, acceptance", value: `${mc.sweeps.toLocaleString()}, ${(100 * mc.acceptance).toFixed(0)}%` },
              { label: "⟨x²⟩, Monte Carlo", value: pm(mc.x2) },
              { label: "⟨x²⟩, exact", value: thermalCorrelator(spec, betaUsed, 0).toFixed(3) },
              { label: "Energy ⟨V + ½xV′⟩, Monte Carlo", value: pm(mc.energy) },
              { label: "Energy, exact (E₀ = " + spec.E[0]!.toFixed(3) + ")", value: exactE.toFixed(3) },
              { label: `E₁ − E₀ from the correlator at τ = ${(i1 * a).toFixed(2)}, ${(i2 * a).toFixed(2)}`, value: thermalising ? "thermalising…" : gapMc === null ? "—" : gapMc.toFixed(3) },
              { label: "Same, from the exact correlator", value: gapCurve === null ? "—" : gapCurve.toFixed(3) },
              { label: "E₁ − E₀, exact", value: (spec.E[1]! - spec.E[0]!).toFixed(3) },
            ]}
          />
        </>
      }
    />
  );
}

// ------------------------------------------------------------------ drawing

function drawPaths(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, mc: PathMC, snaps: Float64Array[], spec: Spectrum, rho: Float64Array, pot: Potential) {
  const pad = { l: 34, r: 10, t: 8 };
  const w = W - pad.l - pad.r;
  const hDens = 92, gap = 26;
  const hPath = H - pad.t - hDens - gap - 18;
  const X = (x: number) => pad.l + ((x - HIST_LO) / (HIST_HI - HIST_LO)) * w;
  const N = mc.N;
  const Yp = (j: number) => pad.t + hPath - (j / N) * hPath;

  // path panel
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.strokeRect(pad.l + 0.5, pad.t + 0.5, w - 1, hPath - 1);
  g.beginPath();
  g.moveTo(X(0), pad.t);
  g.lineTo(X(0), pad.t + hPath);
  g.stroke();
  if (pot.kind === "double" && pot.f > 0) {
    g.setLineDash([4, 4]);
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(X(s * pot.f), pad.t);
      g.lineTo(X(s * pot.f), pad.t + hPath);
      g.stroke();
    }
    g.setLineDash([]);
  }
  const path = (x: Float64Array, color: string, lw: number) => {
    g.strokeStyle = color;
    g.lineWidth = lw;
    g.beginPath();
    for (let j = 0; j <= N; j++) {
      const v = Math.max(HIST_LO, Math.min(HIST_HI, x[j % N]!));
      if (j === 0) g.moveTo(X(v), Yp(j));
      else g.lineTo(X(v), Yp(j));
    }
    g.stroke();
  };
  snaps.forEach((s) => path(s, C.alpha("primary", 0.25), 1));
  path(mc.x, C.primary, 1.6);
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "right";
  g.fillText("β", pad.l - 5, pad.t + 10);
  g.fillText("0", pad.l - 5, pad.t + hPath);
  g.save();
  g.translate(pad.l - 14, pad.t + hPath / 2);
  g.rotate(-Math.PI / 2);
  g.textAlign = "center";
  g.fillText("τ ↑", 0, 0);
  g.restore();

  // density panel
  const y0 = pad.t + hPath + gap;
  const binW = (HIST_HI - HIST_LO) / HIST_BINS;
  let top = 0;
  for (const r of rho) top = Math.max(top, r);
  const dens = Array.from(mc.hist, (c) => (mc.histCount ? c / (mc.histCount * binW) : 0));
  for (const d of dens) top = Math.max(top, d);
  top *= 1.1;
  const Yd = (v: number) => y0 + hDens - (v / top) * hDens;
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(pad.l, y0 + hDens + 0.5);
  g.lineTo(pad.l + w, y0 + hDens + 0.5);
  g.stroke();
  // V(x), scaled into the panel
  g.strokeStyle = C.muted;
  g.setLineDash([4, 3]);
  g.beginPath();
  const vTop = Math.max(2, V(pot, pot.kind === "double" ? 0 : 1.5) * 1.6);
  let pen = false;
  for (let i = 0; i <= 200; i++) {
    const x = HIST_LO + ((HIST_HI - HIST_LO) * i) / 200;
    const u = V(pot, x) / vTop;
    // draw only the part of V that fits in the panel
    if (u > 1) {
      pen = false;
      continue;
    }
    const y = y0 + hDens - u * hDens;
    if (!pen) g.moveTo(X(x), y);
    else g.lineTo(X(x), y);
    pen = true;
  }
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = C.alpha("primary", 0.4);
  dens.forEach((d, i) => {
    if (d <= 0) return;
    const xa = X(HIST_LO + i * binW), xb = X(HIST_LO + (i + 1) * binW);
    g.fillRect(xa, Yd(d), xb - xa - 0.5, y0 + hDens - Yd(d));
  });
  g.strokeStyle = C.secondary;
  g.lineWidth = 2;
  g.beginPath();
  let started = false;
  spec.xs.forEach((x, i) => {
    if (x < HIST_LO || x > HIST_HI) return;
    if (!started) (g.moveTo(X(x), Yd(rho[i]!)), (started = true));
    else g.lineTo(X(x), Yd(rho[i]!));
  });
  g.stroke();
  // x axis
  g.fillStyle = C.muted;
  g.textAlign = "center";
  for (const v of [-3, -2, -1, 0, 1, 2, 3]) g.fillText(String(v), X(v), y0 + hDens + 13);
  g.fillText("x →", pad.l + w - 12, y0 - 6);
}

function drawCorrelator(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, mc: PathMC, exact: number[], tauMax: number) {
  const pad = { l: 44, r: 12, t: 8, b: 22 };
  const w = W - pad.l - pad.r, h = H - pad.t - pad.b;
  const pos = exact.filter((v) => v > 0);
  const hi = Math.log10(Math.max(...pos)) + 0.25;
  const lo = Math.max(hi - 4.5, Math.log10(Math.min(...pos)) - 0.5);
  const X = (t: number) => pad.l + (t / tauMax) * w;
  const Y = (v: number) => pad.t + h - ((Math.log10(v) - lo) / (hi - lo)) * h;
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.strokeRect(pad.l + 0.5, pad.t + 0.5, w - 1, h - 1);
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "right";
  for (let e = Math.ceil(lo); e <= Math.floor(hi); e++) {
    g.strokeStyle = C.line;
    g.beginPath();
    g.moveTo(pad.l, Y(10 ** e));
    g.lineTo(pad.l + w, Y(10 ** e));
    g.stroke();
    g.fillText(e === 0 ? "1" : `10${e < 0 ? "⁻" : ""}${"⁰¹²³⁴⁵⁶⁷⁸⁹"[Math.abs(e)]}`, pad.l - 5, Y(10 ** e) + 4);
  }
  g.textAlign = "center";
  const step = tauMax > 4 ? 1 : 0.5;
  for (let t = 0; t <= tauMax + 1e-9; t += step) g.fillText(String(t), X(t), pad.t + h + 14);
  g.textAlign = "right";
  g.fillText("τ →", pad.l + w - 2, pad.t + h - 6);

  g.save();
  g.beginPath();
  g.rect(pad.l, pad.t, w, h);
  g.clip();
  g.strokeStyle = C.secondary;
  g.lineWidth = 2;
  g.beginPath();
  exact.forEach((v, i) => {
    const t = (tauMax * i) / (exact.length - 1);
    if (i === 0) g.moveTo(X(t), Y(Math.max(v, 1e-12)));
    else g.lineTo(X(t), Y(Math.max(v, 1e-12)));
  });
  g.stroke();
  g.strokeStyle = C.primary;
  g.fillStyle = C.primary;
  g.lineWidth = 1.2;
  mc.corr.forEach((b, i) => {
    if (b.count < 2 || !(b.mean > 0)) return;
    const t = i * mc.a, x = X(t);
    const e = Number.isFinite(b.error) ? b.error : 0;
    g.beginPath();
    g.moveTo(x, Y(b.mean + e));
    g.lineTo(x, Y(Math.max(b.mean - e, 10 ** (lo - 1))));
    g.stroke();
    g.beginPath();
    g.arc(x, Y(b.mean), 2.5, 0, 2 * Math.PI);
    g.fill();
  });
  g.restore();
}

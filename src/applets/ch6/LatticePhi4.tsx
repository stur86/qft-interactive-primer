/**
 * φ⁴ theory on a 64 × 64 Euclidean lattice, sampled live by Metropolis:
 * the field configuration, the magnetisation over time and its histogram.
 * Lowering m² through about −1.26 (λ = 6) orders the field.
 */
import { useRef, useState } from "react";
import {
  AppletLayout, View, Slider, Segmented, ControlGroup, PlayControls, Readouts,
  useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO, type Colors,
} from "../kit";
import { LatticePhi4 as Lattice, HISTORY, MBINS, M_MAX } from "./lattice";

const L = 64;
const LAMBDA = 6;
const BUDGET = 7;
/** Colour scale of the heat map: φ from −PHI to +PHI. */
const PHI = 2;
const M2C = -1.26;

type Start = "hot" | "cold";

export default function LatticePhi4() {
  const C = useColors();
  const [m2, setM2] = useState(-1.6);
  const [start, setStart] = useState<Start>("hot");
  const [playing, setPlaying] = usePlaying();
  const [, setTick] = useState(0);
  const sim = useRef<Lattice | null>(null);
  const seed = useRef(1);
  if (!sim.current) sim.current = new Lattice(L, m2, LAMBDA, seed.current, start);
  const lat = sim.current;

  const restart = (s: Start = start, m: number = m2) => {
    seed.current++;
    sim.current = new Lattice(L, m, LAMBDA, seed.current, s);
    setTick((t) => t + 1);
  };
  const changeM2 = (v: number) => {
    setM2(v);
    lat.m2 = v;
    lat.resetStats();
  };
  usePreset((p) => {
    const m = presetNumber(p, "m2");
    const s: Start = p.start === "cold" || p.start === "hot" ? p.start : start;
    if (m !== undefined) setM2(m);
    setStart(s);
    restart(s, m ?? m2);
    setPlaying(true);
  });

  const [fieldRef, redrawField] = useCanvas((g, W, H) => drawField(g, W, H, C, lat));
  const [traceRef, redrawTrace] = useCanvas((g, W, H) => drawTrace(g, W, H, C, lat));

  useAnimationFrame(() => {
    const t0 = performance.now();
    do lat.sweep();
    while (performance.now() - t0 < BUDGET);
    redrawField();
    redrawTrace();
    setTick((t) => t + 1);
  }, playing);

  const st = lat.stats();
  const phase = m2 < M2C - 0.08 ? "ordered" : m2 > M2C + 0.08 ? "disordered" : "near the transition";

  return (
    <AppletLayout
      views={
        <>
          <View label={`The field φ on a ${L} × ${L} lattice (periodic), sampled with weight e^(−S_E)`}>
            <canvas ref={fieldRef} className="w-full block" style={{ height: 320 }} aria-label="Heat map of the lattice field" />
          </View>
          <View
            label="Magnetisation M (the average of φ) after each sweep, and its histogram since the last change"
            legend={[
              { label: `last ${HISTORY} sweeps`, color: C.primary },
              { label: "histogram", color: C.alpha("primary", 0.45) },
              { label: "±v, minima of the potential", color: C.secondary, dashed: true },
            ]}
          >
            <canvas ref={traceRef} className="w-full block" style={{ height: 190 }} aria-label="Magnetisation against sweep number, with its histogram" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} onRestart={() => restart()} />
            <Slider label="Mass parameter m² (λ = 6)" value={m2} onChange={changeM2} min={-2.5} max={1} step={0.02} format={(v) => v.toFixed(2)} />
            <Segmented
              label="Restart from"
              value={start}
              onChange={(s) => (setStart(s), restart(s))}
              options={[
                { value: "hot" as const, label: "Random field" },
                { value: "cold" as const, label: "Ordered field" },
              ]}
            />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Sweeps (since last change)", value: `${lat.sweeps.toLocaleString()} (${lat.measured.toLocaleString()})` },
              { label: "Expected phase (transition near m² ≈ −1.26)", value: phase },
              { label: "⟨|M|⟩", value: lat.measured ? st.absM.toFixed(3) : "…" },
              { label: "Susceptibility V(⟨M²⟩ − ⟨|M|⟩²)", value: lat.measured > 10 ? st.chi.toFixed(1) : "…" },
              { label: "Classical minimum v = √(−6m²/λ)", value: lat.classicalMin().toFixed(3) },
              { label: "Acceptance", value: `${(100 * lat.acceptance).toFixed(0)}%` },
            ]}
          />
        </>
      }
    />
  );
}

// ------------------------------------------------------------------ drawing

const off = typeof document !== "undefined" ? document.createElement("canvas") : null;
const CB = 58;

function mix(C: Colors, v: number): [number, number, number] {
  const u = Math.max(-1, Math.min(1, v / PHI)), a = Math.abs(u);
  const bg = C.rgb.bg, tg = u >= 0 ? C.rgb.secondary : C.rgb.primary;
  return [bg[0] + (tg[0] - bg[0]) * a, bg[1] + (tg[1] - bg[1]) * a, bg[2] + (tg[2] - bg[2]) * a];
}

function drawField(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, lat: Lattice) {
  const S = Math.min(W - CB - 8, H - 8);
  const x0 = (W - CB - S) / 2, y0 = 4;
  off!.width = L;
  off!.height = L;
  const o = off!.getContext("2d")!;
  const img = o.createImageData(L, L);
  for (let i = 0; i < L * L; i++) {
    const [r, gg, b] = mix(C, lat.phi[i]!);
    img.data[4 * i] = r;
    img.data[4 * i + 1] = gg;
    img.data[4 * i + 2] = b;
    img.data[4 * i + 3] = 255;
  }
  o.putImageData(img, 0, 0);
  g.imageSmoothingEnabled = false;
  g.drawImage(off!, x0, y0, S, S);
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.strokeRect(x0 + 0.5, y0 + 0.5, S - 1, S - 1);
  // colour bar
  const bx = x0 + S + 10, bw = 10;
  for (let i = 0; i < S; i++) {
    const [r, gg, b] = mix(C, PHI * (1 - (2 * (i + 0.5)) / S));
    g.fillStyle = `rgb(${r},${gg},${b})`;
    g.fillRect(bx, y0 + i, bw, 1);
  }
  g.strokeRect(bx + 0.5, y0 + 0.5, bw - 1, S - 1);
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "left";
  for (const v of [PHI, PHI / 2, 0, -PHI / 2, -PHI]) g.fillText((v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v), bx + bw + 3, y0 + ((PHI - v) / (2 * PHI)) * S + 4);
}

function drawTrace(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, lat: Lattice) {
  const pad = { l: 34, r: 8, t: 6, b: 18 };
  const hw = Math.min(110, W * 0.25); // histogram width
  const w = W - pad.l - pad.r - hw - 8, h = H - pad.t - pad.b;
  const Y = (m: number) => pad.t + h / 2 - (m / M_MAX) * (h / 2);
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.strokeRect(pad.l + 0.5, pad.t + 0.5, w - 1, h - 1);
  g.beginPath();
  g.moveTo(pad.l, Y(0));
  g.lineTo(pad.l + w, Y(0));
  g.stroke();
  const v = lat.classicalMin();
  if (v > 0) {
    g.strokeStyle = C.secondary;
    g.setLineDash([5, 4]);
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(pad.l, Y(s * v));
      g.lineTo(W - pad.r, Y(s * v));
      g.stroke();
    }
    g.setLineDash([]);
  }
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "right";
  for (const m of [-2, -1, 0, 1, 2]) g.fillText(String(m), pad.l - 5, Y(m) + 4);
  g.textAlign = "center";
  g.fillText("sweeps →", pad.l + w / 2, H - 4);
  // trace
  const hist = lat.history;
  g.strokeStyle = C.primary;
  g.lineWidth = 1.4;
  g.beginPath();
  hist.forEach((m, i) => {
    const x = pad.l + (i / (HISTORY - 1)) * w;
    if (i === 0) g.moveTo(x, Y(m));
    else g.lineTo(x, Y(m));
  });
  g.stroke();
  // histogram, bins along M
  const hx = pad.l + w + 8;
  const top = Math.max(1, ...lat.hist);
  const bh = h / MBINS;
  g.fillStyle = C.alpha("primary", 0.45);
  lat.hist.forEach((c, i) => {
    if (c <= 0) return;
    const yTop = pad.t + h - (i + 1) * bh;
    g.fillRect(hx, yTop, (c / top) * hw, bh - 0.5);
  });
  g.strokeStyle = C.line;
  g.beginPath();
  g.moveTo(hx + 0.5, pad.t);
  g.lineTo(hx + 0.5, pad.t + h);
  g.stroke();
  g.fillStyle = C.muted;
  g.fillText("histogram", hx + hw / 2, H - 4);
}

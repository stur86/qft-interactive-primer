/**
 * A complex field on a three-dimensional lattice, sampled live. One slice is
 * drawn as arrows; the average over the whole lattice moves in its own plane.
 * (In two dimensions a continuous symmetry has no true ordered phase.)
 */
import { useRef, useState } from "react";
import {
  AppletLayout, View, Slider, Segmented, ControlGroup, PlayControls, Readouts,
  useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO, type Colors,
} from "../kit";
import { Lattice3 } from "./lattice3";

const LAMBDA = 1, SWEEPS = 4, TRAIL = 400, RANGE = 1.5;
const SIZES = [6, 12, 24];

/** A colour for each direction: a closed loop through three theme colours. */
function wheel(C: Colors, angle: number) {
  const stops = [C.rgb.primary, C.rgb.secondary, C.rgb.accent];
  const u = ((((angle / (2 * Math.PI)) % 1) + 1) % 1) * 3, i = Math.floor(u) % 3, f = u - Math.floor(u);
  const a = stops[i]!, b = stops[(i + 1) % 3]!;
  return `rgb(${a.map((x, k) => Math.round(x + f * (b[k]! - x))).join(",")})`;
}

export default function SsbLattice() {
  const C = useColors();
  const [mu2, setMu2] = useState(1.6);
  const [eps, setEps] = useState(0);
  const [L, setL] = useState(12);
  const [playing, setPlaying] = usePlaying();
  const [, setTick] = useState(0);
  const sim = useRef<Lattice3 | null>(null);
  if (!sim.current) sim.current = new Lattice3(L, LAMBDA);
  const lat = sim.current;
  const trail = useRef<[number, number][]>([]);
  const count = useRef(0);

  const forget = () => {
    count.current = 0;
    trail.current = [];
  };
  const restart = (size = L) => {
    sim.current = new Lattice3(size, LAMBDA);
    forget();
    setTick((n) => n + 1);
  };
  usePreset((p) => {
    const m = presetNumber(p, "mu2"), e = presetNumber(p, "eps"), s = presetNumber(p, "L");
    const size = s !== undefined && SIZES.includes(s) ? s : L;
    if (m !== undefined) setMu2(m);
    setEps(e ?? 0);
    setL(size);
    restart(size);
    setPlaying(true);
  });

  const [fieldRef, redrawField] = useCanvas((g, W, H) => {
    const f = sim.current!, n = f.L, side = Math.min(W, H), cell = side / n, x0 = (W - side) / 2, y0 = (H - side) / 2;
    g.lineWidth = Math.max(1.5, cell / 9);
    g.lineCap = "round";
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const i = x + n * y, a = f.a[i]!, b = f.b[i]!;
        const len = Math.min(0.46, 0.36 * Math.hypot(a, b)) * cell, t = Math.atan2(b, a);
        const cx = x0 + (x + 0.5) * cell, cy = y0 + (y + 0.5) * cell, dx = len * Math.cos(t), dy = -len * Math.sin(t);
        g.strokeStyle = g.fillStyle = wheel(C, t);
        g.beginPath();
        g.moveTo(cx - dx, cy - dy);
        g.lineTo(cx + dx, cy + dy);
        g.stroke();
        g.beginPath();
        g.arc(cx + dx, cy + dy, g.lineWidth * 1.3, 0, 2 * Math.PI);
        g.fill();
      }
  });

  const [planeRef, redrawPlane] = useCanvas((g, W, H) => {
    const unit = Math.min(W, H) / (2 * RANGE), cx = W / 2, cy = H / 2, v = Math.sqrt(mu2 / LAMBDA);
    g.strokeStyle = C.line;
    g.beginPath();
    g.moveTo(cx - RANGE * unit, cy);
    g.lineTo(cx + RANGE * unit, cy);
    g.moveTo(cx, 0);
    g.lineTo(cx, H);
    g.stroke();
    g.setLineDash([4, 4]);
    g.strokeStyle = C.muted;
    g.beginPath();
    g.arc(cx, cy, v * unit, 0, 2 * Math.PI);
    g.stroke();
    g.setLineDash([]);
    g.strokeStyle = C.alpha("primary", 0.45);
    g.lineWidth = 1.5;
    g.beginPath();
    for (const [x, y] of trail.current) g.lineTo(cx + x * unit, cy - y * unit);
    g.stroke();
    const [x, y] = sim.current!.mean();
    g.strokeStyle = g.fillStyle = wheel(C, Math.atan2(y, x));
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + x * unit, cy - y * unit);
    g.stroke();
    g.beginPath();
    g.arc(cx + x * unit, cy - y * unit, 6, 0, 2 * Math.PI);
    g.fill();
    g.fillStyle = C.fg;
    g.font = MONO;
    g.textAlign = "left";
    g.fillText("M₂", cx + 5, 12);
    g.fillText("M₁", cx + RANGE * unit - 14, cy + 14);
  });

  useAnimationFrame(() => {
    for (let k = 0; k < SWEEPS; k++) {
      lat.update(lat.V, mu2, eps);
      count.current++;
      trail.current.push(lat.mean());
    }
    trail.current.splice(0, Math.max(0, trail.current.length - TRAIL));
    redrawField();
    redrawPlane();
    setTick((n) => n + 1);
  }, playing);

  const m = lat.mean(), n = trail.current.length, abs = trail.current.reduce((sum, p) => sum + Math.hypot(...p), 0);
  return (
    <AppletLayout
      views={
        <>
          <View label={`One ${L} × ${L} slice of a ${L} × ${L} × ${L} lattice: each arrow (dot = its head) is the field (φ₁, φ₂) at one site`}>
            <canvas ref={fieldRef} className="w-full block" style={{ height: 330 }} aria-label="Slice of the lattice field, drawn as arrows coloured by direction" />
          </View>
          <View
            label="M, the average arrow of the whole lattice, in field space"
            legend={[
              { label: `last ${TRAIL} sweeps`, color: C.alpha("primary", 0.45) },
              { label: "|φ| = μ/√λ, minimum of the potential", color: C.muted, dashed: true },
            ]}
          >
            <canvas ref={planeRef} className="w-full block" style={{ height: 240 }} aria-label="Path of the average field in field space" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} onRestart={() => restart()} />
            <Slider label="Depth of the hat, μ² (λ = 1)" value={mu2} onChange={(x) => (setMu2(x), forget())} min={0} max={2} step={0.05} format={(x) => x.toFixed(2)} />
            <Slider label="Tilt of the hat towards φ₁, ε" value={eps} onChange={(x) => (setEps(x), forget())} min={0} max={0.1} step={0.005} format={(x) => x.toFixed(3)} />
            <Segmented label="Sites along each side" value={L} options={SIZES.map((s) => ({ value: s, label: String(s) }))} onChange={(s) => (setL(s), restart(s))} />
          </ControlGroup>
          <Readouts
            items={[
              { label: `Length of M, average over the last ${TRAIL} sweeps`, value: n ? (abs / n).toFixed(3) : "…" },
              { label: "Direction of M now", value: `${Math.round((Math.atan2(m[1], m[0]) * 180) / Math.PI) || 0}°`.replace("-", "−") },
              { label: "Classical length μ/√λ", value: Math.sqrt(mu2 / LAMBDA).toFixed(3) },
              { label: "Sweeps since the last change", value: count.current.toLocaleString("en-GB") },
            ]}
          />
        </>
      }
    />
  );
}

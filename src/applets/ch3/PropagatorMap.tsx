/**
 * The vacuum two-point function D(x) = <0|φ(x)φ(0)|0> over the (x, t) plane:
 * real and imaginary parts from the closed Bessel-function forms, the light cone,
 * and a log-scale slice at fixed time.
 */
import { useMemo, useState } from "react";
import { AppletLayout, View, Slider, Segmented, ControlGroup, Readouts, useCanvas, useColors, MONO, type Colors, usePreset, presetNumber } from "../kit";
import { wightman, log10WightmanSpacelike } from "./propagator";

const L = 6; // half-width of the plotted region (x and t)
const NG = 220; // heat-map resolution
const LO = -6, HI = -0.5; // log10 range of the colour scale

type Part = "re" | "im";

function value(m: number, t: number, x: number, part: Part) {
  const d = wightman(m, t, Math.abs(x));
  return part === "re" ? d.re : d.im;
}

/** Signed, log-compressed value in [−1, 1] for colouring. */
function shade(v: number) {
  if (!Number.isFinite(v) || v === 0) return 0;
  const s = (Math.log10(Math.abs(v)) - LO) / (HI - LO);
  return Math.sign(v) * Math.max(0, Math.min(1, s));
}

const fmtE = (v: number) => (!Number.isFinite(v) ? "—" : v === 0 ? "0 (exactly)" : v.toExponential(2));

export default function PropagatorMap() {
  const C = useColors();
  const [m, setM] = useState(1);
  const [part, setPart] = useState<Part>("re");
  const [t0, setT0] = useState(0);
  const [xp, setXp] = useState(2.5);
  usePreset((p) => {
    if (p.part === "re" || p.part === "im") setPart(p.part);
    const pm = presetNumber(p, "m"), pt = presetNumber(p, "t"), px = presetNumber(p, "x");
    if (pm !== undefined) setM(pm);
    if (pt !== undefined) setT0(pt);
    if (px !== undefined) setXp(px);
  });

  // Shaded grid, recomputed only when the mass or the part changes.
  const grid = useMemo(() => {
    const g = new Float32Array(NG * NG);
    for (let i = 0; i < NG; i++) {
      const t = L - ((i + 0.5) * 2 * L) / NG; // row 0 = top = latest time
      for (let j = 0; j < NG; j++) {
        const x = -L + ((j + 0.5) * 2 * L) / NG;
        g[i * NG + j] = shade(value(m, t, x, part));
      }
    }
    return g;
  }, [m, part]);

  const [mapRef] = useCanvas((g, W, H) => drawMap(g, W, H, grid, C, m, part, t0, xp));
  const [sliceRef] = useCanvas((g, W, H) => drawSlice(g, W, H, C, m, t0, xp));

  const d = wightman(m, t0, Math.abs(xp));
  const x2 = t0 * t0 - xp * xp;
  const sep = Math.abs(x2) < 1e-9 ? "on the light cone" : x2 > 0 ? (t0 > 0 ? "timelike, future" : "timelike, past") : "spacelike";

  return (
    <AppletLayout
      views={
        <>
          <View
            label={`${part === "re" ? "Re D" : "Im D"} over the (x, t) plane, from the origin. Orange +, blue −, log colour scale (each step of shade ≈ ×10)`}
            legend={[
              { label: "light cone", color: C.muted, dashed: true },
              { label: `slice t = ${t0.toFixed(1)}`, color: C.accent },
              { label: "probe point", color: C.fg, dot: true },
            ]}
          >
            <canvas ref={mapRef} className="w-full h-80 block" />
          </View>
          <View
            label={`Slice at t = ${t0.toFixed(1)}: log₁₀|D| against x`}
            legend={[
              { label: "|Re D|", color: C.fg },
              { label: "|Im D|", color: C.accent },
              ...(m > 0 ? [{ label: "slope of exp(−mρ)", color: C.muted, dashed: true }] : []),
            ]}
          >
            <canvas ref={sliceRef} className="w-full h-52 block" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented label="Show" value={part} onChange={setPart} options={[{ value: "re", label: "Re D" }, { value: "im", label: "Im D = −i⟨[φ,φ]⟩/2" }]} />
            <Slider label="Mass m" value={m} onChange={setM} min={0} max={3} step={0.05} format={(v) => v.toFixed(2)} />
            <Slider label="Slice time t" value={t0} onChange={setT0} min={-5} max={5} step={0.1} format={(v) => v.toFixed(1)} />
            <Slider label="Probe position x" value={xp} onChange={setXp} min={-5.5} max={5.5} step={0.1} format={(v) => v.toFixed(1)} />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Range 1/m (Compton wavelength)", value: m > 0 ? (1 / m).toFixed(2) : "∞" },
              { label: "Probe separation x² = t² − x²", value: `${x2.toFixed(2)} (${sep})` },
              { label: "Re D at the probe", value: fmtE(d.re) },
              { label: "Im D at the probe", value: fmtE(d.im) },
              { label: "⟨[φ(x), φ(0)]⟩ = 2i Im D", value: Number.isFinite(d.im) ? (d.im === 0 ? "0 (exactly)" : `${(2 * d.im).toExponential(2)} i`) : "—" },
            ]}
          />
        </>
      }
    />
  );
}

// ------------------------------------------------------------------ drawing

const off = typeof document !== "undefined" ? document.createElement("canvas") : null;

const CB = 64;

function square(W: number, H: number) {
  // CB: room on the right for the colour bar
  const S = Math.min(W - 16 - CB, H - 22);
  const x0 = (W - CB - S) / 2, y0 = 4;
  return { S, x0, y0, X: (x: number) => x0 + ((x + L) / (2 * L)) * S, Y: (t: number) => y0 + ((L - t) / (2 * L)) * S };
}

/** Vertical colour bar for the signed log scale: + at the top, − at the bottom. */
function drawColourBar(g: CanvasRenderingContext2D, bx: number, y0: number, S: number, C: Colors, part: Part) {
  const bw = 10, bg = C.rgb.bg;
  for (let i = 0; i < S; i++) {
    const u = 1 - (2 * (i + 0.5)) / S, a = Math.abs(u), tg = u >= 0 ? C.rgb.secondary : C.rgb.primary;
    g.fillStyle = `rgb(${bg[0] + (tg[0] - bg[0]) * a},${bg[1] + (tg[1] - bg[1]) * a},${bg[2] + (tg[2] - bg[2]) * a})`;
    g.fillRect(bx, y0 + i, bw, 1);
  }
  g.strokeStyle = C.line; g.lineWidth = 1; g.strokeRect(bx + 0.5, y0 + 0.5, bw - 1, S - 1);
  g.font = MONO; g.fillStyle = C.muted; g.textAlign = "left";
  const Yu = (u: number) => y0 + ((1 - u) / 2) * S;
  for (const e of [-1, -3, -5]) {
    const u = (e - LO) / (HI - LO);
    for (const sg of [1, -1]) g.fillText(`${sg > 0 ? "+" : "−"}10${e === -1 ? "⁻¹" : e === -3 ? "⁻³" : "⁻⁵"}`, bx + bw + 3, Yu(sg * u) + 4);
  }
  g.fillText("0", bx + bw + 3, Yu(0) + 4);
  g.textAlign = "center"; g.fillText(part === "re" ? "Re D" : "Im D", bx + bw / 2, y0 + S + 14);
}

function drawMap(g: CanvasRenderingContext2D, W: number, H: number, grid: Float32Array, C: Colors, m: number, part: Part, t0: number, xp: number) {
  const { S, x0, y0, X, Y } = square(W, H);
  off!.width = NG; off!.height = NG;
  const o = off!.getContext("2d")!;
  const img = o.createImageData(NG, NG);
  const bg = C.rgb.bg, pos = C.rgb.secondary, neg = C.rgb.primary;
  for (let k = 0; k < NG * NG; k++) {
    const v = grid[k]!, a = Math.abs(v), tg = v >= 0 ? pos : neg;
    img.data[4 * k] = bg[0] + (tg[0] - bg[0]) * a;
    img.data[4 * k + 1] = bg[1] + (tg[1] - bg[1]) * a;
    img.data[4 * k + 2] = bg[2] + (tg[2] - bg[2]) * a;
    img.data[4 * k + 3] = 255;
  }
  o.putImageData(img, 0, 0);
  g.imageSmoothingEnabled = true;
  g.drawImage(off!, x0, y0, S, S);
  g.strokeStyle = C.line; g.strokeRect(x0 + 0.5, y0 + 0.5, S - 1, S - 1);
  drawColourBar(g, x0 + S + 10, y0, S, C, part);

  // light cone; for Im D it also carries a δ(x²) term
  const onCone = part === "im";
  g.setLineDash(onCone ? [] : [5, 4]);
  g.strokeStyle = onCone ? C.alpha("fg", 0.75) : C.muted; g.lineWidth = onCone ? 2 : 1.2;
  g.beginPath(); g.moveTo(X(-L), Y(-L)); g.lineTo(X(L), Y(L)); g.moveTo(X(-L), Y(L)); g.lineTo(X(L), Y(-L)); g.stroke();
  g.setLineDash([]);

  // slice and probe
  g.strokeStyle = C.accent; g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(X(-L), Y(t0)); g.lineTo(X(L), Y(t0)); g.stroke();
  g.fillStyle = C.fg; g.strokeStyle = C.bg; g.lineWidth = 2;
  g.beginPath(); g.arc(X(xp), Y(t0), 5, 0, 2 * Math.PI); g.fill(); g.stroke();

  g.font = MONO; g.lineJoin = "round";
  // labels over the heat map get a halo in the background colour
  const label = (s: string, x: number, y: number) => {
    g.strokeStyle = C.bg; g.lineWidth = 3; g.strokeText(s, x, y);
    g.fillStyle = C.fg; g.fillText(s, x, y);
  };
  g.fillStyle = C.muted; g.textAlign = "center"; g.fillText(`x → (from −${L} to ${L})`, x0 + S / 2, y0 + S + 14);
  g.textAlign = "left"; label("t ↑", x0 + 4, y0 + 12);
  g.textAlign = "right";
  if (onCone) label(m === 0 ? "m = 0: Im D lives only on the cone" : "line on the cone: δ(x²) term", x0 + S - 4, y0 + 12);
  else if (m > 0) label(`1/m = ${(1 / m).toFixed(2)}`, x0 + S - 4, y0 + 12);
}

function drawSlice(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, m: number, t0: number, xp: number) {
  const Lp = 34, R = 10, T = 8, B = 18, w = W - Lp - R, h = H - T - B;
  const YMIN = -8, YMAX = 1;
  const X = (x: number) => Lp + (w * x) / L;
  const Y = (y: number) => T + h - (h * (y - YMIN)) / (YMAX - YMIN);
  g.strokeStyle = C.line; g.lineWidth = 1;
  g.beginPath(); g.moveTo(Lp, T); g.lineTo(Lp, T + h); g.lineTo(Lp + w, T + h); g.stroke();
  g.fillStyle = C.muted; g.font = MONO; g.textAlign = "right";
  for (let y = YMIN; y <= YMAX; y += 2) {
    g.fillText(String(y), Lp - 4, Y(y) + 4);
    g.strokeStyle = C.line; g.beginPath(); g.moveTo(Lp, Y(y)); g.lineTo(Lp + w, Y(y)); g.stroke();
  }
  g.textAlign = "center";
  for (let x = 0; x < L; x++) g.fillText(String(x), X(x), H - 4);

  g.save(); g.beginPath(); g.rect(Lp, T, w, h); g.clip();
  // the cone at |x| = |t0|
  const xc = Math.abs(t0);
  if (xc > 0) {
    g.setLineDash([5, 4]); g.strokeStyle = C.muted;
    g.beginPath(); g.moveTo(X(xc), T); g.lineTo(X(xc), T + h); g.stroke(); g.setLineDash([]);
    g.fillStyle = C.alpha("fg", 0.05); g.fillRect(Lp, T, X(xc) - Lp, h);
  }
  const curve = (f: (x: number) => number, col: string) => {
    g.strokeStyle = col; g.lineWidth = 1.6; g.beginPath();
    let pen = false;
    for (let i = 0; i <= 700; i++) {
      const x = (L * (i + 0.5)) / 701;
      const v = f(x);
      if (!Number.isFinite(v) || v === 0) { pen = false; continue; }
      const y = Y(Math.max(YMIN - 1, Math.min(YMAX + 1, Math.log10(Math.abs(v)))));
      pen ? g.lineTo(X(x), y) : g.moveTo(X(x), y);
      pen = true;
    }
    g.stroke();
  };
  curve((x) => {
    // use the log form outside the cone, where D can underflow
    if (x > xc && m > 0) return 10 ** log10WightmanSpacelike(m, Math.sqrt(x * x - t0 * t0));
    return wightman(m, t0, x).re;
  }, C.fg);
  curve((x) => wightman(m, t0, x).im, C.accent);
  // e^{−mρ} reference slope, anchored on the spacelike curve
  if (m > 0 && xc < L - 1) {
    const xa = (xc + L) / 2 + 0.5, ya = log10WightmanSpacelike(m, Math.sqrt(xa * xa - t0 * t0));
    g.setLineDash([3, 4]); g.strokeStyle = C.muted; g.lineWidth = 1.2; g.beginPath();
    g.moveTo(X(xa - 1.2), Y(ya + (1.2 * m) / Math.LN10 + 0.4)); g.lineTo(X(Math.min(L, xa + 2)), Y(ya - (2 * m) / Math.LN10 + 0.4));
    g.stroke(); g.setLineDash([]);
  }
  // probe
  const ax = Math.abs(xp);
  g.strokeStyle = C.alpha("fg", 0.5); g.beginPath(); g.moveTo(X(ax), T); g.lineTo(X(ax), T + h); g.stroke();
  g.restore();
  g.fillStyle = C.muted; g.textAlign = "left";
  if (xc > 0) g.fillText("inside the cone", Lp + 4, T + 12);
  g.textAlign = "right"; g.fillText("outside: Im D = 0", Lp + w - 4, T + 12);
  g.fillText("|x|", Lp + w, H - 4);
}

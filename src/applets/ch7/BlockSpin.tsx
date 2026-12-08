/**
 * Block-spin renormalisation on the live 2D φ⁴ lattice of Chapter 6.
 * The configuration is shown at four blocking levels (64², 32², 16², 8²),
 * each scaled by its own spread, and the neighbour correlation of each level is
 * averaged over sweeps: it flows to 0 (disordered), to 1 (ordered), or stays put
 * (critical).
 */
import { useRef, useState } from "react";
import {
  AppletLayout, View, Slider, Segmented, ControlGroup, PlayControls, Readouts,
  useAnimationFrame, useCanvas, useColors, usePlaying, usePreset, presetNumber, MONO, type Colors,
} from "../kit";
import { LatticePhi4 as Lattice } from "../ch6/lattice";
import { blockLevels, neighbourSums } from "./blocking";

const L = 64;
const LEVELS = 5; // 64, 32, 16, 8, 4
const SHOW = 4; // heat maps drawn: 64 … 8
const LAMBDA = 6;
const BUDGET = 7;
const THERM = 1000;
/** Sweeps averaged before the trend readout is shown. */
const TREND_MIN = 10000;
const PAST = 6;

type Start = "hot" | "cold";

interface Flow {
  m2: number;
  r: number[];
}

export default function BlockSpin() {
  const C = useColors();
  const [m2, setM2] = useState(-1.26);
  const [start, setStart] = useState<Start>("hot");
  const [playing, setPlaying] = usePlaying();
  const [, setTick] = useState(0);
  const sim = useRef<Lattice | null>(null);
  const seed = useRef(11);
  const acc = useRef({ nn: new Float64Array(LEVELS), sq: new Float64Array(LEVELS), n: 0, skip: THERM });
  const past = useRef<Flow[]>([]);
  if (!sim.current) sim.current = new Lattice(L, m2, LAMBDA, seed.current, start);
  const lat = sim.current;

  const flow = (): number[] => {
    const a = acc.current;
    return Array.from({ length: LEVELS }, (_, k) => (a.n ? a.nn[k]! / a.sq[k]! : NaN));
  };
  const keepPast = () => {
    if (acc.current.n >= 500) {
      past.current = [{ m2: lat.m2, r: flow() }, ...past.current.filter((f) => Math.abs(f.m2 - lat.m2) > 1e-9)].slice(0, PAST);
    }
  };
  const resetAcc = () => {
    acc.current = { nn: new Float64Array(LEVELS), sq: new Float64Array(LEVELS), n: 0, skip: THERM };
  };
  const changeM2 = (v: number) => {
    keepPast();
    setM2(v);
    lat.m2 = v;
    lat.resetStats();
    resetAcc();
  };
  const restart = (m: number = m2, st: Start = start) => {
    seed.current++;
    sim.current = new Lattice(L, m, LAMBDA, seed.current, st);
    resetAcc();
    setTick((t) => t + 1);
  };
  usePreset((p) => {
    const m = presetNumber(p, "m2") ?? m2;
    const st: Start = p.start === "cold" || p.start === "hot" ? p.start : "hot";
    keepPast();
    setM2(m);
    setStart(st);
    restart(m, st);
    setPlaying(true);
  });

  const [mapsRef, redrawMaps] = useCanvas((g, W, H) => drawMaps(g, W, H, C, sim.current!));
  const [flowRef, redrawFlow] = useCanvas((g, W, H) => drawFlow(g, W, H, C, flow(), past.current, m2));

  useAnimationFrame(() => {
    const t0 = performance.now();
    const a = acc.current;
    do {
      lat.sweep(false);
      if (a.skip > 0) {
        a.skip--;
        continue;
      }
      blockLevels(lat.phi, L).forEach((l, k) => {
        const s = neighbourSums(l.phi, l.L);
        a.nn[k]! += s.nn;
        a.sq[k]! += s.sq;
      });
      a.n++;
    } while (performance.now() - t0 < BUDGET);
    redrawMaps();
    redrawFlow();
    setTick((t) => t + 1);
  }, playing);

  const r = flow();
  const a = acc.current;
  // compare 32² with 8²: the first step is special, and 4² is too small to trust
  const trend =
    a.n < TREND_MIN
      ? `measuring (${TREND_MIN.toLocaleString()} sweeps needed)`
      : r[3]! < 0.3 || r[3]! < r[1]! - 0.08
        ? "falling: towards noise"
        : r[3]! > 0.9 || r[3]! > r[1]! + 0.08
          ? "rising: towards order"
          : "nearly constant: critical";

  return (
    <AppletLayout
      views={
        <>
          <View label="One configuration seen at four scales: each 2 × 2 block is replaced by its average (colours scaled by each level's spread)">
            <canvas ref={mapsRef} className="w-full block" style={{ aspectRatio: "3.8 / 1" }} aria-label="Heat maps of the field after 0, 1, 2 and 3 blockings" />
          </View>
          <View
            label="Neighbour correlation r = ⟨φₓφₓ₊₁⟩/⟨φₓ²⟩ after each blocking, averaged over sweeps: a stand-in for the effective coupling"
            legend={[
              { label: `now, m² = ${m2.toFixed(2)}`, color: C.primary },
              { label: "earlier runs", color: C.alpha("fg", 0.45) },
            ]}
          >
            <canvas ref={flowRef} className="w-full block" style={{ height: 220 }} aria-label="Neighbour correlation against the number of blockings" />
          </View>
        </>
      }
      controls={
        <>
          <ControlGroup>
            <PlayControls playing={playing} onToggle={() => setPlaying((p) => !p)} onRestart={() => restart()} />
            <Slider label="Mass parameter m² (λ = 6, transition near −1.26)" value={m2} onChange={changeM2} min={-2.2} max={0.5} step={0.02} format={(v) => v.toFixed(2)} />
            <Segmented
              label="Restart from"
              value={start}
              onChange={(st) => (keepPast(), setStart(st), restart(m2, st))}
              options={[
                { value: "hot" as const, label: "Random field" },
                { value: "cold" as const, label: "Ordered field" },
              ]}
            />
          </ControlGroup>
          <Readouts
            items={[
              { label: `Sweeps averaged (after ${THERM.toLocaleString()} to settle)`, value: a.n.toLocaleString() },
              { label: "r at 64², 32², 16², 8², 4²", value: a.n ? r.map((v) => v.toFixed(2)).join(", ") : "…" },
              { label: "Flow from 32² to 8²", value: trend },
            ]}
          />
        </>
      }
    />
  );
}

// ------------------------------------------------------------------ drawing

const off = typeof document !== "undefined" ? document.createElement("canvas") : null;
const CB = 46;

function mix(C: Colors, u: number): [number, number, number] {
  const v = Math.max(-1, Math.min(1, u)), a = Math.abs(v);
  const bg = C.rgb.bg, tg = v >= 0 ? C.rgb.secondary : C.rgb.primary;
  return [bg[0] + (tg[0] - bg[0]) * a, bg[1] + (tg[1] - bg[1]) * a, bg[2] + (tg[2] - bg[2]) * a];
}

/** Colour scale: ±2 in units of each level's rms. */
const SPAN = 2;

function drawMaps(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, lat: Lattice) {
  const levels = blockLevels(lat.phi, L).slice(0, SHOW);
  const gap = 8;
  const S = Math.min((W - CB - gap * (SHOW - 1)) / SHOW, H - 22);
  const x0 = (W - CB - (SHOW * S + (SHOW - 1) * gap)) / 2, y0 = 4;
  g.font = MONO;
  g.textAlign = "center";
  levels.forEach((lv, k) => {
    let s2 = 0;
    for (let i = 0; i < lv.phi.length; i++) s2 += lv.phi[i]! ** 2;
    const rms = Math.sqrt(s2 / lv.phi.length) || 1;
    off!.width = lv.L;
    off!.height = lv.L;
    const o = off!.getContext("2d")!;
    const img = o.createImageData(lv.L, lv.L);
    for (let i = 0; i < lv.L * lv.L; i++) {
      const [r, gg, b] = mix(C, lv.phi[i]! / (SPAN * rms));
      img.data[4 * i] = r;
      img.data[4 * i + 1] = gg;
      img.data[4 * i + 2] = b;
      img.data[4 * i + 3] = 255;
    }
    o.putImageData(img, 0, 0);
    const x = x0 + k * (S + gap);
    g.imageSmoothingEnabled = false;
    g.drawImage(off!, x, y0, S, S);
    g.strokeStyle = C.line;
    g.lineWidth = 1;
    g.strokeRect(x + 0.5, y0 + 0.5, S - 1, S - 1);
    g.fillStyle = C.muted;
    g.fillText(`${lv.L}²`, x + S / 2, y0 + S + 14);
  });
  // colour bar
  const bx = x0 + SHOW * S + (SHOW - 1) * gap + 10, bw = 8;
  for (let i = 0; i < S; i++) {
    const [r, gg, b] = mix(C, 1 - (2 * (i + 0.5)) / S);
    g.fillStyle = `rgb(${r},${gg},${b})`;
    g.fillRect(bx, y0 + i, bw, 1);
  }
  g.strokeStyle = C.line;
  g.strokeRect(bx + 0.5, y0 + 0.5, bw - 1, S - 1);
  g.fillStyle = C.muted;
  g.textAlign = "left";
  g.fillText(`+${SPAN}σ`, bx + bw + 2, y0 + 9);
  g.fillText("0", bx + bw + 2, y0 + S / 2 + 4);
  g.fillText(`−${SPAN}σ`, bx + bw + 2, y0 + S - 1);
}

function drawFlow(g: CanvasRenderingContext2D, W: number, H: number, C: Colors, r: number[], past: Flow[], m2: number) {
  const pad = { l: 38, r: 70, t: 8, b: 30 };
  const w = W - pad.l - pad.r, h = H - pad.t - pad.b;
  const X = (k: number) => pad.l + (k / (LEVELS - 1)) * w;
  const Y = (v: number) => pad.t + (1 - v) * h;
  g.strokeStyle = C.line;
  g.lineWidth = 1;
  g.strokeRect(pad.l + 0.5, pad.t + 0.5, w - 1, h - 1);
  g.font = MONO;
  g.fillStyle = C.muted;
  g.textAlign = "right";
  for (const v of [0, 0.25, 0.5, 0.75, 1]) {
    g.fillText(v.toFixed(2), pad.l - 5, Y(v) + 4);
    g.strokeStyle = C.alpha("fg", 0.08);
    g.beginPath();
    g.moveTo(pad.l, Y(v));
    g.lineTo(pad.l + w, Y(v));
    g.stroke();
  }
  g.textAlign = "center";
  for (let k = 0; k < LEVELS; k++) g.fillText(`${L >> k}²`, X(k), H - 16);
  g.fillText("blockings →", pad.l + w / 2, H - 3);
  const line = (vals: number[], color: string, width: number, label?: string) => {
    g.strokeStyle = color;
    g.fillStyle = color;
    g.lineWidth = width;
    g.beginPath();
    let started = false;
    vals.forEach((v, k) => {
      if (Number.isNaN(v)) return;
      const y = Y(Math.max(-0.05, Math.min(1.05, v)));
      if (!started) g.moveTo(X(k), y);
      else g.lineTo(X(k), y);
      started = true;
    });
    g.stroke();
    vals.forEach((v, k) => {
      if (Number.isNaN(v)) return;
      g.beginPath();
      g.arc(X(k), Y(Math.max(-0.05, Math.min(1.05, v))), width + 1.5, 0, 2 * Math.PI);
      g.fill();
    });
    const last = vals[vals.length - 1]!;
    if (label && !Number.isNaN(last)) {
      g.textAlign = "left";
      g.fillText(label, X(LEVELS - 1) + 8, Y(Math.max(0, Math.min(1, last))) + 4);
      g.textAlign = "center";
    }
  };
  // stagger labels of past runs so they do not overlap: skip one too close to a drawn label
  const used: number[] = [];
  const tooClose = (v: number) => used.some((u) => Math.abs(Y(u) - Y(v)) < 11);
  const cur = r[r.length - 1]!;
  if (!Number.isNaN(cur)) used.push(cur);
  for (const f of past) {
    const v = f.r[f.r.length - 1]!;
    const lab = tooClose(v) ? undefined : f.m2.toFixed(2);
    if (lab) used.push(v);
    line(f.r, C.alpha("fg", 0.4), 1);
    if (lab) {
      g.fillStyle = C.alpha("fg", 0.6);
      g.textAlign = "left";
      g.fillText(lab, X(LEVELS - 1) + 8, Y(Math.max(0, Math.min(1, v))) + 4);
      g.textAlign = "center";
    }
  }
  line(r, C.primary, 2, m2.toFixed(2));
}

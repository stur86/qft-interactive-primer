/**
 * Arrows on a small lattice, with an optional angle on every link. Turning one
 * arrow costs energy, unless the links around it are turned to compensate.
 */
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AppletLayout, View, Segmented, ControlGroup, Readouts, useColors, usePreset } from "../kit";
import { COLS, LINKS, LOOPS, ROWS, aligned, cost, loop, start, totalCost, turn, wrap, type State } from "./links";

type Mode = "none" | "links";

const S = 100, PAD = 42;
const X = (i: number) => PAD + (i % COLS) * S;
const Y = (i: number) => PAD + (ROWS - 1 - Math.floor(i / COLS)) * S;
const WIDTH = 2 * PAD + (COLS - 1) * S, HEIGHT = 2 * PAD + (ROWS - 1) * S;
const STEP = Math.PI / 12;
const deg = (a: number) => Math.round((a * 180) / Math.PI) || 0;
const degText = (a: number) => `${deg(a)}°`.replace("-", "−");

/** Reproducible, unremarkable angles for "another description". */
const scramble = (s: State, seed: number) => turn(s, (i) => 2.4 * Math.sin(7.3 * i + 2.1 * seed + 1), true);

export default function GaugeLinks() {
  const C = useColors();
  const [mode, setMode] = useState<Mode>("links");
  const [s, setS] = useState(() => start(true));
  const seed = useRef(0);
  const drag = useRef<{ kind: "site" | "link"; id: number; x: number; from: number } | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const follow = mode === "links";

  const reset = (m: Mode) => (setMode(m), setS(start(m === "links")));
  usePreset((p) => {
    const m: Mode = p.mode === "none" || p.mode === "links" ? p.mode : mode;
    reset(m);
    if (m === "links" && p.view === "random") setS(scramble(start(true), ++seed.current));
  });

  const turnSite = (id: number, by: number) => setS((o) => turn(o, (i) => (i === id ? by : 0), follow));
  const setLink = (id: number, a: number) => setS((o) => ({ ...o, a: o.a.map((v, l) => (l === id ? wrap(a) : v)) }));

  const point = (e: PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * WIDTH, ((e.clientY - r.top) / r.height) * HEIGHT] as const;
  };
  const down = (kind: "site" | "link", id: number) => (e: PointerEvent) => {
    e.stopPropagation();
    svg.current!.setPointerCapture(e.pointerId);
    drag.current = { kind, id, x: point(e)[0], from: s.a[id] ?? 0 };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const [x, y] = point(e);
    if (d.kind === "link") return setLink(d.id, d.from + ((x - d.x) * Math.PI) / 180);
    const dx = x - X(d.id), dy = Y(d.id) - y;
    if (Math.hypot(dx, dy) > 6) turnSite(d.id, wrap(Math.atan2(dy, dx) - s.theta[d.id]!));
  };
  const keys = (act: (by: number) => void) => (e: KeyboardEvent) => {
    const by = e.key === "ArrowLeft" || e.key === "ArrowUp" ? STEP : e.key === "ArrowRight" || e.key === "ArrowDown" ? -STEP : 0;
    if (!by) return;
    e.preventDefault();
    act(by);
  };
  const slider = (a: number, label: string) =>
    ({ role: "slider", tabIndex: 0, "aria-label": label, "aria-valuemin": -180, "aria-valuemax": 180, "aria-valuenow": deg(a), "aria-valuetext": `${deg(a)} degrees` }) as const;

  const same = s.theta.every((t) => Math.abs(wrap(t - s.theta[0]!)) < 0.01);
  const threaded = LOOPS.filter(([x, y]) => Math.abs(loop(s, x, y)) > 0.01).length;

  return (
    <AppletLayout
      views={
        <View
          label={follow ? "Drag an arrow to turn it; the link numbers around it follow. Drag a link number sideways to change it alone." : "Drag an arrow to turn it. There is no gauge field."}
          legend={[
            { label: "cost of the link (stronger = more)", color: C.secondary },
            ...(follow ? [{ label: "angle on the link, a", color: C.fg }, { label: "↺ sum around a loop", color: C.accent }] : []),
          ]}
        >
          <svg
            ref={svg}
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="w-full block select-none"
            style={{ maxHeight: 440 }}
            onPointerMove={move}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
          >
            {LINKS.map((k, l) => (
              <line key={l} x1={X(k.from)} y1={Y(k.from)} x2={X(k.to)} y2={Y(k.to)} stroke={C.line} strokeWidth={2} />
            ))}
            {LINKS.map((k, l) => (
              <line key={l} x1={X(k.from)} y1={Y(k.from)} x2={X(k.to)} y2={Y(k.to)} stroke={C.secondary} strokeWidth={7 * cost(s, l)} />
            ))}
            {follow &&
              LOOPS.map(([x, y], i) => {
                const f = loop(s, x, y), on = Math.abs(f) > 0.01;
                return (
                  <text key={i} x={PAD + (x + 0.5) * S} y={PAD + (ROWS - 1.5 - y) * S} fontSize={15} textAnchor="middle" dominantBaseline="central" fill={on ? C.accent : C.muted} fontWeight={on ? 700 : 400}>
                    ↺ {degText(f)}
                  </text>
                );
              })}
            {follow &&
              LINKS.map((k, l) => {
                const x = (X(k.from) + X(k.to)) / 2, y = (Y(k.from) + Y(k.to)) / 2;
                return (
                  <g
                    key={l}
                    {...slider(s.a[l]!, `Angle on link ${l + 1}`)}
                    style={{ cursor: "ew-resize", touchAction: "none" }}
                    onPointerDown={down("link", l)}
                    onKeyDown={keys((by) => setLink(l, s.a[l]! + by))}
                  >
                    <rect x={x - 23} y={y - 12} width={46} height={24} rx={6} fill={C.bg} />
                    <rect x={x - 23} y={y - 12} width={46} height={24} rx={6} fill={C.alpha("secondary", 0.35 * cost(s, l))} stroke={cost(s, l) > 0.001 ? C.secondary : C.line} strokeWidth={1 + 2 * cost(s, l)} />
                    <text x={x} y={y} fontSize={13} textAnchor="middle" dominantBaseline="central" fill={C.fg}>
                      {degText(s.a[l]!)}
                    </text>
                  </g>
                );
              })}
            {s.theta.map((t, i) => (
              <g key={i} {...slider(t, `Arrow ${i + 1}`)} style={{ cursor: "grab", touchAction: "none" }} onPointerDown={down("site", i)} onKeyDown={keys((by) => turnSite(i, by))}>
                <circle cx={X(i)} cy={Y(i)} r={25} fill={C.bg2} stroke={C.primary} strokeWidth={1.5} />
                <g transform={`translate(${X(i)} ${Y(i)}) rotate(${(-t * 180) / Math.PI})`} stroke={C.primary} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M -16 0 H 17 M 9 -7 L 17 0 L 9 7" />
                </g>
              </g>
            ))}
          </svg>
          <p className="text-xs opacity-80 px-2 pb-1">
            {follow ? "Cost of a link = 1 − cos(θ₂ + a − θ₁)." : "Cost of a link = 1 − cos(θ₂ − θ₁)."}
            {follow && same && " All arrows are equal here, so the cost is 1 − cos a ≈ ½a²: a mass term for the link."}
          </p>
        </View>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented
              label="Gauge field on the links"
              value={mode}
              onChange={reset}
              options={[
                { value: "none" as const, label: "Absent" },
                { value: "links" as const, label: "Present" },
              ]}
            />
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-sm btn-outline border-base-300" onClick={() => setS((o) => turn(o, () => Math.PI / 6, follow))}>
                Turn all by 30°
              </button>
              {follow && (
                <>
                  <button className="btn btn-sm btn-outline border-base-300" onClick={() => setS((o) => scramble(o, ++seed.current))}>
                    Turn each at random
                  </button>
                  <button className="btn btn-sm btn-primary" onClick={() => setS(aligned)}>
                    Make all arrows equal
                  </button>
                </>
              )}
              <button className="btn btn-sm btn-outline border-base-300" onClick={() => reset(mode)}>
                Reset
              </button>
            </div>
          </ControlGroup>
          <Readouts
            items={[
              { label: "Total cost of the links", value: totalCost(s).toFixed(3) },
              ...(follow ? [{ label: "Loops with a nonzero sum", value: `${threaded} of ${LOOPS.length}` }] : []),
            ]}
          />
        </>
      }
    />
  );
}

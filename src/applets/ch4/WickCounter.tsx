/**
 * Enumerate every Wick contraction of n external fields and k interaction
 * vertices, group them into Feynman diagrams, and show each diagram with the
 * number of contractions that produce it and its symmetry factor.
 */
import { useMemo, useState } from "react";
import { AppletLayout, View, Segmented, Slider, ControlGroup, Readouts, usePreset, presetNumber } from "../kit";
import { FeynmanDiagram, layoutDiagram } from "../kit/feynman";
import { wickDiagrams, MAX_LEGS, factorial } from "./wick";

type Theory = "phi4" | "phi3";
type Show = "all" | "connected" | "nobubbles";

function frac(num: number, den: number) {
  const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
  const d = g(Math.round(num), Math.round(den));
  return den / d === 1 ? String(num / d) : `${num / d}/${den / d}`;
}

export default function WickCounter() {
  const [theory, setTheory] = useState<Theory>("phi4");
  const [n, setN] = useState(2);
  const [k, setK] = useState(1);
  const [show, setShow] = useState<Show>("all");
  usePreset((p) => {
    if (p.theory === "phi4" || p.theory === "phi3") setTheory(p.theory);
    if (p.show === "all" || p.show === "connected" || p.show === "nobubbles") setShow(p.show);
    const pn = presetNumber(p, "n"), pk = presetNumber(p, "k");
    if (pn !== undefined) setN(pn);
    if (pk !== undefined) setK(pk);
  });

  const d = theory === "phi4" ? 4 : 3;
  const legs = n + k * d;
  const odd = legs % 2 === 1;
  const tooMany = legs > MAX_LEGS;
  const res = useMemo(() => (odd || tooMany ? null : wickDiagrams(n, k, d)), [n, k, d, odd, tooMany]);
  const shown = (res?.diagrams ?? []).filter((g) => (show === "connected" ? g.connected : show === "nobubbles" ? !g.vacuumBubble : true));
  const norm = factorial(k) * factorial(d) ** k;
  const coupling = theory === "phi4" ? "λ" : "g";
  const fieldList = n ? Array.from({ length: n }, (_, i) => `φ(x${"₁₂₃₄₅₆"[i]})`).join("") : "1";
  const vertexText = k ? ` × (vertex)${k > 1 ? `^${k}` : ""}` : "";

  return (
    <AppletLayout
      views={
        <View
          label={
            <>
              Every way of pairing the {legs} fields in ⟨0|T {fieldList}
              {vertexText}|0⟩ at order {coupling}
              {k > 1 ? `^${k}` : k === 1 ? "" : "⁰"}, grouped into diagrams. Each vertex has {d} legs.
            </>
          }
        >
          {odd && <p className="p-4 text-sm">An odd number of fields cannot be paired up completely: every term vanishes. Change n or the order.</p>}
          {tooMany && <p className="p-4 text-sm">That is {legs} fields, too many to enumerate here. Lower n or the order.</p>}
          {res && (
            <div className="grid gap-2 p-2 max-h-[34rem] overflow-y-auto" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(9.5rem, 1fr))" }}>
              {shown.map((g, i) => (
                <div key={i} className="rounded-box border border-base-300 bg-base-100 p-2 flex flex-col items-center gap-1 text-base-content">
                  <div className="h-24 grid place-items-center">
                    <FeynmanDiagram graph={layoutDiagram(n, k, g.edges)} height={92} scale={34} />
                  </div>
                  <div className="font-mono text-xs text-center leading-snug">
                    {g.count} pairing{g.count === 1 ? "" : "s"}
                    <br />
                    S = {frac(norm, g.count)}
                  </div>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {g.vacuumBubble ? <span className="badge badge-xs badge-warning">bubble</span> : g.connected ? <span className="badge badge-xs badge-success">connected</span> : <span className="badge badge-xs">disconnected</span>}
                    {g.connected && !g.vacuumBubble && <span className="badge badge-xs badge-ghost">{g.loops ? `${g.loops} loop${g.loops > 1 ? "s" : ""}` : "tree"}</span>}
                  </div>
                </div>
              ))}
              {!shown.length && <p className="p-2 text-sm">No diagrams of this kind at this order.</p>}
            </div>
          )}
        </View>
      }
      controls={
        <>
          <ControlGroup>
            <Segmented label="Interaction" value={theory} onChange={setTheory} options={[{ value: "phi4" as const, label: "λφ⁴/4!" }, { value: "phi3" as const, label: "gφ³/3!" }]} />
            <Segmented label="External fields n" value={n} onChange={setN} options={[0, 2, 4, 6].map((v) => ({ value: v, label: String(v) }))} />
            <Slider label={`Order (number of vertices)`} value={k} onChange={setK} min={0} max={4} step={1} />
            <Segmented
              label="Show"
              value={show}
              onChange={setShow}
              options={[
                { value: "all" as const, label: "All" },
                { value: "nobubbles" as const, label: "No bubbles" },
                { value: "connected" as const, label: "Connected" },
              ]}
            />
          </ControlGroup>
          <Readouts
            items={[
              { label: "Pairings of all fields, (m − 1)!!", value: res ? `${res.total.toLocaleString()} (m = ${legs})` : "–" },
              { label: "Distinct diagrams (shown)", value: res ? `${res.diagrams.length} (${shown.length})` : "–" },
              { label: `Prefactor 1/(k! (${d}!)^k)`, value: res ? `1/${norm.toLocaleString()}` : "–" },
              { label: "Σ 1/S over the diagrams shown", value: res ? frac(shown.reduce((s, g) => s + g.count, 0), norm) : "–" },
            ]}
          />
        </>
      }
    />
  );
}

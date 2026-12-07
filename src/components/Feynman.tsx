/** Feynman diagrams in the text: ::feynman[caption]{nodes edges labels height} and :::diagrams rows. */
import type { ReactNode } from "react";
import { FeynmanDiagram, parseDiagram } from "../applets/kit/feynman";

export function Feynman({ nodes, edges, labels, height, children }: { nodes: string; edges: string; labels: string; height: number; children?: ReactNode }) {
  const caption = Array.isArray(children) ? (children.length ? children : null) : children;
  return (
    <figure className="feynman-figure not-prose">
      <FeynmanDiagram graph={parseDiagram(nodes, edges, labels)} height={height} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Diagrams({ children }: { children?: ReactNode }) {
  return <div className="feynman-row not-prose">{children}</div>;
}

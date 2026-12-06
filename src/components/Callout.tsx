import type { ReactNode } from "react";
import { Lightbulb, MessageSquareQuote } from "lucide-react";

/** "Key idea" and "Aside" boxes. */
export function Callout({ variant, title, children }: { variant: "key" | "aside"; title: string; children?: ReactNode }) {
  const Icon = variant === "key" ? Lightbulb : MessageSquareQuote;
  return (
    <aside className={`callout callout-${variant} not-prose-margins`}>
      <div className="callout-title">
        <Icon size={16} aria-hidden />
        <span>{title}</span>
      </div>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

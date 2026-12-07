/**
 * Glossary term: highlighted inline; hover, focus or tap opens a popup with
 * the definition and a link to the chapter that teaches it.
 */
import { useState, type ReactNode } from "react";
import {
  useFloating,
  useHover,
  useFocus,
  useClick,
  useDismiss,
  useRole,
  useInteractions,
  safePolygon,
  offset,
  flip,
  shift,
  autoUpdate,
  FloatingPortal,
} from "@floating-ui/react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { lookupTerm } from "../../content/site";
import { Markdown, NestedMarkdown } from "../markdown/Markdown";

export function Term({ termId, text, children }: { termId: string; text: string; children?: ReactNode }) {
  const entry = lookupTerm(termId, text);
  const [open, setOpen] = useState(false);
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: "top",
    strategy: "fixed",
    middleware: [offset(6), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  });
  const hover = useHover(context, { delay: { open: 150, close: 80 }, handleClose: safePolygon(), mouseOnly: true });
  const focus = useFocus(context);
  const click = useClick(context, { ignoreMouse: true });
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "dialog" });
  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, click, dismiss, role]);

  if (!entry) {
    if (process.env.NODE_ENV !== "production") console.warn(`Glossary: no entry for "${termId || text}"`);
    return <span className="term term-missing">{children}</span>;
  }

  return (
    <>
      <span ref={refs.setReference} className="term" tabIndex={0} {...getReferenceProps()}>
        {children}
      </span>
      {open && (
        // Portal out of the paragraph (valid HTML), but into the nearest <dialog>
        // if there is one, so the popup stays in the overlay's top layer.
        <FloatingPortal root={(refs.domReference.current as HTMLElement | null)?.closest("dialog") ?? document.body}>
        <div ref={refs.setFloating} style={floatingStyles} className="term-popup" {...getFloatingProps()}>
          <div className="font-ui text-sm font-semibold mb-1">{entry.term}</div>
          <NestedMarkdown.Provider value={true}>
            <Markdown tree={entry.tree} className="term-popup-body" />
          </NestedMarkdown.Provider>
          {entry.see && (
            <Link href={entry.see} className="link link-primary font-ui text-sm inline-flex items-center gap-1 mt-2" onClick={() => setOpen(false)}>
              Where this is taught <ArrowRight size={14} />
            </Link>
          )}
        </div>
        </FloatingPortal>
      )}
    </>
  );
}

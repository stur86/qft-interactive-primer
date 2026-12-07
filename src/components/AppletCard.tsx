/**
 * An applet in the text: a card with a title and an "Open" button.
 * The applet itself runs in a full-screen overlay (<dialog>), with the
 * "what to look for" notes (the directive body) in a side panel.
 */
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import { Maximize2, X, PanelRightClose, PanelRightOpen, FlaskConical } from "lucide-react";
import { applets } from "../applets/registry";
import { PresetProvider } from "../applets/kit/presets";

export function AppletCard({ appletId, title, children }: { appletId: string; title: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const entry = applets[appletId];
  return (
    <div className="applet-card">
      <div className="flex items-start gap-3 not-prose">
        <div className="applet-card-icon" aria-hidden>
          <FlaskConical size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-ui text-xs uppercase tracking-wider opacity-70">Interactive</div>
          <div className="font-ui font-semibold leading-snug">{title}</div>
          {entry?.blurb && <p className="text-sm opacity-80 mt-1 font-ui">{entry.blurb}</p>}
        </div>
        <button className="btn btn-primary btn-sm shrink-0" onClick={() => setOpen(true)} disabled={!entry}>
          <Maximize2 size={14} /> Open
        </button>
      </div>
      {!entry && <div className="text-error text-sm mt-2">Unknown applet “{appletId}”.</div>}
      {open && entry && (
        <AppletOverlay title={title} onClose={() => setOpen(false)} notes={children}>
          <entry.component />
        </AppletOverlay>
      )}
    </div>
  );
}

function AppletOverlay({ title, onClose, notes, children }: { title: string; onClose: () => void; notes?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [showNotes, setShowNotes] = useState(() => window.innerWidth >= 1024);
  const [location] = useLocation();
  const startLocation = useRef(location);

  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
    document.body.style.overflow = "hidden";
    // No d.close() here: in StrictMode it would fire "close" and unmount us.
    // Removing the element from the DOM takes it out of the top layer anyway.
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Following a link (e.g. from a glossary popup) closes the overlay.
  useEffect(() => {
    if (location !== startLocation.current) onClose();
  }, [location, onClose]);

  const hasNotes = !!notes && !(Array.isArray(notes) && notes.length === 0);

  return (
    <dialog ref={ref} className="applet-overlay" onCancel={(e) => {
        e.preventDefault();
        onClose();
      }} aria-label={title}>
      {/* On narrow screens the notes cover the applet: hide them after a preset so the result is visible. */}
      <PresetProvider onApplied={() => window.innerWidth < 1024 && setShowNotes(false)}>
      <div className="applet-overlay-inner">
        <header className="applet-overlay-header">
          <FlaskConical size={18} className="text-primary shrink-0" aria-hidden />
          <h2 className="font-ui font-semibold truncate flex-1 m-0 text-base">{title}</h2>
          {hasNotes && (
            <button className="btn btn-sm btn-ghost" onClick={() => setShowNotes((s) => !s)} aria-pressed={showNotes} aria-label="What to look for">
              {showNotes ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
              <span className="hidden sm:inline">What to look for</span>
            </button>
          )}
          <button className="btn btn-sm btn-circle btn-ghost" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </header>
        <div className="applet-overlay-main">
          <div className="applet-stage">
            <Suspense fallback={<div className="grid place-items-center h-full"><span className="loading loading-spinner" /></div>}>
              {children}
            </Suspense>
          </div>
          {hasNotes && showNotes && (
            <aside className="applet-notes prose prose-sm book-prose">
              <h3 className="font-ui">What to look for</h3>
              {notes}
            </aside>
          )}
        </div>
      </div>
      </PresetProvider>
    </dialog>
  );
}

/** A modal showing one Markdown page from content/ (constants, changelog). */
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import type { Root } from "hast";
import { Markdown } from "../markdown/Markdown";

export function PageDialog({ open, onClose, title, icon, tree, className = "" }: {
  open: boolean;
  onClose: () => void;
  title: string;
  icon: ReactNode;
  tree: Root;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="modal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-label={title}
    >
      <div className="modal-box max-w-2xl max-h-[calc(100dvh-2rem)] p-0">
        <header className="flex items-center gap-2 px-5 py-3 border-b border-base-300 font-ui sticky top-0 bg-base-100 z-10">
          <span className="text-primary" aria-hidden>{icon}</span>
          <h2 className="font-semibold flex-1 m-0">{title}</h2>
          <button className="btn btn-sm btn-circle btn-ghost" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </header>
        <div className={`prose prose-sm book-prose px-5 py-3 ${className}`}>
          {open && <Markdown tree={tree} />}
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}

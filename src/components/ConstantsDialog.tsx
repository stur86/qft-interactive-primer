/** Quick reference of physical constants and unit conversions (content/constants.md). */
import { useEffect, useRef } from "react";
import { X, Sigma } from "lucide-react";
import { pages } from "../../content";
import { Markdown } from "../markdown/Markdown";

export function ConstantsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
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
      aria-label="Constants and conversions"
    >
      <div className="modal-box max-w-2xl p-0">
        <header className="flex items-center gap-2 px-5 py-3 border-b border-base-300 font-ui sticky top-0 bg-base-100 z-10">
          <Sigma size={18} className="text-primary" aria-hidden />
          <h2 className="font-semibold flex-1 m-0">Constants and conversions</h2>
          <button className="btn btn-sm btn-circle btn-ghost" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </header>
        <div className="prose prose-sm book-prose constants px-5 py-3">
          <Markdown source={pages.constants} idPrefix="constants" />
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}

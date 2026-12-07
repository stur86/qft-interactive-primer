/** Quick reference of physical constants and unit conversions (content/constants.md). */
import { Sigma } from "lucide-react";
import { pages } from "../../content";
import { PageDialog } from "./PageDialog";

export function ConstantsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <PageDialog open={open} onClose={onClose} title="Constants and conversions" icon={<Sigma size={18} />} source={pages.constants} idPrefix="constants" className="constants" />
  );
}

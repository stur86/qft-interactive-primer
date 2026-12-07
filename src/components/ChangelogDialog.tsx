/** What changed in each version (content/changelog.md), opened from the version badge. */
import { History } from "lucide-react";
import { pages } from "../../content";
import { PageDialog } from "./PageDialog";

export function ChangelogDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <PageDialog open={open} onClose={onClose} title="What's new" icon={<History size={18} />} source={pages.changelog} idPrefix="changelog" />;
}

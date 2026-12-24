// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { Globe } from "lucide-preact";
import { PublishStatusBanner } from "../PublishStatusBanner";
import { useSaveFormatPopover } from "../CollectionSaveFormatMenu";
import { getString } from "../../utils/locale";
import type { CollectionPublishUiStatus } from "../../utils/runCollectionPublish";

/**
 * Curriculum toolbar globe: purple while the map has a public link (or a
 * publish is in flight). Clicking it opens the publish status banner in a
 * popover so the banner stays out of the canvas layout.
 */
export function CurriculumPublishPopover({
  status,
  publishedUrl,
  onOpen,
  onCopy,
  onSync,
  onUnpublish,
  onDismissStatus,
}: {
  status: CollectionPublishUiStatus;
  publishedUrl: string | null;
  onOpen: (url: string) => void;
  onCopy: (url: string) => void;
  onSync: () => void;
  onUnpublish: () => void;
  onDismissStatus: () => void;
}) {
  const visible = status.kind !== "idle" || Boolean(publishedUrl);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const popoverStyle = useSaveFormatPopover(open, setOpen, rootRef);

  useEffect(() => {
    if (!visible) {
      setOpen(false);
    }
  }, [visible]);

  if (!visible) {
    return null;
  }

  const label = getString("curriculum-publish-status-button");

  return (
    <div className="relative grow-0 shrink-0" ref={rootRef}>
      <button
        type="button"
        className="appearance-none inline-flex items-center justify-center w-7 h-7 rounded-md border-0 bg-transparent text-publish-fg hover:bg-publish-hover cursor-pointer transition-colors"
        style={{ margin: 0 }}
        title={label}
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={16} aria-hidden="true" />
      </button>
      {open ? (
        <div
          className="syllabus-curriculum-publish-popover"
          role="dialog"
          aria-label={label}
          style={popoverStyle}
        >
          <PublishStatusBanner
            status={status}
            publishedUrl={publishedUrl}
            onOpen={onOpen}
            onCopy={onCopy}
            onSync={onSync}
            onUnpublish={onUnpublish}
            onDismissStatus={onDismissStatus}
          />
        </div>
      ) : null}
    </div>
  );
}

import { useEffect, useRef, useState } from "preact/hooks";
import { twMerge } from "tailwind-merge";
import { Globe } from "lucide-preact";
import { PublishStatusBanner } from "./PublishStatusBanner";
import { useSaveFormatPopover } from "./CollectionSaveFormatMenu";
import { getString } from "../utils/locale";
import type { CollectionPublishUiStatus } from "../utils/runCollectionPublish";

/**
 * Toolbar globe for a publish target. Purple while the target has a public
 * link (or a publish is in flight), on a faint purple circle while the link
 * is live.
 * Clicking it opens the publish status banner in a popover so the banner
 * stays out of the page layout. With `onPublish`, the globe is always shown
 * and starts a publish while there is nothing to report.
 */
export function PublishStatusPopover({
  status,
  publishedUrl,
  onOpen,
  onCopy,
  onSync,
  onUnpublish,
  onDismissStatus,
  onPublish,
  iconSize = 16,
  className,
  buttonClassName,
}: {
  status: CollectionPublishUiStatus;
  publishedUrl: string | null;
  onOpen: (url: string) => void;
  onCopy: (url: string) => void;
  onSync: () => void;
  onUnpublish: () => void;
  onDismissStatus: () => void;
  onPublish?: () => void;
  iconSize?: number;
  className?: string;
  buttonClassName?: string;
}) {
  const active = status.kind !== "idle" || Boolean(publishedUrl);
  const live =
    status.kind === "done"
      ? Boolean(status.url)
      : status.kind === "idle" || status.kind === "error"
        ? Boolean(publishedUrl)
        : false;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const popoverStyle = useSaveFormatPopover(open, setOpen, rootRef);

  useEffect(() => {
    if (!active) {
      setOpen(false);
    }
  }, [active]);

  if (!active && !onPublish) {
    return null;
  }

  const label = !active
    ? getString("page-publish")
    : live
      ? getString("publish-status-live")
      : getString("curriculum-publish-status-button");

  return (
    <div
      className={twMerge("relative grow-0 shrink-0", className)}
      ref={rootRef}
    >
      <button
        type="button"
        className={twMerge(
          "syllabus-publish-globe appearance-none relative inline-flex items-center justify-center w-7 h-7 rounded-md border-0 bg-transparent cursor-pointer transition-colors",
          active
            ? "text-publish-fg hover:bg-publish-hover"
            : "text-secondary hover:text-primary hover:bg-quinary",
          buttonClassName,
          live && "bg-publish rounded-full",
        )}
        style={{ margin: 0, padding: 0 }}
        title={label}
        aria-label={label}
        aria-haspopup={active ? "dialog" : undefined}
        aria-expanded={active ? open : undefined}
        onClick={() => {
          if (!active) {
            onPublish?.();
            return;
          }
          setOpen((value) => !value);
        }}
      >
        <Globe size={iconSize} strokeWidth={2} aria-hidden="true" />
      </button>
      {open && active ? (
        <div
          className="syllabus-publish-popover"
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

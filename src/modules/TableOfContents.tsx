import { useMemo, useRef, useEffect } from "preact/hooks";
import { SyllabusManager } from "./syllabus";
import { useZoteroSyllabusMetadata } from "./react-zotero-sync/syllabusMetadata";
import { formatReadingDate } from "../utils/dates";
import { useSyllabusClassGroups } from "./classGroups";
import { getString } from "../utils/locale";
import { nextFrame } from "../utils/timing";

function getScrollParent(element: HTMLElement): HTMLElement | null {
  const win = element.ownerDocument.defaultView;
  for (
    let node = element.parentElement;
    node && node !== element.ownerDocument.body;
    node = node.parentElement
  ) {
    const overflowY = win?.getComputedStyle(node)?.overflowY;
    if (overflowY === "auto" || overflowY === "scroll") return node;
  }
  return null;
}

interface TableOfContentsProps {
  collectionId: number;
  classGroups: ReturnType<typeof useSyllabusClassGroups>["classGroups"];
  isOpen: boolean;
  onClose: () => void;
}

export function TableOfContents({
  collectionId,
  classGroups,
  isOpen,
  onClose,
}: TableOfContentsProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [syllabusMetadata] = useZoteroSyllabusMetadata(collectionId);
  const singularCapitalized = useMemo(() => {
    const singular = syllabusMetadata.nomenclature || "class";
    return singular.charAt(0).toUpperCase() + singular.slice(1);
  }, [syllabusMetadata.nomenclature]);

  const tocEntries = useMemo(() => {
    return classGroups
      .filter(({ classNumber }) => !!classNumber)
      .map(({ classNumber, syllabusMetadata }) => {
        const label = SyllabusManager.getClassTitle(
          collectionId,
          Number(classNumber),
          true,
        );
        return {
          id: `toc-class-${classNumber}`,
          label,
          classNumber,
          syllabusMetadata,
        };
      });
  }, [classGroups, collectionId, syllabusMetadata, singularCapitalized]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const tocButton = document.querySelector('[data-toc-button="true"]');

      if (
        tocButton?.contains(target) ||
        dropdownRef.current?.contains(target)
      ) {
        return;
      }

      onClose();
    };

    const timeoutId = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 10);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (!element) {
      onClose();
      return;
    }

    const scrollContainer = getScrollParent(element);

    if (!scrollContainer) {
      // Fallback: use scrollIntoView if container not found
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      onClose();
      return;
    }

    // Measure after the dropdown's close render has painted.
    void nextFrame(element.ownerDocument.defaultView).then(() => {
      // Calculate total height of all sticky headers
      let stickyOffset = 0;

      // Find the main sticky title container within the scroll container
      const titleContainer = scrollContainer.querySelector(
        "[syllabus-view-title-container]",
      ) as HTMLElement;
      if (titleContainer) {
        const rect = titleContainer.getBoundingClientRect();
        stickyOffset += rect.height;
      }

      // Add some padding for visual spacing
      const padding = 16;
      const totalOffset = stickyOffset + padding;

      // Calculate positions relative to the scroll container
      const containerRect = scrollContainer.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();

      // Calculate the target scroll position within the container
      const elementTopRelative =
        elementRect.top - containerRect.top + scrollContainer.scrollTop;
      const targetScroll = elementTopRelative - totalOffset;

      // Scroll the container to the calculated position
      scrollContainer.scrollTo({
        top: Math.max(0, targetScroll),
        behavior: "smooth",
      });
    });

    onClose();
  };

  return (
    <div
      ref={dropdownRef}
      className="absolute left-0 top-full mt-2 bg-background border border-quinary rounded-lg shadow-lg z-50 max-h-[80vh] overflow-y-auto min-w-[300px] max-w-[400px]"
    >
      <div className="p-4">
        <div className="text-sm font-semibold mb-3 text-secondary">
          {getString("page-toc-title")}
        </div>
        <nav className="space-y-1">
          {tocEntries.length === 0 ? (
            <div className="text-sm text-secondary py-2">
              {getString("toc-empty")}
            </div>
          ) : (
            tocEntries.map((entry) => (
              <a
                key={entry.id}
                href={`#${entry.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(entry.id);
                }}
                className="block font-medium decoration-none! text-primary! hover:text-accent-blue hover:bg-quinary rounded-md px-1 hover:underline cursor-pointer py-1"
              >
                <span className="block">{entry.label}</span>
                {(() => {
                  const readingDate = entry.syllabusMetadata?.readingDate;
                  if (!readingDate) {
                    return null;
                  }
                  return (
                    <span className="block text-secondary font-normal">
                      {formatReadingDate(readingDate)}
                    </span>
                  );
                })()}
              </a>
            ))
          )}
        </nav>
      </div>
    </div>
  );
}

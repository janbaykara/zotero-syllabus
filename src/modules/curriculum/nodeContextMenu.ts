import {
  itemContextMenuScreenPoint,
  shouldSkipItemContextMenuTarget,
} from "../../utils/itemContextMenu";
import { getString } from "../../utils/locale";

const MENU_ID = "syllabus-curriculum-node-menu";

export type CurriculumNodeMenuActions = {
  onReplace: () => void;
  onDelete: () => void;
};

/**
 * Right-click menu for a curriculum map node (Replace… / Delete…), built as a
 * native XUL popup in the main window so it matches Zotero's own menus.
 */
export function openCurriculumNodeMenu(
  event: Event,
  actions: CurriculumNodeMenuActions,
  fallbackElement?: Element | null,
): void {
  if (shouldSkipItemContextMenuTarget(event.target)) {
    return;
  }
  event.preventDefault();
  event.stopPropagation();
  try {
    const doc = Zotero.getMainWindow()?.document;
    if (!doc) {
      return;
    }
    doc.getElementById(MENU_ID)?.remove();
    const popup = doc.createXULElement("menupopup") as XULPopupElement;
    popup.id = MENU_ID;
    const entries: Array<[string, () => void]> = [
      [getString("curriculum-node-menu-replace"), actions.onReplace],
      [getString("curriculum-node-menu-delete"), actions.onDelete],
    ];
    for (const [label, run] of entries) {
      const menuitem = doc.createXULElement("menuitem");
      menuitem.setAttribute("label", label);
      menuitem.addEventListener("command", () => run());
      popup.append(menuitem);
    }
    popup.addEventListener("popuphidden", (e: Event) => {
      if (e.target === popup) {
        // Commands fire after popuphidden; remove on the next macrotask.
        setTimeout(() => popup.remove(), 0);
      }
    });
    const host = doc.getElementById("mainPopupSet") ?? doc.documentElement;
    host?.append(popup);
    const { x, y } = itemContextMenuScreenPoint(
      event as MouseEvent,
      fallbackElement,
    );
    popup.openPopupAtScreen(x, y, true);
  } catch (err) {
    ztoolkit.log("Error opening curriculum node menu:", err);
  }
}

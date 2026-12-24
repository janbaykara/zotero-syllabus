import {
  BasicTool,
  ManagerTool,
  UITool,
  type BasicOptions,
  type TagElementProps,
} from "zotero-plugin-toolkit";

/**
 * Zotero 11 menu icons are an `<html:img>` that reads `--menuitem-icon`;
 * native macOS menus and Zotero ≤10 still read `list-style-image`.
 */
export function setMenuItemIcon(elem: Element, url: string): void {
  const style = (elem as HTMLElement).style;
  if (!style) return;
  style.setProperty("list-style-image", `url("${url}")`);
  style.setProperty("--menuitem-icon", `url("${url}")`);
}

/**
 * Local copy of toolkit MenuManager (removed in zotero-plugin-toolkit 5.1.1+).
 * Kept for Zotero 7 context menus; Zotero 8+ also still works via DOM insertion.
 */
export class MenuManager extends ManagerTool {
  private ui: UITool;
  constructor(base?: BasicTool | BasicOptions) {
    super(base);
    this.ui = new UITool(this);
  }

  /** Every open main window (Zotero 11 can have several). */
  private mainDocuments(): Document[] {
    const docs = (this.getGlobal("Zotero").getMainWindows?.() ?? [])
      .filter((win) => !win.closed)
      .map((win) => win.document)
      .filter(Boolean);
    return docs.length ? docs : [this.getGlobal("document")];
  }

  register(
    menuPopup: XUL.MenuPopup | keyof typeof MenuSelector,
    options: MenuitemOptions,
    insertPosition: "before" | "after" = "after",
    anchorElement?: XUL.Element,
  ) {
    if (typeof menuPopup !== "string") {
      return this.registerInPopup(
        menuPopup,
        options,
        insertPosition,
        anchorElement,
      );
    }
    let registered = false;
    for (const doc of this.mainDocuments()) {
      const popup = doc.querySelector(
        MenuSelector[menuPopup],
      ) as XUL.MenuPopup | null;
      if (popup) {
        this.registerInPopup(popup, options, insertPosition);
        registered = true;
      }
    }
    return registered;
  }

  private registerInPopup(
    popup: XUL.MenuPopup | null,
    options: MenuitemOptions,
    insertPosition: "before" | "after" = "after",
    anchorElement?: XUL.Element,
  ) {
    if (!popup) {
      return false;
    }
    const doc: Document = popup.ownerDocument;
    const genMenuElement = (menuitemOption: MenuitemOptions) => {
      const elementOption: TagElementProps = {
        tag: menuitemOption.tag,
        id: menuitemOption.id,
        namespace: "xul",
        // Zotero 11 (Fx 153) treats hidden/disabled/checked as present-means-true,
        // so `hidden="false"` hides. Only set them when true.
        attributes: {
          label: menuitemOption.label || "",
          hidden: menuitemOption.hidden ? "true" : undefined,
          disabled: menuitemOption.disabled ? "true" : undefined,
          class: menuitemOption.class || "",
          oncommand: menuitemOption.oncommand || undefined,
        },
        classList: menuitemOption.classList,
        styles: menuitemOption.styles || {},
        listeners: [],
        children: [],
      };
      if (menuitemOption.icon) {
        if (!this.getGlobal("Zotero").isMac) {
          if (menuitemOption.tag === "menu") {
            elementOption.attributes!.class += " menu-iconic";
          } else {
            elementOption.attributes!.class += " menuitem-iconic";
          }
        }
      }
      if (menuitemOption.commandListener) {
        elementOption.listeners?.push({
          type: "command",
          listener: menuitemOption.commandListener!,
        });
      }
      if (menuitemOption.tag === "menuitem") {
        elementOption.attributes!.type = menuitemOption.type || "";
        elementOption.attributes!.checked = menuitemOption.checked
          ? "true"
          : undefined;
      }
      const menuItem = this.ui.createElement(
        doc,
        menuitemOption.tag,
        elementOption,
      ) as XUL.MenuItem | XUL.Menu | XUL.MenuSeparator;
      if (menuitemOption.icon) {
        setMenuItemIcon(menuItem, menuitemOption.icon);
      }
      if (menuitemOption.isHidden || menuitemOption.getVisibility) {
        popup?.addEventListener("popupshowing", async (ev: Event) => {
          let hidden: boolean | undefined;
          if (menuitemOption.isHidden) {
            hidden = await menuitemOption.isHidden(menuItem as any, ev);
          } else if (menuitemOption.getVisibility) {
            const visible = await menuitemOption.getVisibility(
              menuItem as any,
              ev,
            );
            hidden = typeof visible === "undefined" ? undefined : !visible;
          }
          if (typeof hidden === "undefined") {
            return;
          }
          if (hidden) {
            menuItem.setAttribute("hidden", "true");
          } else {
            menuItem.removeAttribute("hidden");
          }
        });
      }
      if (menuitemOption.isDisabled) {
        popup?.addEventListener("popupshowing", async (ev: Event) => {
          const disabled = await menuitemOption.isDisabled!(
            menuItem as any,
            ev,
          );
          if (typeof disabled === "undefined") {
            return;
          }
          if (disabled) {
            menuItem.setAttribute("disabled", "true");
          } else {
            menuItem.removeAttribute("disabled");
          }
        });
      }
      if (
        (menuitemOption.tag === "menuitem" ||
          menuitemOption.tag === "menuseparator") &&
        menuitemOption.onShowing
      ) {
        popup?.addEventListener("popupshowing", async (ev: Event) => {
          await menuitemOption.onShowing!(menuItem as any, ev);
        });
      }
      if (menuitemOption.tag === "menu") {
        const subPopup = this.ui.createElement(doc, "menupopup", {
          id: menuitemOption.popupId,
          attributes: { onpopupshowing: menuitemOption.onpopupshowing || "" },
        });
        const children =
          menuitemOption.children || menuitemOption.subElementOptions || [];
        children.forEach((childOption) => {
          subPopup.append(genMenuElement(childOption));
        });
        menuItem.append(subPopup);
      }
      return menuItem;
    };
    const topMenuItem = genMenuElement(options);
    if (popup.childElementCount) {
      if (!anchorElement) {
        anchorElement = (
          insertPosition === "after"
            ? popup.lastElementChild
            : popup.firstElementChild
        ) as XUL.Element;
      }
      anchorElement[insertPosition](topMenuItem);
    } else {
      popup.appendChild(topMenuItem);
    }
  }

  /**
   * Remove any existing element with `options.id` (from an earlier setup or a
   * hot reload), then register. Use for every menu that is set up more than once.
   */
  replace(
    menuPopup: XUL.MenuPopup | keyof typeof MenuSelector,
    options: MenuitemOptions & { id: string },
    insertPosition: "before" | "after" = "after",
  ) {
    this.unregister(options.id);
    return this.register(menuPopup, options, insertPosition);
  }

  unregister(menuId: string) {
    for (const doc of this.mainDocuments()) {
      doc.querySelector(`#${menuId}`)?.remove();
    }
  }

  unregisterAll(): void {
    this.ui.unregisterAll();
  }
}

enum MenuSelector {
  menuFile = "#menu_FilePopup",
  menuEdit = "#menu_EditPopup",
  menuView = "#menu_viewPopup",
  menuGo = "#menu_goPopup",
  menuTools = "#menu_ToolsPopup",
  menuHelp = "#menu_HelpPopup",
  collection = "#zotero-collectionmenu",
  item = "#zotero-itemmenu",
}

type MenuitemTagDependentOptions =
  | {
      tag: "menuitem";
      getVisibility?: (
        elem: XUL.MenuItem,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      isHidden?: (
        elem: XUL.MenuItem,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      isDisabled?: (
        elem: XUL.MenuItem,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      onShowing?: (
        elem: XUL.MenuItem,
        event: Event,
      ) => unknown | Promise<unknown>;
      type?: "" | "checkbox" | "radio";
      checked?: boolean;
    }
  | {
      tag: "menu";
      getVisibility?: (
        elem: XUL.Menu,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      isHidden?: (
        elem: XUL.Menu,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      isDisabled?: (
        elem: XUL.Menu,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      popupId?: string;
      onpopupshowing?: string;
      children?: MenuitemOptions[];
      subElementOptions?: MenuitemOptions[];
    }
  | {
      tag: "menuseparator";
      getVisibility?: (
        elem: XUL.MenuSeparator,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      isHidden?: (
        elem: XUL.MenuSeparator,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      isDisabled?: (
        elem: XUL.MenuSeparator,
        ev: Event,
      ) => boolean | undefined | Promise<boolean | undefined>;
      onShowing?: (
        elem: XUL.MenuSeparator,
        event: Event,
      ) => unknown | Promise<unknown>;
    };

interface MenuitemCommonOptions {
  id?: string;
  label?: string;
  icon?: string;
  classList?: string[];
  class?: string;
  styles?: { [key: string]: string };
  hidden?: boolean;
  disabled?: boolean;
  oncommand?: string;
  commandListener?:
    EventListenerOrEventListenerObject | ((event: Event) => unknown);
}

export type MenuitemOptions = MenuitemTagDependentOptions &
  MenuitemCommonOptions;

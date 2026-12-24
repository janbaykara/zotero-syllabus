import { assert } from "chai";
import {
  getActiveLibraryViewKey,
  getLibraryElement,
  selectLibraryTab,
} from "../src/utils/zotero";
import { MenuManager, setMenuItemIcon } from "../src/utils/menuManager";

function fakeWindow(opts: {
  byId?: Record<string, Element>;
  libraryView?: { getElement?: (id: string) => Element | null };
  tabs?: Record<string, unknown>;
}): Window {
  return {
    document: { getElementById: (id: string) => opts.byId?.[id] ?? null },
    ZoteroPane: opts.libraryView ? { libraryView: opts.libraryView } : {},
    Zotero_Tabs: opts.tabs,
  } as unknown as Window;
}

describe("library view helpers (Zotero 11 multi-tab)", function () {
  it("getLibraryElement prefers the active library view", function () {
    const inView = { id: "zotero-items-toolbar-tab-2" } as Element;
    const primary = { id: "zotero-items-toolbar" } as Element;
    const win = fakeWindow({
      byId: { "zotero-items-toolbar": primary },
      libraryView: {
        getElement: (id) => (id === "zotero-items-toolbar" ? inView : null),
      },
    });
    assert.strictEqual(getLibraryElement(win, "zotero-items-toolbar"), inView);
    assert.equal(getActiveLibraryViewKey(win), "zotero-items-toolbar-tab-2");
  });

  it("getLibraryElement falls back to getElementById before Zotero 11", function () {
    const primary = { id: "zotero-items-toolbar" } as Element;
    const win = fakeWindow({ byId: { "zotero-items-toolbar": primary } });
    assert.strictEqual(getLibraryElement(win, "zotero-items-toolbar"), primary);
    assert.equal(getActiveLibraryViewKey(win), "zotero-items-toolbar");
    assert.isNull(getLibraryElement(null, "zotero-items-toolbar"));
  });

  it("selectLibraryTab uses Zotero_Tabs.selectLibraryTab when present", function () {
    const calls: string[] = [];
    selectLibraryTab(
      fakeWindow({
        tabs: {
          selectLibraryTab: () => calls.push("selectLibraryTab"),
          select: (id: string) => calls.push(`select:${id}`),
        },
      }),
    );
    selectLibraryTab(
      fakeWindow({
        tabs: { select: (id: string) => calls.push(`select:${id}`) },
      }),
    );
    assert.deepEqual(calls, ["selectLibraryTab", "select:zotero-pane"]);
  });

  it("setMenuItemIcon sets both the Zotero 11 variable and list-style-image", function () {
    const doc = Zotero.getMainWindow().document;
    const item = doc.createXULElement("menuitem") as XULElement;
    setMenuItemIcon(item, "chrome://zotero/skin/16/universal/folder.svg");
    assert.include(
      item.style.getPropertyValue("--menuitem-icon"),
      "folder.svg",
    );
    assert.include(item.style.listStyleImage, "folder.svg");
  });

  it("MenuManager omits false boolean attributes (presence means true on Zotero 11)", function () {
    const doc = Zotero.getMainWindow().document;
    const popup = doc.createXULElement("menupopup") as unknown as XUL.MenuPopup;
    const menu = new MenuManager();
    menu.register(popup, {
      tag: "menuitem",
      id: "syllabus-test-enabled",
      label: "enabled",
      hidden: false,
      disabled: false,
      checked: false,
    });
    menu.register(popup, {
      tag: "menuitem",
      id: "syllabus-test-disabled",
      label: "disabled",
      disabled: true,
    });
    const enabled = popup.querySelector("#syllabus-test-enabled")!;
    const disabled = popup.querySelector("#syllabus-test-disabled")!;
    assert.isFalse(enabled.hasAttribute("hidden"));
    assert.isFalse(enabled.hasAttribute("disabled"));
    assert.isFalse(enabled.hasAttribute("checked"));
    assert.isTrue(disabled.hasAttribute("disabled"));
  });
});

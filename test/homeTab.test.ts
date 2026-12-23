import { assert } from "chai";
import { SyllabusManager } from "../src/modules/syllabus";
import { getPref, setPref } from "../src/utils/prefs";

describe("Home tab", function () {
  it("coerces a stored legacy explorer view mode to Table", function () {
    assert.equal(
      SyllabusManager.coerceViewModeForCollection(
        null as unknown as Zotero.Collection,
        "explorer",
      ),
      "collection",
    );
  });

  it("opens Home in its own tab per library", async function () {
    const win = Zotero.getMainWindow();
    const libraryID = Zotero.Libraries.userLibraryID;
    const tabId = `syllabus-home-tab-${libraryID}`;
    const wasEnabled = getPref("enableExplorer");
    setPref("enableExplorer", true);
    try {
      (
        Zotero as unknown as {
          Syllabus: { api: { view: { openHome: (id: number) => void } } };
        }
      ).Syllabus.api.view.openHome(libraryID);
      await Zotero.Promise.delay(200);
      const tab = win.Zotero_Tabs._getTab(tabId)?.tab;
      assert.equal(tab?.type, "home");
      assert.equal(win.Zotero_Tabs.selectedID, tabId);
      assert.isAbove(
        win.document.getElementById(`home-tab-root-${libraryID}`)
          ?.childElementCount ?? 0,
        0,
      );
    } finally {
      try {
        win.Zotero_Tabs.close(tabId);
      } catch {
        // Tab may not have opened
      }
      setPref("enableExplorer", wasEnabled);
    }
  });
});

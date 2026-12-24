/** Top tab-bar buttons (Home, Curriculum, Annotation Feed, Reading Schedule) and tab icon patches, re-exposed as `SyllabusManager` statics. */
import { getString } from "../utils/locale";
import { getSelectedLibraryID } from "../utils/zotero";
import { chromeSkinUrl } from "@janbaykara/zotero-chrome";
import { FEATURE_FLAG } from "./featureFlags";
import { isOptionalFeatureEnabled } from "./optionalFeatures";
import { areCustomIconsEnabled } from "./managedCollectionTree";
import { SyllabusManager } from "./syllabus";

/** Use Zotero's reader/item-pane annotations stack for My Annotations tabs. */
export function syncMyAnnotationsTabIcon(win: _ZoteroTypes.MainWindow): void {
  try {
    const tabs = win.Zotero_Tabs;
    let changed = false;
    for (const tab of tabs._tabs) {
      if (
        tab.type === "my-annotations" &&
        tab.data?.icon !== "attachment-annotations"
      ) {
        tab.data = {
          ...tab.data,
          icon: "attachment-annotations",
        };
        changed = true;
      }
    }
    if (changed) {
      tabs._update();
    }
  } catch (error) {
    ztoolkit.log("Error updating My Annotations tab icon:", error);
  }
}

export function syncReadingScheduleTabIcon(win: _ZoteroTypes.MainWindow): void {
  try {
    const tabs = win.Zotero_Tabs as typeof win.Zotero_Tabs & {
      _tabBarRef?: {
        current?: {
          setTabs: (tabs: unknown[]) => void;
          _syllabusSetTabsPatched?: boolean;
          _syllabusOriginalSetTabs?: (tabs: unknown[]) => void;
        };
      };
    };
    if (!areCustomIconsEnabled()) {
      SyllabusManager.unpatchReadingScheduleTabBar(win);
      try {
        const existing = tabs._getTab("syllabus-reading-list-tab");
        if (existing?.tab?.data?.icon === "calendar") {
          const { icon: _icon, ...rest } = existing.tab.data;
          existing.tab.data = rest;
          tabs._update();
        }
      } catch {
        // Reading schedule tab may not exist
      }
      return;
    }
    const bar = tabs._tabBarRef?.current;
    if (bar && !bar._syllabusSetTabsPatched) {
      const original = bar.setTabs.bind(bar);
      bar._syllabusOriginalSetTabs = original;
      bar._syllabusSetTabsPatched = true;
      bar.setTabs = (list: unknown[]) => {
        original(
          list.map((tab) => {
            const t = tab as { id?: string; isItemType?: boolean };
            return t.id === "syllabus-reading-list-tab"
              ? { ...t, isItemType: false }
              : tab;
          }),
        );
      };
    }
    const existing = tabs._getTab("syllabus-reading-list-tab");
    const iconChanged =
      !!existing?.tab && existing.tab.data?.icon !== "calendar";
    if (iconChanged && existing?.tab) {
      existing.tab.data = { ...existing.tab.data, icon: "calendar" };
      tabs._update();
      SyllabusManager.readingScheduleTab?.renderAllTabs(win);
    }
  } catch (error) {
    ztoolkit.log("Error updating Reading Schedule tab icon:", error);
  }
}

export function unpatchReadingScheduleTabBar(
  win: _ZoteroTypes.MainWindow,
): void {
  try {
    const tabs = win.Zotero_Tabs as typeof win.Zotero_Tabs & {
      _tabBarRef?: {
        current?: {
          setTabs: (tabs: unknown[]) => void;
          _syllabusSetTabsPatched?: boolean;
          _syllabusOriginalSetTabs?: (tabs: unknown[]) => void;
        };
      };
    };
    const bar = tabs._tabBarRef?.current;
    if (!bar?._syllabusOriginalSetTabs) {
      return;
    }
    bar.setTabs = bar._syllabusOriginalSetTabs;
    delete bar._syllabusOriginalSetTabs;
    delete bar._syllabusSetTabsPatched;
    tabs._update();
  } catch (error) {
    ztoolkit.log("Error unpatching Reading Schedule tab bar:", error);
  }
}

export function removeReadingScheduleTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const doc = win?.document;
  if (!doc) return;
  for (const el of Array.from(
    doc.querySelectorAll(
      "#syllabus-reading-schedule-tab-button, #syllabus-reading-schedule-button, #syllabus-collection-reading-schedule-button",
    ),
  ) as Element[]) {
    el.remove();
  }
}

export function removeMyAnnotationsTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const doc = win?.document;
  if (!doc) return;
  for (const el of Array.from(
    doc.querySelectorAll("#syllabus-my-annotations-tab-button"),
  ) as Element[]) {
    el.remove();
  }
}

export function removeCurriculumTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const doc = win?.document;
  if (!doc) return;
  for (const el of Array.from(
    doc.querySelectorAll("#syllabus-curriculum-tab-button"),
  ) as Element[]) {
    el.remove();
  }
}

export function removeHomeTabBarButton(win?: _ZoteroTypes.MainWindow): void {
  win = win || Zotero.getMainWindow();
  const doc = win?.document;
  if (!doc) return;
  for (const el of Array.from(
    doc.querySelectorAll("#syllabus-home-tab-button"),
  ) as Element[]) {
    el.remove();
  }
}

export function setupHomeTabBarButton(win?: _ZoteroTypes.MainWindow): void {
  win = win || Zotero.getMainWindow();
  const doc = win.document;
  SyllabusManager.removeHomeTabBarButton(win);
  if (!isOptionalFeatureEnabled("explorer")) {
    return;
  }

  const tabsToolbar = doc.getElementById("zotero-tabs-toolbar");
  if (!tabsToolbar) return;
  const anchor =
    doc.getElementById("syllabus-curriculum-tab-button") ||
    doc.getElementById("syllabus-my-annotations-tab-button") ||
    doc.getElementById("syllabus-reading-schedule-tab-button") ||
    doc.getElementById("zotero-tb-tabs-menu");

  const tooltip = getString("toolbar-home-open");
  const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
    id: "syllabus-home-tab-button",
    classList: ["zotero-tb-button", "syllabus-tab-bar-button"],
    attributes: {
      crop: "none",
      tooltiptext: tooltip,
      image: chromeSkinUrl("16/universal/library.svg"),
    },
    properties: {
      label: getString("view-tab-explorer"),
      tooltiptext: tooltip,
    },
    listeners: [
      {
        type: "command",
        listener: () => {
          SyllabusManager.openHomeTabForCurrentLibrary();
        },
      },
    ],
  });

  if (anchor && anchor.parentNode === tabsToolbar) {
    tabsToolbar.insertBefore(button, anchor);
  } else {
    tabsToolbar.insertBefore(button, tabsToolbar.firstChild);
  }
  SyllabusManager.updateHomeTabBarButton(win);
}

export function updateHomeTabBarButton(win?: _ZoteroTypes.MainWindow): void {
  win = win || Zotero.getMainWindow();
  const button = win?.document.getElementById("syllabus-home-tab-button");
  if (!button) return;
  let tabOpen = false;
  try {
    const libraryID = getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
    tabOpen = !!win.Zotero_Tabs?._getTab(`syllabus-home-tab-${libraryID}`)?.tab;
  } catch {
    // Keep false when the tab lookup fails.
  }
  button.setAttribute("data-tab-open", tabOpen ? "true" : "false");
}

export function setupCurriculumTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const doc = win.document;
  SyllabusManager.removeCurriculumTabBarButton(win);
  if (!isOptionalFeatureEnabled("curriculum")) {
    return;
  }

  const tabsToolbar = doc.getElementById("zotero-tabs-toolbar");
  if (!tabsToolbar) return;
  const anchor =
    doc.getElementById("syllabus-my-annotations-tab-button") ||
    doc.getElementById("syllabus-reading-schedule-tab-button") ||
    doc.getElementById("zotero-tb-tabs-menu");

  const tooltip = getString("toolbar-curriculum-open");
  const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
    id: "syllabus-curriculum-tab-button",
    classList: ["zotero-tb-button", "syllabus-tab-bar-button"],
    attributes: {
      crop: "none",
      tooltiptext: tooltip,
      image: "chrome://syllabus/content/icons/curriculum.svg",
    },
    properties: {
      label: getString("view-tab-curriculum"),
      tooltiptext: tooltip,
    },
    listeners: [
      {
        type: "command",
        listener: () => {
          SyllabusManager.openCurriculumTabForCurrentLibrary();
        },
      },
    ],
  });

  if (anchor && anchor.parentNode === tabsToolbar) {
    tabsToolbar.insertBefore(button, anchor);
  } else {
    tabsToolbar.insertBefore(button, tabsToolbar.firstChild);
  }
  SyllabusManager.updateCurriculumTabBarButton(win);
}

export function updateCurriculumTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const button = win?.document.getElementById("syllabus-curriculum-tab-button");
  if (!button) return;
  let tabOpen = false;
  try {
    const libraryID = getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
    tabOpen = !!win.Zotero_Tabs?._getTab(`syllabus-curriculum-tab-${libraryID}`)
      ?.tab;
  } catch {
    // Keep false when the tab lookup fails.
  }
  button.setAttribute("data-tab-open", tabOpen ? "true" : "false");
}

export function setupMyAnnotationsTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const doc = win.document;
  SyllabusManager.removeMyAnnotationsTabBarButton(win);
  if (!isOptionalFeatureEnabled("annotations")) {
    return;
  }

  const tabsToolbar = doc.getElementById("zotero-tabs-toolbar");
  const tabsMenu = doc.getElementById("zotero-tb-tabs-menu");
  const readingScheduleButton = doc.getElementById(
    "syllabus-reading-schedule-tab-button",
  );
  if (!tabsToolbar) return;

  const tooltip = getString("toolbar-my-annotations-open");
  const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
    id: "syllabus-my-annotations-tab-button",
    classList: ["zotero-tb-button", "syllabus-tab-bar-button"],
    attributes: {
      crop: "none",
      tooltiptext: tooltip,
      image: chromeSkinUrl("16/universal/attachment-annotations.svg"),
    },
    properties: {
      label: getString("view-tab-my-annotations"),
      tooltiptext: tooltip,
    },
    listeners: [
      {
        type: "command",
        listener: () => {
          SyllabusManager.openMyAnnotationsTabForCurrentLibrary();
        },
      },
      {
        type: "click",
        listener: () => {
          SyllabusManager.openMyAnnotationsTabForCurrentLibrary();
        },
      },
    ],
  });

  if (
    readingScheduleButton &&
    readingScheduleButton.parentNode === tabsToolbar
  ) {
    tabsToolbar.insertBefore(button, readingScheduleButton);
  } else if (tabsMenu && tabsMenu.parentNode === tabsToolbar) {
    tabsToolbar.insertBefore(button, tabsMenu);
  } else {
    tabsToolbar.insertBefore(button, tabsToolbar.firstChild);
  }
  SyllabusManager.updateMyAnnotationsTabBarButton(win);
}

export function updateMyAnnotationsTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const button = win?.document.getElementById(
    "syllabus-my-annotations-tab-button",
  );
  if (!button) return;
  let tabOpen = false;
  try {
    const libraryID = getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
    tabOpen = !!win.Zotero_Tabs?._getTab(
      `syllabus-my-annotations-tab-${libraryID}`,
    )?.tab;
  } catch {
    // Keep false when the tab lookup fails.
  }
  button.setAttribute("data-tab-open", tabOpen ? "true" : "false");
}

export function setupReadingScheduleTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const doc = win.document;
  SyllabusManager.removeReadingScheduleTabBarButton(win);
  if (
    !FEATURE_FLAG.READING_SCHEDULE ||
    !isOptionalFeatureEnabled("readingSchedule")
  ) {
    return;
  }

  const tabsToolbar = doc.getElementById("zotero-tabs-toolbar");
  const tabsMenu = doc.getElementById("zotero-tb-tabs-menu");
  if (!tabsToolbar) return;

  const tooltip = getString("toolbar-reading-schedule-open");
  const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
    id: "syllabus-reading-schedule-tab-button",
    classList: ["zotero-tb-button", "syllabus-tab-bar-button"],
    attributes: {
      crop: "none",
      tooltiptext: tooltip,
      image: "chrome://syllabus/content/icons/calendar.svg",
    },
    properties: {
      label: getString("view-tab-reading-schedule"),
      tooltiptext: tooltip,
    },
    listeners: [
      {
        type: "command",
        listener: () => {
          SyllabusManager.openReadingListTab();
        },
      },
    ],
  });

  if (tabsMenu && tabsMenu.parentNode === tabsToolbar) {
    tabsToolbar.insertBefore(button, tabsMenu);
  } else {
    tabsToolbar.insertBefore(button, tabsToolbar.firstChild);
  }
  SyllabusManager.updateReadingScheduleTabBarButton(win);
}

export function updateReadingScheduleTabBarButton(
  win?: _ZoteroTypes.MainWindow,
): void {
  win = win || Zotero.getMainWindow();
  const button = win?.document.getElementById(
    "syllabus-reading-schedule-tab-button",
  );
  if (!button) return;
  let tabOpen = false;
  try {
    tabOpen = !!win.Zotero_Tabs?._getTab("syllabus-reading-list-tab")?.tab;
  } catch {
    // Keep false when the tab lookup fails.
  }
  button.setAttribute("data-tab-open", tabOpen ? "true" : "false");
}

/** Item pane sections (Syllabus, Curriculum, Share online), re-exposed as `SyllabusManager` statics. */
import { getLocaleID } from "../utils/locale";
import { ItemSharePane } from "./ItemSharePane";
import { ItemCurriculumPane } from "./ItemCurriculumPane";
import { chromeSkinUrl } from "@janbaykara/zotero-chrome";
import { renderComponent } from "@janbaykara/zotero-preact";
import {
  isPaneSectionRegistered,
  registerPaneSection,
  unregisterAllPaneSections,
} from "../utils/itemPaneSections";
import { ItemPane } from "./ItemPane";
import { h } from "preact";
import { isOptionalFeatureEnabled } from "./optionalFeatures";
import { SyllabusManager } from "./syllabus";

const ITEM_PANE_SECTION_IDS = {
  syllabus: "syllabus",
  curriculum: "syllabus-item-curriculum",
  share: "syllabus-item-share",
} as const;

export function reloadItemPane() {
  ztoolkit.log("SyllabusManager.reloadItemPane");
  const ids = ITEM_PANE_SECTION_IDS;
  if (!isPaneSectionRegistered(ids.syllabus)) {
    SyllabusManager.registerSyllabusItemPaneSection();
  }
  if (!isPaneSectionRegistered(ids.curriculum)) {
    SyllabusManager.registerItemCurriculumPaneSection();
  }
  if (!isPaneSectionRegistered(ids.share)) {
    SyllabusManager.registerItemSharePaneSection();
  }
}

export function destroyItemPaneSection() {
  ztoolkit.log("SyllabusManager.destroyItemPaneSection");
  unregisterAllPaneSections();
}

export function registerSyllabusItemPaneSection() {
  ztoolkit.log("SyllabusManager.registerSyllabusItemPaneSection");
  registerPaneSection({
    paneID: ITEM_PANE_SECTION_IDS.syllabus,
    pluginID: addon.data.config.addonID,
    header: {
      l10nID: getLocaleID("item-section-syllabus-head-text"),
      icon: chromeSkinUrl("16/universal/book.svg"),
    },
    sidenav: {
      l10nID: getLocaleID("item-section-syllabus-sidenav-tooltip"),
      icon: chromeSkinUrl("16/universal/book.svg"),
    },
    onRender: ({ body, editable }) => {
      const win = Zotero.getMainWindow();
      body.textContent = "";
      renderComponent(
        win,
        body,
        h(ItemPane, { editable }),
        "syllabus-item-pane",
      );
    },
  });
}

export function registerItemCurriculumPaneSection() {
  ztoolkit.log("SyllabusManager.registerItemCurriculumPaneSection");
  const curriculumIcon = `chrome://${addon.data.config.addonRef}/content/icons/curriculum.svg`;

  registerPaneSection({
    paneID: ITEM_PANE_SECTION_IDS.curriculum,
    pluginID: addon.data.config.addonID,
    header: {
      l10nID: getLocaleID("item-section-curriculum-head-text"),
      icon: curriculumIcon,
    },
    sidenav: {
      l10nID: getLocaleID("item-section-curriculum-sidenav-tooltip"),
      icon: curriculumIcon,
    },
    onItemChange: ({ item, setEnabled }) => {
      try {
        if (!isOptionalFeatureEnabled("curriculum")) {
          setEnabled(false);
          return;
        }
        if (!item || item.deleted || item.isFeedItem || item.isNote?.()) {
          setEnabled(false);
          return;
        }
        setEnabled(Boolean(item.isRegularItem?.()));
      } catch {
        setEnabled(false);
      }
    },
    onRender: ({ body }) => {
      const win = Zotero.getMainWindow();
      body.textContent = "";
      renderComponent(
        win,
        body,
        h(ItemCurriculumPane, {}),
        "syllabus-item-curriculum-pane",
      );
    },
  });
}

export function registerItemSharePaneSection() {
  ztoolkit.log("SyllabusManager.registerItemSharePaneSection");
  registerPaneSection({
    paneID: ITEM_PANE_SECTION_IDS.share,
    pluginID: addon.data.config.addonID,
    header: {
      l10nID: getLocaleID("item-section-share-head-text"),
      icon: chromeSkinUrl("16/universal/link.svg"),
    },
    sidenav: {
      l10nID: getLocaleID("item-section-share-sidenav-tooltip"),
      icon: chromeSkinUrl("16/universal/link.svg"),
    },
    onItemChange: ({ item, setEnabled }) => {
      try {
        if (!item || item.deleted || item.isFeedItem || item.isNote?.()) {
          setEnabled(false);
          return;
        }
        setEnabled(Boolean(item.isRegularItem?.() || item.isAttachment?.()));
      } catch {
        setEnabled(false);
      }
    },
    onRender: ({ body, editable }) => {
      const win = Zotero.getMainWindow();
      body.textContent = "";
      renderComponent(
        win,
        body,
        h(ItemSharePane, { editable }),
        "syllabus-item-share-pane",
      );
    },
  });
}

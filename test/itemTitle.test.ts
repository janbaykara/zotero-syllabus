import { assert } from "chai";
import {
  getItemCreatorByline,
  getItemCreatorLine,
  getItemField,
  getItemTitle,
  getViewableAttachmentIds,
  isAssignedClassNote,
  isAssignedStandaloneAttachment,
  isClassNoteItem,
  isStandaloneAttachment,
  isSyllabusAssignableItem,
  isSyllabusMemberItem,
  readItemNote,
  regularParentItem,
  resolveAssignableItem,
} from "../src/utils/items";

async function createItem(
  type: ConstructorParameters<typeof Zotero.Item>[0],
  fields: Record<string, string>,
): Promise<Zotero.Item> {
  const item = new Zotero.Item(type);
  item.libraryID = Zotero.Libraries.userLibraryID;
  for (const [field, value] of Object.entries(fields)) {
    item.setField(field, value);
  }
  await item.saveTx();
  return item;
}

describe("item fields", function () {
  describe("getItemTitle", function () {
    this.timeout(30_000);

    const items: Zotero.Item[] = [];

    afterEach(async function () {
      const ids = items.map((item) => item.id).filter(Boolean);
      items.length = 0;
      if (ids.length) {
        try {
          await Zotero.Items.erase(ids);
        } catch {
          /* profile is discarded after the run */
        }
      }
    });

    it("returns the Title field for ordinary items", async function () {
      const item = await createItem("book", {
        title: "The Structure of Scientific Revolutions",
      });
      items.push(item);
      assert.equal(
        getItemTitle(item),
        "The Structure of Scientific Revolutions",
      );
    });

    it("returns Case Name, Name of Act, and Subject instead of Untitled", async function () {
      const legalCase = await createItem("case", {
        caseName: "Brown v. Board of Education",
      });
      const statute = await createItem("statute", {
        nameOfAct: "Civil Rights Act of 1964",
      });
      const email = await createItem("email", {
        subject: "Readings for week 3",
      });
      items.push(legalCase, statute, email);

      assert.equal(legalCase.getField("title"), "");
      assert.equal(statute.getField("title"), "");
      assert.equal(email.getField("title"), "");

      assert.equal(getItemTitle(legalCase), "Brown v. Board of Education");
      assert.equal(getItemTitle(statute), "Civil Rights Act of 1964");
      assert.equal(getItemTitle(email), "Readings for week 3");
    });
  });

  describe("isSyllabusMemberItem", function () {
    this.timeout(30_000);

    const items: Zotero.Item[] = [];

    afterEach(async function () {
      const ids = items.map((item) => item.id).filter(Boolean);
      items.length = 0;
      if (ids.length) {
        try {
          await Zotero.Items.erase(ids);
        } catch {
          /* profile is discarded after the run */
        }
      }
    });

    it("accepts live regular items and rejects deleted and feed items", async function () {
      const book = await createItem("book", { title: "Member" });
      items.push(book);
      assert.isTrue(isSyllabusMemberItem(book));

      book.deleted = true;
      await book.saveTx();
      assert.isFalse(isSyllabusMemberItem(book));
      assert.isTrue(isSyllabusMemberItem(book, { includeDeleted: true }));

      const feedLike = {
        deleted: false,
        isRegularItem: () => true,
        isFeedItem: () => true,
      } as unknown as Zotero.Item;
      assert.isFalse(isSyllabusMemberItem(feedLike));
      assert.isTrue(isSyllabusMemberItem(feedLike, { includeFeedItems: true }));
      assert.isFalse(isSyllabusMemberItem(null));
    });
  });

  describe("standalone attachments", function () {
    it("treats unparented attachments as standalone", function () {
      const attachment = {
        key: "ATTKEY",
        deleted: false,
        isAttachment: () => true,
        parentItemID: false,
      } as unknown as Zotero.Item;
      assert.isTrue(isStandaloneAttachment(attachment));
      assert.isTrue(
        isAssignedStandaloneAttachment(attachment, new Set(["ATTKEY"])),
      );
      assert.isTrue(isSyllabusAssignableItem(attachment));
      assert.isFalse(
        isAssignedStandaloneAttachment(attachment, new Set(["OTHER"])),
      );
    });

    it("does not treat parented attachments as standalone", function () {
      const parent = {
        key: "PARENTKEY",
        libraryID: 1,
        deleted: false,
        isRegularItem: () => true,
      } as unknown as Zotero.Item;
      const attachment = {
        key: "ATTKEY",
        libraryID: 1,
        deleted: false,
        isNote: () => false,
        isAttachment: () => true,
        isRegularItem: () => false,
        parentItemID: 10,
        parentItem: parent,
      } as unknown as Zotero.Item;
      assert.isFalse(isStandaloneAttachment(attachment));
      assert.equal(regularParentItem(attachment), parent);
      assert.equal(resolveAssignableItem(attachment), parent);
    });

    it("resolves regular items and standalone attachments as themselves", function () {
      const book = {
        deleted: false,
        isRegularItem: () => true,
        isFeedItem: false,
      } as unknown as Zotero.Item;
      const attachment = {
        deleted: false,
        isAttachment: () => true,
        parentItemID: false,
      } as unknown as Zotero.Item;
      assert.equal(resolveAssignableItem(book), book);
      assert.equal(resolveAssignableItem(attachment), attachment);
      assert.isNull(resolveAssignableItem(null));
    });
  });

  describe("class notes", function () {
    it("treats top-level notes as class notes and assignable", function () {
      const note = {
        key: "NOTEKEY",
        deleted: false,
        isNote: () => true,
        isTopLevelItem: () => true,
        parentItemID: false,
        hasTag: () => false,
      } as unknown as Zotero.Item;
      assert.isTrue(isClassNoteItem(note));
      assert.isTrue(isAssignedClassNote(note, new Set(["NOTEKEY"])));
      assert.isTrue(isSyllabusAssignableItem(note));
      assert.equal(resolveAssignableItem(note), note);
      assert.isFalse(isAssignedClassNote(note, new Set(["OTHER"])));
    });

    it("excludes the syllabus document, pin markers, and child notes", function () {
      const syllabusDoc = {
        key: "SYL",
        deleted: false,
        isNote: () => true,
        isTopLevelItem: () => true,
        parentItemID: false,
        hasTag: (tag: string) => tag === "zotero-syllabus",
      } as unknown as Zotero.Item;
      const pinMarker = {
        key: "PIN",
        deleted: false,
        isNote: () => true,
        isTopLevelItem: () => true,
        parentItemID: false,
        hasTag: (tag: string) =>
          tag === "zotero-syllabus-pinned-collection" || tag === "pinned",
      } as unknown as Zotero.Item;
      const child = {
        key: "CHILD",
        deleted: false,
        isNote: () => true,
        isTopLevelItem: () => false,
        parentItemID: 9,
        hasTag: () => false,
      } as unknown as Zotero.Item;
      assert.isFalse(isClassNoteItem(syllabusDoc));
      assert.isFalse(isSyllabusAssignableItem(syllabusDoc));
      assert.isFalse(isClassNoteItem(pinMarker));
      assert.isFalse(isSyllabusAssignableItem(pinMarker));
      assert.isFalse(isClassNoteItem(child));
      assert.isNull(resolveAssignableItem(child));
    });
  });

  describe("viewable attachments", function () {
    it("treats a standalone attachment as its own viewable file", function () {
      const attachment = {
        id: 42,
        key: "ATTKEY",
        deleted: false,
        isAttachment: () => true,
        getAttachments: () => {
          throw new Error(
            "getAttachments() cannot be called on attachment items",
          );
        },
      } as unknown as Zotero.Item;
      assert.deepEqual(getViewableAttachmentIds(attachment), [42]);
    });

    it("does not remap a regular item to a parent", function () {
      const book = {
        key: "BOOK",
        libraryID: 1,
        deleted: false,
        isNote: () => false,
        isRegularItem: () => true,
        parentItemID: false,
      } as unknown as Zotero.Item;
      assert.isNull(regularParentItem(book));
    });
  });

  describe("getItemField", function () {
    this.timeout(30_000);

    const items: Zotero.Item[] = [];

    afterEach(async function () {
      const ids = items.map((item) => item.id).filter(Boolean);
      items.length = 0;
      if (ids.length) {
        try {
          await Zotero.Items.erase(ids);
        } catch {
          /* profile is discarded after the run */
        }
      }
    });

    it("returns dateDecided, dateEnacted, and issueDate via date", async function () {
      const legalCase = await createItem("case", {
        caseName: "Brown v. Board of Education",
        dateDecided: "1954-05-17",
      });
      const statute = await createItem("statute", {
        nameOfAct: "Civil Rights Act of 1964",
        dateEnacted: "1964-07-02",
      });
      const patent = await createItem("patent", {
        title: "A folding bicycle",
        issueDate: "1896-01-01",
      });
      items.push(legalCase, statute, patent);

      assert.equal(legalCase.getField("date"), "");
      assert.equal(statute.getField("date"), "");
      assert.equal(patent.getField("date"), "");

      assert.match(getItemField(legalCase, "date"), /1954/);
      assert.match(getItemField(statute, "date"), /1964/);
      assert.match(getItemField(patent, "date"), /1896/);
    });

    it("returns bookTitle via publicationTitle", async function () {
      const section = await createItem("bookSection", {
        title: "The Nature of Normal Science",
        bookTitle: "The Structure of Scientific Revolutions",
      });
      items.push(section);

      assert.equal(section.getField("publicationTitle"), "");
      assert.equal(
        getItemField(section, "publicationTitle"),
        "The Structure of Scientific Revolutions",
      );
    });
  });

  describe("readItemNote", function () {
    this.timeout(30_000);

    const items: Zotero.Item[] = [];

    afterEach(async function () {
      const ids = items.map((item) => item.id).filter(Boolean);
      items.length = 0;
      if (ids.length) {
        try {
          await Zotero.Items.erase(ids);
        } catch {
          /* profile is discarded after the run */
        }
      }
    });

    it("returns note HTML and does not throw on books", async function () {
      const book = await createItem("book", { title: "Not a note" });
      items.push(book);
      assert.equal(readItemNote(book), "");
      assert.equal(readItemNote(null), "");

      const note = new Zotero.Item("note");
      note.libraryID = Zotero.Libraries.userLibraryID;
      note.setNote("<p>Week 1 reading</p>");
      await note.saveTx();
      items.push(note);
      assert.include(readItemNote(note), "Week 1 reading");
    });
  });

  describe("getItemCreatorLine", function () {
    this.timeout(30_000);

    const items: Zotero.Item[] = [];

    afterEach(async function () {
      const ids = items.map((item) => item.id).filter(Boolean);
      items.length = 0;
      if (ids.length) {
        try {
          await Zotero.Items.erase(ids);
        } catch {
          /* profile is discarded after the run */
        }
      }
    });

    it("uses the item type’s primary creator, not a hardcoded author", async function () {
      const patent = new Zotero.Item("patent");
      patent.libraryID = Zotero.Libraries.userLibraryID;
      patent.setField("title", "Analytical Engine");
      patent.setCreators([
        {
          firstName: "Ada",
          lastName: "Lovelace",
          creatorType: "inventor",
        },
      ]);
      await patent.saveTx();
      items.push(patent);

      const line = getItemCreatorLine(patent);
      assert.equal(line, String(patent.firstCreator || "").trim());
      assert.match(line, /Lovelace/);
    });

    it("uses given names in magazine bylines", async function () {
      const book = new Zotero.Item("book");
      book.libraryID = Zotero.Libraries.userLibraryID;
      book.setField("title", "The Bonds of Love");
      book.setCreators([
        {
          firstName: "Jessica",
          lastName: "Benjamin",
          creatorType: "author",
        },
        {
          firstName: "Lou",
          lastName: "Andreas-Salomé",
          creatorType: "author",
        },
      ]);
      await book.saveTx();
      items.push(book);

      const line = getItemCreatorByline(book);
      assert.match(line, /Jessica/);
      assert.match(line, /Lou/);
      assert.notEqual(line, getItemCreatorLine(book));
    });
  });
});

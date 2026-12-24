import { assert } from "chai";
import {
  getItemOriginalDate,
  sortItems,
  sortItemsByCreator,
  sortItemsByDate,
  sortItemsByDateAdded,
  sortItemsByTitle,
} from "../src/utils/items";
import { sortShareItems } from "../src/publish-viewer/sortGroup";
import type { ShareItem } from "../src/publish-viewer/types";
import { compareLocale } from "../src/utils/locale";

async function createBook(
  title: string,
  options: {
    creators?: Array<{ firstName: string; lastName: string }>;
    date?: string;
    extra?: string;
    dateAdded?: string;
  } = {},
): Promise<Zotero.Item> {
  const item = new Zotero.Item("book");
  item.libraryID = Zotero.Libraries.userLibraryID;
  item.setField("title", title);
  if (options.date) {
    item.setField("date", options.date);
  }
  if (options.extra) {
    item.setField("extra", options.extra);
  }
  if (options.creators) {
    item.setCreators(
      options.creators.map((creator) => ({
        firstName: creator.firstName,
        lastName: creator.lastName,
        creatorType: "author",
      })),
    );
  }
  if (options.dateAdded) {
    item.dateAdded = options.dateAdded;
  }
  await item.saveTx();
  return item;
}

describe("item sort", function () {
  describe("compareLocale", function () {
    it("orders Latin titles without throwing", function () {
      assert.isBelow(compareLocale("Apple", "Zebra"), 0);
      assert.isAbove(compareLocale("Zebra", "Apple"), 0);
      assert.equal(compareLocale("Same", "Same"), 0);
    });

    it("orders embedded numbers naturally", function () {
      assert.isBelow(compareLocale("1", "2"), 0);
      assert.isBelow(compareLocale("2", "10"), 0);
      assert.isBelow(compareLocale("10", "21"), 0);
      assert.isBelow(compareLocale("Chapter 2", "Chapter 10"), 0);
      assert.isAbove(compareLocale("Chapter 10", "Chapter 2"), 0);
    });
  });

  describe("item sort", function () {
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

    it("sorts by title A–Z", async function () {
      const zebra = await createBook("Zebra");
      const apple = await createBook("Apple");
      items.push(zebra, apple);

      const sorted = sortItemsByTitle([zebra, apple]);
      assert.deepEqual(
        sorted.map((item) => item.id),
        [apple.id, zebra.id],
      );
      assert.deepEqual(
        sortItems([zebra, apple], "title").map((item) => item.id),
        [apple.id, zebra.id],
      );
    });

    it("sorts titles with numbers naturally", async function () {
      const ten = await createBook("Chapter 10");
      const two = await createBook("Chapter 2");
      const twentyOne = await createBook("Chapter 21");
      items.push(ten, two, twentyOne);

      const sorted = sortItemsByTitle([ten, twentyOne, two]);
      assert.deepEqual(
        sorted.map((item) => item.getField("title")),
        ["Chapter 2", "Chapter 10", "Chapter 21"],
      );
    });

    it("sorts by first creator last name A–Z", async function () {
      const woolf = await createBook("Mrs Dalloway", {
        creators: [{ firstName: "Virginia", lastName: "Woolf" }],
      });
      const austen = await createBook("Emma", {
        creators: [{ firstName: "Jane", lastName: "Austen" }],
      });
      items.push(woolf, austen);

      const sorted = sortItemsByCreator([woolf, austen]);
      assert.deepEqual(
        sorted.map((item) => item.id),
        [austen.id, woolf.id],
      );
    });

    it("puts items with no creator last", async function () {
      const woolf = await createBook("Orlando", {
        creators: [{ firstName: "Virginia", lastName: "Woolf" }],
      });
      const anonymous = await createBook("Beowulf");
      items.push(woolf, anonymous);

      const sorted = sortItemsByCreator([anonymous, woolf]);
      assert.deepEqual(
        sorted.map((item) => item.id),
        [woolf.id, anonymous.id],
      );
    });

    it("breaks creator ties by title", async function () {
      const pride = await createBook("Pride and Prejudice", {
        creators: [{ firstName: "Jane", lastName: "Austen" }],
      });
      const emma = await createBook("Emma", {
        creators: [{ firstName: "Jane", lastName: "Austen" }],
      });
      items.push(pride, emma);

      const sorted = sortItems([pride, emma], "creator");
      assert.deepEqual(
        sorted.map((item) => item.id),
        [emma.id, pride.id],
      );
    });

    it("sorts by date newest first", async function () {
      const older = await createBook("Older", { date: "1990" });
      const newer = await createBook("Newer", { date: "2020" });
      items.push(older, newer);

      const sorted = sortItemsByDate([older, newer]);
      assert.deepEqual(
        sorted.map((item) => item.id),
        [newer.id, older.id],
      );
      assert.deepEqual(
        sortItems([older, newer], "date").map((item) => item.id),
        [newer.id, older.id],
      );
    });

    it("prefers Original Date over Date when sorting by published date", async function () {
      const classicReprint = await createBook("Classic Reprint", {
        date: "2022",
        extra: "Original Date: 1962",
      });
      const middle = await createBook("Middle", { date: "1995" });
      const cslSyntax = await createBook("CSL Original Date", {
        date: "2024",
        extra: "original-date: 1975",
      });
      items.push(classicReprint, middle, cslSyntax);

      assert.equal(getItemOriginalDate(classicReprint), "1962");
      assert.equal(getItemOriginalDate(cslSyntax), "1975");
      assert.equal(getItemOriginalDate(middle), "");

      const sorted = sortItemsByDate([classicReprint, middle, cslSyntax]);
      assert.deepEqual(
        sorted.map((item) => item.id),
        [middle.id, cslSyntax.id, classicReprint.id],
      );
    });

    it("prefers originalDate in published viewer sortShareItems", function () {
      const makeShareItem = (
        key: string,
        title: string,
        date: string,
        originalDate?: string,
      ): ShareItem => ({
        key,
        title,
        creators: "",
        date,
        originalDate,
        dateAdded: "",
        itemType: "book",
        itemTypeLabel: "Book",
        tags: [],
      });

      const classicReprint = makeShareItem("A", "Classic", "2022", "1962");
      const middle = makeShareItem("B", "Middle", "1995");
      const sorted = sortShareItems([classicReprint, middle], "date", []);
      assert.deepEqual(
        sorted.map((item) => item.key),
        ["B", "A"],
      );
    });

    it("sorts by date added newest first", async function () {
      const older = await createBook("Older added", {
        dateAdded: "2020-01-01 00:00:00",
      });
      const newer = await createBook("Newer added", {
        dateAdded: "2024-06-01 00:00:00",
      });
      items.push(older, newer);

      const sorted = sortItemsByDateAdded([older, newer]);
      assert.deepEqual(
        sorted.map((item) => item.id),
        [newer.id, older.id],
      );
      assert.deepEqual(
        sortItems([older, newer], "dateAdded").map((item) => item.id),
        [newer.id, older.id],
      );
    });
  });
});

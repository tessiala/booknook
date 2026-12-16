import { describe, expect, it } from "vitest";
import type { BookItem, NookItem, ShelfItem } from "../types";
import { hexHue } from "./color";
import { shuffleItems, sortByColor, sortByHeight, straightenItems } from "./sort";

function book(uid: string, color: string, h: number, tilt = 0): BookItem {
  return { uid, type: "book", color, w: 30, h, tilt, band: false };
}

function nook(uid: string): NookItem {
  return { uid, type: "nook", nookId: "cozy", nom: "Salon de lecture", img: "x.jpg", w: 132, h: 225 };
}

function decor(uid: string): ShelfItem {
  return { uid, type: "object", objectId: "chat", nom: "Chat", img: "x.jpg", w: 120, h: 90 };
}

describe("straightenItems", () => {
  it("redresse les livres penchés sans toucher aux nooks", () => {
    const items: ShelfItem[] = [book("b1", "#ff0000", 180, -4), nook("n1"), book("b2", "#00ff00", 160, 3)];
    const out = straightenItems(items);
    expect(out.map((i) => (i.type === "book" ? i.tilt : null))).toEqual([0, null, 0]);
  });
});

describe("sortByColor", () => {
  it("trie les livres par teinte arc-en-ciel et redresse les penchés", () => {
    const items: ShelfItem[] = [
      book("b1", "#0000ff", 170, 5), // hue 240
      book("b2", "#ff0000", 190, -3), // hue 0
      book("b3", "#00ff00", 150), // hue 120
    ];
    const out = sortByColor(items) as BookItem[];
    expect(out.map((b) => b.uid)).toEqual(["b2", "b3", "b1"]);
    expect(out.every((b) => b.tilt === 0)).toBe(true);
    const hues = out.map((b) => hexHue(b.color));
    expect([...hues].sort((a, b) => a - b)).toEqual(hues);
  });

  it("place les nooks et objets après les livres", () => {
    const items: ShelfItem[] = [decor("o1"), nook("n1"), book("b1", "#ff0000", 170), nook("n2")];
    const out = sortByColor(items);
    expect(out.map((i) => i.uid)).toEqual(["b1", "o1", "n1", "n2"]);
  });
});

describe("sortByHeight", () => {
  it("trie les livres par hauteur décroissante et redresse les penchés", () => {
    const items: ShelfItem[] = [
      book("b1", "#ff0000", 150, 4),
      book("b2", "#00ff00", 210),
      book("b3", "#0000ff", 180, -2),
      nook("n1"),
    ];
    const out = sortByHeight(items);
    expect(out.map((i) => i.uid)).toEqual(["b2", "b3", "b1", "n1"]);
    expect(out.filter((i) => i.type === "book").every((b) => b.tilt === 0)).toBe(true);
  });
});

describe("shuffleItems", () => {
  it("conserve exactement les mêmes éléments", () => {
    const items: ShelfItem[] = [book("b1", "#ff0000", 150), book("b2", "#00ff00", 160), nook("n1")];
    const out = shuffleItems(items);
    expect(out.length).toBe(items.length);
    expect([...out.map((i) => i.uid)].sort()).toEqual(items.map((i) => i.uid).sort());
  });
});

import { describe, expect, it } from "vitest";
import { makeBook, makeNook, makeObject, makeShelf } from "./factory";
import { NOOKS } from "../data/nooks";
import { OBJECTS } from "../data/objects";
import { SPINE_COLORS } from "../data/spineColors";
import { NOOK_H, NOOK_W } from "../constants";

describe("makeBook", () => {
  it("produit un livre dans les plages prévues", () => {
    for (let i = 0; i < 50; i++) {
      const b = makeBook();
      expect(b.type).toBe("book");
      expect(SPINE_COLORS).toContain(b.color);
      expect(b.w).toBeGreaterThanOrEqual(26);
      expect(b.w).toBeLessThan(52);
      expect(b.h).toBeGreaterThanOrEqual(152);
      expect(b.h).toBeLessThan(214);
      if (b.tilt !== 0) {
        expect(Math.abs(b.tilt)).toBeGreaterThanOrEqual(3);
        expect(Math.abs(b.tilt)).toBeLessThan(6);
      }
      expect(typeof b.band).toBe("boolean");
      expect(b.uid).toMatch(/^b\d+$/);
    }
  });

  it("génère des uid uniques et croissants", () => {
    const a = makeBook();
    const b = makeBook();
    expect(a.uid).not.toBe(b.uid);
  });
});

describe("makeNook", () => {
  it("reprend les dimensions et l'image du nook choisi", () => {
    const n = makeNook("neon");
    expect(n.type).toBe("nook");
    expect(n.nookId).toBe("neon");
    expect(n.w).toBe(NOOK_W);
    expect(n.h).toBe(NOOK_H);
    expect(n.img).toBe(NOOKS.find((x) => x.id === "neon")!.img);
    expect(n.uid).toMatch(/^n\d+$/);
  });

  it("retombe sur le premier nook si l'id est inconnu", () => {
    expect(makeNook("inconnu").nookId).toBe(NOOKS[0].id);
  });
});

describe("makeObject", () => {
  it("reprend les dimensions et l'image de l'objet choisi", () => {
    const o = makeObject("dragon");
    expect(o.type).toBe("object");
    expect(o.objectId).toBe("dragon");
    expect(o.w).toBe(OBJECTS.find((x) => x.id === "dragon")!.w);
    expect(o.h).toBe(OBJECTS.find((x) => x.id === "dragon")!.h);
    expect(o.img).toBe(OBJECTS.find((x) => x.id === "dragon")!.img);
    expect(o.uid).toMatch(/^o\d+$/);
  });

  it("retombe sur le premier objet si l'id est inconnu", () => {
    expect(makeObject("inconnu").objectId).toBe(OBJECTS[0].id);
  });
});

describe("makeShelf", () => {
  it("crée une étagère vide avec un id unique", () => {
    const a = makeShelf();
    const b = makeShelf();
    expect(a.items).toEqual([]);
    expect(a.id).not.toBe(b.id);
    expect(a.id).toMatch(/^s\d+$/);
  });
});

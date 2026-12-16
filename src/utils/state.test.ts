import { describe, expect, it } from "vitest";
import { migratePersisted } from "./state";

describe("migratePersisted", () => {
  it("migre l'ancien format v1 {items, bgId} en multi-étagères", () => {
    const v1 = {
      items: [
        { uid: "b1", type: "book", color: "#ff0000", w: 30, h: 180, tilt: 0, band: false },
        { uid: "n1", type: "nook", nookId: "cozy", nom: "Salon", img: "x.jpg", w: 132, h: 225 },
        { uid: "junk", type: "other" },
      ],
      bgId: "nuit",
    };
    const out = migratePersisted(v1);
    expect(out).not.toBeNull();
    expect(out!.bgId).toBe("nuit");
    expect(out!.shelves).toHaveLength(1);
    expect(out!.shelves[0].id).toBe("s1");
    expect(out!.shelves[0].items.map((i) => i.uid)).toEqual(["b1", "n1"]);
  });

  it("accepte le format v2 {shelves, bgId}", () => {
    const v2 = {
      shelves: [
        { id: "s1", items: [{ uid: "b1", type: "book", color: "#00ff00", w: 30, h: 160, tilt: 2, band: true }] },
        { id: "s2", items: [] },
      ],
      bgId: "foret",
    };
    const out = migratePersisted(v2);
    expect(out).toEqual(v2);
  });

  it("rejette les entrées invalides", () => {
    expect(migratePersisted(null)).toBeNull();
    expect(migratePersisted("hello")).toBeNull();
    expect(migratePersisted({})).toBeNull();
    expect(migratePersisted({ shelves: [] })).toBeNull();
  });

  it("met un bgId par défaut si absent", () => {
    const out = migratePersisted({ items: [] });
    expect(out!.bgId).toBe("salon");
  });
});

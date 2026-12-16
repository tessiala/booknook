import { describe, expect, it } from "vitest";
import type { PersistedState } from "../types";
import { buildShareUrl, decodeShare, encodeShare, readShareFromHash } from "./share";

const sample: PersistedState = {
  shelves: [
    {
      id: "s1",
      items: [
        { uid: "b1", type: "book", color: "#ff0000", w: 30, h: 180, tilt: 0, band: false },
        { uid: "n1", type: "nook", nookId: "paris", nom: "Rue parisienne", img: "x.jpg", w: 132, h: 225 },
      ],
    },
  ],
  bgId: "coucher de soleil",
};

describe("encodeShare / decodeShare", () => {
  it("fait un aller-retour fidèle, même avec des caractères accentués", () => {
    const encoded = encodeShare(sample);
    expect(encoded).not.toMatch(/[+/=]/);
    expect(decodeShare(encoded)).toEqual(sample);
  });

  it("retourne null sur une chaîne invalide", () => {
    expect(decodeShare("!!!pas-du-base64!!!")).toBeNull();
    expect(decodeShare("aGVsbG8")).toBeNull();
  });
});

describe("readShareFromHash / buildShareUrl", () => {
  it("extrait l'état depuis un hash #s=", () => {
    const hash = `#s=${encodeShare(sample)}`;
    expect(readShareFromHash(hash)).toEqual(sample);
  });

  it("ignore les autres hash", () => {
    expect(readShareFromHash("")).toBeNull();
    expect(readShareFromHash("#autre=1")).toBeNull();
  });

  it("construit une URL complète", () => {
    const url = buildShareUrl(sample, "http://localhost:5173", "/");
    expect(url.startsWith("http://localhost:5173/#s=")).toBe(true);
    expect(readShareFromHash(url.slice(url.indexOf("#")))).toEqual(sample);
  });
});

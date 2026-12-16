import { describe, expect, it } from "vitest";
import { hexHue, shade } from "./color";

describe("shade", () => {
  it("éclaircit un hex avec un montant positif", () => {
    expect(shade("#000000", 16)).toBe("#101010");
    expect(shade("#8b3a2e", 45)).toBe("#b8675b");
  });

  it("assombrit un hex avec un montant négatif", () => {
    expect(shade("#ffffff", -38)).toBe("#d9d9d9");
    expect(shade("#8b3a2e", -48)).toBe("#5b0a00");
  });

  it("borne les canaux entre 0 et 255", () => {
    expect(shade("#ffffff", 100)).toBe("#ffffff");
    expect(shade("#000000", -100)).toBe("#000000");
  });

  it("préserve le format #rrggbb", () => {
    expect(shade("#3f7d4e", 1)).toMatch(/^#[0-9a-f]{6}$/);
  });
});

describe("hexHue", () => {
  it("donne les teintes de référence RVB", () => {
    expect(hexHue("#ff0000")).toBeCloseTo(0);
    expect(hexHue("#00ff00")).toBeCloseTo(120);
    expect(hexHue("#0000ff")).toBeCloseTo(240);
  });

  it("donne une teinte intermédiaire correcte", () => {
    expect(hexHue("#ffff00")).toBeCloseTo(60);
    expect(hexHue("#00ffff")).toBeCloseTo(180);
    expect(hexHue("#ff00ff")).toBeCloseTo(300);
  });

  it("retourne 0 pour les gris (pas de teinte)", () => {
    expect(hexHue("#000000")).toBe(0);
    expect(hexHue("#808080")).toBe(0);
    expect(hexHue("#ffffff")).toBe(0);
  });

  it("retourne toujours une valeur dans [0, 360[", () => {
    for (const c of ["#8b3a2e", "#c9a227", "#3a6b9e", "#a04a5a", "#2e6e6a"]) {
      const h = hexHue(c);
      expect(h).toBeGreaterThanOrEqual(0);
      expect(h).toBeLessThan(360);
    }
  });
});

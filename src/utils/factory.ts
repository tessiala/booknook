import { NOOK_H, NOOK_W } from "../constants";
import { NOOKS } from "../data/nooks";
import { OBJECTS } from "../data/objects";
import { SPINE_COLORS } from "../data/spineColors";
import type { BookItem, NookItem, ObjectItem, ShelfData } from "../types";

let uidSeq = 0;
let shelfSeq = 1;

export function syncUidSeq(max: number): void {
  uidSeq = Math.max(uidSeq, max);
}

export function syncShelfSeq(max: number): void {
  shelfSeq = Math.max(shelfSeq, max);
}

export function makeShelf(): ShelfData {
  return { id: `s${++shelfSeq}`, items: [] };
}

export function makeBook(): BookItem {
  const color = SPINE_COLORS[Math.floor(Math.random() * SPINE_COLORS.length)];
  const leaning = Math.random() < 0.14;
  return {
    uid: `b${++uidSeq}`,
    type: "book",
    color,
    w: 26 + Math.floor(Math.random() * 26),
    h: 152 + Math.floor(Math.random() * 62),
    tilt: leaning ? (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 3) : 0,
    band: Math.random() < 0.45,
  };
}

export function makeNook(nookId: string): NookItem {
  const ref = NOOKS.find((n) => n.id === nookId) || NOOKS[0];
  return { uid: `n${++uidSeq}`, type: "nook", nookId: ref.id, nom: ref.nom, img: ref.img, w: NOOK_W, h: NOOK_H };
}

export function makeObject(objectId: string): ObjectItem {
  const ref = OBJECTS.find((o) => o.id === objectId) || OBJECTS[0];
  return { uid: `o${++uidSeq}`, type: "object", objectId: ref.id, nom: ref.nom, img: ref.img, w: ref.w, h: ref.h };
}

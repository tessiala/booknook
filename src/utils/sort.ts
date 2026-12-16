import type { ShelfItem } from "../types";
import { hexHue } from "./color";

export function straightenItems(items: ShelfItem[]): ShelfItem[] {
  return items.map((i) => (i.type === "book" && i.tilt !== 0 ? { ...i, tilt: 0 } : i));
}

export function sortByColor(items: ShelfItem[]): ShelfItem[] {
  const books = items.filter((i) => i.type === "book");
  const others = items.filter((i) => i.type !== "book");
  books.sort((a, b) => hexHue(a.color) - hexHue(b.color));
  books.forEach((b) => (b.tilt = 0));
  return [...books, ...others];
}

export function sortByHeight(items: ShelfItem[]): ShelfItem[] {
  const books = items.filter((i) => i.type === "book");
  const others = items.filter((i) => i.type !== "book");
  books.sort((a, b) => b.h - a.h);
  books.forEach((b) => (b.tilt = 0));
  return [...books, ...others];
}

export function shuffleItems(items: ShelfItem[]): ShelfItem[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

import type { PersistedState, ShelfItem } from "../types";
import { syncShelfSeq, syncUidSeq } from "./factory";

export function isShelfItem(x: unknown): x is ShelfItem {
  return (
    !!x &&
    typeof x === "object" &&
    typeof (x as ShelfItem).uid === "string" &&
    ((x as ShelfItem).type === "book" || (x as ShelfItem).type === "nook" || (x as ShelfItem).type === "object")
  );
}

export function migratePersisted(d: unknown): PersistedState | null {
  if (!d || typeof d !== "object") return null;
  const o = d as Record<string, unknown>;
  if (Array.isArray(o.shelves)) {
    const shelves = (o.shelves as unknown[])
      .filter(
        (s): s is { id: string; items: unknown[] } =>
          !!s && typeof (s as { id?: unknown }).id === "string" && Array.isArray((s as { items?: unknown }).items)
      )
      .map((s) => ({ id: s.id, items: s.items.filter(isShelfItem) }));
    if (shelves.length === 0) return null;
    return { shelves, bgId: typeof o.bgId === "string" ? o.bgId : "salon" };
  }
  if (Array.isArray(o.items)) {
    const items = (o.items as unknown[]).filter(isShelfItem);
    return {
      shelves: [{ id: "s1", items }],
      bgId: typeof o.bgId === "string" ? o.bgId : "salon",
    };
  }
  return null;
}

export function syncSeqs(state: PersistedState): void {
  let maxUid = 0;
  let maxShelf = 0;
  for (const s of state.shelves) {
    const n = parseInt(s.id.replace(/^[a-z]/, ""), 10);
    if (!isNaN(n)) maxShelf = Math.max(maxShelf, n);
    for (const it of s.items) {
      const m = parseInt(String(it.uid).replace(/^[a-z]/, ""), 10);
      if (!isNaN(m)) maxUid = Math.max(maxUid, m);
    }
  }
  syncUidSeq(maxUid);
  syncShelfSeq(maxShelf);
}

export function defaultState(): PersistedState {
  syncShelfSeq(1);
  return { shelves: [{ id: "s1", items: [] }], bgId: "salon" };
}

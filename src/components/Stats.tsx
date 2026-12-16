import { SHELF_W } from "../constants";
import type { ShelfItem } from "../types";

export default function Stats({ items, renderMode }: { items: ShelfItem[]; renderMode: boolean }) {
  const books = items.filter((i) => i.type === "book").length;
  const nooks = items.filter((i) => i.type === "nook").length;
  const objects = items.filter((i) => i.type === "object").length;
  const usedWidth = items.reduce((s, i) => s + i.w, 0) + Math.max(0, items.length - 1) * 2;
  const fillPct = Math.round((usedWidth / SHELF_W) * 100);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-xs text-stone-500">
      <div className="flex gap-4">
        <span>📕 {books} livre{books > 1 ? "s" : ""}</span>
        <span>🏮 {nooks} book nook{nooks > 1 ? "s" : ""}</span>
        <span>🧸 {objects} objet{objects > 1 ? "s" : ""}</span>
        <span>📏 {fillPct}% de l'étagère</span>
      </div>
      {renderMode && <span className="font-medium text-stone-700">Mode rendu — comme dans votre bibliothèque ✨</span>}
    </div>
  );
}

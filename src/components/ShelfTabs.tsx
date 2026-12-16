import type { ShelfData } from "../types";

export default function ShelfTabs({
  shelves,
  activeId,
  onSelect,
  onAdd,
  onRemove,
}: {
  shelves: ShelfData[];
  activeId: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <span className="text-xs font-semibold text-stone-500 mr-1">🪵 Étagères</span>
      {shelves.map((s, i) => (
        <span key={s.id} className="inline-flex items-center">
          <button
            onClick={() => onSelect(s.id)}
            className={`px-3 py-1.5 rounded-l-lg text-xs font-medium border shadow-sm ${
              s.id === activeId
                ? "bg-stone-900 text-white border-stone-900"
                : "bg-white text-stone-700 border-stone-300 hover:bg-stone-50"
            } ${shelves.length > 1 ? "rounded-r-none" : "rounded-r-lg"}`}
          >
            Étagère {i + 1}
          </button>
          {shelves.length > 1 && (
            <button
              onClick={() => onRemove(s.id)}
              title="Supprimer cette étagère"
              className="px-2 py-1.5 rounded-r-lg text-xs font-medium border border-l-0 border-stone-300 bg-white text-red-500 hover:bg-red-50 shadow-sm"
            >
              ✕
            </button>
          )}
        </span>
      ))}
      <button
        onClick={onAdd}
        className="px-3 py-1.5 rounded-lg text-xs font-medium border border-dashed border-stone-400 bg-white/60 text-stone-600 hover:bg-white shadow-sm"
      >
        ➕ Nouvelle étagère
      </button>
    </div>
  );
}

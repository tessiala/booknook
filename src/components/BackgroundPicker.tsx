import { BACKGROUNDS } from "../data/backgrounds";

export default function BackgroundPicker({
  bgId,
  onSelect,
}: {
  bgId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-stone-200 mb-4">
      <div className="text-xs font-semibold text-stone-500 mb-2">🖼️ Fond de l'étagère</div>
      <div className="flex gap-2 flex-wrap">
        {BACKGROUNDS.map((b) => (
          <button
            key={b.id}
            onClick={() => onSelect(b.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
              bgId === b.id
                ? "border-stone-900 shadow-md scale-105 bg-white"
                : "border-stone-300 bg-white hover:bg-stone-50"
            }`}
          >
            <span
              className="inline-block w-4 h-4 rounded-sm align-middle mr-1.5 border border-black/10"
              style={{ background: b.wall }}
            />
            {b.nom}
          </button>
        ))}
      </div>
    </div>
  );
}

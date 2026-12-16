import { useRef } from "react";

type Props = {
  onAddBook: () => void;
  onAddPile: () => void;
  onStraighten: () => void;
  onSortColor: () => void;
  onSortHeight: () => void;
  onShuffle: () => void;
  onClear: () => void;
  onExportJson: () => void;
  onImportFile: (f: File) => void;
  onShare: () => void;
};

const btn =
  "px-3 py-1.5 rounded-lg bg-white text-stone-700 text-sm font-medium border border-stone-300 hover:bg-stone-50 shadow-sm";

export default function Toolbar(p: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-stone-200 mb-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={p.onAddBook}
          className="px-3 py-1.5 rounded-lg bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 shadow-sm"
        >
          ➕ Livre
        </button>
        <button onClick={p.onAddPile} className={btn}>
          📚 Pile (6)
        </button>
        <button onClick={p.onStraighten} className={btn} title="Redresser les livres penchés">
          🧹 Ranger
        </button>
        <button onClick={p.onSortColor} className={btn}>
          🌈 Par couleur
        </button>
        <button onClick={p.onSortHeight} className={btn}>
          📏 Par hauteur
        </button>
        <button onClick={p.onShuffle} className={btn}>
          🎲 Mélanger
        </button>
        <button
          onClick={p.onClear}
          className="px-3 py-1.5 rounded-lg bg-white text-red-600 text-sm font-medium border border-stone-200 hover:bg-red-50 shadow-sm"
        >
          🗑️ Vider
        </button>
        <span className="text-xs text-stone-400 ml-auto hidden sm:block">
          Glissez un livre ou un nook pour le déplacer
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-2 pt-2 border-t border-stone-100">
        <button onClick={p.onExportJson} className={btn} title="Télécharger l'étagère en JSON">
          💾 Exporter JSON
        </button>
        <button onClick={() => fileRef.current?.click()} className={btn} title="Restaurer depuis un fichier JSON">
          📂 Importer JSON
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) p.onImportFile(f);
            e.target.value = "";
          }}
        />
        <button onClick={p.onShare} className={btn} title="Copier un lien contenant l'étagère actuelle">
          🔗 Lien de partage
        </button>
      </div>
    </div>
  );
}

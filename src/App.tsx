import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BACKGROUNDS } from "./data/backgrounds";
import { useShelf } from "./hooks/useShelf";
import { exportShelfPng } from "./utils/exportPng";
import BackgroundPicker from "./components/BackgroundPicker";
import NookPicker from "./components/NookPicker";
import ObjectPicker from "./components/ObjectPicker";
import Shelf from "./components/Shelf";
import ShelfTabs from "./components/ShelfTabs";
import Stats from "./components/Stats";
import Toolbar from "./components/Toolbar";

export default function App() {
  const {
    shelves,
    activeId,
    setActiveId,
    bgId,
    setBgId,
    toast,
    addShelf,
    removeShelf,
    reorder,
    addBooks,
    addNook,
    addObject,
    removeItem,
    straighten,
    sortColor,
    sortHeight,
    shuffle,
    clearShelf,
    exportJson,
    importJson,
    copyShareLink,
  } = useShelf();
  const [renderMode, setRenderMode] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);
  const bg = BACKGROUNDS.find((b) => b.id === bgId) || BACKGROUNDS[0];

  const handleExportPng = async () => {
    if (!exportRef.current || capturing) return;
    setCapturing(true);
    await new Promise((r) => setTimeout(r, 60));
    try {
      await exportShelfPng(exportRef.current, "bookshelf-studio.png");
    } catch {
      /* export indisponible */
    } finally {
      setCapturing(false);
    }
  };

  const handleImportFile = (f: File) => {
    void f.text().then(importJson);
  };

  return (
    <div className={`min-h-screen bg-stone-100 ${bg.txt} p-4 md:p-6`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-stone-900 flex items-center gap-2">
              📚 Bookshelf Studio
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/80 text-stone-700 border border-stone-300">
                v2
              </span>
            </h1>
            <p className="text-sm text-stone-500">
              Rangez vos livres, choisissez un fond, glissez un book nook entre eux et regardez le résultat.
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={handleExportPng}
              className="px-3 py-1.5 rounded-lg text-sm font-medium border shadow-sm bg-white text-stone-700 border-stone-300 hover:bg-stone-50"
              title="Télécharger l'étagère en image PNG"
            >
              📸 Exporter PNG
            </button>
            <button
              onClick={() => setRenderMode((r) => !r)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium border shadow-sm ${
                renderMode
                  ? "bg-stone-900 text-white border-transparent"
                  : "bg-white text-stone-700 border-stone-300 hover:bg-stone-50"
              }`}
            >
              {renderMode ? "✏️ Éditer" : "👁️ Voir le rendu"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {!renderMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <ShelfTabs
                shelves={shelves}
                activeId={activeId}
                onSelect={setActiveId}
                onAdd={addShelf}
                onRemove={removeShelf}
              />
              <Toolbar
                onAddBook={() => addBooks(1)}
                onAddPile={() => addBooks(6)}
                onStraighten={straighten}
                onSortColor={sortColor}
                onSortHeight={sortHeight}
                onShuffle={shuffle}
                onClear={clearShelf}
                onExportJson={exportJson}
                onImportFile={handleImportFile}
                onShare={copyShareLink}
              />
              <BackgroundPicker bgId={bgId} onSelect={setBgId} />
              <NookPicker onAdd={addNook} />
              <ObjectPicker onAdd={addObject} />
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={exportRef} className="flex flex-col gap-4">
          {shelves.map((s, idx) => (
            <div key={s.id}>
              <div style={{ visibility: capturing ? "hidden" : "visible" }}>
                {!renderMode && (
                  <div className="flex items-center justify-between mb-1 px-1">
                    <span className="text-xs font-semibold text-stone-500">
                      🪵 Étagère {idx + 1}
                      {s.id === activeId ? " — active" : ""}
                    </span>
                    <button
                      onClick={() => setActiveId(s.id)}
                      className="text-[10px] text-stone-400 hover:text-stone-700 underline"
                    >
                      activer
                    </button>
                  </div>
                )}
              </div>
              <Shelf
                items={s.items}
                bg={bg}
                renderMode={renderMode || capturing}
                onReorder={(next) => reorder(s.id, next)}
                onRemove={(uid) => removeItem(s.id, uid)}
              />
              <Stats items={s.items} renderMode={renderMode || capturing} />
            </div>
          ))}
        </div>

        <div className="mt-3 text-xs text-stone-500">Sauvegarde auto locale</div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-stone-900 text-white text-sm font-medium shadow-xl z-50"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

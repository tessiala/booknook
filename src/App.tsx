import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BACKGROUNDS } from "./data/backgrounds";
import { useShelf } from "./hooks/useShelf";
import BackgroundPicker from "./components/BackgroundPicker";
import NookPicker from "./components/NookPicker";
import Shelf from "./components/Shelf";
import Stats from "./components/Stats";
import Toolbar from "./components/Toolbar";

export default function App() {
  const {
    items,
    setItems,
    bgId,
    setBgId,
    toast,
    addBooks,
    addNook,
    removeItem,
    straighten,
    sortColor,
    sortHeight,
    shuffle,
    clearAll,
    books,
    nooks,
    fillPct,
  } = useShelf();
  const [renderMode, setRenderMode] = useState(false);
  const bg = BACKGROUNDS.find((b) => b.id === bgId) || BACKGROUNDS[0];

  return (
    <div className={`min-h-screen bg-stone-100 ${bg.txt} p-4 md:p-6`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-stone-900 flex items-center gap-2">
              📚 Bookshelf Studio
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/80 text-stone-700 border border-stone-300">
                v1
              </span>
            </h1>
            <p className="text-sm text-stone-500">
              Rangez vos livres, choisissez un fond, glissez un book nook entre eux et regardez le résultat.
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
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
              <Toolbar
                onAddBook={() => addBooks(1)}
                onAddPile={() => addBooks(6)}
                onStraighten={straighten}
                onSortColor={sortColor}
                onSortHeight={sortHeight}
                onShuffle={shuffle}
                onClear={clearAll}
              />
              <BackgroundPicker bgId={bgId} onSelect={setBgId} />
              <NookPicker onAdd={addNook} />
            </motion.div>
          )}
        </AnimatePresence>

        <Shelf items={items} bg={bg} renderMode={renderMode} onReorder={setItems} onRemove={removeItem} />

        <Stats books={books.length} nooks={nooks.length} fillPct={fillPct} renderMode={renderMode} />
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

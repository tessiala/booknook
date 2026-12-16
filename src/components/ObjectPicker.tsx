import { useState } from "react";
import { motion } from "framer-motion";
import { OBJECTS } from "../data/objects";

export default function ObjectPicker({ onAdd }: { onAdd: (objectId: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-stone-200 mb-4">
      <button
        onClick={() => setOpen((s) => !s)}
        className="flex items-center gap-2 text-xs font-semibold text-stone-500 w-full"
      >
        <span>{open ? "▾" : "▸"} 🧸 Objets déco à poser sur l'étagère (cliquez pour ajouter)</span>
      </button>
      {open && (
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2 mt-2 max-h-44 overflow-y-auto pr-1">
          {OBJECTS.map((o) => (
            <motion.button
              key={o.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAdd(o.id)}
              className="rounded-xl overflow-hidden border border-stone-200 hover:border-stone-900 hover:shadow-md transition bg-stone-50"
              title={`Poser « ${o.nom} »`}
            >
              <img src={o.img} alt={o.nom} className="w-full h-14 object-cover" draggable={false} />
              <div className="text-[10px] font-medium text-stone-600 py-1 truncate px-1">{o.nom}</div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}

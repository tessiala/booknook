import { useState } from "react";
import { motion } from "framer-motion";
import { NOOKS } from "../data/nooks";

export default function NookPicker({ onAdd }: { onAdd: (nookId: string) => void }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-stone-200 mb-4">
      <button
        onClick={() => setOpen((s) => !s)}
        className="flex items-center gap-2 text-xs font-semibold text-stone-500 w-full"
      >
        <span>{open ? "▾" : "▸"} 🏮 Book nooks à insérer (cliquez pour ajouter)</span>
      </button>
      {open && (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2">
          {NOOKS.map((n) => (
            <motion.button
              key={n.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAdd(n.id)}
              className="rounded-xl overflow-hidden border border-stone-200 hover:border-stone-900 hover:shadow-md transition bg-stone-50"
              title={`Insérer « ${n.nom} »`}
            >
              <img src={n.img} alt={n.nom} className="w-full h-16 object-cover" draggable={false} />
              <div className="text-[10px] font-medium text-stone-600 py-1">{n.nom}</div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}

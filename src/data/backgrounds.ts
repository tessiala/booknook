import type { Background } from "../types";

export const BACKGROUNDS: Background[] = [
  { id: "salon", nom: "Salon clair", wall: "linear-gradient(180deg, #f6e7d4 0%, #e9d6c1 100%)", board: "#8b5e3c", boardEdge: "#6d462e", txt: "text-stone-800", chip: "bg-white/80" },
  { id: "chene", nom: "Chêne doré", wall: "linear-gradient(180deg, #e6c79a 0%, #d3a877 100%)", board: "#6f4e37", boardEdge: "#543a28", txt: "text-amber-950", chip: "bg-white/80" },
  { id: "nuit", nom: "Nuit étoilée", wall: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)", board: "#3a2a20", boardEdge: "#241812", txt: "text-slate-100", chip: "bg-slate-800/80 text-slate-100" },
  { id: "sunset", nom: "Coucher de soleil", wall: "linear-gradient(180deg, #ffb88a 0%, #ff8e6e 55%, #c65b64 100%)", board: "#7a4a32", boardEdge: "#5c3624", txt: "text-stone-900", chip: "bg-white/80" },
  { id: "foret", nom: "Forêt profonde", wall: "linear-gradient(180deg, #2d5240 0%, #1e3a2f 100%)", board: "#4a3b2a", boardEdge: "#33281c", txt: "text-emerald-50", chip: "bg-emerald-900/70 text-emerald-50" },
  { id: "neonbg", nom: "Néon violet", wall: "linear-gradient(180deg, #2a0a4a 0%, #12002e 100%)", board: "#241b3a", boardEdge: "#16102a", txt: "text-violet-100", chip: "bg-violet-900/70 text-violet-100" },
];

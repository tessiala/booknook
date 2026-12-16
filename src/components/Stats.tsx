export default function Stats({
  books,
  nooks,
  fillPct,
  renderMode,
}: {
  books: number;
  nooks: number;
  fillPct: number;
  renderMode: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-xs text-stone-500">
      <div className="flex gap-4">
        <span>📕 {books} livre{books > 1 ? "s" : ""}</span>
        <span>🏮 {nooks} book nook{nooks > 1 ? "s" : ""}</span>
        <span>📏 {fillPct}% de l'étagère</span>
      </div>
      <div className="flex gap-4 items-center">
        <span>Sauvegarde auto locale</span>
        {renderMode && <span className="font-medium text-stone-700">Mode rendu — comme dans votre bibliothèque ✨</span>}
      </div>
    </div>
  );
}

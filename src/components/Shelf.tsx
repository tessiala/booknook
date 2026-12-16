import { Reorder } from "framer-motion";
import { SHELF_H, SHELF_W } from "../constants";
import type { Background, ShelfItem } from "../types";
import { shade } from "../utils/color";
import Book from "./Book";
import DecorObject from "./DecorObject";
import Nook from "./Nook";

export default function Shelf({
  items,
  bg,
  renderMode,
  onReorder,
  onRemove,
}: {
  items: ShelfItem[];
  bg: Background;
  renderMode: boolean;
  onReorder: (next: ShelfItem[]) => void;
  onRemove: (uid: string) => void;
}) {
  const usedWidth =
    items.reduce((s, i) => s + i.w, 0) + Math.max(0, items.length - 1) * 2;

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200">
      <div className="overflow-x-auto">
        <div
          style={{
            width: Math.max(SHELF_W + 80, usedWidth + 120),
            background: bg.wall,
            paddingTop: 20,
            position: "relative",
          }}
        >
          <div style={{ minHeight: SHELF_H, position: "relative", paddingLeft: 40, paddingRight: 40 }}>
            {renderMode && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse at 50% 100%, rgba(255,190,110,.16) 0%, rgba(0,0,0,.25) 100%)",
                  pointerEvents: "none",
                  zIndex: 5,
                }}
              />
            )}
            {items.length === 0 ? (
              <div
                className="flex items-center justify-center text-sm"
                style={{ height: SHELF_H, color: "rgba(0,0,0,.45)" }}
              >
                Étagère vide — ajoutez des livres puis un book nook ☝️
              </div>
            ) : (
              <Reorder.Group
                axis="x"
                values={items}
                onReorder={onReorder}
                as="div"
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 2,
                  height: SHELF_H + 10,
                  position: "relative",
                  zIndex: 10,
                }}
              >
                {items.map((it) => (
                  <Reorder.Item
                    key={it.uid}
                    value={it}
                    as="div"
                    style={{ touchAction: "none", cursor: renderMode ? "default" : "grab" }}
                    whileDrag={{ scale: 1.06, zIndex: 30 }}
                  >
                    {it.type === "book" ? (
                      <Book it={it} renderMode={renderMode} onDelete={() => onRemove(it.uid)} />
                    ) : it.type === "nook" ? (
                      <Nook it={it} renderMode={renderMode} onDelete={() => onRemove(it.uid)} />
                    ) : (
                      <DecorObject it={it} renderMode={renderMode} onDelete={() => onRemove(it.uid)} />
                    )}
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            )}
          </div>
          <div
            style={{
              height: 16,
              background: `linear-gradient(180deg, ${bg.board} 0%, ${bg.boardEdge} 100%)`,
              boxShadow: "0 6px 14px rgba(0,0,0,.35)",
            }}
          />
          <div
            style={{
              height: 5,
              background: shade(bg.boardEdge, -25),
              opacity: 0.6,
            }}
          />
        </div>
      </div>
    </div>
  );
}

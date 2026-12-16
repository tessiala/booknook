import type { BookItem } from "../types";
import { shade } from "../utils/color";
import DeleteBtn from "./DeleteBtn";

export default function Book({
  it,
  renderMode,
  onDelete,
}: {
  it: BookItem;
  renderMode: boolean;
  onDelete: () => void;
}) {
  return (
    <div style={{ position: "relative", width: it.w, height: it.h }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          background: `linear-gradient(90deg, ${shade(it.color, -38)} 0%, ${it.color} 22%, ${shade(it.color, 22)} 50%, ${it.color} 78%, ${shade(it.color, -48)} 100%)`,
          borderRadius: "3px 3px 1px 1px",
          boxShadow: renderMode
            ? "inset -3px 0 5px rgba(0,0,0,.4), inset 2px 0 2px rgba(255,255,255,.1), 0 3px 6px rgba(0,0,0,.35)"
            : "inset -3px 0 6px rgba(0,0,0,.35), inset 2px 0 3px rgba(255,255,255,.14), 0 2px 4px rgba(0,0,0,.25)",
          transform: `rotate(${it.tilt}deg)`,
          transformOrigin: "bottom center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 2,
            left: 3,
            right: 3,
            height: 4,
            borderRadius: 2,
            background: "linear-gradient(90deg, #e8ddc8, #cfc2ab)",
            opacity: 0.85,
          }}
        />
        {it.band && (
          <div
            style={{
              position: "absolute",
              top: "22%",
              left: 2,
              right: 2,
              height: it.h * 0.12,
              background: shade(it.color, 45),
              opacity: 0.75,
              borderRadius: 1,
            }}
          />
        )}
      </div>
      {!renderMode && <DeleteBtn onDelete={onDelete} />}
    </div>
  );
}

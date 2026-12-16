import type { NookItem } from "../types";
import DeleteBtn from "./DeleteBtn";

export default function Nook({
  it,
  renderMode,
  onDelete,
}: {
  it: NookItem;
  renderMode: boolean;
  onDelete: () => void;
}) {
  return (
    <div style={{ position: "relative", width: it.w, height: it.h }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 4,
          overflow: "hidden",
          border: "4px solid #2a1d12",
          boxShadow: renderMode
            ? "0 0 22px rgba(255,190,90,.45), 0 4px 10px rgba(0,0,0,.5)"
            : "0 3px 8px rgba(0,0,0,.4)",
        }}
      >
        <img
          src={it.img}
          alt={it.nom}
          draggable={false}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      {!renderMode && <DeleteBtn onDelete={onDelete} />}
    </div>
  );
}

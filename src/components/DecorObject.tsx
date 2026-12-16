import type { ObjectItem } from "../types";
import DeleteBtn from "./DeleteBtn";

export default function DecorObject({
  it,
  renderMode,
  onDelete,
}: {
  it: ObjectItem;
  renderMode: boolean;
  onDelete: () => void;
}) {
  return (
    <div style={{ position: "relative", width: it.w, height: it.h }}>
      <img
        src={it.img}
        alt={it.nom}
        draggable={false}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          borderRadius: 6,
          boxShadow: renderMode ? "0 4px 10px rgba(0,0,0,.45)" : "0 3px 7px rgba(0,0,0,.35)",
        }}
      />
      {!renderMode && <DeleteBtn onDelete={onDelete} />}
    </div>
  );
}

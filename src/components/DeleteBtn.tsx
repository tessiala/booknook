export default function DeleteBtn({ onDelete }: { onDelete: () => void }) {
  return (
    <button
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        onDelete();
      }}
      style={{
        position: "absolute",
        top: -9,
        right: -9,
        width: 20,
        height: 20,
        borderRadius: 999,
        background: "#ef4444",
        color: "white",
        fontSize: 12,
        lineHeight: "20px",
        textAlign: "center",
        cursor: "pointer",
        boxShadow: "0 1px 3px rgba(0,0,0,.4)",
        zIndex: 20,
      }}
      title="Retirer"
    >
      ✕
    </button>
  );
}

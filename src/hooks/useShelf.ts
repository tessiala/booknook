import { useCallback, useEffect, useMemo, useState } from "react";
import { STORAGE_KEY } from "../constants";
import type { ShelfItem } from "../types";
import { makeBook, makeNook, syncUidSeq } from "../utils/factory";
import { SHELF_W } from "../constants";
import { shuffleItems, sortByColor, sortByHeight, straightenItems } from "../utils/sort";

type Stored = { items?: ShelfItem[]; bgId?: string };

function loadStored(): Stored {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const d = JSON.parse(raw) as Stored;
    if (Array.isArray(d.items)) {
      const maxUid = d.items.reduce((m, it) => {
        const n = parseInt(String(it.uid).replace(/^[a-z]/, ""), 10);
        return Math.max(m, isNaN(n) ? 0 : n);
      }, 0);
      syncUidSeq(maxUid);
    }
    return d;
  } catch {
    return {};
  }
}

export function useShelf() {
  const [items, setItems] = useState<ShelfItem[]>(() => loadStored().items ?? []);
  const [bgId, setBgId] = useState<string>(() => loadStored().bgId ?? "salon");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, bgId }));
    } catch {
      /* stockage indisponible */
    }
  }, [items, bgId]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2000);
  }, []);

  const addBooks = useCallback((n: number) => {
    setItems((prev) => [...prev, ...Array.from({ length: n }, () => makeBook())]);
  }, []);

  const addNook = useCallback(
    (nookId: string) => {
      setItems((prev) => [...prev, makeNook(nookId)]);
      showToast("Book nook ajouté — glissez-le entre vos livres !");
    },
    [showToast]
  );

  const removeItem = useCallback((uid: string) => {
    setItems((prev) => prev.filter((i) => i.uid !== uid));
  }, []);

  const straighten = useCallback(() => {
    setItems((prev) => straightenItems(prev));
    showToast("Livres redressés 🧹");
  }, [showToast]);

  const sortColor = useCallback(() => {
    setItems((prev) => sortByColor(prev));
    showToast("Rangés par couleur 🌈");
  }, [showToast]);

  const sortHeight = useCallback(() => {
    setItems((prev) => sortByHeight(prev));
    showToast("Rangés par hauteur 📏");
  }, [showToast]);

  const shuffle = useCallback(() => {
    setItems((prev) => shuffleItems(prev));
    showToast("Mélangé 🎲");
  }, [showToast]);

  const clearAll = useCallback(() => {
    setItems([]);
    showToast("Étagère vidée");
  }, [showToast]);

  const books = useMemo(() => items.filter((i) => i.type === "book"), [items]);
  const nooks = useMemo(() => items.filter((i) => i.type === "nook"), [items]);
  const usedWidth = useMemo(
    () => items.reduce((s, i) => s + i.w, 0) + Math.max(0, items.length - 1) * 2,
    [items]
  );
  const fillPct = Math.round((usedWidth / SHELF_W) * 100);

  return {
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
  };
}

import { useCallback, useEffect, useMemo, useState } from "react";
import type { PersistedState, ShelfItem } from "../types";
import { makeBook, makeNook, makeObject, makeShelf } from "../utils/factory";
import { buildShareUrl } from "../utils/share";
import { shuffleItems, sortByColor, sortByHeight, straightenItems } from "../utils/sort";
import { loadInitialState, parseImportedState, saveState } from "../utils/storage";

export function useShelf() {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [activeId, setActiveId] = useState<string>("");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2000);
  }, []);

  const shelves = state.shelves;
  const activeIdEff = shelves.some((s) => s.id === activeId) ? activeId : shelves[0]?.id ?? "";
  const activeShelf = useMemo(
    () => shelves.find((s) => s.id === activeIdEff) ?? shelves[0],
    [shelves, activeIdEff]
  );

  const updateShelf = useCallback(
    (shelfId: string, fn: (items: ShelfItem[]) => ShelfItem[]) => {
      setState((prev) => ({
        ...prev,
        shelves: prev.shelves.map((s) => (s.id === shelfId ? { ...s, items: fn(s.items) } : s)),
      }));
    },
    []
  );

  const updateActive = useCallback(
    (fn: (items: ShelfItem[]) => ShelfItem[]) => updateShelf(activeIdEff, fn),
    [updateShelf, activeIdEff]
  );

  const setBgId = useCallback((bgId: string) => {
    setState((prev) => ({ ...prev, bgId }));
  }, []);

  const addShelf = useCallback(() => {
    const shelf = makeShelf();
    setState((prev) => ({ ...prev, shelves: [...prev.shelves, shelf] }));
    setActiveId(shelf.id);
    showToast("Nouvelle étagère ajoutée 🪵");
  }, [showToast]);

  const removeShelf = useCallback(
    (shelfId: string) => {
      setState((prev) =>
        prev.shelves.length <= 1 ? prev : { ...prev, shelves: prev.shelves.filter((s) => s.id !== shelfId) }
      );
      showToast("Étagère supprimée");
    },
    [showToast]
  );

  const reorder = useCallback((shelfId: string, items: ShelfItem[]) => updateShelf(shelfId, () => items), [updateShelf]);

  const addBooks = useCallback(
    (n: number) => {
      updateActive((items) => [...items, ...Array.from({ length: n }, () => makeBook())]);
    },
    [updateActive]
  );

  const addNook = useCallback(
    (nookId: string) => {
      updateActive((items) => [...items, makeNook(nookId)]);
      showToast("Book nook ajouté — glissez-le entre vos livres !");
    },
    [updateActive, showToast]
  );

  const addObject = useCallback(
    (objectId: string) => {
      updateActive((items) => [...items, makeObject(objectId)]);
      showToast("Objet ajouté — glissez-le sur l'étagère !");
    },
    [updateActive, showToast]
  );

  const removeItem = useCallback(
    (shelfId: string, uid: string) => {
      updateShelf(shelfId, (items) => items.filter((i) => i.uid !== uid));
    },
    [updateShelf]
  );

  const straighten = useCallback(() => {
    updateActive(straightenItems);
    showToast("Livres redressés 🧹");
  }, [updateActive, showToast]);

  const sortColor = useCallback(() => {
    updateActive(sortByColor);
    showToast("Rangés par couleur 🌈");
  }, [updateActive, showToast]);

  const sortHeight = useCallback(() => {
    updateActive(sortByHeight);
    showToast("Rangés par hauteur 📏");
  }, [updateActive, showToast]);

  const shuffle = useCallback(() => {
    updateActive(shuffleItems);
    showToast("Mélangé 🎲");
  }, [updateActive, showToast]);

  const clearShelf = useCallback(() => {
    updateActive(() => []);
    showToast("Étagère vidée");
  }, [updateActive, showToast]);

  const exportJson = useCallback(() => {
    const payload = { app: "bookshelf-studio", version: 2, ...state };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bookshelf-studio.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Étagère exportée en JSON 💾");
  }, [state, showToast]);

  const importJson = useCallback(
    (text: string) => {
      const parsed = parseImportedState(text);
      if (!parsed) {
        showToast("Fichier JSON invalide ❌");
        return;
      }
      setState(parsed);
      showToast("Étagère importée 📂");
    },
    [showToast]
  );

  const copyShareLink = useCallback(async () => {
    const url = buildShareUrl(state, window.location.origin, window.location.pathname);
    try {
      await navigator.clipboard.writeText(url);
      showToast("🔗 Lien de partage copié !");
    } catch {
      showToast("Impossible de copier le lien ❌");
    }
  }, [state, showToast]);

  return {
    shelves,
    activeId: activeIdEff,
    setActiveId,
    activeShelf,
    bgId: state.bgId,
    setBgId,
    toast,
    addShelf,
    removeShelf,
    reorder,
    addBooks,
    addNook,
    addObject,
    removeItem,
    straighten,
    sortColor,
    sortHeight,
    shuffle,
    clearShelf,
    exportJson,
    importJson,
    copyShareLink,
  };
}

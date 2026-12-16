import { STORAGE_KEY } from "../constants";
import type { PersistedState } from "../types";
import { migratePersisted, syncSeqs, defaultState } from "./state";
import { readShareFromHash } from "./share";

export function loadInitialState(): PersistedState {
  try {
    const fromHash = readShareFromHash(window.location.hash);
    if (fromHash) {
      syncSeqs(fromHash);
      return fromHash;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const migrated = migratePersisted(JSON.parse(raw));
      if (migrated) {
        syncSeqs(migrated);
        return migrated;
      }
    }
  } catch {
    /* stockage indisponible */
  }
  return defaultState();
}

export function saveState(state: PersistedState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* stockage indisponible */
  }
}

export function parseImportedState(text: string): PersistedState | null {
  try {
    const migrated = migratePersisted(JSON.parse(text));
    if (migrated) syncSeqs(migrated);
    return migrated;
  } catch {
    return null;
  }
}

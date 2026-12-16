import type { PersistedState } from "../types";
import { migratePersisted } from "./state";

export function encodeShare(state: PersistedState): string {
  const json = JSON.stringify(state);
  const b64 = btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return b64;
}

export function decodeShare(encoded: string): PersistedState | null {
  try {
    let b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const json = decodeURIComponent(escape(atob(b64)));
    return migratePersisted(JSON.parse(json));
  } catch {
    return null;
  }
}

export function readShareFromHash(hash: string): PersistedState | null {
  if (!hash.startsWith("#s=")) return null;
  return decodeShare(hash.slice(3));
}

export function buildShareUrl(state: PersistedState, origin: string, pathname: string): string {
  return `${origin}${pathname}#s=${encodeShare(state)}`;
}

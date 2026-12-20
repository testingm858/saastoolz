// Bookmarked tools, kept in the visitor's own browser (no account needed).
// Browsers don't let a page add a native bookmark, so these are listed on /tools.

import { useMemo, useSyncExternalStore } from "react";

const KEY = "saastoolz:bookmarks";
const BOOKMARKS_EVENT = "saastoolz:bookmarks-changed";

function readRaw(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(BOOKMARKS_EVENT, onChange);
  window.addEventListener("storage", onChange); // changes made in another tab
  return () => {
    window.removeEventListener(BOOKMARKS_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Saved tool ids; empty on the server, which can't see localStorage. */
export function useBookmarks(): string[] {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  return useMemo(() => parse(raw), [raw]);
}

export function toggleBookmark(toolId: string): void {
  const current = parse(readRaw());
  const next = current.includes(toolId) ? current.filter((id) => id !== toolId) : [...current, toolId];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return; // storage blocked or full — leave the button unchanged
  }
  window.dispatchEvent(new Event(BOOKMARKS_EVENT));
}

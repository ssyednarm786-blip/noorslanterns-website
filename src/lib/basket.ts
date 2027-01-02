"use client";
// The basket is kept in this browser until somebody pays. It holds ids only, never prices.
import { useSyncExternalStore } from "react";
import { known } from "./market.ts";

const KEY = "noors-lanterns-basket";
const NONE: string[] = [];
let list: string[] = NONE;
let read = false;
const listeners = new Set<() => void>();

function load() {
  read = true;
  try { const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]"); if (Array.isArray(saved)) list = [...new Set(saved.filter((id) => typeof id === "string" && known(id)))]; } catch { list = NONE; }
}
function subscribe(tell: () => void) {
  if (!read) { load(); queueMicrotask(tell); }
  const other = (e: StorageEvent) => { if (e.key === KEY) { load(); tell(); } }; // Changed in another tab
  listeners.add(tell);
  addEventListener("storage", other);
  return () => { listeners.delete(tell); removeEventListener("storage", other); };
}
export function setBasket(next: string[]) {
  list = [...new Set(next)];
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* The basket then lasts until the page closes. */ }
  listeners.forEach((tell) => tell());
}
export const basketNow = () => { if (!read && typeof window !== "undefined") load(); return list; };
export const addToBasket = (id: string) => setBasket([...basketNow(), id]);
export const takeOut = (...ids: string[]) => setBasket(basketNow().filter((id) => !ids.includes(id)));
export const useBasket = () => useSyncExternalStore(subscribe, () => list, () => NONE);

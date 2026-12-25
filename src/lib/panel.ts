"use client";
// Which helper is open: Fanoos, the report form or the log in window. Any button on any page can open one.
import { useSyncExternalStore } from "react";

export type Panel = "fanoos" | "report" | "login" | null;

let open: Panel = null;
const listeners = new Set<() => void>();

export function setPanel(next: Panel) {
  open = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const usePanel = () => useSyncExternalStore(subscribe, () => open, () => null);

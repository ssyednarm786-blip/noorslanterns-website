"use client";
// All of a child's progress, shared by every page and every game.
//
// It is kept in this browser only (localStorage). Nothing is sent anywhere, which keeps the
// promise in the privacy policy. To add parent accounts later, replace load() and save() and
// the actions marked [server]; the database in /supabase has the same shape and rules.

import { useSyncExternalStore } from "react";
import { getGame } from "../data/games";
import { getItem, type Slot } from "../data/shop";

export type Look = { skin: string; outfit: string } & Record<Slot, string>;

export type State = {
  version: 1;
  name: [string, string] | null;
  look: Look;
  gems: { balance: number; lifetime: number };
  owned: string[];
  /** quests[game slug][quest id] = when it was finished (ISO date) */
  quests: Record<string, Record<string, string>>;
  time: {
    /** Minutes allowed each day. null = no limit. */
    limit: number | null;
    /** Extra minutes a parent gave on one day. */
    extra: { day: string; minutes: number };
    /** Seconds played, by day (YYYY-MM-DD). The last 14 days are kept. */
    days: Record<string, number>;
    /** The sand timer, for one sitting: its minutes (null = no timer), the seconds that have run, and when they last ran. */
    sand: { minutes: number | null; ran: number; at: number };
  };
  pin: { salt: string; hash: string } | null;
  /** A grown-up has opened the parent dashboard here. */
  grown: boolean;
  /** The switches on the home page: quiet games, dim lights and bigger words. */
  muted: boolean;
  dim: boolean;
  big: boolean;
};

const KEY = "noors-lanterns";

const START: State = {
  version: 1,
  name: null,
  look: {
    skin: "#c98f5f",
    outfit: "teal",
    head: "hijab-plain",
    cloak: "cloak-none",
    lantern: "lantern-brass",
    pet: "pet-none",
    mount: "mount-none",
  },
  gems: { balance: 0, lifetime: 0 },
  owned: [],
  quests: {},
  time: { limit: 45, extra: { day: "", minutes: 0 }, days: {}, sand: { minutes: null, ran: 0, at: 0 } },
  pin: null,
  grown: false,
  muted: false,
  dim: false,
  big: false,
};

let state: State = START;
let loaded = false;
const listeners = new Set<() => void>();

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return START;
    const saved = JSON.parse(raw) as Partial<State>;
    if (saved.version !== 1) return START;
    return { ...START, ...saved, look: { ...START.look, ...saved.look }, time: { ...START.time, ...saved.time } };
  } catch {
    return START; // Private window, blocked storage or a damaged save: start fresh.
  }
}

function set(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked. The game still works, but progress lasts only until the tab closes.
  }
  listeners.forEach((l) => l());
}

function current(): State {
  if (!loaded && typeof window !== "undefined") {
    loaded = true;
    state = load();
    window.addEventListener("storage", (e) => {
      if (e.key !== KEY && e.key !== null) return;
      state = load();
      listeners.forEach((l) => l());
    });
  }
  return state;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useExplorer = () => useSyncExternalStore(subscribe, current, () => START);

/** False while the page is still the pre-built version, before this browser's save is read. */
export const useReady = () => useSyncExternalStore(subscribe, () => true, () => false);

// ---- Quests and gems ----------------------------------------------------------------------

/** [server] Pays a quest's gems once. The amount comes from the catalogue, never from the game. */
export function completeQuest(slug: string, questId: string): { gems: number; name: string } | null {
  const s = current();
  const quest = getGame(slug)?.quests.find((q) => q.id === questId);
  if (!quest || s.quests[slug]?.[questId]) return null;
  set({
    ...s,
    gems: { balance: s.gems.balance + quest.gems, lifetime: s.gems.lifetime + quest.gems },
    quests: { ...s.quests, [slug]: { ...s.quests[slug], [questId]: new Date().toISOString() } },
  });
  return { gems: quest.gems, name: quest.name };
}

export const owns = (s: State, itemId: string) => s.owned.includes(itemId) || getItem(itemId)?.price === 0;

/** [server] Spends gems on an item and puts it on. */
export function unlockItem(itemId: string): boolean {
  const s = current();
  const item = getItem(itemId);
  if (!item || owns(s, itemId) || s.gems.balance < item.price) return false;
  set({
    ...s,
    gems: { ...s.gems, balance: s.gems.balance - item.price },
    owned: [...s.owned, itemId],
    look: { ...s.look, [item.slot]: itemId },
  });
  return true;
}

export function wearItem(itemId: string) {
  const s = current();
  const item = getItem(itemId);
  if (item && owns(s, itemId)) set({ ...s, look: { ...s.look, [item.slot]: itemId } });
}

export const setLook = (part: Partial<Pick<Look, "skin" | "outfit">>) =>
  set({ ...current(), look: { ...current().look, ...part } });

export const setName = (name: [string, string]) => set({ ...current(), name });

/** Has somebody in this family logged in on this device? A child picks two explorer words, and a grown-up opens the parent dashboard.
 *  The Shop shows only then. room.ts asks the same question before the page is drawn, so change both together. */
export const isIn = (s: Pick<State, "name" | "pin" | "grown">) => !!(s.name || s.pin || s.grown);

export const grownUpIn = () => { if (!current().grown) set({ ...current(), grown: true }); };

export const explorerName = (s: State) => (s.name ? s.name.join(" ") : "Explorer");

// ---- Play time ----------------------------------------------------------------------------

export function dayKey(date = new Date()) {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function addPlayTime(seconds: number) {
  const s = current();
  const today = dayKey();
  const days = { ...s.time.days, [today]: (s.time.days[today] ?? 0) + seconds };
  for (const old of Object.keys(days).sort().slice(0, -14)) delete days[old];
  const sand = s.time.sand.minutes === null ? s.time.sand : { ...s.time.sand, ran: sandRan(s) + seconds, at: Date.now() };
  set({ ...s, time: { ...s.time, days, sand } });
}

/** Seconds left today, or null when there is no limit. */
export function secondsLeft(s: State): number | null {
  if (s.time.limit === null) return null;
  const today = dayKey();
  const extra = s.time.extra.day === today ? s.time.extra.minutes : 0;
  return Math.max(0, (s.time.limit + extra) * 60 - (s.time.days[today] ?? 0));
}

export const setLimit = (limit: number | null) => set({ ...current(), time: { ...current().time, limit } });

export function giveExtraTime(minutes: number) {
  const s = current();
  const day = dayKey();
  const already = s.time.extra.day === day ? s.time.extra.minutes : 0;
  // Start from what has really been played, so "15 more minutes" always means 15 more minutes.
  const played = Math.ceil((s.time.days[day] ?? 0) / 60);
  const needed = s.time.limit === null ? 0 : Math.max(already, played - s.time.limit) + minutes;
  set({ ...s, time: { ...s.time, extra: { day, minutes: needed } } });
}

/** After a break this long, the sand timer is full again. */
export const SAND_BREAK = 60 * 60 * 1000;
const sandRan = ({ time: { sand } }: State) => (Date.now() - sand.at > SAND_BREAK ? 0 : sand.ran);

/** Seconds of sand left in this sitting, or null when there is no timer. */
export const sandLeft = (s: State): number | null => (s.time.sand.minutes === null ? null : Math.max(0, s.time.sand.minutes * 60 - sandRan(s)));

/** Sets the sand timer, or takes it away, and turns it over. */
export const setSand = (minutes: number | null) => set({ ...current(), time: { ...current().time, sand: { minutes, ran: 0, at: 0 } } });

// ---- Parents and settings -----------------------------------------------------------------

async function hashPin(pin: string, salt: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + pin));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function setPin(pin: string) {
  const salt = crypto.randomUUID();
  const hash = await hashPin(pin, salt);
  set({ ...current(), pin: { salt, hash } });
}

export const removePin = () => set({ ...current(), pin: null });

export async function checkPin(pin: string) {
  const saved = current().pin;
  return !!saved && (await hashPin(pin, saved.salt)) === saved.hash;
}

export const setRoom = (part: Partial<Pick<State, "muted" | "dim" | "big">>) => set({ ...current(), ...part });

/** Clears the child's progress. The parent's PIN, the time limit, the sand timer and the switches stay. */
export function resetExplorer() {
  const s = current();
  set({ ...START, pin: s.pin, grown: s.grown, muted: s.muted, dim: s.dim, big: s.big, time: { ...START.time, limit: s.time.limit, days: s.time.days, sand: s.time.sand } });
}

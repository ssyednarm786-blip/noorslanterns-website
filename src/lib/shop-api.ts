"use client";
// How the Shop's pages talk to the Shop's server.
import { useEffect, useState } from "react";
import { PLAIN } from "@/data/market-words";

export type Status = { ready: boolean; test: boolean; open: string[]; session: boolean };
export const CLOSED: Status = { ready: false, test: false, open: [], session: false };

export class ShopError extends Error { code: string; constructor(message: string, code: string) { super(message); this.code = code; } }

export async function shop<T>(what: string, body?: object): Promise<T> {
  let response: Response;
  try { response = await fetch(`/api/shop/${what}`, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" }); }
  catch { throw new ShopError("We can’t reach the Shop. Check the internet and try again.", "offline"); }
  const answer = await response.json().catch(() => null);
  if (!answer) throw new ShopError(PLAIN.closed, "closed"); // A web host without the Shop's server sends a page here, not an answer.
  if (!response.ok) throw new ShopError(answer.message ?? PLAIN.trouble, answer.code ?? "broken");
  return answer as T;
}

let asked: Promise<Status> | null = null;
/** What is open today. null while we are asking. */
export function useShop(): Status | null {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => { let on = true; (asked ??= shop<Status>("status").catch(() => CLOSED)).then((s) => { if (on) setStatus(s); }); return () => { on = false; }; }, []);
  return status;
}

/** Remembers which payment page was opened, so we can say why somebody came back. It is gone when the tab closes. */
const KEEP = "noors-lanterns-checkout";
export async function goToPayment(items: string[]) {
  const { url, id } = await shop<{ url: string; id: string }>("checkout", { items });
  try { sessionStorage.setItem(KEEP, id); } catch { /* Then we only say that nothing was charged. */ }
  location.assign(url);
}
/** After ?left=1: true for a declined card, false if they just came back. */
export async function wasDeclined() {
  try {
    const id = sessionStorage.getItem(KEEP);
    sessionStorage.removeItem(KEEP);
    return id ? (await shop<{ declined: boolean }>("left", { id })).declined : false;
  } catch { return false; }
}

// Signed links. The signature proves that we made the link, and nobody can change what is inside it.
const text = new TextEncoder();
const to64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const from64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const key = (secret: string) => crypto.subtle.importKey("raw", text.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

/** What a link is for: d = download, s = the buyer's session page, o = the owner's page for a session. */
export type Ticket = { t: "d" | "s" | "o"; o: string; f?: string; e?: number };

export async function sign(ticket: Ticket, secret: string) {
  const body = to64(text.encode(JSON.stringify(ticket)));
  return `${body}.${to64(new Uint8Array(await crypto.subtle.sign("HMAC", await key(secret), text.encode(body))))}`;
}
/** The ticket, or null if it is not one of ours. It does not check the date: an old link still says whose it was. */
export async function open(token: string, secret: string): Promise<Ticket | null> {
  try {
    const [body, mark, more] = token.split(".");
    if (!mark || more !== undefined) return null;
    if (!(await crypto.subtle.verify("HMAC", await key(secret), from64(mark), text.encode(body)))) return null;
    return JSON.parse(new TextDecoder().decode(from64(body)));
  } catch { return null; }
}

/** Checks that a webhook really came from Stripe, and in the last five minutes. */
export async function fromStripe(payload: string, header: string, secret: string, now: number) {
  const parts = header.split(",").map((p) => p.split("=") as [string, string]);
  const at = Number(parts.find(([k]) => k === "t")?.[1]);
  if (!at || Math.abs(now / 1000 - at) > 300) return false;
  const k = await key(secret);
  for (const [name, hex] of parts) {
    if (name !== "v1" || !/^[0-9a-f]{64}$/.test(hex ?? "")) continue;
    const mark = Uint8Array.from(hex.match(/../g)!, (h) => parseInt(h, 16));
    if (await crypto.subtle.verify("HMAC", k, mark, text.encode(`${at}.${payload}`))) return true;
  }
  return false;
}

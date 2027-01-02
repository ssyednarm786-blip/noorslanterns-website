// Carries notes, and work requests from grown-ups, to the owner's email. Cloudflare runs it at /api/notes (functions/api/notes.ts).
// It needs one secret, RESEND_KEY. Until somebody adds it, this answers "not-ready" and the page uses FormSubmit, as before.
// It can only ever write to the owner, whatever somebody sends here.
import { CONTACT_EMAIL } from "../src/data/plans.ts";

export type NotesEnv = {
  RESEND_KEY?: string;
  /** Such as: Noor's Lanterns <shop@noorslanterns.com>. Without it, Resend's own address is used. That one reaches only the owner of the Resend account. */
  MAIL_FROM?: string;
};

const json = (body: unknown, code = 200) => Response.json(body, { status: code, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" } });
const safe = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;
const MOST_FIELDS = 30, LONGEST = 3000, MOST = 40_000;

/** At most six from one place in ten minutes. It is kept in memory only and never written down, and it is gone when Cloudflare starts a fresh copy. */
const SPAN = 600_000, MANY = 6, seen = new Map<string, number[]>();
function tooMany(who: string, now: number) {
  for (const [key, times] of seen) if (now - times[times.length - 1] > SPAN) seen.delete(key);
  const times = (seen.get(who) ?? []).filter((t) => now - t < SPAN);
  if (times.length >= MANY) return true;
  seen.set(who, [...times, now]);
  return false;
}

export async function carry(request: Request, env: NotesEnv, now = Date.now()): Promise<Response> {
  if (request.method !== "POST") return json({ message: "There is nothing here." }, 405);
  if (request.headers.get("Origin") !== new URL(request.url).origin || !request.headers.get("Content-Type")?.startsWith("application/json")) return json({ message: "Please use the form on our own pages." }, 403);
  if (!env.RESEND_KEY?.trim()) return json({ message: "No email service is connected.", code: "not-ready" }, 503);

  const body = await request.text();
  const ask = body.length > MOST ? null : ((() => { try { return JSON.parse(body); } catch { return null; } })() as Record<string, unknown> | null);
  if (!ask || typeof ask !== "object" || Array.isArray(ask)) return json({ message: "That note is too long or came out wrong." }, 400);
  const words = (key: string, most = LONGEST) => (typeof ask[key] === "string" ? (ask[key] as string).trim().slice(0, most) : "");
  // A box people never see. Only a spam robot fills it in, and it may think that it worked.
  if (words("_honey")) return json({ sent: true });
  const lines = Object.keys(ask).filter((key) => !key.startsWith("_") && words(key)).slice(0, MOST_FIELDS).map((key) => [key.slice(0, 60), words(key)] as const);
  if (!lines.length) return json({ message: "Write a few words first." }, 400);
  if (tooMany(request.headers.get("CF-Connecting-IP") ?? "?", now)) return json({ message: "That is a lot of notes. Wait ten minutes, then send the next one.", code: "slow" }, 429);

  const title = (key: string) => key[0].toUpperCase() + key.slice(1), reply = words("email", 200);
  const mail = {
    from: env.MAIL_FROM?.trim() || "Noor’s Lanterns <onboarding@resend.dev>",
    to: [CONTACT_EMAIL],
    ...(EMAIL.test(reply) && { reply_to: reply }),
    subject: words("_subject", 200).replace(/\s+/g, " ") || "A note from the website",
    text: lines.map(([key, value]) => `${title(key)}: ${value}`).join("\n\n"),
    html: `<table cellpadding="10" style="border-collapse:collapse;font:16px/1.5 Arial,sans-serif;color:#22313b">${lines.map(([key, value]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #d5deda">${safe(title(key))}</th><td style="border-bottom:1px solid #d5deda;white-space:pre-wrap">${safe(value)}</td></tr>`).join("")}</table>`,
  };
  try {
    const answer = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_KEY.trim()}`, "Content-Type": "application/json" }, body: JSON.stringify(mail), signal: AbortSignal.timeout(15_000) });
    if (answer.ok) return json({ sent: true });
    // The reason goes to Cloudflare's own log, for the owner. What the visitor wrote never does.
    console.error("notes: Resend said", answer.status, (await answer.text()).slice(0, 300));
  } catch (error) { console.error("notes: Resend did not answer", (error as Error).name); }
  return json({ message: "The note could not be carried.", code: "asleep" }, 502);
}

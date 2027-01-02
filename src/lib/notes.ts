// Notes that visitors send from the report form and from Fanoos. They arrive by email.
// Work requests use deliver() too. They are in requests.ts.
//
// Our own server carries them (server/notes.ts), through Resend. If it can't, because nobody has added the key yet or the page is on a
// host without a server, FormSubmit (formsubmit.co) is asked instead. The first note it ever gets from an address makes it email you an
// Activate link. Press it once.

import { CONTACT_EMAIL } from "../data/plans.ts";
import { isQa } from "./qa.ts";

export type Note = {
  kind: string;
  place: string;
  text: string;
  /** Only from a grown-up who asked for a reply. */
  email?: string;
  /** A box people never see. Only a spam robot fills it in. */
  trap?: string;
};

/** Children may type private details by accident, so these come out before anything leaves the page. */
export function scrub(text: string) {
  return text
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[email removed]")
    .replace(/(https?:\/\/|www\.)\S+/gi, "[link removed]")
    .replace(/\+?\d[\d\s().-]{6,}\d/g, "[number removed]")
    .trim()
    .slice(0, 1000);
}

function device() {
  const ua = navigator.userAgent;
  const pick = (list: [RegExp, string][]) => list.find(([test]) => test.test(ua))?.[1] ?? "Other";
  const ipad = /Mac/.test(ua) && navigator.maxTouchPoints > 1;
  const kind = ipad ? "iPad" : pick([[/iPad/, "iPad"], [/iPhone/, "iPhone"], [/Android/, "Android"], [/Windows/, "Windows"], [/CrOS/, "Chromebook"], [/Mac/, "Mac"]]);
  const browser = pick([[/Edg/, "Edge"], [/SamsungBrowser/, "Samsung Internet"], [/Firefox|FxiOS/, "Firefox"], [/Chrome|CriOS/, "Chrome"], [/Safari/, "Safari"]]);
  return `${kind}, ${browser}, ${innerWidth} x ${innerHeight}`;
}

let lastSent = 0;
const ASLEEP = "The helper that carries notes isn’t answering right now. Your note is still here.";

/** True when our own server has sent it. False when it can't, and somebody else should try. */
async function ours(body: string): Promise<boolean> {
  let response: Response;
  try { response = await fetch("/api/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body, signal: AbortSignal.timeout(25_000) }); } catch { return false; }
  const answer = await response.json().catch(() => null); // A host without our server sends a page here, and not an answer.
  if (answer?.code === "slow") throw new Error(answer.message);
  return response.ok && answer?.sent === true;
}

/** FormSubmit is sometimes down for a minute, and then the browser gets no answer at all. So a note that gets none is tried once more.
 *  A slow answer is not tried again, because the note may still arrive and would come twice. */
async function post(body: string, wait: number): Promise<Response> {
  const began = Date.now();
  const ask = () => fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body, signal: AbortSignal.timeout(45_000) });
  try {
    const response = await ask();
    if (response.status < 500) return response;
  } catch {
    if (Date.now() - began > 15_000) throw new Error(ASLEEP);
  }
  await new Promise((done) => setTimeout(done, wait));
  try { return await ask(); } catch { throw new Error(ASLEEP); }
}

/** Emails these fields to the owner of the site. If it fails, the error's message can be shown to the visitor as it is. */
export async function deliver(fields: Record<string, string>, wait = 2500) {
  if (Date.now() - lastSent < 10_000) throw new Error("Wait a few seconds, then send your next note.");

  const body = JSON.stringify(fields);
  if (await ours(body)) { lastSent = Date.now(); return; }
  const response = await post(body, wait);
  const answer = await response.json().catch(() => ({}));
  if (response.ok && String(answer.success) === "true") {
    lastSent = Date.now();
    return;
  }
  if (/activat/i.test(answer.message ?? "")) throw new Error("Site owner: open your email and press the Activate link from FormSubmit. After that, notes will arrive.");
  throw new Error(response.status >= 500 ? ASLEEP : "That did not go through. Please try again in a minute.");
}

/** Sends a note from the report form or Fanoos. Notes from the QA site say so, so they are never mistaken for a visitor's. */
export const sendNote = (note: Note, wait?: number) =>
  deliver({
    _subject: `${isQa(location.hostname) ? "[QA] " : ""}${note.kind}: ${note.place}`,
    _template: "table",
    _honey: note.trap ?? "",
    What: note.kind,
    Where: note.place,
    Message: scrub(note.text),
    Page: location.pathname,
    ...(isQa(location.hostname) && { Site: "QA" }),
    Device: device(),
    ...(note.email && { email: note.email }),
  }, wait);

/** Opens the same note in the visitor's own email app, for when sending fails. Private details are taken out here too. */
export const noteMail = (note: Note) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${note.kind}: ${note.place}`)}&body=${encodeURIComponent(scrub(note.text))}`;

export type Topic = "hard" | "login" | "idea" | "broke" | "stuck" | "other";

/** What a visitor's first words to Fanoos are about. Anything worrying is checked first. */
export function topicOf(text: string): Topic {
  const t = text.toLowerCase();
  if (/scared|unsafe|bull(y|ied)|hurt|mean to me|\bsad\b/.test(t)) return "hard";
  if (/log ?in|sign ?in|password|my explorer/.test(t)) return "login";
  if (/idea|wish|please add|you should/.test(t)) return "idea";
  if (/broke|bug|froze|freez|crash|not work|n.?t work|black screen|no sound|glitch/.test(t)) return "broke";
  if (/stuck|can.?t|how do i|help/.test(t)) return "stuck";
  return "other";
}

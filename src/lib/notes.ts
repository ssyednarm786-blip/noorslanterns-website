// Notes that visitors send from the report form and from Fanoos. They arrive by email.
// Work requests use deliver() too. They are in requests.ts.
//
// FormSubmit (formsubmit.co) delivers them, because this site has no server of its own. The first
// note ever sent from the live address makes FormSubmit email you an Activate link. Press it once.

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

/** Emails these fields to the owner of the site. If it fails, the error's message can be shown to the visitor as it is. */
export async function deliver(fields: Record<string, string>) {
  if (Date.now() - lastSent < 10_000) throw new Error("Wait a few seconds, then send your next note.");

  let response: Response;
  try {
    response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
    });
  } catch {
    throw new Error("That did not go through. Check the internet and try again.");
  }

  const answer = await response.json().catch(() => ({}));
  if (response.ok && String(answer.success) === "true") {
    lastSent = Date.now();
    return;
  }
  if (/activat/i.test(answer.message ?? "")) throw new Error("Site owner: open your email and press the Activate link from FormSubmit. After that, notes will arrive.");
  throw new Error("That did not go through. Please try again in a minute.");
}

/** Sends a note from the report form or Fanoos. Notes from the QA site say so, so they are never mistaken for a visitor's. */
export const sendNote = (note: Note) =>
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
  });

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

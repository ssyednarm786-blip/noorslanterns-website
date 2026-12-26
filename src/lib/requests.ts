// Work requests from grown-ups: an AI project for a business, or a class, session or talk.
// They arrive by email, the same way as notes. The questions are in src/data/work.ts.

import { CONTACT_EMAIL } from "../data/plans.ts";
import { CONTACT, FORMS, type RequestKind } from "../data/work.ts";
import { deliver } from "./notes.ts";

export type Answers = Record<string, string | string[]>;

const LONGEST = 3000;
const words = (answer: Answers[string] | undefined) => (Array.isArray(answer) ? answer.join(", ") : answer ?? "").trim().slice(0, LONGEST);
const questions = (kind: RequestKind) => [...FORMS[kind].questions, ...CONTACT];

/** What still needs fixing, by question. Empty when the request is ready to send. */
export function problems(kind: RequestKind, answers: Answers) {
  const found: Record<string, string> = {};
  for (const q of questions(kind)) if (q.required && !words(answers[q.id])) found[q.id] = q.type === "pick" ? "Please pick one." : "Please fill this in.";
  if (!found.email && !/^\S+@\S+\.\S+$/.test(words(answers.email))) found.email = "Check this email address, so my reply can reach you.";
  return found;
}

/** The email, one line for each question that was answered. The first question of each form, who is asking, goes in the subject. */
export function toMail(kind: RequestKind, answers: Answers) {
  const who = words(answers[FORMS[kind].questions[0].id]);
  const lines: Record<string, string> = {};
  for (const q of questions(kind)) if (words(answers[q.id])) lines[q.mail] = words(answers[q.id]);
  return { subject: `${FORMS[kind].subject}: ${who.replace(/\s+/g, " ").slice(0, 80)}`, lines };
}

/** Sends a request. If it fails, the error's message can be shown to the visitor as it is. */
export async function sendRequest(kind: RequestKind, answers: Answers, trap = "") {
  const { subject, lines } = toMail(kind, answers);
  await deliver({ _subject: subject, _template: "table", _honey: trap, ...lines });
}

/** Opens the same request in the visitor's own email app, in case sending fails. Nobody should have to type it twice. */
export function mailLink(kind: RequestKind, answers: Answers) {
  const { subject, lines } = toMail(kind, answers);
  const body = Object.entries(lines).map(([name, answer]) => `${name[0].toUpperCase()}${name.slice(1)}: ${answer}`).join("\n\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0, 1500))}`;
}

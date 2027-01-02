// The Shop's emails. Payment, refund and cancellation emails are plain on purpose.
import { CONTACT_EMAIL } from "../src/data/plans.ts";
import { database, isTest, nowFor, type Env } from "./env.ts";

export type Mail = { to: string; subject: string; body: Block[]; files?: { filename: string; content: string; content_type: string }[]; once?: string };
/** A paragraph, a heading, or a list of links. */
export type Block = string | { heading: string } | { links: [label: string, url: string][] } | { button: [label: string, url: string] };

const safe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const html = (body: Block[]) => `<!doctype html><html><body style="margin:0;background:#bfe6f5;padding:24px 12px;font:17px/1.5 'Trebuchet MS',Arial,sans-serif;color:#1e2b3a"><div style="max-width:560px;margin:auto;background:#fff;border:4px solid #1e2b3a;padding:28px 26px">${body.map((b) =>
  typeof b === "string" ? `<p style="margin:0 0 16px">${safe(b)}</p>`
  : "heading" in b ? `<h2 style="margin:24px 0 8px;font-size:19px">${safe(b.heading)}</h2>`
  : "button" in b ? `<p style="margin:20px 0"><a href="${safe(b.button[1])}" style="display:inline-block;background:#0b7a53;color:#fff;font-weight:bold;text-decoration:none;padding:13px 22px">${safe(b.button[0])}</a></p>`
  : `<ul style="margin:0 0 16px;padding-left:20px">${b.links.map(([label, url]) => `<li style="margin:5px 0"><a href="${safe(url)}" style="color:#17409f">${safe(label)}</a></li>`).join("")}</ul>`).join("")}<p style="margin:26px 0 0;border-top:2px solid #dcecf4;padding-top:14px;font-size:15px;color:#4b5b6c">Noor&rsquo;s Lanterns. Questions? Reply to this email.</p></div></body></html>`;
const plain = (body: Block[]) => body.map((b) => (typeof b === "string" ? b : "heading" in b ? b.heading.toUpperCase() : "button" in b ? `${b.button[0]}: ${b.button[1]}` : b.links.map(([label, url]) => `- ${label}: ${url}`).join("\n"))).join("\n\n") + "\n\nNoor’s Lanterns. Questions? Reply to this email.";

/** Can an email really go out? A live shop does not sell without it. */
export const hasMail = (env: Env) => !!(env.RESEND_KEY && env.MAIL_FROM);

export async function send(env: Env, mail: Mail) {
  if (!hasMail(env)) {
    if (!isTest(env)) throw new Error("No email service is connected");
    await (await database(env)).prepare("INSERT INTO practice_mail (at, recipient, subject, body) VALUES (?, ?, ?, ?)").bind(nowFor(env), mail.to, mail.subject, plain(mail.body)).run();
    return;
  }
  const base = (isTest(env) && env.TEST_MAIL_API) || "https://api.resend.com";
  const response = await fetch(`${base}/emails`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_KEY}`, "Content-Type": "application/json", ...(mail.once && { "Idempotency-Key": mail.once }) },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [mail.to], reply_to: CONTACT_EMAIL, subject: mail.subject, html: html(mail.body), text: plain(mail.body), attachments: mail.files }),
  });
  if (!response.ok) throw new Error(`The email service said ${response.status}: ${(await response.text()).slice(0, 300)}`);
}

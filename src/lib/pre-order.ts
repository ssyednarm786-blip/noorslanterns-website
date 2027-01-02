// Pre-orders for the printed books. A pre-order is a message to the owner and nothing more: no card, no charge and no address.
// Taking money before a book exists needs a shipping date the owner can keep (the FTC's Mail, Internet, or Telephone Order Merchandise Rule).

import { CONTACT_EMAIL } from "../data/plans.ts";
import { deliver } from "./notes.ts";

export type PreOrder = { book: string; price: string; name: string; email: string; copies: number };
export const MOST_COPIES = 10;

/** What still needs fixing, by box. Empty when the pre-order is ready to send. */
export function missing({ name, email }: Pick<PreOrder, "name" | "email">) {
  const found: { name?: string; email?: string } = {};
  if (!name.trim()) found.name = "Please fill this in.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) found.email = "Check this email address, so we can reach you.";
  return found;
}

export function toMail({ book, price, name, email, copies }: PreOrder) {
  return { subject: `Hardcover pre-order: ${book}, ${copies} ${copies === 1 ? "copy" : "copies"}`, lines: { Book: book, Copies: String(copies), "Price shown": `${price} each`, name: name.trim().slice(0, 200), email: email.trim().slice(0, 200) } };
}

/** If it fails, the error's message can be shown to the visitor as it is. */
export async function sendPreOrder(order: PreOrder, trap = "") {
  const { subject, lines } = toMail(order);
  await deliver({ _subject: subject, _template: "table", _honey: trap, ...lines });
}

/** The same pre-order in the visitor's own email app, in case sending fails. */
export function mailLink(order: PreOrder) {
  const { subject, lines } = toMail(order);
  const body = Object.entries(lines).map(([name, answer]) => `${name[0].toUpperCase()}${name.slice(1)}: ${answer}`).join("\n\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

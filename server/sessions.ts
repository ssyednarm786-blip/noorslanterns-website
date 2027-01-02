// Booking the 1-on-1 session: pick a time, move it, cancel it, or get the money back.
import { SESSION } from "../src/data/market.ts";
import { WORDS } from "../src/data/market-words.ts";
import { CONTACT_EMAIL } from "../src/data/plans.ts";
import { addEvent, busyTimes, moveEvent, removeEvent } from "./calendar.ts";
import { database, nowFor, Refusal, type Env } from "./env.ts";
import { send, type Block } from "./mail.ts";
import { orderOf } from "./orders.ts";
import { open, sign } from "./sign.ts";
import { stripe } from "./stripe.ts";
import { LENGTH, NOTICE, openTimes, PER_WEEK, weekOf, ZONE } from "./times.ts";

type Row = { order_id: string; start: number; week: string; status: "booked" | "cancelled"; name: string; email: string; business: string; task: string; zone: string; event: string | null; link: string | null; version: number };
const PRACTICE_LINK = "Practice booking: the private video link appears here once a calendar is connected.";

const booked = async (env: Env) => (await (await database(env)).prepare("SELECT start, order_id FROM sessions WHERE status = 'booked' AND start > ?").bind(nowFor(env) - 8 * 86400_000).all<{ start: number; order_id: string }>()).results;
/** The times on offer. Somebody moving a session does not count against the week they are leaving. */
async function free(env: Env, mover?: string) {
  const [taken, busy] = await Promise.all([booked(env), busyTimes(env)]);
  const mine = taken.find((t) => t.order_id === mover)?.start;
  // The mover's own event makes their calendar hour busy too, so that hour must not hide anything else.
  return openTimes(nowFor(env), taken.filter((t) => t.order_id !== mover).map((t) => t.start), busy.filter(([from]) => from !== mine)).filter((t) => t !== mine);
}
/** The first open time, or null when there is none, and then no session is sold. */
export const sessionReady = async (env: Env) => { try { return (await free(env))[0] ?? null; } catch { return null; } };

async function holder(env: Env, token: unknown, kind: "s" | "o" = "s") {
  const ticket = typeof token === "string" && env.LINK_SECRET ? await open(token, env.LINK_SECRET) : null;
  const order = ticket?.t === kind ? await orderOf(env, ticket.o) : null;
  if (!order || order.kind !== "session") throw new Refusal("This booking link isn’t right. Please use the one in your email.", 404, "missing");
  const row = await (await database(env)).prepare("SELECT * FROM sessions WHERE order_id = ?").bind(order.id).first<Row>();
  return { order, row, now: row?.status === "booked" ? row : null };
}
const canChange = (env: Env, row: Row) => row.start - nowFor(env) >= NOTICE;

export async function sessionPage(env: Env, token: unknown) {
  const { order, now } = await holder(env, token);
  if (order.status === "refunded") return { state: "refunded" as const };
  if (now) return { state: "booked" as const, start: now.start, zone: now.zone, name: now.name, link: now.link, canChange: canChange(env, now), past: nowFor(env) > now.start + LENGTH, times: canChange(env, now) ? await free(env, order.id) : [] };
  return { state: "choose" as const, email: order.email, times: await free(env) };
}

const taken = () => new Refusal("Somebody just took that time, or that week is now full. Please pick another one.", 409, "taken");
const line = (value: unknown, most: number) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, most);
const zoneOf = (value: unknown) => { try { return new Intl.DateTimeFormat("en-US", { timeZone: String(value) }).resolvedOptions().timeZone; } catch { return ZONE; } };

export async function book(env: Env, site: string, ask: Record<string, unknown>) {
  const { order, row, now } = await holder(env, ask.k);
  if (order.status !== "paid") throw new Refusal("This session was refunded, so it can’t be booked.", 409, "refunded");
  if (now) throw new Refusal("You already have a time. You can move it instead.", 409, "booked");
  const start = Number(ask.start), name = line(ask.name, 80), email = line(ask.email, 200), business = line(ask.business, 300), task = line(ask.task, 600), zone = zoneOf(ask.zone);
  if (!name || !business || !task) throw new Refusal("Please fill in every box.", 400, "form");
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Refusal("Check this email address, so the video link can reach you.", 400, "form");
  if (start < nowFor(env) + NOTICE) throw new Refusal("Please pick a time at least 24 hours from now.", 409, "soon");
  if (!(await free(env)).includes(start)) throw taken();

  // One step in the database checks the week and takes the time, so two people can never both get it.
  const db = await database(env), week = weekOf(start), version = (row?.version ?? -1) + 1;
  try {
    const { meta } = await db.prepare(`INSERT INTO sessions (order_id, start, week, status, name, email, business, task, zone, version, created)
      SELECT ?, ?, ?, 'booked', ?, ?, ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM sessions WHERE week = ? AND status = 'booked') < ?
      ON CONFLICT (order_id) DO UPDATE SET start = excluded.start, week = excluded.week, status = 'booked', name = excluded.name, email = excluded.email, business = excluded.business, task = excluded.task, zone = excluded.zone, version = excluded.version, event = NULL, link = NULL WHERE sessions.status = 'cancelled'`)
      .bind(order.id, start, week, name, email, business, task, zone, version, nowFor(env), week, PER_WEEK).run();
    if (!meta.changes) throw taken();
  } catch (error) { throw /UNIQUE/i.test(String(error)) ? taken() : error; }

  let link: string | null = null;
  try {
    const made = await addEvent(env, start, `AI session: ${name}`, `Business: ${business}\nTakes the most time: ${task}\nEmail: ${email}\nTheir time zone: ${zone}`);
    link = made.link;
    await db.prepare("UPDATE sessions SET event = ?, link = ? WHERE order_id = ?").bind(made.event, made.link, order.id).run();
  } catch (error) { // No calendar event means no video link, so give the time back instead of making a half booking.
    await db.prepare("UPDATE sessions SET status = 'cancelled' WHERE order_id = ?").bind(order.id).run();
    throw error;
  }
  const mailed = await tell(env, site, { order_id: order.id, start, week, status: "booked", name, email, business, task, zone, event: null, link, version }, "booked");
  return { start, link, mailed };
}

export async function move(env: Env, site: string, ask: Record<string, unknown>) {
  const { order, now } = await holder(env, ask.k), start = Number(ask.start);
  if (!now || order.status !== "paid") throw new Refusal("There is no booking to move.", 409, "none");
  if (!canChange(env, now)) throw new Refusal(`Sessions can be moved up to 24 hours before they start. Please email ${CONTACT_EMAIL}.`, 409, "late");
  if (start < nowFor(env) + NOTICE) throw new Refusal("Please pick a time at least 24 hours from now.", 409, "soon");
  if (!(await free(env, order.id)).includes(start)) throw taken();
  const db = await database(env), week = weekOf(start);
  try {
    const { meta } = await db.prepare(`UPDATE sessions SET start = ?, week = ?, version = version + 1 WHERE order_id = ? AND status = 'booked' AND start = ? AND (SELECT COUNT(*) FROM sessions WHERE week = ? AND status = 'booked' AND order_id <> ?) < ?`)
      .bind(start, week, order.id, now.start, week, order.id, PER_WEEK).run();
    if (!meta.changes) throw taken();
  } catch (error) { throw /UNIQUE/i.test(String(error)) ? taken() : error; }
  try { await moveEvent(env, now.event, start); }
  catch (error) { await db.prepare("UPDATE sessions SET start = ?, week = ? WHERE order_id = ?").bind(now.start, now.week, order.id).run(); throw error; }
  return { start, mailed: await tell(env, site, { ...now, start, week, version: now.version + 1 }, "moved") };
}

/** Gives the time back. The session stays paid, so they can pick another time or ask for the money back. */
export async function cancel(env: Env, site: string, ask: Record<string, unknown>) {
  const { now } = await holder(env, ask.k);
  if (!now) throw new Refusal("There is no booking to cancel.", 409, "none");
  if (!canChange(env, now)) throw new Refusal(`Sessions can be cancelled here up to 24 hours before they start. Please email ${CONTACT_EMAIL}.`, 409, "late");
  await release(env, now);
  return { cancelled: true, mailed: await tell(env, site, { ...now, version: now.version + 1 }, "cancelled") };
}
async function release(env: Env, row: Row) {
  await (await database(env)).prepare("UPDATE sessions SET status = 'cancelled', version = version + 1 WHERE order_id = ?").bind(row.order_id).run();
  await removeEvent(env, row.event).catch((error) => console.error("The calendar event is still there", error));
}

/** The full refund we promise when no open time works. A session that is booked has to be cancelled first. */
export async function refund(env: Env, site: string, ask: Record<string, unknown>) {
  const { order, now } = await holder(env, ask.k);
  if (now) throw new Refusal("Please cancel your time first.", 409, "booked");
  if (order.status === "refunded") return { refunded: true };
  await giveBack(env, order.id, order.payment);
  await send(env, { to: order.email, subject: "Your refund is on its way", once: `refund-${order.id}`, body: [`We refunded the full $${(order.amount / 100).toFixed(2)} for your ${SESSION.name}.`, "It goes back to the card or account you paid with. Banks usually take 5 to 10 days to show it."] });
  await send(env, { to: CONTACT_EMAIL, subject: "A session was refunded: no open time worked", once: `refund-owner-${order.id}`, body: [`${order.email} could not find a time, so the full amount was refunded.`] });
  return { refunded: true };
}
async function giveBack(env: Env, id: string, payment: string | null) {
  if (!payment) throw new Refusal(`We couldn’t make the refund here. Please email ${CONTACT_EMAIL} and we will do it for you.`, 500, "refund");
  await stripe(env, "refunds", { payment_intent: payment, reason: "requested_by_customer" }, `refund-${id}`);
  await (await database(env)).prepare("UPDATE orders SET status = 'refunded' WHERE id = ?").bind(id).run();
}
/** When the owner refunds a session in the Stripe dashboard, the time opens again and the customer hears about it. */
export async function cancelForRefund(env: Env, site: string, id: string) {
  const row = await (await database(env)).prepare("SELECT * FROM sessions WHERE order_id = ? AND status = 'booked'").bind(id).first<Row>();
  if (!row) return;
  await release(env, row);
  await tell(env, site, { ...row, version: row.version + 1 }, "called-off");
}
/** The privacy policy promises that booking details are gone within 12 months. */
export const forget = async (env: Env) => { await (await database(env)).prepare("UPDATE sessions SET name = '', email = '', business = '', task = '', link = NULL WHERE start < ? AND email <> ''").bind(nowFor(env) - 330 * 86400_000).run(); };

export async function ownerPage(env: Env, token: unknown) {
  const { order, now } = await holder(env, token, "o");
  return { state: order.status === "refunded" ? "refunded" : now ? "booked" : "none", start: now?.start ?? null, name: now?.name ?? null, business: now?.business ?? null, task: now?.task ?? null, amount: order.amount };
}
/** The owner can't make it: the money goes back first, then the time opens and the customer hears about it. */
export async function ownerCancel(env: Env, site: string, ask: Record<string, unknown>) {
  const { order, now } = await holder(env, ask.k, "o");
  if (!now || order.status !== "paid") throw new Refusal("This session is already cancelled.", 409, "none");
  await giveBack(env, order.id, order.payment);
  await release(env, now);
  return { cancelled: true, mailed: await tell(env, site, { ...now, version: now.version + 1 }, "called-off") };
}

const when = (start: number, zone: string) => new Intl.DateTimeFormat("en-US", { timeZone: zone, weekday: "long", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "long" }).format(start);

/** The calendar invite. The same UID and a higher SEQUENCE change the event that is already in their calendar. */
export function invite(row: Pick<Row, "order_id" | "start" | "name" | "email" | "link" | "version">, now: number, off = false) {
  const z = (t: number) => new Date(t).toISOString().replace(/[-:]|\.\d+/g, ""), esc = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Noors Lanterns//Shop//EN", `METHOD:${off ? "CANCEL" : "REQUEST"}`, "BEGIN:VEVENT", `UID:${row.order_id.slice(-24)}@noorslanterns.com`, `SEQUENCE:${row.version}`, `DTSTAMP:${z(now)}`, `DTSTART:${z(row.start)}`, `DTEND:${z(row.start + LENGTH)}`, `SUMMARY:${esc(SESSION.name)}`,
    `DESCRIPTION:${esc(row.link ? `Video link: ${row.link}` : PRACTICE_LINK)}`, ...(row.link ? [`LOCATION:${esc(row.link)}`] : []), `ORGANIZER;CN=Noor's Lanterns:mailto:${CONTACT_EMAIL}`, `ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${row.email}`, `STATUS:${off ? "CANCELLED" : "CONFIRMED"}`, "END:VEVENT", "END:VCALENDAR"];
  // A line in this format may be at most 75 bytes, and a longer one goes on after a space.
  return lines.map((l) => { const b = new TextEncoder().encode(l); if (b.length <= 74) return l; const out: string[] = []; let cur = ""; for (const ch of l) { if (new TextEncoder().encode(cur + ch).length > 72) { out.push(cur); cur = ""; } cur += ch; } out.push(cur); return out.join("\r\n "); }).join("\r\n") + "\r\n";
}
const base64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));

async function tell(env: Env, site: string, row: Row, what: "booked" | "moved" | "cancelled" | "called-off") {
  const secret = env.LINK_SECRET!, off = what === "cancelled" || what === "called-off";
  const page = `${site}/shop/session/?k=${await sign({ t: "s", o: row.order_id }, secret)}`, owner = `${site}/shop/owner/?k=${await sign({ t: "o", o: row.order_id }, secret)}`;
  const time = when(row.start, row.zone), video: Block = row.link ? { button: ["Join the video call", row.link] } : PRACTICE_LINK;
  const files = [{ filename: "session.ics", content: base64(invite(row, nowFor(env), off)), content_type: `text/calendar; charset=utf-8; method=${off ? "CANCEL" : "REQUEST"}` }];
  const change: Block[] = [`You can move or cancel it for free up to 24 hours before it starts.`, { links: [["Move or cancel my session", page]] }];
  const body: Record<typeof what, [string, Block[]]> = {
    booked: ["Your session is booked", [WORDS.booked, { heading: "When" }, time, { heading: "Where" }, video, "The calendar invite is attached. Afterward, you’ll get a one-page action plan by email.", ...change]],
    moved: ["Your session has a new time", [`Your session is now on ${time}.`, video, "The calendar invite is attached, and it replaces the old one.", ...change]],
    cancelled: ["Your session is cancelled", [`Your session on ${time} is cancelled, and that time is free again.`, "Your payment is still good for one session. Pick another time whenever you like. If no open time works for you, ask for a full refund on the same page.", { button: ["Pick another time", page] }]],
    "called-off": ["Your session is cancelled, and your money is on its way back", [`We’re sorry. We have to cancel your session on ${time}.`, "We refunded the full amount to the card or account you paid with. Banks usually take 5 to 10 days to show it.", "You’re welcome to book again at any time."]],
  };
  const [subject, text] = body[what], once = `${what}-${row.order_id}-${row.version}`;
  // The booking itself is already saved, so a problem with an email must not undo it. The page says so instead.
  const mailed = await send(env, { to: row.email, subject, body: text, files, once }).then(() => true, (error) => { console.error("The customer's email did not go out", error); return false; });
  const mine = when(row.start, ZONE);
  await send(env, { to: CONTACT_EMAIL, subject: `${{ booked: "New session", moved: "Session moved", cancelled: "Session cancelled by the customer", "called-off": "You cancelled a session" }[what]}: ${mine}`, files: off ? undefined : files, once: `owner-${once}`,
    body: [`${row.name} (${row.email})`, `When: ${mine}`, `Business: ${row.business}`, `Takes the most time: ${row.task}`, ...(off ? [] : [video, "Start the call from this same Google account, so the customer sees the Noor’s Lanterns name.", "Can’t make it? This page cancels the session and refunds it in full.", { links: [["Cancel and refund this session", owner]] } as Block])] }).catch((error) => console.error("The owner's email did not go out", error));
  return mailed;
}

// From a basket to a paid order, and from a paid order to private links.
import { PICK } from "../src/data/envelopes.ts";
import { SESSION } from "../src/data/market.ts";
import { PLAIN, WORDS } from "../src/data/market-words.ts";
import { allGentle, chosen, count, doubles, entry, envelope, envelopeLine, envelopePrice, goods, inside, isBundle, money, product, sellable, tooFew, total } from "../src/lib/market.ts";
import { hasCalendar } from "./calendar.ts";
import { database, isTest, nowFor, Refusal, type Env } from "./env.ts";
import { envelopeSets, fileName, folder, manifest, openItems, zip, type Manifest } from "./files.ts";
import { hasMail, send, type Block } from "./mail.ts";
import { open, sign } from "./sign.ts";
import { cancelForRefund, forget, sessionReady } from "./sessions.ts";
import { stripe, type Checkout } from "./stripe.ts";

export type Order = { id: string; email: string; entries: string; kind: "files" | "session"; amount: number; payment: string | null; status: "paid" | "refunded"; created: number; mailed: number | null };

const DAY = 86400_000;
/** How long a download link works. A fresh one is always free. */
export const LINK_DAYS = 3;
/** How long the thank-you page itself can hand out links. After that, they come by email only. */
const PAGE_DAYS = 1;
const MOST_MAILS = 5; // for one order, in a day

const secret = (env: Env) => { if (!env.LINK_SECRET || env.LINK_SECRET.length < 24) throw new Refusal(PLAIN.closed, 503, "closed"); return env.LINK_SECRET; };
/** A shop that can't deliver must not take money, so everything has to be connected first. */
const canSell = (env: Env) => !!(env.SHOP_DB && env.SHOP_FILES && env.STRIPE_KEY && env.STRIPE_WEBHOOK_SECRET && env.LINK_SECRET) && (isTest(env) || hasMail(env));

export async function status(env: Env) {
  if (!canSell(env)) return { ready: false, test: false, open: [], session: false };
  return { ready: true, test: isTest(env), open: openItems(await manifest(env)), session: SESSION.ready && (isTest(env) || hasCalendar(env)) };
}

const chunks = (s: string) => Object.fromEntries((s.match(/.{1,450}/gs) ?? []).map((part, i) => [`items${i}`, part]));
const listed = (metadata: Record<string, string>) => Object.keys(metadata).filter((k) => /^items\d+$/.test(k)).sort((a, b) => Number(a.slice(5)) - Number(b.slice(5))).map((k) => metadata[k]).join("").split(",").filter(Boolean);

/** Starts a payment page. The browser sends ids only. Every price comes from src/data/market.ts and envelopes.ts on this server. */
export async function checkout(env: Env, site: string, wanted: unknown) {
  if (!canSell(env)) throw new Refusal(PLAIN.closed, 503, "closed");
  if (!Array.isArray(wanted) || !wanted.length || wanted.length > 120 || !wanted.every((x) => typeof x === "string")) throw new Refusal("Your basket is empty.", 400, "empty");
  const ids = [...new Set(wanted as string[])];
  const forSession = ids.length === 1 && ids[0] === SESSION.id;
  let lines: { name: string; description: string; price: number; tax?: string }[];

  if (forSession) {
    if (!(await status(env)).session || !(await sessionReady(env))) throw new Refusal("There are no open times right now, so please check again soon. Nothing was charged.", 409, "full");
    lines = [{ name: SESSION.name, description: "One private 60-minute video call and a one-page action plan. For adults 18 and over.", price: SESSION.price }];
  } else {
    if (ids.includes(SESSION.id)) throw new Refusal("The session is booked on its own, not with other things.", 400, "alone");
    const ready = openItems(await manifest(env));
    for (const id of ids) if (!sellable(id, ready)) throw new Refusal(envelope(id) ? "The Eid envelopes aren’t for sale yet. Please take them out of your basket." : `${entry(id)?.name ?? "Something in your basket"} isn’t for sale yet. Please take it out of your basket.`, 409, "soon");
    const twice = doubles(ids);
    if (twice.length) throw new Refusal(`${(envelope(twice[0].id) ?? entry(twice[0].id))!.name} is already in ${entry(twice[0].within)!.name}. Please take one of them out, so you don’t pay twice.`, 409, "double");
    if (tooFew(ids)) throw new Refusal(`Please choose at least ${PICK.least} envelopes.`, 400, "few");
    const picks = chosen(ids);
    lines = goods(ids).map((id) => { const e = entry(id)!; return { name: e.name, description: isBundle(e) ? `Pack of ${e.items.length}: ${e.items.length > 6 ? "all 25 books" : e.items.map((i) => product(i)!.name).join(", ")}` : e.includes, price: e.price, tax: product(inside(id)[0])!.tax }; });
    if (picks.length) lines.push({ name: envelopeLine(picks.length), description: picks.length > 8 ? "Envelopes to print at home, on US Letter or A4, in color or with less ink" : picks.map((id) => envelope(id)!.name).join(", "), price: envelopePrice(picks.length), tax: PICK.tax });
  }

  // This Stripe account has Managed Payments on by default, so every payment says plainly whether it wants it.
  const managed = env.SHOP_TAX === "managed" && !forSession && lines.every((l) => l.tax);
  const about = { shop: "noorslanterns", kind: forSession ? "session" : "files", ...chunks(ids.join(",")) };
  const page = await stripe<Checkout>(env, "checkout/sessions", {
    mode: "payment",
    line_items: lines.map((l) => ({ quantity: 1, price_data: { currency: "usd", unit_amount: l.price, product_data: { name: l.name, description: l.description, tax_code: l.tax } } })),
    managed_payments: { enabled: managed },
    // The same ways to pay as before: cards (with Apple Pay and Google Pay), Link and Cash App. No pay-later loans, and nothing that confirms days afterward.
    // Managed Payments picks its own ways to pay, and does not take our note about cards.
    ...(!managed && { allowed_payment_method_types: ["card", "link", "cashapp"], custom_text: { submit: { message: "If a card doesn’t go through, you are not charged. You can try again or use another card." } } }),
    metadata: about,
    payment_intent_data: { description: forSession ? SESSION.name : `Noor's Lanterns Shop, ${count(ids)} ${count(ids) === 1 ? "item" : "items"}`, metadata: about },
    success_url: `${site}/shop/${forSession ? "session" : "thank-you"}/?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: forSession ? `${site}/shop/?left=1#grownups` : `${site}/shop/basket/?left=1`,
    expires_at: Math.floor(Date.now() / 1000) + 2 * 3600,
    integration_identifier: "noors_shop_qkzmtwhb",
    ...(env.SHOP_TAX === "stripe-tax" && { automatic_tax: { enabled: true } }),
  });
  if (!page.url) throw new Refusal(PLAIN.trouble, 502, "stripe");
  return { url: page.url, id: page.id };
}

/** After somebody leaves the payment page: was it a declined card? */
export async function left(env: Env, id: unknown) {
  if (typeof id !== "string" || !/^cs_[A-Za-z0-9_]{10,}$/.test(id)) return { declined: false };
  const page = await stripe<Checkout>(env, `checkout/sessions/${id}?expand[]=payment_intent`);
  const payment = typeof page.payment_intent === "object" ? page.payment_intent : null;
  return { declined: page.payment_status === "unpaid" && !!payment?.last_payment_error };
}

/** What Stripe tells us. Files and booking times open here, and nowhere else. */
export async function heard(env: Env, site: string, event: { type: string; data: { object: Record<string, unknown> } }) {
  const db = await database(env);
  await forget(env);
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const page = event.data.object as unknown as Checkout;
    // The monthly Subscribe link uses the same Stripe account. Its payments are not ours to handle.
    if (page.metadata?.shop !== "noorslanterns" || page.payment_status !== "paid") return;
    const email = page.customer_details?.email?.trim().toLowerCase();
    if (!email) throw new Error(`${page.id} has no email`);
    const payment = typeof page.payment_intent === "string" ? page.payment_intent : page.payment_intent?.id ?? null;
    // Stripe can send the same news twice. The first one makes the order, and the rest change nothing.
    await db.prepare("INSERT OR IGNORE INTO orders (id, email, entries, kind, amount, payment, status, created) VALUES (?, ?, ?, ?, ?, ?, 'paid', ?)")
      .bind(page.id, email, listed(page.metadata).join(","), page.metadata.kind === "session" ? "session" : "files", page.amount_total, payment, nowFor(env)).run();
    const claim = await db.prepare("UPDATE orders SET mailed = ? WHERE id = ? AND mailed IS NULL").bind(nowFor(env), page.id).run();
    if (claim.meta.changes) {
      try { await mailOrder(env, site, (await orderOf(env, page.id))!, true); }
      catch (error) { await db.prepare("UPDATE orders SET mailed = NULL WHERE id = ?").bind(page.id).run(); throw error; } // Stripe tries again later.
    }
  } else if (event.type === "checkout.session.async_payment_failed") {
    const page = event.data.object as unknown as Checkout;
    if (page.metadata?.shop === "noorslanterns" && page.customer_details?.email) await send(env, { to: page.customer_details.email, subject: "Your payment didn’t go through", body: [PLAIN.declined, { button: ["Go back to the Shop", `${site}/shop/`] }], once: `failed-${page.id}` });
  } else if (event.type === "charge.refunded") {
    const charge = event.data.object as { payment_intent: string | null; refunded: boolean };
    if (!charge.refunded || !charge.payment_intent) return; // Part of the money back leaves the files open.
    const order = await db.prepare("SELECT * FROM orders WHERE payment = ?").bind(charge.payment_intent).first<Order>();
    if (!order || order.status === "refunded") return;
    await db.prepare("UPDATE orders SET status = 'refunded' WHERE id = ?").bind(order.id).run();
    if (order.kind === "session") await cancelForRefund(env, site, order.id);
  }
}

export const orderOf = async (env: Env, id: string) => (await database(env)).prepare("SELECT * FROM orders WHERE id = ?").bind(id).first<Order>();
export const itemsOf = (order: Order) => [...new Set(order.entries.split(",").flatMap(inside))];

/** Every file in an order, with a private link for each and one for everything together. */
export async function linksFor(env: Env, site: string, order: Order) {
  const all = await manifest(env), e = nowFor(env) + LINK_DAYS * DAY;
  const link = async (f: string) => `${site}/api/shop/file?t=${await sign({ t: "d", o: order.id, f, e }, secret(env))}`;
  const items = [], mine = itemsOf(order), sets = envelopeSets(all, mine);
  for (const id of goods(mine)) items.push({ id, name: product(id)?.name ?? id, files: await Promise.all((all[id] ?? []).map(async (f, i) => ({ name: f.name, url: await link(`${id}/${i}`) }))) });
  if (sets.length) items.push({ id: "envelopes", name: envelopeLine(chosen(mine).length), files: await Promise.all(sets.map(async (s, i) => ({ name: s.name, url: await link(`envelopes/${i}`) }))) });
  return { items, everything: await link("all"), until: e };
}

/** Counts emails for an order, so nobody can use the resend button to flood somebody's inbox. */
export async function mayMail(env: Env, id: string) {
  const db = await database(env), now = nowFor(env);
  const { results } = await db.prepare("SELECT at FROM sent WHERE order_id = ? AND at > ?").bind(id, now - DAY).all<{ at: number }>();
  if (results.length >= MOST_MAILS) return false;
  await db.prepare("INSERT INTO sent (order_id, at) VALUES (?, ?)").bind(id, now).run();
  return true;
}

export async function mailOrder(env: Env, site: string, order: Order, first = false) {
  const once = first ? `order-${order.id}` : undefined;
  if (order.kind === "session") {
    const page = `${site}/shop/session/?k=${await sign({ t: "s", o: order.id }, secret(env))}`;
    return send(env, { to: order.email, subject: first ? "Pick a time for your 1-on-1 AI Automation Session" : "Your session page", once, body: [
      first ? `Thank you. We received your payment of ${money(order.amount)}.` : "Here is the page for your session, as you asked.",
      "Use this private page to pick a time, move it or cancel it. Please keep this email.", { button: ["Open my session page", page] },
      "You can move your session for free up to 24 hours before it starts. If no open time works for you, you can ask for a full refund on the same page."] });
  }
  const { items, everything } = await linksFor(env, site, order);
  const gentle = allGentle(order.entries.split(","));
  const body: Block[] = [first ? `Thank you. We received your payment of ${money(order.amount)}.` : "Here are fresh links to your files, as you asked.", ...(first ? [gentle ? PLAIN.thanks : WORDS.thanks] : []),
    { button: ["Download everything (ZIP)", everything] },
    ...items.flatMap((i): Block[] => [{ heading: i.name }, { links: i.files.map((f) => [f.name, f.url] as [string, string]) }]),
    `These links are private and work for ${LINK_DAYS} days. After that, tap any old link, or visit ${site}/shop/my-links/ for fresh ones. They are always free.`,
    `Print as many as your family or your one classroom needs. The license is at ${site}/shop/license/ and refunds are explained at ${site}/shop/refunds/.`];
  return send(env, { to: order.email, subject: first ? "Your files from Noor’s Lanterns" : "Fresh links to your files", body, once });
}

/** The thank-you page asks for this until Stripe's news has arrived. */
export async function orderPage(env: Env, site: string, id: string) {
  if (!/^cs_[A-Za-z0-9_]{10,}$/.test(id)) throw new Refusal("We can’t find that order.", 404, "missing");
  const order = await orderOf(env, id);
  if (!order) return { state: "waiting" as const };
  if (order.status === "refunded") return { state: "refunded" as const };
  if (order.kind === "session") return { state: "session" as const, k: await sign({ t: "s", o: order.id }, secret(env)) };
  const entries = order.entries.split(",");
  if (nowFor(env) > order.created + PAGE_DAYS * DAY) return { state: "later" as const };
  return { state: "paid" as const, entries, gentle: allGentle(entries), email: order.email, ...(await linksFor(env, site, order)) };
}

/** Sends one file, or everything as a ZIP. No signature, no paid order or an old date means no file. */
export async function file(env: Env, site: string, token: string) {
  const go = (where: string) => new Response(null, { status: 302, headers: { Location: `${site}${where}`, "Cache-Control": "no-store" } });
  const ticket = await open(token, secret(env));
  if (!ticket || ticket.t !== "d" || !ticket.f || !ticket.e) return go("/shop/link-asleep/?why=wrong");
  const order = await orderOf(env, ticket.o);
  if (!order || order.status !== "paid") return go("/shop/link-asleep/?why=wrong");
  if (nowFor(env) > ticket.e) return go(`/shop/link-asleep/#${token}`); // After the #, so the old link never reaches a log.
  const all: Manifest = await manifest(env), mine = itemsOf(order);
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" };
  const sets = envelopeSets(all, mine);
  const zipped = (name: string, list: Parameters<typeof zip>[1]) => { const { readable, size } = zip(env.SHOP_FILES!, list); return new Response(readable, { headers: { ...headers, "Content-Type": "application/zip", "Content-Length": String(size), "Content-Disposition": `attachment; filename="${name}.zip"` } }); };
  if (ticket.f === "all") return zipped("Noors-Lanterns", [
    ...goods(mine).flatMap((id) => (all[id] ?? []).map((f) => ({ ...f, path: `${folder(id)}/${fileName(f)}` }))),
    ...sets.flatMap((s) => s.files.map((f) => ({ ...f, path: `Eid Envelopes/${s.label}/${f.path}` }))),
  ]);
  const [id, index] = ticket.f.split("/"), set = id === "envelopes" ? sets[Number(index)] : undefined;
  if (set) return zipped(`Eid Envelopes - ${set.label}`, set.files);
  const one = mine.includes(id) ? all[id]?.[Number(index)] : undefined;
  const body = one && (await env.SHOP_FILES!.get(one.key, { type: "stream" }));
  if (!one || !body) return go("/shop/link-asleep/?why=wrong");
  return new Response(body, { headers: { ...headers, "Content-Type": one.type, "Content-Length": String(one.size), "Content-Disposition": `attachment; filename="${folder(id)} - ${fileName(one)}"` } });
}

/** Fresh links, always to the email that paid. The answer is the same whether or not we know the address. */
export async function resend(env: Env, site: string, ask: { token?: unknown; email?: unknown }) {
  const db = await database(env);
  let orders: Order[] = [];
  if (typeof ask.token === "string") {
    const ticket = await open(ask.token, secret(env)), order = ticket && (await orderOf(env, ticket.o));
    if (order) orders = [order];
  } else if (typeof ask.email === "string" && /^\S+@\S+\.\S+$/.test(ask.email.trim())) {
    orders = (await db.prepare("SELECT * FROM orders WHERE email = ? AND status = 'paid' ORDER BY created DESC LIMIT 5").bind(ask.email.trim().toLowerCase()).all<Order>()).results;
  } else throw new Refusal("Check this email address and try again.", 400, "email");
  for (const order of orders) if (order.status === "paid" && (await mayMail(env, order.id))) await mailOrder(env, site, order);
  return { sent: true };
}

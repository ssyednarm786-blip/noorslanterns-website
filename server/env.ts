// What the server needs. All of it is set in the Cloudflare dashboard (docs/shop.md), never in this project: it is public.
export type Statement = { bind(...values: unknown[]): Statement; first<T>(): Promise<T | null>; all<T>(): Promise<{ results: T[] }>; run(): Promise<{ meta: { changes: number } }> };
export type Db = { prepare(sql: string): Statement; batch(list: Statement[]): Promise<unknown> };
export type Files = { get(key: string, how: { type: "stream" }): Promise<ReadableStream<Uint8Array> | null>; get(key: string, how: { type: "json" }): Promise<unknown> };

export type Env = {
  SHOP_DB?: Db;
  /** Private storage. Nothing in it has a web address. */
  SHOP_FILES?: Files;
  STRIPE_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  /** Any long random text. It signs the download and booking links. Changing it ends every link already sent. */
  LINK_SECRET?: string;
  RESEND_KEY?: string;
  /** Such as: Noor's Lanterns <shop@noorslanterns.com> */
  MAIL_FROM?: string;
  /** The owner's calendar (docs/calendar-script.gs). Without it, sessions can be booked in practice mode only. */
  CALENDAR_URL?: string;
  CALENDAR_KEY?: string;
  /**
   * Sales tax. Empty: none is added.
   * "managed": Stripe's Managed Payments sells the downloads and classes for you and takes care of their sales tax.
   * "stripe-tax": you stay the seller, and Stripe Tax adds tax in the places where you registered.
   * Managed Payments does not allow consulting, so the session never uses it.
   */
  SHOP_TAX?: string;
  /** Only for automatic tests, and ignored with a live key. */
  TEST_STRIPE_API?: string;
  TEST_MAIL_API?: string;
  TEST_NOW?: string;
};

export const isTest = (env: Env) => /^(sk|rk)_test_/.test(env.STRIPE_KEY ?? "");
export const nowFor = (env: Env) => (isTest(env) && env.TEST_NOW ? Number(env.TEST_NOW) : Date.now());

/** An answer the visitor can be shown as it is. */
export class Refusal extends Error {
  status: number; code: string;
  constructor(message: string, status = 400, code = "no") { super(message); this.status = status; this.code = code; }
}

const TABLES = [
  `CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, email TEXT NOT NULL, entries TEXT NOT NULL, kind TEXT NOT NULL, amount INTEGER NOT NULL, payment TEXT, status TEXT NOT NULL, created INTEGER NOT NULL, mailed INTEGER)`,
  `CREATE INDEX IF NOT EXISTS orders_email ON orders (email)`,
  `CREATE TABLE IF NOT EXISTS sessions (order_id TEXT PRIMARY KEY, start INTEGER NOT NULL, week TEXT NOT NULL, status TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, business TEXT NOT NULL, task TEXT NOT NULL, zone TEXT NOT NULL, event TEXT, link TEXT, version INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL)`,
  // The database itself refuses to give one time to two people.
  `CREATE UNIQUE INDEX IF NOT EXISTS sessions_time ON sessions (start) WHERE status = 'booked'`,
  `CREATE TABLE IF NOT EXISTS sent (order_id TEXT NOT NULL, at INTEGER NOT NULL)`,
  // Practice mode without an email service keeps the emails here, so they can be read in the Cloudflare dashboard.
  `CREATE TABLE IF NOT EXISTS practice_mail (at INTEGER NOT NULL, recipient TEXT NOT NULL, subject TEXT NOT NULL, body TEXT NOT NULL)`,
];
const prepared = new WeakSet<Db>();
export async function database(env: Env): Promise<Db> {
  if (!env.SHOP_DB) throw new Refusal("The Shop isn’t open yet.", 503, "closed");
  if (!prepared.has(env.SHOP_DB)) { await env.SHOP_DB.batch(TABLES.map((sql) => env.SHOP_DB!.prepare(sql))); prepared.add(env.SHOP_DB); }
  return env.SHOP_DB;
}

import { isTest, Refusal, type Env } from "./env.ts";

/** Turns { a: { b: [1] } } into a[b][0]=1, the way Stripe reads a request. */
function form(value: unknown, name = "", out = new URLSearchParams()) {
  if (value === undefined || value === null) return out;
  if (typeof value === "object") for (const [k, v] of Object.entries(value)) form(v, name ? `${name}[${k}]` : k, out);
  else out.append(name, String(value));
  return out;
}

export async function stripe<T>(env: Env, path: string, body?: object, once?: string): Promise<T> {
  if (!env.STRIPE_KEY) throw new Refusal("The Shop isn’t open yet.", 503, "closed");
  const base = (isTest(env) && env.TEST_STRIPE_API) || "https://api.stripe.com";
  const response = await fetch(`${base}/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${env.STRIPE_KEY}`, "Stripe-Version": "2026-12-16.endive", ...(body && { "Content-Type": "application/x-www-form-urlencoded" }), ...(once && { "Idempotency-Key": once }) },
    body: body && form(body).toString(),
  });
  const answer = (await response.json()) as T & { error?: { message?: string; code?: string } };
  if (!response.ok) {
    console.error("Stripe said no", response.status, answer.error?.code, answer.error?.message);
    throw new Refusal("That didn’t go through, and nothing was charged. Please try again in a minute.", 502, "stripe");
  }
  return answer;
}

export type Checkout = {
  id: string; url: string | null; livemode: boolean; payment_status: "paid" | "unpaid" | "no_payment_required"; amount_total: number;
  metadata: Record<string, string>; customer_details: { email: string | null } | null;
  payment_intent: string | null | { id: string; last_payment_error?: { code?: string } | null };
};

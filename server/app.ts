// The Shop's server. Cloudflare runs it for every address that starts with /api/shop/ (functions/api/shop).
// GitHub Pages can't run it. There, the Shop only says that it isn't open yet.
import { Refusal, type Env } from "./env.ts";
import { checkout, file, heard, left, orderPage, resend, status } from "./orders.ts";
import { book, cancel, move, ownerCancel, ownerPage, refund, sessionPage, sessionReady } from "./sessions.ts";
import { fromStripe } from "./sign.ts";

const json = (body: unknown, code = 200) => Response.json(body, { status: code, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" } });

export async function handle(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url), site = url.origin, what = url.pathname.replace(/^\/api\/shop\/?|\/$/g, "");
  try {
    if (request.method === "GET") {
      if (what === "status") return json(await status(env));
      if (what === "next") return json({ next: await sessionReady(env) });
      if (what === "order") return json(await orderPage(env, site, url.searchParams.get("session_id") ?? ""));
      if (what === "file") return await file(env, site, url.searchParams.get("t") ?? "");
      return json({ message: "There is nothing here." }, 404);
    }
    if (request.method !== "POST") return json({ message: "There is nothing here." }, 405);

    if (what === "webhook") {
      const payload = await request.text();
      if (!env.STRIPE_WEBHOOK_SECRET || !(await fromStripe(payload, request.headers.get("Stripe-Signature") ?? "", env.STRIPE_WEBHOOK_SECRET, Date.now()))) return json({ message: "That did not come from Stripe." }, 400);
      await heard(env, site, JSON.parse(payload));
      return json({ received: true });
    }

    // Everything else must come from our own pages.
    if (request.headers.get("Origin") !== site || !request.headers.get("Content-Type")?.startsWith("application/json")) return json({ message: "Please use the Shop’s own pages." }, 403);
    const ask = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    switch (what) {
      case "checkout": return json(await checkout(env, site, ask.items));
      case "left": return json(await left(env, ask.id));
      case "resend": return json(await resend(env, site, ask));
      case "session": return json(await sessionPage(env, ask.k));
      case "book": return json(await book(env, site, ask));
      case "move": return json(await move(env, site, ask));
      case "cancel": return json(await cancel(env, site, ask));
      case "refund": return json(await refund(env, site, ask));
      case "owner": return json(await ownerPage(env, ask.k));
      case "owner-cancel": return json(await ownerCancel(env, site, ask));
    }
    return json({ message: "There is nothing here." }, 404);
  } catch (error) {
    if (error instanceof Refusal) return json({ message: error.message, code: error.code }, error.status);
    console.error(what, error);
    return json({ message: "Something went wrong on our side. Please try again in a minute.", code: "broken" }, 500);
  }
}

// The password door in front of the QA website. One shared password, and no usernames.
// Cloudflare runs it before every page, picture and game file (functions/_middleware.ts).
// It is only for the QA site. noorslanterns.com has no QA_PASSWORD, so there the door does nothing.
export type DoorEnv = { QA_PASSWORD?: string };

const COOKIE = "__Host-qa-door", DAYS = 30, SHORTEST = 10;
const text = new TextEncoder();

async function seal(password: string, words: string) {
  const key = await crypto.subtle.importKey("raw", text.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, text.encode(words))), (b) => b.toString(16).padStart(2, "0")).join("");
}
/** Always looks at every letter, so the time it takes says nothing about how close a guess was. */
function same(a: string, b: string) {
  let difference = a.length ^ b.length;
  for (let i = 0; i < b.length; i++) difference |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return difference === 0;
}
const pass = async (password: string, until: number) => `${until}.${await seal(password, `qa-door:${until}`)}`;

async function hasPass(request: Request, password: string, now: number) {
  const value = (request.headers.get("Cookie") ?? "").split(/;\s*/).find((c) => c.startsWith(COOKIE + "="))?.slice(COOKIE.length + 1) ?? "";
  const until = Number(value.split(".")[0]);
  return until > now && same(value, await pass(password, until));
}

/** The page somebody wanted. Only ever a page on this site. */
export function wanted(next: string, site: string) {
  try {
    const url = new URL(next, site);
    if (url.origin === site) return site + url.pathname + url.search;
  } catch { /* Not an address. */ }
  return site + "/";
}

const safe = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
function page(code: number, inside: string) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Noor’s Lanterns QA</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px 16px;background:#0a1c33;color:#f4efe0;font:18px/1.5 system-ui,sans-serif}
main{width:100%;max-width:420px}
h1{margin:0 0 8px;font-size:30px;line-height:1.2;color:#ffcf5c}
p{margin:0 0 16px}
label{display:block;margin:24px 0 6px;font-weight:700}
input,button{width:100%;min-height:52px;border-radius:6px;font:inherit}
input{padding:0 14px;border:2px solid #8fa3bd;background:#fff;color:#0a1c33}
button{margin-top:14px;border:0;background:#ffcf5c;color:#0a1c33;font-weight:700;cursor:pointer}
button:hover{background:#ffdc8a}
a{color:#ffcf5c}
:focus-visible{outline:3px solid #fff;outline-offset:3px}
.wrong{margin:14px 0 0;padding:10px 14px;border-left:4px solid #ff9d7a;background:#16304f}
.small{margin:24px 0 0;font-size:16px;color:#c9d3e0}
</style>
</head>
<body><main>
<h1>Noor’s Lanterns QA</h1>
${inside}
<p class="small">Looking for the games? They are at <a href="https://noorslanterns.com/">noorslanterns.com</a>.</p>
</main></body>
</html>`;
  return new Response(html, { status: code, headers: {
    "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "same-origin",
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  } });
}
const ask = (next: string, wrong = false) => page(401, `<p>New things are tried here before they meet the public. If a lantern is upside down, that’s why we invited you.</p>
<form method="post" action="/qa-door">
<input type="hidden" name="next" value="${safe(next)}">
<label for="password">Password</label>
<input id="password" name="password" type="password" autocomplete="current-password" required autofocus${wrong ? ' aria-invalid="true" aria-describedby="wrong"' : ""}>
${wrong ? '<p id="wrong" class="wrong" role="alert">That password didn’t work. Check for capital letters and spaces, then try again.</p>' : ""}
<button>Open the door</button>
</form>
<p class="small">One cookie remembers you in this browser for ${DAYS} days.</p>`);

/** Lets a request through to the website, or answers it with the door. */
export async function door(request: Request, env: DoorEnv, through: () => Promise<Response>, now = Date.now(), wait = 1000): Promise<Response> {
  // Spaces and line breaks around the password are ignored: the box in Cloudflare adds a line when somebody presses Enter.
  const url = new URL(request.url), password = (env.QA_PASSWORD ?? "").trim();
  // A QA address stays closed until it has a password, so forgetting this step can't leave it open.
  if (!password && !url.hostname.includes("kanzquestqa")) return through();
  // Stripe can't type a password. The Shop checks Stripe's own signature on this one address.
  if (request.method === "POST" && url.pathname === "/api/shop/webhook") return through();
  if (password.length < SHORTEST) return page(503, `<p>This site isn’t open yet. It needs a password of at least ${SHORTEST} letters.</p><p>In Cloudflare, add a secret named <strong>QA_PASSWORD</strong> to this project, then retry the deployment.</p>`);

  if (request.method === "POST" && url.pathname === "/qa-door") {
    const form = await request.formData().catch(() => null), next = wanted(String(form?.get("next") ?? "/"), url.origin);
    if (!same(await seal(password, "try:" + String(form?.get("password") ?? "").trim()), await seal(password, "try:" + password))) {
      await new Promise((done) => setTimeout(done, wait)); // Makes guessing slow.
      return ask(next.slice(url.origin.length), true);
    }
    return new Response(null, { status: 303, headers: { Location: next, "Cache-Control": "no-store", "Set-Cookie": `${COOKIE}=${await pass(password, now + DAYS * 864e5)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax` } });
  }
  if (await hasPass(request, password, now)) {
    if (url.pathname === "/qa-door") return new Response(null, { status: 303, headers: { Location: url.origin + "/" } });
    const answer = await through(), open = new Response(answer.body, answer);
    open.headers.set("X-Robots-Tag", "noindex, nofollow");
    return open;
  }
  if (url.pathname.startsWith("/api/")) return Response.json({ message: "Please open the QA site and type the password first.", code: "door" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  if (request.headers.get("Accept")?.includes("text/html")) return ask(url.pathname === "/qa-door" ? "/" : url.pathname + url.search);
  return new Response("This file is behind the QA password.", { status: 401, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

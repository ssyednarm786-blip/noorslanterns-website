// Everything under the game: the four workbenches and the front desk that takes bookings.
import { BENCHES } from "./words.js";

const $ = (s) => document.querySelector(s);

const benches = [...document.querySelectorAll(".bench")], words = $("#bench").querySelectorAll("h3, p");
benches.forEach((b, i) => { b.onclick = () => { benches.forEach((x) => x.setAttribute("aria-pressed", x === b)); words.forEach((w, k) => { w.textContent = BENCHES[i][k]; }); }; });

// The front desk. The Shop's server (server/app.ts) takes the payment and then shows the open times.
// Where that server isn't running or sessions aren't open, visitors suggest a time or send an email.
async function ask(what, body) {
  const answer = await fetch("/api/shop/" + what, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" });
  const said = await answer.json();
  if (!answer.ok) throw new Error(said.message);
  return said;
}
const say = (text) => { $("#deskSay").textContent = text; $("#deskSay").hidden = !text; };
async function openDesk() {
  try {
    const status = await ask("status");
    if (!status.session) return;
    const { next } = await ask("next");
    if (next === null) return say("Every time is taken for the next few weeks. You are welcome to suggest one below.");
    $("#byHand").hidden = true;
    $("#pay").hidden = false;
    say(`First open time for you: ${new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(next)}. You pick your time right after you pay.${status.test ? " This is a practice page, so no real money moves." : ""}`);
  } catch { /* No desk on this host. The two ways to write are already on the page. */ }
}
$("#pay").onclick = async (e) => {
  const button = e.currentTarget, label = button.textContent;
  button.disabled = true; button.textContent = "Opening the payment page";
  try {
    const { url, id } = await ask("checkout", { items: ["session"] });
    try { sessionStorage.setItem("noors-lanterns-checkout", id); } catch { /* Then the Shop only says that nothing was charged. */ }
    location.assign(url);
  } catch (error) { say(error.message || "Something went wrong. Please try again in a minute, or email me."); $("#byHand").hidden = false; button.disabled = false; button.textContent = label; }
};
openDesk();

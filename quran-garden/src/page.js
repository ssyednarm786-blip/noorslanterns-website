// The Quran page, and the page for the duas: a quiet sheet of parchment. The garden stops and dims behind it, and nothing
// moves over the words. Quran words are shown in the Amiri Quran font, and duas in the ordinary Amiri font.
//
//   step 0  Meet it           one line at a time, with its meaning
//   step 1  Put it together   the words in order, from right to left
//   step 2  Say it            the whole surah or dua, out loud
//
// The page never reads the Quran or a dua aloud with a computer voice. When there is a licensed reciter, add the recordings
// in RECITER.
import { BISMILLAH } from "./learn.js";
import { SAY } from "./words.js";

/** A licensed reciter goes here later: { name: "…", file: (surahNumber, ayahNumber) => "audio/…" }. Then a Listen button appears. */
export const RECITER = null;

/** Words, shared out into at most `most` pieces that stay in order. Text is only ever split at a space. */
export function pieces(words, most) { const n = Math.min(most, words.length), out = []; for (let i = 0; i < n; i++) out.push(words.slice(Math.round((i * words.length) / n), Math.round(((i + 1) * words.length) / n)).join(" ")); return out; }
export const MOST = { seed: 3, sprout: 5, tree: 12 };
/** The same mix every time for the same ayah, and never already in order. */
export function mixUp(list, seed) { const n = list.length, order = [...list.keys()]; let s = seed * 7919 + 13; for (let i = n - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const k = s % (i + 1); [order[i], order[k]] = [order[k], order[i]]; } if (n > 1 && order.every((k, i) => list[k] === list[i])) order.push(order.shift()); return order; }

export function makePage(g) {
  const { $, el, S, sound } = g, box = $("#page"), body = $("#pBody"), foot = $("#pFoot"); let now = null;
  const arabic = (text, cls = "") => { const p = el("p", { className: "arabic " + cls, lang: "ar", dir: "rtl" }); text.split(" ").forEach((w, i) => p.append(...(i ? [" "] : []), el("span", { textContent: w }))); return p; };
  const letters = (t) => S.set.letters && el("p", { className: "sounds", lang: "ar-Latn", textContent: t }), means = (t) => el("p", { className: "means", textContent: t });
  const lamps = (n, i) => el("div", { className: "lamps", role: "img", "aria-label": `${Math.min(n, i + 1)} of ${n}` }, ...Array.from({ length: n }, (_, k) => el("i", { className: k < i ? "on" : k === i ? "now" : "" })));
  const btn = (text, act, cls = "big") => el("button", { className: cls, textContent: text, onclick: () => { sound.wake(); sound.tap(); act(); } });
  const listen = (item, i) => { if (!RECITER || item.kind !== "surah" || i < 0) return null; return btn(SAY.listen, () => { const a = new Audio(RECITER.file(item.number, i + 1)); a.play(); }, "plain"); };
  /** What is read, in order. Every surah except Al-Fatihah begins with Bismillah, which is not one of its ayahs. */
  const list = (item) => (item.kind === "surah" && item.number !== 1 ? [{ ...BISMILLAH, before: true }, ...item.lines] : item.lines);
  const who = (a) => a.who && el("p", { className: "who", textContent: a.who });
  /** Where a dua comes from: the book and the number of the hadith. */
  const from = (item) => item.from && el("p", { className: "from" }, SAY.from, " ", ...item.from.flatMap(([name, href], i) => [i ? ", " : "", el("a", { href, target: "_blank", rel: "noopener", textContent: name })]));
  const fill = (kids, buttons) => { body.replaceChildren(...kids.filter(Boolean)); foot.replaceChildren(...buttons.filter(Boolean)); body.scrollTop = 0; };
  const keepPlace = (i) => { now.i = i; now.save?.(i); };

  function open(item, step, { i = 0, save, done, again } = {}) {
    now = { item, step, i, save, done, again }; $("#pName").textContent = item.name; $("#pStep").textContent = again ? item.title : `${item.title} · ${SAY.steps[step]}`; box.hidden = false; box.dataset.step = step; box.dataset.kind = item.kind; [meet, build, say][step](); (foot.querySelector("button:last-child") || body.querySelector(".piece"))?.focus({ preventScroll: true });
  }
  function shut() { box.hidden = true; now = null; }

  // ---- 1. Meet it ----
  function meet() {
    const { item } = now, all = list(item), i = Math.min(now.i, all.length - 1), a = all[i], last = i === all.length - 1;
    fill([i === 0 && el("p", { className: "about", textContent: item.about }), a.before && el("p", { className: "small", textContent: SAY.bismillah }), who(a), arabic(a.text, a.text.length > 90 ? "long" : ""), letters(a.sounds), means(a.means), listen(item, item.lines.indexOf(a)), all.length > 1 && lamps(all.length, i), from(item)],
      [i > 0 && btn(SAY.before, () => { keepPlace(i - 1); meet(); foot.firstChild.focus(); }), btn(last ? (now.again ? SAY.close : SAY.toWater) : SAY.next, () => { if (last) return finish(); keepPlace(i + 1); meet(); foot.lastChild.focus(); }, "big gold")]);
  }

  // ---- 2. Put it together ----
  function build() {
    const { item } = now, most = MOST[S.set.help], n = item.lines.length, order = S.set.help === "tree" && n > 1, i = now.i; if (i >= n) return order && i === n ? line() : finish();
    const a = item.lines[i], more = n > 1, parts = pieces(a.words, most), sounds = pieces(a.sounds.split(" "), most), start = S.set.help === "sprout" && parts.length > 3 ? 1 : 0;
    fill([el("p", { className: "small", textContent: SAY.build }), who(a), means(a.means), game(parts, sounds, { start, ghost: S.set.help === "seed", seed: i + item.seed }, () => { fill([who(a), means(a.means), arabic(a.text, a.text.length > 90 ? "long" : ""), letters(a.sounds), listen(item, i), more && lamps(n + (order ? 1 : 0), i + 1)], [btn(i === n - 1 && !order ? SAY.toWater : SAY.next, () => { keepPlace(i + 1); build(); }, "big gold")]); foot.lastChild.focus(); }), more && lamps(n + (order ? 1 : 0), i)], []);
  }
  function line() { const { item } = now, texts = item.lines.map((a) => a.text); fill([el("p", { className: "small", textContent: SAY.order[item.kind] }), game(texts, item.lines.map((a) => a.sounds), { rows: true, seed: item.seed + 40 }, () => { fill([whole(item), lamps(item.lines.length + 1, item.lines.length + 1)], [btn(SAY.toWater, finish, "big gold")]); foot.lastChild.focus(); }), lamps(item.lines.length + 1, item.lines.length)], []); }

  /** Empty places, and pieces to put in them. A piece in the wrong place simply goes back to where it was. */
  function game(parts, sounds, { start = 0, ghost, rows, seed }, done) {
    const holes = parts.map((t, k) => el("span", { className: "hole", "data-k": k }, ghost && el("b", { className: "faint", "aria-hidden": "true", textContent: t }))), row = el("div", { className: "holes" + (rows ? " rows" : ""), dir: "rtl", lang: "ar" }, ...holes), tray = el("div", { className: "tray" + (rows ? " rows" : ""), dir: "rtl" }), full = parts.map(() => false);
    const put = (k, b) => { full[k] = true; holes[k].replaceChildren(el("b", { textContent: parts[k] })); holes[k].classList.add("full"); if (rows) holes.forEach((x, j) => (x.hidden = j > full.indexOf(false) && !full[j])); b?.remove(); sound.place(k); if (full.every(Boolean)) setTimeout(done, g.robot ? 0 : 420); };
    const home = (b) => { b.style.translate = ""; b.classList.remove("held"); }, wrong = (b) => { home(b); b.classList.add("back"); setTimeout(() => b.classList.remove("back"), 500); $("#status").textContent = "Try another piece."; };
    if (rows) holes.forEach((x, j) => (x.hidden = j > 0)); // whole ayahs are long, so only the next empty place is shown
    for (let k = 0; k < start; k++) put(k); const order = mixUp(parts, seed).filter((k) => k >= start);
    for (const k of order) {
      const b = el("button", { className: "piece", "data-k": k }, el("b", { lang: "ar", textContent: parts[k] }), S.set.letters && el("small", { dir: "ltr", textContent: sounds[k] })); let from = null, moved = false;
      const tap = () => { const to = full.indexOf(false); parts[to] === parts[k] ? put(to, b) : wrong(b); };
      b.onpointerdown = (e) => { sound.wake(); from = [e.clientX, e.clientY]; moved = false; b.setPointerCapture(e.pointerId); };
      b.onpointermove = (e) => { if (!from) return; const x = e.clientX - from[0], y = e.clientY - from[1]; if (!moved && Math.hypot(x, y) < 8) return; moved = true; b.classList.add("held"); b.style.translate = `${x}px ${y}px`; };
      b.onpointerup = (e) => { if (!from) return; from = null; if (!moved) return; b.dataset.drag = "1"; setTimeout(() => delete b.dataset.drag, 60); const r = holes.map((h) => h.getBoundingClientRect()), to = r.findIndex((q, j) => !full[j] && e.clientX > q.left - 14 && e.clientX < q.right + 14 && e.clientY > q.top - 18 && e.clientY < q.bottom + 18); if (to < 0) return home(b); parts[to] === parts[k] ? put(to, b) : wrong(b); };
      b.onpointercancel = () => { from = null; home(b); }; b.onclick = () => { if (!b.dataset.drag) tap(); }; tray.append(b);
    }
    return el("div", { className: "game" + (!rows && parts.length > 6 ? " many" : "") }, row, tray);
  }

  // ---- 3. Say it ----
  const whole = (item, cover = "show") => { const w = el("div", { className: "whole", lang: "ar", dir: "rtl" }); if (item.kind === "surah" && item.number !== 1) w.append(arabic(BISMILLAH.text, "before")); item.lines.forEach((a, k) => { const hide = cover === "all" ? () => true : cover === "some" ? (i) => i > 0 && (i + k) % 2 === 1 : () => false, p = el(cover === "show" ? "p" : "button", { className: "arabic ayah" + (cover === "show" ? "" : " covered") }); a.words.forEach((t, i) => p.append(...(i ? [" "] : []), el("span", { className: hide(i) ? "cover" : "", textContent: t }))); if (item.kind === "surah") p.append(" ", el("i", { className: "num", textContent: k + 1, "aria-hidden": "true" })); if (a.who) w.append(el("p", { className: "who", dir: "ltr", lang: "en", textContent: a.who })); if (cover !== "show") p.onclick = () => { sound.tap(); p.classList.toggle("open"); }; w.append(p); }); return w; };
  function say() {
    const { item } = now; now.cover ||= "show"; const pick = el("div", { className: "choice", role: "group" }, ...[["show", SAY.show], ["some", SAY.some], ["all", SAY.all]].map(([k, t]) => el("button", { textContent: t, "aria-pressed": String(now.cover === k), onclick: () => { sound.tap(); now.cover = k; say(); } })));
    fill([el("p", { className: "small", textContent: now.cover === "show" ? SAY.sayIt[item.kind] : SAY.peek[item.kind] }), pick, whole(item, now.cover), S.set.letters && now.cover === "show" && el("details", {}, el("summary", { textContent: SAY.letters }), ...item.lines.map((a) => el("p", { className: "sounds", textContent: a.sounds })))], [btn(SAY.said, finish, "big gold")]);
  }
  function finish() { const d = now.done; shut(); d?.(); }
  $("#pBack").onclick = () => { sound.tap(); shut(); g.leavePage(); };
  return { open, shut, get now() { return now; } };
}

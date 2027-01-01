// My bazaar: building with 40 pieces, pictures, and three saved squares.
import { W, D } from "./world.js";
import { Market } from "./market.js";
import { PIECES, PIECE, TRAYS } from "./pieces.js";
import { SAY, FREE_HINTS } from "./words.js";
import { clamp } from "../../game-kit/shapes.js";

export function makeBuilder(g) { // g: what the whole game shares (see app.js)
  const { $, el, sound, toast, S, keep, open, shut, button } = g, canvas = $("#view");
  let market = new Market([]), which = 0, hand = null, picked = null, cursor = null, tray = "stalls", shotOf = null, hourTo;
  const world = () => g.world, people = () => g.people, on = () => g.mode === "build", looking = () => on() || g.mode === "photo", HOME = () => (world().tallScreen ? { x: 0, z: 0.4, a: 0.05, p: 0.72, d: 25, y: 0.4 } : { x: 0, z: 0.5, a: 0.14, p: 0.84, d: 22.5, y: 0.4 });

  function enter(i) { which = i; shut(); drop(); g.go("build"); people().clear(); people().park(); market = new Market(S.free[i]); world().want = HOME(); world().view = { ...world().want }; build(); }
  function build() { g.mode = "build"; g.show("#hud"); world().fov = 0; world().resize(innerWidth, innerHeight); world().path = null; world().stage.blur = 0; hourTo = undefined; world().setHour(S.set.hour || 0); hourButtons("#hours"); trays(); changed(); g.beds(); people().noor.visible = true; people().noorTo.set(-3, 2.5, 3); biscuit(); }
  function biscuit() { g.biscuit(market); }

  const thumbs = new Map();
  function trays() {
    $("#tabs").replaceChildren(...TRAYS.map(([id, name]) => el("button", { role: "tab", textContent: name, "aria-selected": String(id === tray), onclick: () => { sound.wake(); sound.tap(); tray = id; trays(); } })));
    $("#pieces").replaceChildren(...PIECES.filter((p) => p.tray === tray).map((p) => { const c = thumbs.get(p.id) || el("canvas", { width: 184, height: 136 }); thumbs.set(p.id, c); return el("button", { role: "option", "aria-selected": String(hand?.id === p.id && !hand.carry), "data-id": p.id, onclick: () => { sound.wake(); if (hand?.id === p.id && !hand.carry) return drop(); sound.tap(); hold(p.id); } }, c, p.name); })); $("#pieces").scrollLeft = 0; g.measure();
  }
  function paint() { const next = PIECES.find((p) => p.tray === tray && thumbs.has(p.id) && !thumbs.get(p.id).done); if (!next) return; const c = thumbs.get(next.id); c.done = true; world().thumb(next.id, c); }

  function hold(id, r = 0) { if (hand?.carry) cancelMove(); pick(null); hand = { id, r }; mark(); showGrid(); }
  function drop() { if (hand?.carry) cancelMove(); hand = null; if (world()) { world().ghost(null); mark(); if (on()) showGrid(); } }
  function mark() { document.querySelectorAll("#pieces button").forEach((b) => b.setAttribute("aria-selected", String(!!hand && !hand.carry && b.dataset.id === hand.id))); }
  function cancelMove() { hand = null; market.undo(); market.ahead = []; refresh(); }
  function showGrid() { const list = []; if (hand && PIECE[hand.id].layer !== "top") list.push({ x: 0, z: 0, w: W, d: D, kind: 2 }); if (picked) { const c = picked.on ? [[Math.round(picked.x * 2) / 2, Math.round(picked.z * 2) / 2]] : market.cells(picked), x = Math.min(...c.map((k) => k[0])), z = Math.min(...c.map((k) => k[1])); list.push({ x, z, w: Math.max(...c.map((k) => k[0])) - x + 1, d: Math.max(...c.map((k) => k[1])) - z + 1, kind: 1 }); } if (cursor) list.push({ x: cursor[0], z: cursor[1], kind: 1 }); world().marks(list); }
  /** Where the piece in the hand would go, for a point on the ground given in squares. */
  function aim(cx, cz) { const p = PIECE[hand.id]; if (p.layer === "top") { const s = market.slot(cx, cz); return s && { ...s, ok: true }; } return market.near(p, cx, cz, hand.r); }
  function spot(u, v) { const k = world().pick(u, v, hand && PIECE[hand.id].layer === "top" ? 0.62 : 0); return k && [k[0] + W / 2, k[1] + D / 2]; }
  function preview(cx, cz) { if (!hand) return; const a = aim(cx, cz); if (!a) return world().ghost(null); const t = { id: hand.id, r: hand.r, x: a.x, z: a.z, y: 0, ...a }; if (a.on) { const probe = { id: hand.id, r: hand.r, on: a.on, slot: a.slot }; market.items.push(probe); market.settle(); market.items.pop(); Object.assign(t, probe); } world().ghost(hand.id, t, a.ok); }
  function place(cx, cz, quiet) {
    const a = aim(cx, cz), p = PIECE[hand.id]; if (!a) { sound.no(); toast(SAY.needsTable); return false; } if (!a.ok) { if (!quiet) { sound.no(); toast(SAY.full); } return false; } if (quiet && (a.x !== Math.floor(cx) || a.z !== Math.floor(cz))) return false;
    if (hand.carry) { const [i, ...rest] = hand.carry; delete a.ok; if (a.on) Object.assign(i, a); else Object.assign(i, { x: a.x, z: a.z }); i.r = hand.r; i.born = world().time; market.items.push(i, ...rest); market.settle(); hand = null; world().ghost(null); }
    else { market.mark(); if (!market.put(hand.id, a, hand.r, world().time)) { market.back.pop(); toast(SAY.most); return false; } }
    sound.put(p.tray); changed(); mark(); showGrid(); if (market.items.length >= 10) g.quest("my-bazaar"); return true;
  }
  function pick(i) { picked = i; $("#bar").hidden = !i; if (i) { $("#bar b").textContent = PIECE[i.id].name; sound.tap(); $("#status").textContent = PIECE[i.id].name; } if (on()) showGrid(); }
  function act(what) {
    const i = picked; if (!i) return; if (what === "close") return pick(null); market.mark();
    if (what === "turn") { if (market.turn(i, world().time)) sound.put(PIECE[i.id].tray); else { market.back.pop(); sound.no(); toast(SAY.full); } changed(); showGrid(); }
    if (what === "away") { market.take(i); pick(null); sound.away(); changed(); toast(SAY.taken, false); }
    if (what === "move") { const carry = market.take(i); pick(null); hand = { id: i.id, r: i.r, carry }; refresh(); showGrid(); toast(SAY.moved, false); }
  }
  function refresh() { world().arrange(market.items); if (people().catSeat && !market.items.includes(people().catSeat)) biscuit(); }
  function changed() { refresh(); $("#bUndo").disabled = !market.back.length; $("#bRedo").disabled = !market.ahead.length; S.free[which] = market.save(); keep(); sound.bed("water", market.count((p) => p.water) ? 0.7 : 0); showGrid(); }
  function undo() { if (hand?.carry) return drop(); pick(null); if (market.undo()) { sound.away(); changed(); } } function redo() { pick(null); if (market.redo()) { sound.tap(); changed(); } }
  function hint() { sound.bell(0.07, 2); toast(FREE_HINTS[(hint.n = (hint.n ?? -1) + 1) % FREE_HINTS.length]); }

  // ---- Pictures ----
  function photo() { drop(); pick(null); g.mode = "photo"; g.show("#snap"); world().stage.blur = tiny() ? 1.1 : 0; world().marks([]); $("#snap p").textContent = SAY.photoTip; $("#snapClose").textContent = SAY.back; hourButtons("#snapHours"); $("#shutter").focus(); }
  const tiny = () => $("#snapBlur").getAttribute("aria-pressed") === "true", HOURS = [0, 0.5, 1];
  function hourButtons(where) { $(where).replaceChildren(...SAY.hours.map((t, i) => el("button", { textContent: t, "aria-pressed": String(Math.abs((hourTo ?? world().hour) - HOURS[i]) < 0.26), onclick: () => { sound.tap(); hourTo = HOURS[i]; S.set.hour = HOURS[i]; keep(); [...$(where).children].forEach((b, k) => b.setAttribute("aria-pressed", String(k === i))); } }))); }
  function shoot() {
    sound.bell(0.1, 3); const blur = tiny(), s = world().stage, w = s.w, h = s.h, k = Math.min(2.5, 1920 / Math.max(w, h)), ratio = s.ratio; if (s.q.post) s.size(w, h, k); world().frame(0); const c = el("canvas", { width: s.r.domElement.width, height: s.r.domElement.height }), x = c.getContext("2d"); x.drawImage(s.r.domElement, 0, 0);
    if (blur && !s.q.post) { // phones: the same tiny-world blur, made in 2D, for the top and the bottom of the picture
      const small = (n, from) => { const q = el("canvas", { width: c.width >> n, height: c.height >> n }), z = q.getContext("2d"); z.imageSmoothingQuality = "high"; z.drawImage(from, 0, 0, q.width, q.height); return q; }, b = small(0, small(2, small(5, small(2, c)))), m = b.getContext("2d"); m.globalCompositeOperation = "destination-in"; const f = m.createLinearGradient(0, 0, 0, b.height); f.addColorStop(0, "#000f"); f.addColorStop(0.3, "#0000"); f.addColorStop(0.68, "#0000"); f.addColorStop(1, "#000f"); m.fillStyle = f; m.fillRect(0, 0, b.width, b.height); x.drawImage(b, 0, 0);
    }
    if (s.q.post) s.size(w, h, ratio); c.toBlob((blob) => { if (!blob) return; const url = URL.createObjectURL(blob); shotOf && URL.revokeObjectURL(shotOf); shotOf = url; open(el("img", { src: url, alt: "Your bazaar" }), el("div", { className: "doors" }, button(SAY.save, () => { const a = el("a", { href: url, download: "My Ramadan Bazaar.jpg" }); document.body.append(a); a.click(); a.remove(); }, "big gold"), button(SAY.another, shut))); }, "image/jpeg", 0.92);
  }

  // ---- Fingers, mouse and keys ----
  const fingers = new Map(); let drag = null; const at = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const spread = () => { const [a, b] = [...fingers.values()]; return b ? { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, t: Math.atan2(b[1] - a[1], b[0] - a[0]), w: { ...world().want } } : null; };
  const pan = (dx, dy) => { const v = world().want, k = (2 * v.d * Math.tan((world().stage.cam.fov * Math.PI) / 360)) / innerHeight, c = Math.cos(v.a), s = Math.sin(v.a), y = dy * Math.min(2, 1 / Math.cos(v.p)); v.x = clamp(v.x - (dx * c + y * s) * k, -7.5, 7.5); v.z = clamp(v.z - (-dx * s + y * c) * k, -5, 6); };
  const turnTo = (da, dp) => { const v = world().want; v.a = clamp(v.a - da, -0.95, 0.82); v.p = clamp(v.p - dp, 0.32, 1.22); };
  canvas.addEventListener("pointerdown", (e) => { sound.wake(); if (!looking()) return; canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); cursor = null; drag = fingers.size === 1 ? { far: 0, // on a phone one finger moves along the square, and two fingers turn it
    pan: e.button === 2 || e.shiftKey || (e.pointerType !== "mouse" && world().tallScreen && on()), paint: on() && hand && !hand.carry && PIECE[hand.id].layer === "ground" && e.button === 0, done: new Set() } : { ...drag, far: 99, pinch: spread(), paint: false }; });
  canvas.addEventListener("pointermove", (e) => {
    const was = fingers.get(e.pointerId); if (!was) { if (on() && hand && e.pointerType === "mouse") { const s = spot(...at(e)); if (s) preview(...s); } return; } const dx = e.clientX - was[0], dy = e.clientY - was[1]; fingers.set(e.pointerId, [e.clientX, e.clientY]); if (!drag || !looking()) return; const v = world().want;
    if (fingers.size > 1 && drag.pinch) { const p = spread(), q = drag.pinch; if (p) { v.d = clamp((q.w.d * q.d) / Math.max(20, p.d), 6, 28); pan(p.x - q.x, p.y - q.y); turnTo(-Math.atan2(Math.sin(p.t - q.t), Math.cos(p.t - q.t)), 0); Object.assign(q, { x: p.x, y: p.y, t: p.t }); } return; }
    drag.far += Math.abs(dx) + Math.abs(dy); if (drag.far < 9) return; if (drag.paint) { const s = spot(...at(e)); if (s && s[0] > 0 && s[1] > 0 && s[0] < W && s[1] < D) { const k = Math.floor(s[0]) + "," + Math.floor(s[1]); if (!drag.done.has(k)) { drag.done.add(k); if (market.fits(PIECE[hand.id], Math.floor(s[0]), Math.floor(s[1]), 0)) place(...s, true); } } return; }
    if (drag.pan) pan(dx, dy); else turnTo(dx * 0.0052, dy * 0.0042);
  });
  const up = (e) => { const had = fingers.delete(e.pointerId); if (!had || !drag) return; if (fingers.size) { drag.pinch = null; return; } const d = drag; drag = null; if (d.far > 9 || e.type === "pointercancel" || !on() || e.button === 2) { if (e.button === 2 && d.far <= 9) drop(); return; } tapAt(...at(e)); };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up); canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (looking()) world().want.d = clamp(world().want.d * Math.exp(clamp(e.deltaY, -90, 90) * 0.0016), 6, 28); }, { passive: false });
  /** What a finger meant: the thing it touched, or the thing standing on that square. */
  function found(u, v) { const hit = world().touch(u, v); if (hit) return hit; const k = world().pick(u, v, 0); if (!k) return null; const x = Math.floor(k[0] + W / 2), z = Math.floor(k[1] + D / 2); return market.items.find((i) => !i.on && PIECE[i.id].layer === "stand" && market.cells(i).some((c) => c[0] === x && c[1] === z)) || null; }
  function tapAt(u, v) {
    if (hand) { const s = spot(u, v); if (!s) return; const inside = s[0] > -0.6 && s[1] > -0.6 && s[0] < W + 0.6 && s[1] < D + 0.6, a = inside && aim(...s); if (a?.ok) return place(...s); const hit = !hand.carry && world().touch(u, v); if (hit && PIECE[hand.id].layer !== "top") { drop(); return pick(hit); } if (inside) place(...s); return; }
    const hit = found(u, v); if (picked) return pick(hit === picked ? null : hit); if (hit) return pick(hit); const n = people().noor.position, q = world().screen(n.x, n.y, n.z); if (people().noor.visible && Math.hypot(q[0] - u, q[1] - v) < 0.06) hint();
  }
  function key(e) {
    const v = world().want, k = e.key.toLowerCase(), typing = document.activeElement !== canvas && document.activeElement !== document.body;
    if (k === "q") v.a = clamp(v.a - 0.16, -0.95, 0.82); else if (k === "e") v.a = clamp(v.a + 0.16, -0.95, 0.82); else if (k === "+" || k === "=") v.d = clamp(v.d * 0.88, 6, 28); else if (k === "-") v.d = clamp(v.d * 1.14, 6, 28); else if (!on()) { if (k === "escape") build(); return; }
    else if ((e.ctrlKey || e.metaKey) && k === "z") { e.shiftKey ? redo() : undo(); } else if ((e.ctrlKey || e.metaKey) && k === "y") redo(); else if (k === "escape") { picked ? pick(null) : drop(); cursor = null; showGrid(); } else if (k === "r") { if (hand) { hand.r = (hand.r + 1) & 3; cursor && preview(cursor[0] + 0.5, cursor[1] + 0.5); } else act("turn"); } else if (k === "m" && picked) act("move"); else if ((k === "delete" || k === "backspace") && picked) act("away");
    else if (k.startsWith("arrow") && !typing) { cursor ||= [8, 6]; const d = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k]; cursor = [clamp(cursor[0] + d[0], 0, W - 1), clamp(cursor[1] + d[1], 0, D - 1)]; if (hand) preview(cursor[0] + 0.5, cursor[1] + 0.5); showGrid(); }
    else if ((k === "enter" || k === " ") && !typing && cursor) { if (hand) place(cursor[0] + 0.5, cursor[1] + 0.5); else { const [x, z] = cursor, here = market.items.filter((i) => (i.on ? Math.abs(i.x - x) < 0.6 && Math.abs(i.z - z) < 0.6 : market.cells(i).some((c) => c[0] === x && c[1] === z))), order = { over: 0, ground: 1, rug: 2, stand: 3, top: 4 }; here.sort((a, b) => order[PIECE[b.id].layer] - order[PIECE[a.id].layer]); pick(here[(here.indexOf(picked) + 1) % Math.max(1, here.length)] || null); } } else return; e.preventDefault();
  }

  $("#bUndo").onclick = undo; $("#bRedo").onclick = redo; $("#bHint").onclick = hint; $("#bPhoto").onclick = () => { sound.tap(); photo(); }; for (const b of document.querySelectorAll("#bar button")) { b.textContent = SAY[b.dataset.do]; b.onclick = () => act(b.dataset.do); }
  $("#snapClose").onclick = () => { sound.tap(); build(); }; $("#shutter").onclick = shoot; $("#snapBlur").textContent = SAY.blur; $("#snapBlur").onclick = (e) => { const now = !tiny(); e.currentTarget.setAttribute("aria-pressed", String(now)); world().stage.blur = now ? 1.1 : 0; };
  return {
    enter, key, HOME, get market() { return market; }, get hand() { return hand; },
    leave() { drop(); pick(null); world().marks([]); },
    clear() { market.mark(); market.items = []; pick(null); changed(); },
    resize() { if (on()) world().want = HOME(); },
    tick(dt) { if (hourTo !== undefined) { const w = world(), d = hourTo - w.hour; if (Math.abs(d) < 0.004) { w.setHour(hourTo); hourTo = undefined; } else w.setHour(w.hour + Math.sign(d) * Math.min(Math.abs(d), dt * 0.4)); } if (on()) paint(); },
  };
}

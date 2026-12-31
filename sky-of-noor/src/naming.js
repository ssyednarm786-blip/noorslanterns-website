// One of the beautiful Names of Allah, high in the open sky, after a star has woken; and the page with the Names a child knows.
//
//   A Name is only shown, never spoken: a computer voice doesn't say it. It never lies on the ground, nobody jumps on it,
//   nobody wins it, and nothing is taken away. The star is only a star. Allah made it, and the first line says so.
import { NAMES } from "./names.js";
import { NAMING, SAY } from "./words.js";
import { hushVoice } from "../../game-kit/sound.js";
import { smooth } from "../../game-kit/shapes.js";

export function naming(g, el) {
  const { $, S, sound, calm } = g, arabic = (n) => el("div", { className: "arabic", lang: "ar", dir: "rtl", textContent: n.arabic }); let sky = null, later = 0;
  const N = {
    data: NAMES,
    knows: (order) => order.filter((k) => S.done[k]?.length),
    /** The Name that belongs to a place. The camera looks up, and it waits for as long as the child likes. */
    show(place, then) {
      const n = NAMES[place], w = g.world, go = el("button", { className: "big gold", textContent: SAY.goOn2, onclick: () => { if (!go.classList.contains("on")) return; sound.wake(); sound.tap(); N.end(); } }); hushVoice(); clearTimeout(later);
      $("#name").replaceChildren(el("p", { className: "made", textContent: NAMING.made }), arabic(n), el("h2", { textContent: n.say }), el("p", { className: "means", textContent: n.means }), el("p", { className: "line", textContent: NAMING.lines[place] }), el("div", { className: "mission" }, el("b", { textContent: NAMING.mission }), n.mission), el("small", { textContent: NAMING.quran(n.quran) }), go);
      sky = { t: 0, then, pos: w.pos.clone(), eye: w.eye.clone(), view: g.place.skyView?.(w.tall), cut: !!g.place.skyCut }; $("#name").classList.toggle("cut", sky.cut); $("#name").classList.remove("on"); void $("#name").offsetWidth; $("#name").classList.add("on"); sound.bell(0.07, 2); later = setTimeout(() => { go.classList.add("on"); go.focus({ preventScroll: true }); }, g.robot ? 0 : 2600);
    },
    end() { const then = sky?.then; sky = null; clearTimeout(later); $("#name").classList.remove("on"); then?.(); },
    /** The camera, while a Name is in the sky. */
    look(dt) { if (!sky) return; sky.t += dt; const { pos, eye, cut } = sky, to = sky.view || [pos.x, pos.y, pos.z, eye.x, eye.y + pos.distanceTo(eye) * 0.2, eye.z], k = cut ? +(sky.t > 0.6) : calm() ? 1 : smooth(0, 3.4, sky.t); g.world.look(...[pos.x, pos.y, pos.z, eye.x, eye.y, eye.z].map((v, i) => v + (to[i] - v) * k)); g.world.stage.blur = 0; },
    /** All the Names of this game: the ones she knows, and where the others are waiting. */
    list(order) {
      const known = N.knows(order); return [el("h2", { textContent: NAMING.title }), el("p", { className: "sabr", textContent: NAMING.verse }), el("div", { className: "names" }, order.map((k) => (known.includes(k) ? el("section", {}, arabic(NAMES[k]), el("div", {}, el("h3", { textContent: NAMES[k].say }), el("p", { textContent: NAMES[k].means }), el("small", { textContent: NAMES[k].mission }), el("small", { textContent: NAMING.quran(NAMES[k].quran) }))) : el("section", { className: "waits" }, el("p", { textContent: NAMING.waits(SAY.places[k]) })))))];
    },
  };
  return N;
}

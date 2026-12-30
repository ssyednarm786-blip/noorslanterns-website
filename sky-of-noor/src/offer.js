// Three pictures that wait to be chosen: the question over them, and a name under each one. Used on the Bridge of Thanks and
// in the Star Well. The names are real buttons, so that a keyboard and a screen reader can use them too.
import { RIM } from "./pictures.js";
import { ASK, NAME } from "./words.js";

export function offerLabels(g) {
  const { $ } = g; let shown = "", buttons = []; const mark = (on) => { $("#jump").classList.toggle("pick", on); document.body.classList.toggle("asking", on); };
  return {
    clear() { shown = ""; $("#offer").hidden = true; mark(false); },
    draw() {
      const s = g.rules, o = s.offer, box = $("#offer"), on = !!o && o.k > 0.5 && g.mode === "play", key = on ? o.key + o.pics.join() : ""; if (key !== shown) { shown = key; box.hidden = !on; mark(on); if (on) { box.firstElementChild.textContent = ASK[o.ask]; box.lastElementChild.replaceChildren(...(buttons = o.pics.map((id, i) => Object.assign(document.createElement("button"), { textContent: NAME[id], onclick: () => { g.sound.wake(); g.rules.input.pick = i; $("#view").focus({ preventScroll: true }); } })))); g.whisper(`${ASK[o.ask]} ${o.pics.map((id) => NAME[id]).join(", ")}.`); } }
      if (on) buttons.forEach((b, i) => { const a = g.world.scene.at[i], [x, y] = g.world.screen(a[0], a[1] - RIM * a[3] - 0.06, a[2]); b.style.left = (x * 100).toFixed(2) + "%"; b.style.top = (y * 100).toFixed(2) + "%"; b.classList.toggle("on", s.mark === i); });
    },
  };
}

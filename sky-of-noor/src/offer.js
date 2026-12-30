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
      if (!on) return; const at = buttons.map((_, i) => { const a = g.world.scene.at[i], [x, y] = g.world.screen(a[0], a[1] - RIM * a[3] - 0.06, a[2]); return [x * innerWidth, y]; }), wide = buttons.map((b) => b.offsetWidth), apart = (i, j) => (wide[i] + wide[j]) / 2 + 6; // on a small screen long names move away from each other
      at[0][0] = Math.max(wide[0] / 2 + 4, Math.min(at[0][0], at[1][0] - apart(0, 1))); at[2][0] = Math.min(innerWidth - wide[2] / 2 - 4, Math.max(at[2][0], at[1][0] + apart(1, 2))); at[1][0] = Math.min(at[2][0] - apart(1, 2), Math.max(at[0][0] + apart(0, 1), at[1][0]));
      buttons.forEach((b, i) => { b.style.left = at[i][0].toFixed(1) + "px"; b.style.top = (at[i][1] * 100).toFixed(2) + "%"; b.classList.toggle("on", s.mark === i); });
    },
  };
}

// The page where the hologram is played. On a phone, a finger on a colored bar turns the ring of the same color. On a computer,
// the same bars work with a mouse or the arrow keys, and a grown-up can turn on the camera for wooden blocks.
// Nothing is saved on the device, and nothing is sent anywhere.
import { PYRAMID, STAGE } from "./folds.js";
import { Puzzle } from "./puzzle.js";
import { View } from "./view.js";

const $ = (q) => document.querySelector(q), params = new URLSearchParams(location.search), robot = params.has("robot"), VIEWS = ["pyramid", "stage", "screen"];
const puzzle = new Puzzle(), mode = VIEWS.includes(params.get("view")) ? params.get("view") : "screen", bars = [...document.querySelectorAll(".bar")], calm = matchMedia("(prefers-reduced-motion: reduce)");
/** About how many CSS pixels a phone has in a millimeter. Every phone is a little different, so the grown-up can change it. */
let scale = 6.05, view, last = 0, camera = null;
document.body.dataset.view = mode;

try { view = new View($("#view")); view.mode = mode; } catch (e) { console.error(e); $("#sorry").hidden = false; }

// ---- The size of the picture ----
const real = mode === "pyramid" ? PYRAMID.top : STAGE.side;
/** On a phone the picture is a square that is as big as the folded sheet. On a wide screen it fills everything. */
const small = () => mode === "pyramid" || (mode === "stage" && innerHeight > innerWidth);
function fit() {
  if (!view) return; const box = $("#picture"); document.body.classList.toggle("small", small());
  if (small()) { const px = Math.min(innerWidth, Math.max(180, real * scale)); box.style.width = box.style.height = px + "px"; $("#less").disabled = px <= 180; $("#more").disabled = px >= innerWidth; } else box.style.width = box.style.height = "";
  const b = box.getBoundingClientRect(); view.resize(Math.round(b.width), Math.round(b.height));
}
const size = (by) => () => { const most = innerWidth / real; scale = Math.min(most, Math.min(most, scale) * by); fit(); };
$("#less").onclick = size(1 / 1.015); $("#more").onclick = size(1.015);
addEventListener("resize", fit);

// ---- Turning the rings ----
/** Sliding all the way across a bar is a little more than half a turn. */
const REACH = Math.PI * 1.15;
bars.forEach((bar, i) => {
  let x = null, slid = 0; const show = () => { bar.style.setProperty("--slid", slid + "px"); bar.setAttribute("aria-valuenow", Math.round(((((puzzle.goal[i] * 180) / Math.PI) % 360) + 360) % 360)); };
  const move = (px) => { slid += px; puzzle.turn(i, (px / bar.clientWidth) * REACH); show(); };
  bar.addEventListener("pointerdown", (e) => { x = e.clientX; bar.setPointerCapture(e.pointerId); bar.classList.add("held"); e.preventDefault(); bar.focus({ preventScroll: true }); });
  bar.addEventListener("pointermove", (e) => { if (x === null) return; move(e.clientX - x); x = e.clientX; });
  for (const end of ["pointerup", "pointercancel", "lostpointercapture"]) bar.addEventListener(end, () => { x = null; bar.classList.remove("held"); });
  bar.addEventListener("keydown", (e) => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!k) return; e.preventDefault(); move((k * bar.clientWidth) / 40); });
  show();
});
function again() { puzzle.start(); document.body.classList.remove("awake"); $("#said").textContent = ""; }
$("#again").onclick = $("#restart").onclick = again;
$("#over").onclick = () => { if (view) view.turned = !view.turned; };

// ---- The lines that help to put the clear sheet in the right place ----
$("#ready").onclick = () => { document.body.classList.remove("fitting"); navigator.wakeLock?.request("screen").catch(() => {}); };
$("#refit").onclick = () => document.body.classList.add("fitting");
if (mode !== "screen") document.body.classList.add("fitting");

// ---- Wooden blocks ----
const ask = $("#ask"), answer = $("#answer"); let sum = 0;
$("#blocks").onclick = () => {
  if (camera) { camera.stop(); camera = null; seen(); return; }
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4); sum = a * b; $("#sum").textContent = `${a} × ${b}`; answer.value = ""; $("#wrong").textContent = ""; ask.showModal(); answer.focus();
};
$("#no").onclick = () => ask.close();
ask.querySelector("form").onsubmit = async (e) => {
  e.preventDefault(); if (Number(answer.value) !== sum) { $("#wrong").textContent = "Not quite. This part is for a grown-up."; answer.select(); return; }
  ask.close(); $("#note").textContent = "Starting the camera…"; $("#watch").hidden = false;
  try { const { Camera } = await import("./camera.js"); camera = await Camera.start($("#video"), $("#marks")); seen(); } catch (err) { camera = null; seen(); $("#watch").hidden = false; $("#note").textContent = err?.name === "NotAllowedError" ? "The camera is not allowed here. You can change that in the browser, or use the bars." : "No camera was found. The bars still work."; }
};
/** Says which blocks the camera can see. */
function seen() {
  $("#blocks").textContent = camera ? "Turn the camera off" : "Use wooden blocks"; $("#watch").hidden = !camera; if (!camera) { $("#note").textContent = ""; return; }
  const f = camera.blocks.found, n = f.filter(Boolean).length; document.querySelectorAll("#watch li").forEach((li, i) => li.classList.toggle("found", f[i]));
  $("#note").textContent = n === 3 ? "The camera sees all three blocks." : "Put the blocks where the camera can see the markers on top.";
}

// ---- Every moment ----
function step(dt) {
  if (camera) { const by = camera.read(dt); if (by) { by.forEach((k, i) => k && puzzle.turn(i, k)); seen(); } }
  const was = puzzle.awake; puzzle.update(dt); if (puzzle.awake && !was) { document.body.classList.add("awake"); $("#said").textContent = "The star is awake!"; }
  const light = puzzle.light(); bars.forEach((b, i) => b.style.setProperty("--lit", light[i].toFixed(2))); view.calm = calm.matches; view.draw(puzzle, dt);
}
function tick(now) { requestAnimationFrame(tick); if (document.hidden) { last = now; return; } const dt = Math.min(0.1, (now - last) / 1000); last = now; if (!robot || !window.HOLO.still) step(dt); }
if (view) { fit(); if (robot) window.HOLO = { puzzle, view, step, fit, again, still: false, get camera() { return camera; }, set scale(v) { scale = v; fit(); } }; requestAnimationFrame((t) => { last = t; tick(t); }); }
addEventListener("pagehide", () => camera?.stop());

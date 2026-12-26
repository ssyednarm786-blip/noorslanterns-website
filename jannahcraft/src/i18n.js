// English is written in the code. Arabic comes from ar.txt and is laid over the page as it changes.
import AR from "./ar.txt";
const D = new Map(); for (const l of AR.split("\n")) { if (!l || l[0] === "#") continue; const i = l.indexOf(" => "); if (i > 0) D.set(l.slice(0, i), l.slice(i + 4)); }
export const I = { on: false, miss: new Set() };
const n = (x) => +x, pc = (x) => (x == 1 ? "قطعة واحدة" : x == 2 ? "قطعتان" : x >= 3 && x <= 10 ? `${x} قطع` : `${x} قطعة`);
const BOOK = { Quran: "القرآن", Bukhari: "البخاري", Muslim: "مسلم", Tirmidhi: "الترمذي", "Abu Dawud": "أبو داود", "Ibn Majah": "ابن ماجه" }, LET = { A: "أ", B: "ب", C: "ج", D: "د", E: "هـ", F: "و" };
const NAMES = "(Khadijah|Fatimah|Maryam|Asiyah)";
// Lines that are put together from smaller ones. Every (.+) is translated on its own.
const RULES = [
  [/^(\d+) pieces?$/, (a) => pc(a), 1], [/^(\d+ pieces?) in (.+)$/, (a, b) => `${a} في ${b}`], [/^(\d+) of 30 good deeds$/, (a) => `${a} من 30 عملًا طيبًا`], [/^(\d+) of 10 chapters$/, (a) => `${a} من 10 فصول`], [/^(\d+) of 6 lanterns lit$/, (a) => `${a} من 6 فوانيس مضاءة`],
  [/^(Quran|Bukhari|Muslim|Tirmidhi|Abu Dawud|Ibn Majah) ([\d:–-]+)$/, (a, b) => `${BOOK[a]} \u2066${b}\u2069`, 1], [/^([A-F])$/, (a) => LET[a], 1],
  [/^Opens when (.+) is lit$/, (a) => `يُفتح بعد إضاءة ${a}`], [/^Moving: (.+)$/, (a) => `ننقل: ${a}`], [/^Pattern: (.+)$/, (a) => `النقش: ${a}`], [/^(.+)! You made it\.$/, (a) => `${a}! لقد صنعته.`], [/^Here is a new pattern for you: (.+)\.$/, (a) => `هذا نقش جديد لك: ${a}.`],
  [/^(.+): from the road, in (.+)$/, (a, b) => `${a}: من الدرب، في فصل «${b}»`], [/^(.+): from (.+), in (.+)$/, (a, b, c) => `${a}: من «${b}»، في ${c}`],
  [/^I think (.+) could use some help\. Look for the golden light\.$/, (a) => `أظن أن أحدًا بحاجة إلى مساعدة: ${a}. ابحث عن الضوء الذهبي.`], [/^Look for the golden light above (.+)\.$/, (a) => `ابحث عن الضوء الذهبي فوق: ${a}.`],
  [/^Look! Every lantern in (.+) is shining\.$/, (a) => `انظر! كل الفوانيس تضيء الآن في ${a}.`], [/^Time to move! (.+)$/, (a) => `وقت الحركة! ${a}`], [/^Welcome back\. Did you get to try it\? (.+)$/, (a) => `أهلًا بعودتك. هل جرّبتها؟ ${a}`], [/^Here is something to take home\. (.+)$/, (a) => `هذا شيء تأخذه معك إلى البيت. ${a}`],
  [new RegExp(`^Would you like to hear about ${NAMES}, (.+)\\?$`), (a, b) => `هل تحب أن تسمع عن ${a}، ${b}؟`], [new RegExp(`^${NAMES}, ([^.]+)\\.\\s*(.*)$`), (a, b, c) => `${a}، ${b}.${c ? " " + c : ""}`], [new RegExp(`^${NAMES}, ([^.?]+)$`), (a, b) => `${a}، ${b}`],
  [/^(.+) \(Al-Albani graded this good, Zubair Ali Zai weak\.\)$/, (a) => `${a} (حسّنه الألباني، وضعّفه زبير علي زئي.)`], [/^(.+) Ours is a little one\. The real one is more beautiful than anything we can build\.$/, (a) => `${a} قطعتنا صغيرة، وما في الجنة أجمل من كل ما نستطيع أن نبنيه.`],
  [/^(\d+) houses are still waiting\. Tap a square to go back\.$/, (a) => (a == 2 ? "ما زال بيتان ينتظران. اضغط على مربع لتعود." : `ما زالت ${a} بيوت تنتظر. اضغط على مربع لتعود.`), 1], [/^(\d+) each, and one to spare\.$/, (a) => `${a} لكل واحد، وواحد زائد.`], [/^(\d+) each\. The same for everyone\.$/, (a) => `${a} لكل واحد. بالتساوي للجميع.`],
  [/^Hole for a (.+)$/, (a) => `ثقب: ${a}`], [/^Board ([A-F])$/, (a) => `لوح ${a}`], [/^Give (half|one quarter|three quarters)\.$/, (a) => `أعطِ ${a}.`], [/^(.+) The bag holds (\d+)\.$/, (a, b) => `${a} الحقيبة تتسع لـ ${b}.`], [/^Trip (\d+): (\d+) of (\d+)$/, (a, b, c) => `الرحلة ${a}: ${b} من ${c}`], [/^Books weighing (\d+)$/, (a) => `كتب وزنها ${a}`],
  [/^The pattern starts again after every (\d+) boards\. The first \d+ are marked\.$/, (a) => `يتكرر النقش بعد كل ${a == 2 ? "لوحين" : `${a} ألواح`}. المجموعة الأولى محددة.`, 1],
  [/^This one is (.+)\.$/, (a) => `هذا ${a}.`], [/^Not this one: (.+)\.$/, (a) => `ليس هذا: ${a}.`], [/^Person (\d+)$/, (a) => `شخص ${a}`], [/^Rope (\d+)$/, (a) => `حبل ${a}`],
  [/^The boat takes (\d) at a time, and Captain Faris rows\. Tap who goes, then tap Row\. (.+)$/, (a, b) => `القارب يتسع لـ ${a} في كل مرة، والقبطان فارس يجدّف. اضغط على من يذهب، ثم على زر التجديف. ${b}`],
  [/^(\d+) of (\d+) (?:groves|tents) have water\.$/, (a, b) => `وصل الماء إلى ${a} من ${b}.`],
  [/^To talk about together: (.+)$/, (a) => `لنتكلم عنه معًا: ${a}`], [/^(.+) To talk about together: (.+)$/, (a, b) => `${a} لنتكلم عنه معًا: ${b}`], [/^Walk on: (.+)$/, (a) => `واصل السير: ${a}`], [/^(\d+)\. (.+)$/, (a, b) => `${a}. ${b}`],
  [/^(\d) of 7 have shade$/, (a) => `${a} من 7 في الظل`], [/^Listen to everyone who is waiting \((\d) of 4\)$/, (a) => `استمع إلى كل من ينتظر (${a} من 4)`], [/^Light the five lamps \((\d) of 5\)$/, (a) => `أشعل المصابيح الخمسة (${a} من 5)`], [/^Weight of (\d+)$/, (a) => `ثقل وزنه ${a}`], [/^Four weights\. You have (\d)\.$/, (a) => `أربعة أثقال. معك ${a}.`], [/^Find the lost weights \((\d) of 4\)$/, (a) => `ابحث عن الأثقال الضائعة (${a} من 4)`],
  [/^Find the pieces of the jar \((\d) of 3\)$/, (a) => `ابحث عن قطع الجرة (${a} من 3)`], [/^(.+) is looking to you\. Find the door\.$/, (a) => `${a} بانتظارك. ابحث عن الباب.`], [/^(.+)\? Not one of ours, but what a dear face\. Keep looking\.$/, (a) => `${a}؟ ليس من أهل بيتنا، لكن ما ألطف هذا الوجه. واصل البحث.`], [/^Find (.+)'s door$/, (a) => `ابحث عن باب ${a}`], [/^Bring everyone home \((\d) of 4\)$/, (a) => `أوصل الجميع إلى بيوتهم (${a} من 4)`],
  [/^Next comes: (.+)$/, (a) => `السطر التالي: ${a}`], [/^(\d+) hours? left\. (\d) of 5 lamps have oil\.$/, (a, b) => `الساعات الباقية: ${a}. وفي ${b} من 5 مصابيح زيت.`], [/^(\d+) h$/, (a) => `${a} س`], [/^(A bag of dates|A sack of flour) is on the left\. Put weights on the right until the beam is level\.$/, (a) => `${a} في الكفة اليسرى. ضع أثقالًا في اليمنى حتى يتوازن الميزان.`], [/^Bag ([A-F]) is a full bag\. Weigh them against each other\.$/, (a) => `الكيس ${a} كامل. قارن وزن الأكياس بعضها ببعض.`],
  [/^Hook (\d+)$/, (a) => `خطّاف ${a}`], [/^(\d+) planks$/, (a) => `${a} ألواح`], [/^(\d+) dark planks? left\.$/, (a) => `الألواح المظلمة الباقية: ${a}.`], [/^Channel, row (\d+), column (\d+)$/, (a, b) => `قناة، صف ${a}، عمود ${b}`], [/^(.+), row (\d+), column (\d+)$/, (a, b, c) => `${a}، صف ${b}، عمود ${c}`],
];
export function tr(t) {
  if (!I.on || !t || !/[A-Za-z]/.test(t)) return t; const k = t.trim(), d = look(k); if (d == null) { if (!/^(JannahCraft|English)$/.test(k)) I.miss.add(k); return t; } return t.replace(k, () => d);
}
function look(k) {
  if (D.has(k)) return D.get(k); if (!/[A-Za-z]/.test(k)) return k;
  for (const [r, f, raw] of RULES) { const m = k.match(r); if (!m) continue; const a = m.slice(1).map((x) => (raw || !x ? x : look(x))); if (a.every((x) => x != null)) return f(...a); }
  const i = k.indexOf(": "); if (i > 0) { const a = look(k.slice(0, i)), b = look(k.slice(i + 2)); if (a != null && b != null) return `${a}: ${b}`; }
  const parts = k.match(/[^.?!]+[.?!]+/g); if (parts?.length > 1 && parts.join("").length === k.length) { const o = parts.map((p) => look(p.trim())); if (o.every((x) => x != null)) return o.join(" "); }
  return null;
}
// ---- laying it over the page ----
const EN = new WeakMap(), ATTR = ["aria-label", "title", "placeholder"], skip = (e) => !e || e.closest?.("[data-en],script,style");
const text = (x) => { if (skip(x.parentElement)) return; const v = x.data; if (!/[A-Za-z]/.test(v)) return; const a = tr(v); if (a !== v) { EN.set(x, [v, a]); x.data = a; } };
const attrs = (e) => { if (skip(e)) return; for (const k of ATTR) { const v = e.getAttribute(k); if (!v || !/[A-Za-z]/.test(v)) continue; const a = tr(v); if (a !== v) { const m = EN.get(e) || {}; m[k] = [v, a]; EN.set(e, m); e.setAttribute(k, a); } } };
const walk = (root, f, g) => { if (root.nodeType === 3) return f(root); if (root.nodeType !== 1) return; g(root); const w = document.createTreeWalker(root, 5); while (w.nextNode()) w.currentNode.nodeType === 3 ? f(w.currentNode) : g(w.currentNode); };
let root, seen;
export function begin(el) { root = el; seen = new MutationObserver((L) => { if (!I.on) return; for (const m of L) { if (m.type === "characterData") text(m.target); else if (m.type === "attributes") attrs(m.target); else m.addedNodes.forEach((x) => walk(x, text, attrs)); } }); seen.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR }); }
export function language(ar) { // true: Arabic, right to left
  if (I.on === ar && root.dir) return; if (I.on && !ar) walk(root, (x) => { const o = EN.get(x); if (o && x.data === o[1]) x.data = o[0]; }, (e) => { const o = EN.get(e); if (o) for (const k in o) if (e.getAttribute(k) === o[k][1]) e.setAttribute(k, o[k][0]); });
  I.on = ar; root.dir = ar ? "rtl" : "ltr"; root.lang = ar ? "ar" : "en"; if (ar) walk(root, text, attrs);
}
// The file name of a recorded line: the same words always give the same name.
export const voiceId = (t) => { let h = 2166136261; for (const c of t.trim()) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return h.toString(16).padStart(8, "0"); };

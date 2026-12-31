// Does the English spelling of an ayah have the same sounds as the Arabic? It compares the consonants, in order.
// It is a net for typing mistakes, not a teacher: an Arabic reader still has to check every line.
const AR = { ب: "b", ت: "t", ث: "θ", ج: "j", ح: "ḥ", خ: "χ", د: "d", ذ: "δ", ر: "r", ز: "z", س: "s", ش: "σ", ص: "ṣ", ض: "ḍ", ط: "ṭ", ظ: "ẓ", ع: "ʿ", غ: "γ", ف: "f", ق: "q", ك: "k", ل: "l", م: "m", ن: "n", ه: "h", ة: "t" };
const SUN = "tθdδrzsσṣḍṭẓln";
/** The consonants of one Arabic ayah. Letters that melt into the next one are left out, and doubled letters count once. */
export function heard(text) {
  const plain = [...text.replace(/ٱلَّذ/g, "ٱلذ")]; let out = [];
  for (let i = 0; i < plain.length; i++) { const c = AR[plain[i]]; if (!c) { if (/[\u064b-\u064d\u08f0-\u08f2]/.test(plain[i])) out.push("N"); continue; } let j = i + 1, marks = ""; while (j < plain.length && /\p{M}/u.test(plain[j])) marks += plain[j++]; out.push(c + (marks ? "" : "?") + (marks.includes("\u0651") ? "+" : "")); }
  if (out.at(-1) === "N") out.pop(); // when you stop at the end of an ayah, its last n is not said
  if (plain.findLast((c) => AR[c]) === "ة" && out.length) out[out.length - 1] = "h"; // and neither is the t of ة
  // a letter with no mark that stands before a doubled one is not heard
  const r = []; out.forEach((c, i) => { const next = out[i + 1] || ""; if (c.includes("?") && next.endsWith("+")) return; if (c === "N" && next.endsWith("+")) return; r.push(c === "N" ? "n" : c[0]); });
  return r.join("").replace(/(.)\1+/g, "$1");
}
export function spelled(sounds) { return sounds.toLowerCase().normalize("NFC").replace(/th/g, "θ").replace(/dh/g, "δ").replace(/kh/g, "χ").replace(/sh/g, "σ").replace(/gh/g, "γ").replace(/[^bθtjḥχdδrzsσṣḍṭẓʿγfqklmnh]/g, "").replace(/(.)\1+/g, "$1"); }

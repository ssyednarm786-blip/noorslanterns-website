// Two trusted copies of the Quran write a few marks with different computer letters. This turns those into one spelling,
// so that everything else has to be exactly the same.
const ONE = {
  "\u06cc": "\u064a", "\u0649": "\u064a", // ya
  "\u0640": "", "\u200a": "", "\u2060": "", // a longer line, and thin spaces that only place the small alif
  "\u0653": "\u06e4", // madd
  "\u0656": "\u08f2", "\u0657": "\u08f0", "\u065e": "\u08f1", // open tanwin
  "\u0652": "\u06df", // the small circle over a silent alif
};
export function same(text) {
  let out = "", marks = []; const put = () => { out += marks.sort().join(""); marks = []; };
  for (const c of text) { const k = ONE[c] ?? c; if (!k) continue; if (/\p{M}/u.test(k)) marks.push(k); else { put(); out += k; } }
  put(); return out;
}

// Brings the eight daily duas in by script. Nobody types the Arabic: the script counts words in a hadith, and copies them.
//
//   node bring-duas.mjs <hadith-json> <hadith-api> <husn_en.json>
//
// 1. hadith-json    github.com/AhmedBaset/hadith-json, commit 70b83d6 (the files in db/by_book/the_9_books). The game shows this one.
// 2. hadith-api     github.com/fawazahmed0/hadith-api, commit df57907 (the files ara-*.json in editions). The same hadith, by its number.
// 3. husn_en.json   github.com/wafaaelmaandy/Hisn-Muslim-Json, commit d0dcf9d: the book Fortress of the Muslim, typed by other people.
//
// The first two both come from sunnah.com, so the third one matters most: it is a separate copy. Copies 2 and 3 are kept in
// check/duas-other-copies.json, and `npm test` compares them again. If a letter is different, nothing is written.
import { readFileSync, writeFileSync } from "node:fs";
import { sameDua, tidy } from "./check/same.mjs";

// at: which hadith in the first file.  parts: [first word, how many], one for every line a child learns.
// husn: [chapter, line, first word].  Where Fortress of the Muslim has another wording, `other` says which word and why.
const DUAS = [
  { id: "waking-up", book: "bukhari", number: 6312, at: 6075, parts: [[31, 4], [35, 5]], husn: [2, 0, 0], other: { 1: "one short vowel is missing there" } },
  { id: "before-sleeping", book: "bukhari", number: 6312, at: 6075, parts: [[25, 3]], husn: [1, 6, 0], more: [1, "has “Allāhumma” in the middle, as in Bukhari 6324"] },
  { id: "before-eating", book: "tirmidhi", number: 1858, at: 1922, parts: [[41, 2]], husn: [68, 0, 5], alone: true },
  { id: "after-eating", book: "tirmidhi", number: 3458, at: 3542, parts: [[38, 6], [44, 6]], husn: [69, 0, 0] },
  { id: "leaving-home", book: "abudawud", number: 5095, at: 5097, parts: [[37, 5], [42, 6]], husn: [7, 0, 0], other: { 5: "begins with “and” there" } },
  { id: "entering-the-masjid", book: "muslim", number: 713, at: 1546, parts: [[39, 5]], husn: [10, 0, 21] },
  { id: "when-it-rains", book: "bukhari", number: 1032, at: 1004, parts: [[36, 2]], husn: [63, 0, 0], more: [0, "begins with “Allāhumma” there, as in some other narrations"] },
  { id: "after-a-sneeze", book: "bukhari", number: 6224, at: 5989, parts: [[35, 2], [42, 2], [50, 4]], husn: [76, 0, 4, 11, 19] },
];
const [, , one, two, three] = process.argv, json = (f) => JSON.parse(readFileSync(f, "utf8").replace(/^\ufeff/, "")), words = (t) => t.replace(/[\u200e\u200f"،.:()[\]ـ-]/g, " ").trim().split(/\s+/), files = {}, husn = json(three).English;
const shown = {}, others = {}; let wrong = 0; const bad = (id, ...text) => { wrong++; console.error(id, ...text); };
for (const d of DUAS) {
  const file = (key, f) => (files[key + d.book] ||= json(f).hadiths), a = words(file("a", `${one}/db/by_book/the_9_books/${d.book}.json`).find((h) => h.idInBook === d.at).arabic);
  const hit = file("b", `${two}/editions/ara-${d.book}.json`).find((h) => h.text && Math.floor(h.arabicnumber) === d.number), b = hit && words(hit.text); if (!b && !d.alone) bad(d.id, "is not in hadith-api"); // hadith-api has no text for Tirmidhi 1858
  const line = words(husn[d.husn[0]].TEXT[d.husn[1]].ARABIC_TEXT); if (d.more) line.splice(...[d.more[0], 1]);
  let next = d.husn[2]; shown[d.id] = []; others[d.id] = { api: [], husn: [] };
  d.parts.forEach(([from, count], k) => {
    const text = tidy(a.slice(from, from + count).join(" ")), api = b ? b.slice(from, from + count).join(" ") : "", start = k && d.husn[2 + k] !== undefined ? d.husn[2 + k] : next, book = line.slice(start, start + count).join(" "); next = start + count; shown[d.id].push(text); others[d.id].api.push(api); others[d.id].husn.push(book);
    if (b && sameDua(api) !== sameDua(text)) bad(d.id, "is different in hadith-api:\n ", text, "\n ", api);
    text.split(" ").forEach((w, i) => { const n = d.parts.slice(0, k).reduce((s, p) => s + p[1], 0) + i, other = book.split(" ")[i] || ""; if ((sameDua(w) !== sameDua(other)) !== !!d.other?.[n]) bad(d.id, `word ${n + 1} in Fortress of the Muslim:`, w, "/", other); });
  });
}
if (wrong) { console.error("Nothing was written."); process.exit(1); }
const write = (f, o) => writeFileSync(new URL(f, import.meta.url), JSON.stringify(o, null, 2) + "\n"); write("src/duas.json", shown); write("check/duas-other-copies.json", others);
console.log(`${DUAS.length} duas. ${DUAS.length - 1} agree with hadith-api letter by letter, and all agree with Fortress of the Muslim, except for:`); for (const d of DUAS) for (const t of [...Object.values(d.other || {}), ...(d.more ? [d.more[1]] : [])]) console.log(`  ${d.id}: ${t}`);

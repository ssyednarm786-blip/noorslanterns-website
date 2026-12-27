// Brings the Quran text in by script. Nobody types it.
//
//   node bring-quran.mjs <quran-uthmani.txt> <quran.json>
//
// 1. quran-uthmani.txt  from github.com/quranacademy/quran-text, made from Tanzil's Uthmani text. The game shows this one,
//                       because its marks are the ones the Amiri Quran font draws correctly.
// 2. quran.json         from the npm package quran-json 3.1.2, made from The Noble Qur'an Encyclopedia (quranenc.com).
//                       It is kept in check/second-copy.json, and `npm test` compares the two, letter by letter.
//
// If one letter is different, nothing is written.
import { readFileSync, writeFileSync } from "node:fs";
import { same } from "./check/same.mjs";

const SURAHS = [1, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 103];
const [, , first, second] = process.argv, lines = readFileSync(first, "utf8").split("\n"), other = JSON.parse(readFileSync(second, "utf8"));
const start = [0]; for (const s of other) start.push(start.at(-1) + s.verses.length);
const bismillah = lines[0] + " ", shown = {}, check = {}; let wrong = 0;
for (const n of SURAHS) {
  check[n] = other[n - 1].verses.map((v) => v.text);
  // In the first file, Bismillah stands before the first ayah of every surah. In Al-Fatihah it is the first ayah itself.
  shown[n] = check[n].map((_, i) => { const t = lines[start[n - 1] + i]; return n !== 1 && i === 0 && t.startsWith(bismillah) ? t.slice(bismillah.length) : t; });
  shown[n].forEach((t, i) => { if (same(t) !== same(check[n][i])) { wrong++; console.error(`Surah ${n}, ayah ${i + 1} is different:\n  ${t}\n  ${check[n][i]}`); } });
}
if (wrong) { console.error("Nothing was written."); process.exit(1); }
const one = (o) => "{\n" + Object.entries(o).map(([k, v]) => `  "${k}": ${JSON.stringify(v, null, 2).replace(/\n/g, "\n  ")}`).join(",\n") + "\n}\n";
writeFileSync(new URL("src/surahs.json", import.meta.url), one(shown)); writeFileSync(new URL("check/second-copy.json", import.meta.url), one(check));
console.log(`${SURAHS.length} surahs, ${Object.values(shown).flat().length} ayahs. Both copies agree.`);

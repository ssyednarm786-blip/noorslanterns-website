// Takes five of the Names of Allah out of KanzQuest's own list and writes src/names.js.
// The Arabic is copied by this script and never typed by hand. Run it again when that list changes:
//   node make-names.mjs <KanzQuest folder>/content/names/names.json
import { readFileSync, writeFileSync } from "node:fs";

/** Which Name shines over which place, and where it stands in the Quran. */
const PLACES = { lake: ["as_salam", "59:23"], rings: ["al_alim", "2:32"], stair: ["al_fattah", "34:26"], bridge: ["al_wahhab", "38:35"], well: ["ar_rahman", "1:1"] };
const all = JSON.parse(readFileSync(process.argv[2], "utf8")).names, neat = (t) => t.replace(/"([^"]*)"/g, "“$1”").replace(/'/g, "’");
const lines = Object.entries(PLACES).map(([place, [id, quran]]) => {
  const n = all.find((x) => x.id === id); if (!`${n.story_source} ${n.dua_source}`.includes(quran)) throw new Error(`${id}: KanzQuest does not name ${quran}`);
  return `  ${place}: { id: ${JSON.stringify(id)}, arabic: ${JSON.stringify(n.arabic)}, say: ${JSON.stringify(n.transliteration.en.replace("'", "‘"))}, means: ${JSON.stringify(neat(n.meaning.en).replace("Giver of gifts", "Giver of Gifts"))}, mission: ${JSON.stringify(neat(n.mission.en))}, quran: ${JSON.stringify(quran)} },`;
});
writeFileSync(new URL("src/names.js", import.meta.url), `// Made by make-names.mjs from KanzQuest's list. Don't change it by hand, and never type the Arabic.\nexport const NAMES = {\n${lines.join("\n")}\n};\n`);
console.log(lines.join("\n"));

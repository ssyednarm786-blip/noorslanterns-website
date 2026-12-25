// Makes jannahcraft/voices/lines.csv: every line somebody could record, who says it, and the file name to save it as.
// Put the recordings in jannahcraft/voices as MP3 files with those names, then build the game. A line with no recording
// is still read by the device's own voice. If the words change, the file name changes too.
import { build } from "esbuild";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

process.chdir(import.meta.dirname);
const out = await build({ stdin: { contents: `export { voiceId } from "./src/i18n.js"; export * from "./src/craft.js"; export { STAGES } from "./src/content.js";`, resolveDir: "." }, bundle: true, format: "esm", write: false, loader: { ".txt": "text" }, tsconfigRaw: "{}" });
const { voiceId, DEEDS, CARDS, STORIES, DUA, STAGES } = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
const arabic = new Map(readFileSync("src/ar.txt", "utf8").split("\n").filter((l) => l && !l.startsWith("#")).map((l) => l.split(" => ")));
const rows = new Map(), add = (where, who, text) => text && !text.includes("${") && !rows.has(text) && rows.set(text, [where, who]);

for (const d of DEEDS) { add(d.name, "Noor", d.see); add(d.name, d.by ?? d.who, d.ask); add(d.name, "Noor", d.run[1]?.note); add(d.name, d.by ?? d.who, d.thanks); add(d.name, "Noor", d.feel); }
for (const c of Object.values(CARDS)) add("Jannah cards", "Noor", c[0]);
for (const s of Object.values(STORIES)) for (const t of s.tell) add(`Story: ${s.title}`, "Noor", t);
add("Night of Lanterns", "Noor", DUA.say);
// What people say on the way, read out of the code.
for (const [file, where] of [["app.js", "Village and garden"], ["deeds.js", "Village and garden"], ["village.js", "Night of Lanterns"], ["levels.js", "Path of Light"]]) {
  const code = readFileSync(`src/${file}`, "utf8"), str = '"((?:[^"\\\\]|\\\\.)*)"';
  for (const m of code.matchAll(new RegExp(`(?:say|choose)\\(${str}, ${str}`, "g"))) add(where, m[1], m[2]);
  for (const m of code.matchAll(new RegExp(`noorSays\\(${str}`, "g"))) add(where, "Noor", m[1]);
}
for (const s of STAGES) { add(`Telling ${s.n}: ${s.stage}`, "Noor", s.verse?.say); for (const t of s.tell) add(`Telling ${s.n}: ${s.stage}`, "Noor", t[0]); }

const cell = (t) => `"${String(t).replaceAll('"', '""')}"`, lines = [["Where", "Who speaks", "English", "English file", "Arabic", "Arabic file"].map(cell).join(",")];
const strip = (t) => t.replace(/ Ours is a little one\..*$/, ""), tail = " قطعتنا صغيرة، وما في الجنة أجمل من كل ما نستطيع أن نبنيه.";
for (const [en, [where, who]] of rows) { const ar = arabic.get(en) ?? (strip(en) !== en ? arabic.get(strip(en)) + tail : ""); lines.push([where, who, en, `${voiceId(en)}.mp3`, ar, ar ? `${voiceId(ar)}.mp3` : ""].map(cell).join(",")); }
mkdirSync("voices", { recursive: true });
writeFileSync("voices/lines.csv", "\uFEFF" + lines.join("\n") + "\n");
console.log(`${rows.size} lines to record, ${[...rows.keys()].filter((t) => !arabic.has(t) && strip(t) === t).length} without Arabic. See voices/lines.csv.`);

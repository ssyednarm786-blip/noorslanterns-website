// Builds the game into jannahcraft/out. See README.md in this folder.
import { build } from "esbuild";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

process.chdir(import.meta.dirname);
const site = "../public/fonts/";
const FONTS = [
  ["Alegreya Sans", 400, site + "alegreya-sans-latin-400-normal.woff2", "alegreya-sans-400.woff2"],
  ["Alegreya Sans", 700, site + "alegreya-sans-latin-700-normal.woff2", "alegreya-sans-700.woff2"],
  ["Baloo Bhaijaan 2", "400 800", site + "baloo-bhaijaan-2-latin.woff2", "baloo-bhaijaan-2.woff2"],
  ["Baloo Bhaijaan 2", "400 800", "fonts/baloo-bhaijaan-2-arabic.woff2", "baloo-bhaijaan-2-arabic.woff2", "U+0600-06FF,U+0750-077F,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDF9,U+FDFC-FDFF,U+FE70-FEFC"],
  ["Amiri Quran", 400, "node_modules/@fontsource/amiri-quran/files/amiri-quran-arabic-400-normal.woff2", "amiri-quran.woff2"],
];
mkdirSync("out/fonts", { recursive: true });
for (const [, , from, name] of FONTS) copyFileSync(from, "out/fonts/" + name);
await build({ entryPoints: ["src/app.js"], bundle: true, minify: true, format: "iife", target: "es2021", outfile: "out/game.js", legalComments: "none", charset: "utf8", tsconfigRaw: "{}", loader: { ".txt": "text" } });
const faces = FONTS.map(([family, weight, , name, range]) => `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(fonts/${name}) format("woff2")${range ? `;unicode-range:${range}` : ""}}`).join("");
writeFileSync("out/style.css", faces + "\n" + readFileSync("src/style.css", "utf8"));
copyFileSync("LICENSES.txt", "out/LICENSES.txt");
// Recorded voices, when there are any. voices.mjs lists the lines and their file names.
rmSync("out/voices", { recursive: true, force: true });
mkdirSync("out/voices", { recursive: true });
const voices = existsSync("voices") ? readdirSync("voices").filter((f) => /^[0-9a-f]{8}\.mp3$/.test(f)) : [];
for (const f of voices) copyFileSync(`voices/${f}`, `out/voices/${f}`);
writeFileSync("out/voices/index.json", JSON.stringify(voices.map((f) => f.slice(0, 8))));
writeFileSync("out/index.html", `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>JannahCraft</title>
<meta name="description" content="Do good deeds, earn new pieces, and build a garden inspired by the gardens of Paradise.">
<link rel="stylesheet" href="style.css">
</head>
<body>
${readFileSync("src/body.html", "utf8")}<script src="game.js" defer></script>
</body>
</html>
`);
console.log("Built. Next: node scripts/add-game.mjs jannahcraft jannahcraft/out");

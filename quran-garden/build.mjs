// Builds the game into quran-garden/out. See README.md in this folder.
//   node build.mjs           the game, for the website
//   node build.mjs --single  the whole game in one file, to send to somebody
import { build } from "esbuild";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

process.chdir(import.meta.dirname);
const FONTS = [
  ["Alegreya Sans", 400, "../public/fonts/alegreya-sans-latin-400-normal.woff2", "alegreya-sans-400.woff2"],
  ["Alegreya Sans", 700, "../public/fonts/alegreya-sans-latin-700-normal.woff2", "alegreya-sans-700.woff2"],
  ["Rakkas", 400, "../public/games/before-the-bridge/rakkas.woff2", "rakkas.woff2"],
  ["Salawat", "400 700", "../public/games/before-the-bridge/salawat.woff2", "salawat.woff2", "U+FDFA"],
  ["Alegreya Sans", 400, "fonts/alegreya-sans-letters.woff2", "alegreya-sans-letters.woff2", "U+0100-02FF,U+1E00-1EFF"], // ā, ḥ, ʿ and the other letters of the English spelling
  ["Alegreya Sans", 700, "fonts/alegreya-sans-letters.woff2", "alegreya-sans-letters.woff2", "U+0100-02FF,U+1E00-1EFF"],
  ["Amiri Quran", 400, "fonts/amiri-quran.woff2", "amiri-quran.woff2"], // the Quran
  ["Amiri", 400, "fonts/amiri.woff2", "amiri.woff2", "U+0600-06FF,U+200C-200F"], // the duas
];
const single = process.argv.includes("--single");
if (!single) { rmSync("out", { recursive: true, force: true }); mkdirSync("out", { recursive: true }); for (const [, , from, name] of FONTS) copyFileSync(from, "out/" + name); copyFileSync("LICENSES.txt", "out/LICENSES.txt"); }
const made = await build({ entryPoints: ["src/app.js"], bundle: true, minify: true, format: "iife", target: "es2022", write: false, outfile: "out/game.js", legalComments: "none", charset: "utf8", tsconfigRaw: "{}", nodePaths: ["node_modules"] });
const game = made.outputFiles[0].text, faces = FONTS.map(([family, weight, from, name, range]) => `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(${single ? "data:font/woff2;base64," + readFileSync(from).toString("base64") : name}) format("woff2")${range ? `;unicode-range:${range}` : ""}}`).join(""), style = faces + "\n" + readFileSync("src/style.css", "utf8");
const page = (css, js) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Quran Garden</title>
<meta name="description" content="Grow a garden by learning short surahs and daily duas. After every step, dig a channel and bring the water to your tree.">
${css}
</head>
<body>
${readFileSync("src/body.html", "utf8")}${js}
</body>
</html>
`;
if (single) { mkdirSync("out-single", { recursive: true }); writeFileSync("out-single/Quran Garden.html", page(`<style>${style}</style>`, `<script>${game.replace(/<\/script/g, "<\\/script")}</script>`)); console.log("Built out-single/Quran Garden.html"); }
else { writeFileSync("out/game.js", game); writeFileSync("out/style.css", style); writeFileSync("out/index.html", page('<link rel="stylesheet" href="style.css">', '<script src="game.js" defer></script>')); console.log(`Built, ${(game.length / 1024).toFixed(0)} KB. Next: node scripts/add-game.mjs quran-garden quran-garden/out`); }

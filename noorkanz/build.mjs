// Builds the NoorKanz page into public/NoorKanzconsultancy. See README.md in this folder.
//   npm run build            the real page
//   node build.mjs <folder>  a copy with the testing hooks, for a folder outside the website
import { build } from "esbuild";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { SESSION } from "../src/data/market.ts";
import { CONTACT_EMAIL } from "../src/data/plans.ts";
import { HOURS, PER_WEEK } from "../server/times.ts";
import { BENCHES, ISSUES, card } from "./src/words.js";

const testing = process.argv[2] && resolve(process.argv[2]);
process.chdir(import.meta.dirname);
const out = testing ?? "../public/NoorKanzconsultancy";
mkdirSync(join(out, "fonts"), { recursive: true });

// The price, the hours and the email come from the same places the Shop uses, so they can never disagree.
const FACTS = { EMAIL: CONTACT_EMAIL, PRICE: `$${SESSION.price / 100}`, MINUTES: SESSION.minutes, HOURS: HOURS.join(" or ").replace(/$/, " am"), WEEK: PER_WEEK };
// The first screen is complete before any script runs: the problem cards and the first workbench are part of the page.
FACTS.CARDS = ISSUES.slice(0, 5).map((x, i) => card(x, i, i ? 0 : 1)).join("");
FACTS.OWN = card(ISSUES[5], 5, 0);
BENCHES[0].forEach((words, i) => { FACTS["B" + i] = words; });
const body = readFileSync("src/body.html", "utf8").replace(/\{\{(\w+)\}\}/g, (_, name) => { if (!(name in FACTS)) throw new Error("Unknown fact: " + name); return FACTS[name]; });

const FONTS = [["Atkinson Hyperlegible", 400, "atkinson-hyperlegible"], ["Atkinson Hyperlegible", 700, "atkinson-hyperlegible"], ["Reem Kufi", 600, "reem-kufi"]];
const faces = FONTS.map(([family, weight, name]) => {
  const file = `${name}-${weight}.woff2`;
  copyFileSync(`node_modules/@fontsource/${name}/files/${name}-latin-${weight}-normal.woff2`, join(out, "fonts", file));
  return `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(fonts/${file}) format("woff2")}`;
}).join("");
await build({ entryPoints: ["src/app.js"], bundle: true, minify: true, format: "iife", target: "es2020", outfile: join(out, "game.js"), legalComments: "none", charset: "utf8", tsconfigRaw: "{}", define: { __TEST__: String(Boolean(testing)) } });
writeFileSync(join(out, "style.css"), faces + "\n" + readFileSync("src/style.css", "utf8"));
writeFileSync(join(out, "LICENSES.txt"), ["This page uses these open works.", ...[["three.js", "three/LICENSE"], ["Atkinson Hyperlegible", "@fontsource/atkinson-hyperlegible/LICENSE"], ["Reem Kufi", "@fontsource/reem-kufi/LICENSE"]].map(([name, file]) => `=== ${name} ===\n${readFileSync("node_modules/" + file, "utf8").trim()}`)].join("\n\n") + "\n");

for (const picture of ["shop.webp", "shop-phone.webp"]) copyFileSync("pictures/" + picture, join(out, picture));

const title = "NoorKanz Workflow AI", about = "AI workflows, custom bots and games for small businesses. Build your busy day in a tiny moonlit shop, and see where some help could begin.";
writeFileSync(join(out, "index.html"), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${about}">
<meta name="theme-color" content="#0c0e2a">
<link rel="canonical" href="https://noorslanterns.com/NoorKanzconsultancy/">
<link rel="icon" href="/images/icon-48.png">
<meta property="og:type" content="website">
<meta property="og:title" content="What’s eating your day?">
<meta property="og:site_name" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="https://noorslanterns.com/NoorKanzconsultancy/">
<meta property="og:image" content="https://noorslanterns.com/images/noorkanz-share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="style.css">
</head>
<body data-mail="${CONTACT_EMAIL}">
${body}<script src="game.js" defer></script>
</body>
</html>
`);
console.log(`Built ${testing ?? "public/NoorKanzconsultancy"}.`);

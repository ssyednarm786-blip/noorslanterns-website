// Runs after "next build". Keeps old addresses working and checks the result can be hosted.
import { copyFileSync, existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { GAMES } from "../src/data/games.ts";

const out = resolve(dirname(fileURLToPath(import.meta.url)), "..", "out");
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1) + " MB";

// The app stores and older links use these exact addresses.
for (const page of ["privacy", "support", "terms", "cookies"]) copyFileSync(join(out, page, "index.html"), join(out, page + ".html"));

const files = readdirSync(out, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name));
let total = 0;
for (const file of files) {
  const size = statSync(file).size;
  total += size;
  if (size > 100 * 1024 * 1024) { console.error(`\n  ${relative(out, file)} is ${mb(size)}. GitHub refuses files over 100 MB.\n`); process.exit(1); }
  if (size > 25 * 1024 * 1024) console.warn(`  Careful: ${relative(out, file)} is ${mb(size)}. Cloudflare Pages refuses files over 25 MB.`);
}

console.log("\n  Games in this build:");
for (const g of GAMES) {
  const page = join(out, "games", g.slug, "index.html");
  const live = existsSync(page);
  if (live && !readFileSync(page, "utf8").includes("noor-bridge.js")) { console.error(`\n  ${g.title} was copied in by hand, so it cannot pay gems. Use: node scripts/add-game.mjs ${g.slug} "<folder>"\n`); process.exit(1); }
  console.log(`    ${live ? "ready  " : "waiting"}  ${g.title}`);
}
console.log(`\n  ${files.length} files, ${mb(total)}. The finished site is in the out folder.\n`);

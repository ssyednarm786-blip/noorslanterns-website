// Puts a game build into the site.
//
//   node scripts/add-game.mjs <slug> "<folder with the exported game>"
//
// Works with a Godot 4 web export (index.html, .js, .wasm, .pck), with the packed KanzQuest
// folder (engine.bin and game.bin), and with any other HTML5 game that has an index.html.
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import { GAMES } from "../src/data/games.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const stop = (message) => { console.error(`\n  ${message}\n`); process.exit(1); };
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1) + " MB";

const [slug, folder] = process.argv.slice(2);
if (!slug || !folder) stop('Use it like this: node scripts/add-game.mjs kanzquest "C:\\path\\to\\web-export"');
const game = GAMES.find((g) => g.slug === slug);
if (!game) stop(`There is no game called "${slug}" in src/data/games.ts. Add it there first. Known games: ${GAMES.map((g) => g.slug).join(", ")}.`);
const from = resolve(folder);
if (!existsSync(from) || !statSync(from).isDirectory()) stop(`This folder does not exist: ${from}`);
const to = join(root, "public", "games", slug);
if (from === to || from.startsWith(to + sep) || to.startsWith(from + sep)) stop("Choose the folder your game was exported to, not a folder inside this website.");

const files = readdirSync(from);
const find = (test) => files.find(test);
const read = (name) => readFileSync(join(from, name));

const isPacked = files.includes("engine.bin") && files.includes("game.bin");
const wasmFile = find((f) => f.endsWith(".wasm") && !f.endsWith(".side.wasm"));
const isGodot = isPacked || !!wasmFile;

// Read and check everything first, so a bad export never replaces a working game.
let write;
let size = 0;

if (isGodot) {
  const pckFile = isPacked ? "game.bin" : find((f) => f.endsWith(".pck"));
  if (!pckFile) stop("There is no .pck file next to the .wasm. In Godot, export the whole project for Web, not only a template.");
  const name = isPacked ? find((f) => f.endsWith(".js") && !f.includes(".audio."))?.slice(0, -3) : wasmFile.slice(0, -5);
  if (!name || !files.includes(name + ".js")) stop("The engine .js file is missing from this folder. Export the game again.");
  const html = files.includes("index.html") ? read("index.html").toString() : "";
  if (files.includes(name + ".worker.js") || /GODOT_THREADS_ENABLED\s*=\s*true/.test(html))
    stop("This build was exported with Thread Support on, which will not run on GitHub Pages.\n  In Godot: Project > Export > Web > turn Thread Support off, then export again.");
  if (find((f) => f.endsWith(".side.wasm")))
    stop("This build was exported with Extensions Support on, which this site cannot load. Turn it off in the Web preset and export again.");

  const isZipped = (buffer) => buffer[0] === 0x1f && buffer[1] === 0x8b;
  const unpack = (buffer) => (isZipped(buffer) ? gunzipSync(buffer) : buffer);
  const pack = (buffer) => (isZipped(buffer) ? buffer : gzipSync(buffer, { level: 9 }));
  const [wasmRaw, pckRaw] = [read(isPacked ? "engine.bin" : wasmFile), read(pckFile)];
  const [wasm, pck] = [unpack(wasmRaw), unpack(pckRaw)];
  if (wasm.subarray(0, 4).toString("latin1") !== "\0asm") stop("The .wasm file is damaged or incomplete. Export the game again.");
  if (pck.subarray(0, 4).toString("latin1") !== "GDPC") stop("The .pck file is damaged, or it is encrypted. Export the game again without encryption.");

  if (!isPacked) console.log("  Packing the game. This takes a few seconds.");
  const out = { "engine.bin": pack(wasmRaw), "game.bin": pack(pckRaw) };
  for (const f of files) if (f === name + ".js" || /\.worklet\.js$/.test(f)) out[f] = read(f);

  // The list of drawing programs to prepare in the background (tools/web/collect.mjs in the game project).
  const surfaces = find((f) => f === "surfaces.bin" || f === "surfaces.json");
  if (surfaces) out["surfaces.bin"] = pack(read(surfaces));

  // The extensions the engine switches on. The shell has to switch on the same ones (see game-shell.html).
  const known = read(name + ".js").toString().match(/getEmscriptenSupportedExtensions=\w+=>\{var supportedExtensions=(\[[^\]]*\])/);
  if (surfaces && !known) stop("The list of extensions was not found in the engine .js file, so stories would freeze while they open. Look for getEmscriptenSupportedExtensions in it.");
  const extensions = known ? JSON.parse(known[1]).filter((e) => !/lose_context|debug/.test(e)) : [];

  const adapterFile = join(root, "scripts", "adapters", slug + ".js");
  if (existsSync(adapterFile)) out["adapter.js"] = readFileSync(adapterFile);

  const hash = createHash("sha256");
  for (const key of Object.keys(out).sort()) hash.update(key).update(out[key]);
  const version = hash.digest("hex").slice(0, 10);

  const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const fill = {
    TITLE: escape(game.title),
    CONFIG: JSON.stringify({ name, version, wasmSize: wasm.length, pckSize: pck.length, surfaces: !!surfaces, extensions: surfaces ? extensions : undefined }),
    ENGINE: `${encodeURI(name)}.js?v=${version}`,
    ADAPTER: out["adapter.js"] ? `<script src="adapter.js?v=${version}"></script>` : "",
  };
  out["index.html"] = readFileSync(join(root, "scripts", "game-shell.html"), "utf8").replace(/\{\{(\w+)\}\}/g, (_, key) => fill[key]);
  size = Object.values(out).reduce((sum, data) => sum + Buffer.byteLength(data), 0);
  const big = Object.entries(out).find(([, data]) => data.length > 25 * 1024 * 1024);
  if (big) console.warn(`  Careful: ${big[0]} is ${mb(big[1].length)}. Cloudflare Pages refuses files over 25 MB. GitHub Pages allows up to 100 MB.`);
  write = () => { for (const [file, data] of Object.entries(out)) writeFileSync(join(to, file), data); };
} else {
  if (!files.includes("index.html")) stop("This folder has no index.html, so there is nothing to open. Choose the folder that holds the exported game.");
  let html = read("index.html").toString();
  if (!html.includes("noor-bridge.js")) {
    const tag = '<script src="/sdk/noor-bridge.js"></script>';
    html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (head) => `${head}\n${tag}`) : `${tag}\n${html}`;
  }
  write = () => {
    cpSync(from, to, { recursive: true, filter: (path) => !/^(\.git|node_modules)$/.test(basename(path)) });
    writeFileSync(join(to, "index.html"), html);
  };
}

rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });
write();
console.log(`\n  ${game.title} is in ${relative(root, to)}${size ? ` (${mb(size)} to download)` : ""}.`);
if (!process.env.npm_lifecycle_event) console.log("  Try it: npm run dev, then open http://localhost:3000/play/" + slug + "/\n");
if (!game.quests.length) console.log(`  It has no quests yet, so it cannot pay Noor Gems. Add them to src/data/games.ts.\n`);

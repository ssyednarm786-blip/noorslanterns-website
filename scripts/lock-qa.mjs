// Locks the full testing build of KanzQuest with a username and password, for noorslanterns.com/play/kanzquestqa/
//
//   QA_USER=... QA_PASSWORD=... node scripts/lock-qa.mjs "<folder with the kanzQuestqa web export>"
//
// To change the username or password, run it again with new ones. Never write them in this project:
// it is public. The game file is encrypted (AES-256-GCM), so the project and the page are safe to share.
import { createCipheriv, pbkdf2Sync, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const stop = (message) => { console.error(`\n  ${message}\n`); process.exit(1); };
const page = join(resolve(dirname(fileURLToPath(import.meta.url)), ".."), "kanzquestqa");
const clean = (text) => (text ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
const [user, password] = [clean(process.env.QA_USER), clean(process.env.QA_PASSWORD)];
const folder = process.argv[2];
if (!folder || !user) stop("Set QA_USER and QA_PASSWORD, and give the folder of the web export.");
if (password.length < 14) stop("Use a password with at least 14 letters and numbers. Anyone can download the locked file and try to guess it.");

const pck = readFileSync(join(resolve(folder), "index.pck"));
if (pck.subarray(0, 4).toString("latin1") !== "GDPC") stop("index.pck is damaged. Export the game again.");
const wasm = readFileSync(join(resolve(folder), "index.wasm"));
const salt = randomBytes(16), iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", pbkdf2Sync(`${user}\n${password}`, salt, 600000, 32, "sha256"), iv);
const locked = Buffer.concat([salt, iv, cipher.update(gzipSync(pck, { level: 9 })), cipher.final(), cipher.getAuthTag()]);
writeFileSync(join(page, "game.lock"), locked);
writeFileSync(join(page, "engine.bin"), gzipSync(wasm, { level: 9 }));

const file = join(page, "index.html");
writeFileSync(file, readFileSync(file, "utf8")
  .replace(/const VERSION = "[^"]*"/, `const VERSION = "${salt.toString("hex").slice(0, 8)}"`)
  .replace(/const SIZES = \{[^}]*\}/, `const SIZES = {"index.wasm": ${wasm.length}, "index.pck": ${pck.length}}`));
console.log(`\n  Locked. The page is ready in kanzquestqa (${(locked.length / 1048576).toFixed(1)} MB game).\n`);

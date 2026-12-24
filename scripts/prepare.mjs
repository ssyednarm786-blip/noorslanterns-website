// Runs by itself before "npm run dev" and "npm run build".
// Takes the released KanzQuest build from the KanzQuest folder, exactly as the game project
// delivers it, and puts it in the site with the loading screen, mute button and gem link.
import { execFileSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
execFileSync(process.execPath, [join(root, "scripts", "add-game.mjs"), "kanzquest", join(root, "KanzQuest")], { stdio: "inherit" });

// One tip link for the website and the game.
copyFileSync(join(root, "tip-link.js"), join(root, "public", "tip-link.js"));

// The locked page for testers, if this branch has it.
const testing = join(root, "public", "KanzQuest-testing");
rmSync(testing, { recursive: true, force: true });
if (existsSync(join(root, "KanzQuest-testing"))) cpSync(join(root, "KanzQuest-testing"), testing, { recursive: true });

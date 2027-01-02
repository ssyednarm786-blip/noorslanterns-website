import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { SAVED } from "../src/data/legal.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const code = execFileSync("git", ["ls-files", "src", "public/games", "scripts/adapters", "jannahcraft/src", "ramadan-bazaar/src", "quran-garden/src", "sky-of-noor/src", "noorkanz/src", "hologram/src", "public/hologram", "kanzquestqa/index.html"], { cwd: root, encoding: "utf8" })
  .split("\n").filter((f) => /\.(tsx?|m?js|html)$/.test(f) && !/three\.min\.js$|games\/jannahcraft\/game\.js$/.test(f)).map((f) => [f, read(f)]);

test("the cookies policy is true: no cookies, and everything saved is on the list", () => {
  const listed = SAVED.map((s) => s.key).concat("path-of-light-1");
  for (const [file, text] of code) {
    assert.ok(!text.includes("document.cookie"), `${file} uses a cookie`);
    const names = [...text.matchAll(/(?:localStorage|sessionStorage)\.[gs]etItem\(["']([^"']+)["']/g), ...text.matchAll(/\b(?:KEY|KEEP) ?= ?["']([^"']+)["']/g), ...text.matchAll(/new Save\(["']([^"']+)["']/g), ...text.matchAll(/indexedDB\.open\(["']([^"']+)["']/g)].map((m) => m[1]);
    for (const name of names) assert.ok(listed.includes(name), `${file} saves "${name}", which is not in src/data/legal.ts`);
  }
});

test("the privacy policy is true: no tracking tools, and no outside address that it does not name", () => {
  for (const [file, text] of code) {
    assert.ok(!/google-analytics|googletagmanager|gtag\(|fbq\(|hotjar|plausible\.io|doubleclick/i.test(text), `${file} has a tracking tool`);
    for (const [, host] of text.matchAll(/fetch\([`"']https?:\/\/([^/`"']+)/g)) assert.equal(host, "formsubmit.co", `${file} sends something to ${host}`);
  }
});

test("the policies are easy to find, and their license files exist", () => {
  const foot = read("src/components/shelf/ShelfFoot.tsx"), help = read("src/app/help/page.tsx");
  assert.match(foot, /<Link href="\/help\/">\{HELP_NAME\}<\/Link>/); assert.match(read("src/data/legal.ts"), /HELP_NAME = "Privacy/, "the one link in the foot says Privacy, and it is on every page");
  for (const page of ["privacy", "terms", "cookies"]) assert.ok(help.includes(`href="/${page}/"`), page);
  for (const [, file] of read("src/app/terms/page.tsx").matchAll(/href="(\/[^"]+\.txt)"/g)) assert.ok(existsSync(new URL(`public${file}`, root)), file);
});

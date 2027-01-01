import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { FIRST_NAME, NAME_FIRST, NAME_SECOND } from "../src/data/explorer.ts";
import { ITEMS, OUTFIT_COLORS, SKIN_TONES } from "../src/data/shop.ts";

const at = (f) => new URL("../" + f, import.meta.url), read = (f) => readFileSync(at(f), "utf8");
const page = read("src/components/AvatarStudio.tsx"), store = read("src/lib/store.ts"), dir = "public/images/explorer/";

test("everything an explorer can wear has its two pictures, and no picture is left over", () => {
  const wanted = ["bg", ...OUTFIT_COLORS.map((c) => `body-${c.id}`), ...SKIN_TONES.map((_, i) => `skin-${i}`), ...ITEMS.map((i) => i.id).filter((id) => !id.endsWith("-none"))].map((id) => `${id}.webp`).sort();
  for (const folder of [dir, dir + "small/"]) assert.deepEqual(readdirSync(at(folder)).filter((f) => f.endsWith(".webp")).sort(), wanted, folder);
});

test("a new explorer wears free things, and has a name from the two lists", () => {
  const start = store.slice(store.indexOf("look: {", store.indexOf("const START")), store.indexOf("gems: {", store.indexOf("const START")));
  for (const slot of ["head", "cloak", "lantern", "pet", "mount"]) {
    const id = start.match(new RegExp(`${slot}: "([^"]+)"`))[1];
    assert.equal(ITEMS.find((i) => i.id === id && i.slot === slot)?.price, 0, id);
  }
  assert.ok(NAME_FIRST.includes(FIRST_NAME[0]) && NAME_SECOND.includes(FIRST_NAME[1]));
});

test("the explorer page stays as the owner approved it", () => {
  assert.deepEqual([...page.matchAll(/<h[12]>([^{<]*?)<\/h[12]>/g)].map((m) => m[1]), ["My explorer", "Explorer name", "Say something kind"]);
  for (const label of ["Outfit color", "Skin color"]) assert.ok(page.includes(`label="${label}"`), label);
  assert.equal((page.match(/<Link /g) ?? []).length, 1, "one link, to earn beads. Ask the owner before adding another");
  assert.match(read("src/app/avatar/page.tsx"), /There is no open chat\. An explorer can only say the kind things above\./);
});

test("beads are earned and never sold, and nobody types a name", () => {
  assert.match(page, /Golden beads come from finishing quests, and they are never sold\./);
  assert.doesNotMatch(page, /<input|\$\d|\/shop\/|\/subscribe\//);
  assert.match(page, /a wooden peg doll with no face/);
  assert.ok(!existsSync(at("src/components/Avatar.tsx")));
});

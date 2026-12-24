// Writes supabase/seed.sql from src/data, so the database and the site always agree on what a
// quest pays and what an item costs. Run it after changing games.ts or shop.ts:  npm run make-seed
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { GAMES } from "../src/data/games.ts";
import { ITEMS } from "../src/data/shop.ts";

const q = (value) => (typeof value === "number" ? value : `'${String(value).replaceAll("'", "''")}'`);
const insert = (table, key, columns, rows) => {
  const update = columns.filter((c) => !key.includes(c)).map((c) => `${c} = excluded.${c}`).join(", ");
  return `insert into public.${table} (${columns.join(", ")}) values\n${rows.map((r) => "  (" + columns.map((_, i) => q(r[i])).join(", ") + ")").join(",\n")}\non conflict (${key.join(", ")}) do update set ${update};\n`;
};

export const seed = () => [
  "-- Made by scripts/make-seed.mjs from src/data. Do not edit by hand. Safe to run again.\n",
  insert("games", ["slug"], ["slug", "title"], GAMES.map((g) => [g.slug, g.title])),
  insert("quests", ["game_slug", "id"], ["game_slug", "id", "name", "gems", "learns", "skill"], GAMES.flatMap((g) => g.quests.map((x) => [g.slug, x.id, x.name, x.gems, x.learns, x.skill]))),
  insert("items", ["id"], ["id", "slot", "name", "price"], ITEMS.map((i) => [i.id, i.slot, i.name, i.price])),
].join("\n");

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(fileURLToPath(new URL("../supabase/seed.sql", import.meta.url)), seed());
  console.log("  supabase/seed.sql is up to date.");
}

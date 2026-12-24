// Runs the real schema in a small Postgres and tries to cheat.
import { PGlite } from "@electric-sql/pglite";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test, { before } from "node:test";

const file = (path) => readFileSync(new URL("../supabase/" + path, import.meta.url), "utf8");
const MUM = "00000000-0000-0000-0000-000000000001";
const OTHER = "00000000-0000-0000-0000-000000000002";
let db, child;

/** Runs one query as a signed-in parent, the way Supabase does. */
async function as(user, sql, args = []) {
  return db.transaction(async (tx) => {
    await tx.query("select set_config('test.uid', $1, true)", [user]);
    await tx.exec("set local role authenticated");
    return (await tx.query(sql, args)).rows;
  });
}
const refused = (promise, why) => assert.rejects(promise, why);

before(async () => {
  db = await PGlite.create();
  // The parts Supabase already has, including its habit of granting everything by default.
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth; create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated; grant execute on function auth.uid() to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant all on functions to anon, authenticated;
    insert into auth.users values ('${MUM}'), ('${OTHER}');`);
  await db.exec(file("schema.sql"));
  await db.exec(file("seed.sql"));
  await db.exec(file("seed.sql")); // must be safe to run twice
  await as(MUM, "insert into families (id) values ($1)", [MUM]);
  await as(OTHER, "insert into families (id) values ($1)", [OTHER]);
});

test("no child can be added before parental consent", async () => {
  const add = () => as(MUM, "insert into explorers (family_id, first_word, second_word) values ($1, 'Kind', 'Falcon') returning id", [MUM]);
  await refused(add(), /row-level security/);
  await refused(as(MUM, "update families set consent_at = now()"), /permission denied/);
  await db.query("update families set consent_at = now(), consent_method = 'card' where id = $1", [MUM]);
  child = (await add())[0].id;
  assert.ok(child);
});

test("real names cannot be stored", () =>
  refused(as(MUM, "insert into explorers (family_id, first_word, second_word) values ($1, 'Aisha', 'Khan')", [MUM]), /check constraint/));

test("a quest pays the catalogue amount, once", async () => {
  const finish = () => as(MUM, "select * from complete_quest($1, 'kanzquest', 'first-trickle')", [child]);
  assert.deepEqual(await finish(), [{ paid: 20, balance: 20 }]);
  assert.deepEqual(await finish(), [{ paid: 0, balance: 20 }]);
  await refused(as(MUM, "select * from complete_quest($1, 'kanzquest', 'made-up')", [child]), /No such quest/);
});

test("items need enough gems, and are bought once", async () => {
  await refused(as(MUM, "select buy_item($1, 'kufi-embroidered')", [child]), /Not enough gems/);
  await refused(as(MUM, `update explorers set look = look || '{"head":"kufi-embroidered"}'`), /cannot wear/);
  await as(MUM, "select complete_quest($1, 'kanzquest', 'water-chest')", [child]);
  assert.deepEqual(await as(MUM, "select buy_item($1, 'kufi-embroidered') as left", [child]), [{ left: 30 }]);
  assert.deepEqual(await as(MUM, "select buy_item($1, 'kufi-embroidered') as left", [child]), [{ left: 30 }]);
  await as(MUM, `update explorers set look = look || '{"head":"kufi-embroidered"}'`);
  assert.deepEqual(await as(MUM, "select gems_balance, gems_lifetime from explorers"), [{ gems_balance: 30, gems_lifetime: 70 }]);
  assert.deepEqual(await as(MUM, "select sum(change)::int as total from gem_ledger"), [{ total: 30 }]);
});

test("nobody can write gems, quests, items or paid plans directly", async () => {
  await refused(as(MUM, "update explorers set gems_balance = 9999, gems_lifetime = 9999"), /permission denied/);
  await refused(as(MUM, "insert into quest_completions (explorer_id, game_slug, quest_id) values ($1, 'kanzquest', 'water-wheel')", [child]), /permission denied/);
  await refused(as(MUM, "insert into explorer_items (explorer_id, item_id) values ($1, 'mount-horse')", [child]), /permission denied/);
  await refused(as(MUM, "insert into entitlements (family_id, kind, source) values ($1, 'pass', 'gift')", [MUM]), /permission denied/);
  await refused(as(MUM, "update items set price = 0"), /permission denied/);
});

test("another family sees and changes nothing", async () => {
  for (const table of ["explorers", "quest_completions", "explorer_items", "gem_ledger", "play_days", "game_saves"])
    assert.deepEqual(await as(OTHER, `select * from ${table}`), [], table);
  await refused(as(OTHER, "select complete_quest($1, 'kanzquest', 'water-wheel')", [child]), /Not your explorer/);
  await refused(as(OTHER, "select buy_item($1, 'turban')", [child]), /Not your explorer/);
  await refused(as(OTHER, "insert into game_saves (explorer_id, game_slug, data) values ($1, 'kanzquest', '{}')", [child]), /row-level security/);
  await as(OTHER, "delete from explorers");
  assert.equal((await as(MUM, "select id from explorers")).length, 1);
});

test("play time adds up and saves can be updated", async () => {
  const add = (n) => as(MUM, "select add_play_time($1, current_date, $2) as s", [child, n]);
  await add(5);
  assert.deepEqual(await add(60), [{ s: 65 }]);
  await refused(add(5000), /Not a real play time/);
  await as(MUM, "insert into game_saves (explorer_id, game_slug, data) values ($1, 'kanzquest', '{\"a\":1}')", [child]);
  await as(MUM, "update game_saves set data = '{\"a\":2}', updated_at = now()");
  assert.deepEqual(await as(MUM, "select data from game_saves"), [{ data: { a: 2 } }]);
});

test("visitors who are not signed in can only read the catalogue", async () => {
  const anon = (sql) => db.transaction(async (tx) => { await tx.exec("set local role anon"); return (await tx.query(sql)).rows; });
  assert.ok((await anon("select * from quests")).length > 0);
  await refused(anon("select * from explorers"), /permission denied/);
  await refused(anon(`select complete_quest('${child}', 'kanzquest', 'water-wheel')`), /permission denied/);
});

test("deleting an explorer removes everything about them", async () => {
  await as(MUM, "delete from explorers where id = $1", [child]);
  for (const table of ["quest_completions", "explorer_items", "gem_ledger", "play_days", "game_saves"])
    assert.equal((await db.query(`select * from ${table}`)).rows.length, 0, table);
});

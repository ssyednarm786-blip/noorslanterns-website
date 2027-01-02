// The paid files. They sit in private storage, and the only way out is through a signed link to a paid order.
import { PICK } from "../src/data/envelopes.ts";
import { chosen, envelope, product } from "../src/lib/market.ts";
import type { Env, Files } from "./env.ts";

/** Written by scripts/shop-files.mjs when the files are uploaded. */
export type Stored = { key: string; name: string; type: string; size: number; crc: number };
export type Manifest = Record<string, Stored[]>;

export const manifest = async (env: Env): Promise<Manifest> => ((await env.SHOP_FILES?.get("manifest", { type: "json" })) as Manifest | null) ?? {};
/** Finished and uploaded. Nothing else can be sold. */
export const openItems = (all: Manifest) => Object.keys(all).filter((id) => (envelope(id) ? PICK.ready : product(id)?.ready) && all[id].length > 0);

export const folder = (id: string) => ((envelope(id) ?? product(id))?.name ?? id).normalize("NFKD").replace(/[^A-Za-z0-9 -]/g, "").replace(/\s+/g, " ").trim();

/** What a file is called once it is on somebody's computer */
export const fileName = (f: { name: string; key: string }) => `${f.name.replace(/ \((PDF|PNG)\)$/, "").normalize("NFKD").replace(/[^A-Za-z0-9 .-]/g, "").trim()}${f.key.slice(f.key.lastIndexOf("."))}`;

/** The envelopes in an order, sorted by paper and ink, so people can open one folder and print it. Only the ones they chose are in here. */
export function envelopeSets(all: Manifest, ids: string[]) {
  const mine = chosen(ids).flatMap((id) => (all[id] ?? []).map((f) => ({ ...f, id })));
  return [...new Set(mine.map((f) => f.name))].map((name) => {
    const files = mine.filter((f) => f.name === name), label = fileName(files[0]).replace(/\.\w+$/, "");
    return { name: name.replace("(PDF)", "(ZIP)"), label, files: files.map((f) => ({ ...f, path: `${folder(f.id)}${f.key.slice(f.key.lastIndexOf("."))}` })) };
  });
}

const number = (size: 2 | 4, ...values: number[]) => { const b = new Uint8Array(size * values.length), v = new DataView(b.buffer); values.forEach((n, i) => (size === 2 ? v.setUint16(i * 2, n, true) : v.setUint32(i * 4, n >>> 0, true))); return b; };
const join = (...list: Uint8Array[]) => { const out = new Uint8Array(list.reduce((n, b) => n + b.length, 0)); let at = 0; for (const b of list) { out.set(b, at); at += b.length; } return out; };

/** One ZIP of many files, made while it is being sent. PDFs are already compressed, so they are stored as they are. */
export function zip(storage: Files, list: (Stored & { path: string })[]) {
  const head = list.map((f) => ({ f, name: new TextEncoder().encode(f.path) }));
  // Version, UTF-8 names, stored, then a fixed date: January 1, 2027.
  const common = (f: Stored, name: Uint8Array) => join(number(2, 20, 0x0800, 0, 0, 0x5e21), number(4, f.crc, f.size, f.size), number(2, name.length, 0));
  const size = head.reduce((n, { f, name }) => n + 30 + name.length + f.size + 46 + name.length, 22);
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
  const work = (async () => {
    const places: number[] = [];
    let at = 0;
    const write = async (bytes: Uint8Array) => { const w = writable.getWriter(); await w.write(bytes); w.releaseLock(); at += bytes.length; };
    for (const { f, name } of head) {
      places.push(at);
      await write(join(number(4, 0x04034b50), common(f, name), name));
      const body = await storage.get(f.key, { type: "stream" });
      if (!body) throw new Error(`${f.key} is missing from storage`);
      await body.pipeTo(writable, { preventClose: true });
      at += f.size;
    }
    const start = at;
    for (const [i, { f, name }] of head.entries()) await write(join(number(4, 0x02014b50), number(2, 20), common(f, name), number(2, 0, 0, 0), number(4, 0, places[i]), name));
    await write(join(number(4, 0x06054b50), number(2, 0, 0, list.length, list.length), number(4, at - start, start), number(2, 0)));
    await writable.close();
  })();
  work.catch((error) => { console.error("The ZIP stopped", error); writable.abort(error).catch(() => {}); });
  return { readable, size };
}

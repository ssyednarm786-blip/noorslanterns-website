// Serves /out the way the real host will, including the headers in public/_headers.
//   npm run build && npm run preview
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const out = resolve(dirname(fileURLToPath(import.meta.url)), "..", "out");
if (!existsSync(out)) { console.error("There is no out folder yet. Run npm run build first."); process.exit(1); }
const port = Number(process.env.PORT) || 4000;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".json": "application/json", ".wasm": "application/wasm", ".txt": "text/plain; charset=utf-8" };

const rules = [];
for (const line of existsSync(join(out, "_headers")) ? readFileSync(join(out, "_headers"), "utf8").split(/\r?\n/) : []) {
  if (!line.trim() || line.trim().startsWith("#")) continue;
  if (/^\S/.test(line)) rules.push({ test: new RegExp("^" + line.trim().replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$"), set: [] });
  else if (line.trim().startsWith("!")) rules.at(-1).set.push([line.trim().slice(1).trim(), null]); // takes away what an earlier rule set
  else { const i = line.indexOf(":"); rules.at(-1).set.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]); }
}

createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  let path;
  try { path = decodeURIComponent(url.pathname); } catch { path = "/404"; }
  let file = normalize(join(out, path));
  if (file !== out && !file.startsWith(out + sep)) file = join(out, "404.html");
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith("/")) { res.writeHead(301, { Location: path + "/" + url.search }); return res.end(); }
    file = join(file, "index.html");
  }
  const found = existsSync(file);
  if (!found) file = join(out, "404.html");
  for (const rule of rules) if (rule.test.test(path)) for (const [k, v] of rule.set) v === null ? res.removeHeader(k) : res.setHeader(k, v);
  res.writeHead(found ? 200 : 404, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream", "Content-Length": statSync(file).size });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Your site is at http://localhost:${port}`));

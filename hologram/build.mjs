// Builds the floating rings into public/hologram. See README.md in this folder.   node build.mjs
import { build } from "esbuild";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { MARKERS, DICTIONARY } from "./src/blocks.js";
import { PYRAMID, STAGE, face, fan, sheet } from "./src/folds.js";

process.chdir(import.meta.dirname);
const aruco = createRequire(import.meta.url)("js-aruco2"), out = "../public/hologram", read = (f) => readFileSync(f, "utf8"), n = (x) => +x.toFixed(2);
rmSync(out, { recursive: true, force: true }); for (const d of ["", "/play", "/print"]) mkdirSync(out + d, { recursive: true });

const FONTS = [["Lexend", "400 700", "lexend-latin"], ["Andika", 400, "andika-latin-400"], ["Andika", 700, "andika-latin-700"]].map(([f, w, file]) => `@font-face{font-family:${f};font-weight:${w};font-display:swap;src:url(/fonts/${file}.woff2) format("woff2")}`).join("");
const page = (title, about, css, body, end = "", dark) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
${dark ? '<meta name="theme-color" content="#000000">\n' : ""}<title>${title}</title>
<meta name="description" content="${about}">
<style>${FONTS}${css}</style>
</head>
<body>
${body.trim()}
${end}</body>
</html>
`;

// ---- The patterns to print. All sizes are real millimeters. ----
const mm = (w, h, inside) => `<svg xmlns="http://www.w3.org/2000/svg" width="${n(w)}mm" height="${n(h)}mm" viewBox="0 0 ${n(w)} ${n(h)}" fill="none" stroke="#22313b" stroke-width=".4" stroke-linejoin="round">${inside}</svg>`;
const words = (x, y, t, size = 3.4, more = "") => `<text x="${n(x)}" y="${n(y)}" font-family="Andika,Verdana,sans-serif" font-size="${size}" fill="#22313b" stroke="none" text-anchor="middle" ${more}>${t}</text>`;
const ruler = mm(54, 7, `<path d="M2 1V6M52 1V6M2 3.5H52${Array.from({ length: 9 }, (_, i) => `M${7 + i * 5} 2.4V4.6`).join("")}"/>`) + '<p class="size">This line must be 5 cm long (almost 2 inches).</p>';
function pyramid() {
  const f = fan(PYRAMID), all = f.faces.flat(), x0 = Math.min(...all.map((p) => p[0])) - 1, y0 = Math.min(...all.map((p) => p[1])) - 1, at = ([x, y]) => `${n(x - x0)} ${n(y - y0)}`;
  // the glue edge is a narrow strip along the last side
  const [, , c, d] = f.faces[3], long = Math.hypot(c[0] - d[0], c[1] - d[1]), ux = (c[0] - d[0]) / long, uy = (c[1] - d[1]) / long, tab = [[d[0] + ux * 3 - uy * 5, d[1] + uy * 3 + ux * 5], [c[0] - ux * 5 - uy * 5, c[1] - uy * 5 + ux * 5]];
  const pts = [...all, ...tab], w = Math.max(...pts.map((p) => p[0])) - x0 + 1, h = Math.max(...pts.map((p) => p[1])) - y0 + 1, edge = f.faces;
  const rim = edge.map((q) => `${at(q[1])}L${at(q[2])}`).join("L"), low = [...edge].reverse().map((q) => `${at(q[3])}L${at(q[0])}`).join("L");
  const folds = [...edge.slice(1).map((q) => `M${at(q[0])}L${at(q[1])}`), `M${at(d)}L${at(c)}`].join("");
  return mm(w, h, `<path d="M${rim}L${at(tab[1])}L${at(tab[0])}L${low}Z"/><path d="${folds}" stroke-dasharray="1.6 1.2" stroke="#1f5fa8"/>`);
}
function oneSide() { const { tall } = face(PYRAMID), a = (PYRAMID.top - PYRAMID.foot) / 2; return mm(PYRAMID.top + 2, tall + 2, `<path d="M1 1H${PYRAMID.top + 1}L${n(1 + a + PYRAMID.foot)} ${n(tall + 1)}H${n(1 + a)}Z"/>${words(PYRAMID.top / 2 + 1, tall / 2, "trace 4 times")}`); }
function clear() { const s = sheet(STAGE); return mm(s.wide + 2, s.long + 2, `<rect x="1" y="1" width="${n(s.wide)}" height="${n(s.long)}"/>${words(s.wide / 2 + 1, s.long / 2, "cut 1 from clear plastic")}${words(s.wide / 2 + 1, s.long / 2 + 5, `${n(s.wide / 10)} × ${(s.long / 10).toFixed(1)} cm`)}`); }
function holder(flip) {
  // A right triangle: its foot lies beside the picture, and the clear sheet rests on its slant. Both have a flap.
  const a = STAGE.side, foot = 11, rest = 8, s = Math.SQRT1_2, left = rest * s, wide = a + left + 2, P = (x, y) => { const X = x + left + 1; return `${n(flip ? wide - X : X)} ${n(y + 1)}`; };
  const far = [0, a], near = [a, a], high = [a, 0], out = ([x, y], along) => P(x + (along - rest) * s, y - (along + rest) * s);
  return mm(wide, a + foot + 2, `<path d="M${P(...far)}L${P(3, a + foot)}L${P(a - 3, a + foot)}L${P(...near)}L${P(...high)}L${out(high, -7)}L${out(far, 7)}Z"/><path d="M${P(...far)}L${P(...near)}M${P(...far)}L${P(...high)}" stroke-dasharray="1.6 1.2" stroke="#1f5fa8"/>${words(flip ? wide - (a * 0.68 + left + 1) : a * 0.68 + left + 1, a * 0.72, "dark card")}`);
}
const NAMES = [["Teal", "#1f7d74"], ["Gold", "#a86f0c"], ["Red", "#b2492c"]], book = new aruco.AR.Dictionary(DICTIONARY);
const markers = MARKERS.map((id, i) => `<div class="marker">${book.generateSVG(id)}<b style="background:${NAMES[i][1]}">${NAMES[i][0]}</b></div>`).join("");
const prints = `<div class="bar"><button onclick="print()">Print</button><a href="../">Back</a></div>
<div class="scroll">
<section class="sheet"><h1>The little stage, for a phone</h1>${ruler}
<ol><li>Print at 100%, not “fit to page”. Check the line above.</li><li>Cut the big shape from stiff, clear plastic, and the two triangles from dark card.</li><li>Fold the flaps on the blue dashed lines. The wide flaps point outward, so they never cover the picture.</li><li>Tape the clear sheet onto the two slanted flaps.</li><li>The low edge goes at the far side of the picture, and the high edge near you. Stand something black behind it.</li></ol>
<div class="cols"><figure>${clear()}</figure><div class="stand"><figure>${holder(false)}</figure><figure>${holder(true)}</figure></div></div>
<p class="warn">A grown-up does the cutting. Cover sharp edges with clear tape. Never use glass.</p></section>
<section class="sheet"><h1>The pyramid, for a phone</h1>${ruler}
<ol><li>Print at 100%, not “fit to page”. Check the line above.</li><li>Lay clear, stiff plastic over the pattern. Trace it, and cut along the solid lines.</li><li>Fold along the blue dashed lines, all the same way. Tape the narrow strip inside.</li><li>It stands on its small end, and the wide end is at the top.</li></ol>
<div class="cols"><figure>${pyramid()}<figcaption>All four sides in one piece</figcaption></figure><figure>${oneSide()}<figcaption>If your plastic does not fold well, cut this four times and tape the slanted edges together</figcaption></figure></div>
<p class="warn">A grown-up does the cutting. Cover sharp edges with clear tape. Never use glass.</p></section>
<section class="sheet"><h1>Markers for three wooden blocks</h1>
<p>For a computer with a camera. Cut out the markers and tape each one flat on top of its own block. Use blocks that are bigger than a child’s fist. Keep the white edge around the black square, because the camera needs it.</p>
<div class="cols">${markers}</div><p class="warn">Turning the teal block turns the teal ring, and so on. The markers also work when they are printed a little smaller or bigger.</p></section>
</div>`;

// ---- The pages ----
const made = await build({ entryPoints: { play: "src/play.js" }, bundle: true, minify: true, splitting: true, format: "esm", target: "es2022", outdir: out + "/play", entryNames: "[name]", chunkNames: "part-[hash]", legalComments: "none", charset: "utf8", tsconfigRaw: "{}", alias: { three: import.meta.resolve("three").replace("file://", "") }, metafile: true });
writeFileSync(out + "/index.html", page("The floating rings | Noor’s Lanterns", "Turn your phone into a tiny hologram, with a clear sheet or a pyramid you make at home.", read("src/page.css"), read("src/index.html")));
writeFileSync(out + "/play/index.html", page("Play the floating rings", "Turn the three rings until their doors make one path, and the star wakes up.", read("src/play.css"), read("src/play.html"), '<script type="module" src="play.js"></script>\n', true));
writeFileSync(out + "/print/index.html", page("Patterns to print | The floating rings", "A little stage, a clear pyramid and block markers, in their real sizes.", read("src/print.css"), prints));
if (existsSync("src/stage.webp")) copyFileSync("src/stage.webp", out + "/stage.webp");
const license = (name, file) => `${"=".repeat(70)}\n${name}\n${"=".repeat(70)}\n\n${readFileSync(file, "latin1").trim()}\n\n`;
writeFileSync(out + "/LICENSES.txt", "The floating rings are made with these. The pages are built from the hologram folder of this project, with the\nunchanged packages from npm named in hologram/package.json.\n\n" + license("three.js 0.170.0 (drawing in 3D)", "node_modules/three/LICENSE") + license("js-aruco2 2.0.0 (finding the markers on the blocks)", "node_modules/js-aruco2/LICENSE.txt"));
console.log("Built:", Object.entries(made.metafile.outputs).map(([f, o]) => `${f.split("/").pop()} ${(o.bytes / 1024).toFixed(0)} KB`).join(", "), "|", readdirSync(out).join(" "));

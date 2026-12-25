/* Lantern Race: the drawings. People are built from the same blocks as the explorers on the site
   (src/components/Avatar.tsx). House rules: nobody has a face, and nothing is purple. */
(function () {
  "use strict";
  var GOLD = "#ffcf5c";

  function shade(hex, amount) {
    var n = parseInt(hex.slice(1), 16);
    var mix = function (c) { return Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount); };
    return "rgb(" + mix(n >> 16) + "," + mix((n >> 8) & 255) + "," + mix(n & 255) + ")";
  }

  /** A block seen slightly from above and from the right. */
  function block(x, y, w, h, d, c) {
    var dx = d * 0.62, dy = d * 0.42;
    return '<path d="M' + x + " " + y + "l" + dx + " " + -dy + "h" + w + "l" + -dx + " " + dy + 'z" fill="' + shade(c, 0.24) + '"/>' +
      '<path d="M' + (x + w) + " " + y + "l" + dx + " " + -dy + "v" + h + "l" + -dx + " " + dy + 'z" fill="' + shade(c, -0.3) + '"/>' +
      '<path d="M' + x + " " + y + "h" + w + "v" + h + "h" + -w + 'z" fill="' + c + '"/>';
  }

  function head(id, skin) {
    if (id.indexOf("hijab") === 0) {
      var c = id === "hijab-gold" ? "#2f8f86" : id === "hijab-star" ? "#1c3f7a" : id === "hijab-rose" ? "#c8553d" : "#e9dcc0";
      var trim = id === "hijab-gold" || id === "hijab-star" ? GOLD : shade(c, -0.12);
      return block(132, 62, 84, 82, 34, c) + '<path d="M145 84h58v44h-58z" fill="' + trim + '"/><path d="M149 88h50v36h-50z" fill="' + skin + '"/>' +
        block(128, 138, 92, 28, 34, c) + (trim === GOLD ? '<path d="M128 160h92v6h-92z" fill="' + GOLD + '"/>' : "");
    }
    var face = block(140, 74, 68, 62, 30, skin);
    if (id === "turban") return face + block(134, 66, 80, 18, 34, "#efe3c8") + block(138, 50, 72, 18, 31, "#e3d3b0") + block(148, 38, 52, 14, 25, "#efe3c8");
    var k = id === "kufi-star" ? "#1c3f7a" : id === "kufi-embroidered" ? "#1f7a72" : "#f1ebdc";
    return face + block(138, 56, 72, 24, 32, k) + '<path d="M138 75h72v5h-72z" fill="' + (id === "kufi-plain" ? "#d8cfba" : GOLD) + '"/>';
  }

  /** One person holding a lantern. The glass is dark here: the light is laid over it on the page. */
  function person(look) {
    var o = look.outfit, s = look.skin;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="92 20 200 320" width="200" height="320">' +
      '<ellipse cx="186" cy="332" rx="74" ry="8" fill="#04101f" opacity=".45"/>' +
      block(146, 250, 27, 62, 22, "#34466b") + block(176, 250, 27, 62, 22, "#34466b") +
      block(143, 312, 30, 20, 26, "#4a2f1f") + block(176, 312, 30, 20, 26, "#4a2f1f") +
      block(114, 150, 22, 58, 20, o) + block(114, 208, 22, 16, 20, s) +
      block(136, 140, 76, 122, 26, o) +
      '<path d="M136 200h76v9h-76z" fill="#efdca6"/><path d="M136 254h76v8h-76z" fill="' + shade(o, -0.22) + '"/>' +
      block(212, 150, 22, 44, 20, o) + block(226, 192, 26, 20, 18, o) + block(250, 194, 14, 17, 16, s) +
      '<path d="M259 212v10" stroke="#a86f1c" stroke-width="4"/>' +
      block(247, 222, 24, 7, 10, "#a86f1c") + block(244, 229, 30, 36, 13, "#5a6a72") +
      '<path d="M244 229h4v36h-4zM270 229h4v36h-4z" fill="#a86f1c"/>' + block(241, 265, 36, 7, 14, "#a86f1c") +
      head(look.head, s) + "</svg>";
  }
  var uri = function (svg) { return "data:image/svg+xml," + encodeURIComponent(svg); };

  /** The hanging lantern from the site (public/images/lamp.svg), drawn simply enough to repeat many times. */
  var LAMP = '<svg class="lamp" viewBox="340 120 344 700" aria-hidden="true"><path d="M512 150a54 54 0 1 0 .1 0Z" fill="none" stroke="#e0a034" stroke-width="32"/>' +
    '<path d="M470 262H554L566 300H458Z" fill="#c98a2a"/><path d="M400 372C410 318 455 292 512 292S614 318 624 372Z" fill="#e0a034"/><rect x="366" y="366" width="292" height="46" rx="20" fill="#ffdf85"/>' +
    '<path class="glass" d="M388 412H636C672 500 672 600 628 700H396C352 600 352 500 388 412Z"/><path d="M452 412C430 500 430 612 456 700M572 412C594 500 594 612 568 700" fill="none" stroke="#b97a20" stroke-width="18"/>' +
    '<path class="flame" d="M512 470C556 530 560 580 540 610C526 632 498 632 484 610C464 580 468 530 512 470Z"/>' +
    '<rect x="366" y="696" width="292" height="46" rx="20" fill="#ffdf85"/><path d="M408 742H616L586 800H438Z" fill="#c98a2a"/></svg>';

  // ---- The five places. Each one is a bigger stage than the last. ----
  var WALL = "#c99a5f", PALE = "#e8cf9f", TEAL = "#2f8f86", BRICK = "#a56c42", LEAF = "#3f8a4a", NIGHT = "#1b4c63";
  var glow = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#g)"/>'; };
  var win = function (x, y, w, h) { return '<path d="M' + x + " " + (y + h) + "v" + -(h - w / 2) + "a" + w / 2 + " " + w / 2 + " 0 0 1 " + w + " 0v" + (h - w / 2) + 'z" fill="#ffe08a"/>'; };
  var dome = function (cx, y, r, c) { return '<path d="M' + (cx - r) + " " + y + "c0 " + -r * 1.1 + " " + r * 0.7 + " " + -r * 1.2 + " " + r + " " + -r * 1.75 + "c" + r * 0.3 + " " + r * 0.55 + " " + r + " " + r * 0.65 + " " + r + " " + r * 1.75 + 'z" fill="' + c + '"/><path d="M' + cx + " " + (y - r * 1.75) + "c" + r * 0.3 + " " + r * 0.55 + " " + r + " " + r * 0.65 + " " + r + " " + r * 1.75 + "h" + -r * 0.55 + "c0 " + -r * 0.9 + " " + -r * 0.3 + " " + -r * 1.2 + " " + -r * 0.45 + " " + -r * 1.75 + 'z" fill="' + shade(c, -0.22) + '"/>'; };
  var palm = function (x, y, h) {
    var t = y - h, leaf = function (a) { return '<path d="M' + x + " " + t + "q" + a * 0.6 + " -14 " + a + " 6q" + -a * 0.45 + " -8 " + -a + ' -6z" fill="' + LEAF + '"/>'; };
    return block(x - 3, t, 6, h, 5, "#8a5a34") + leaf(26) + leaf(-26) + leaf(17) + leaf(-17) + '<path d="M' + x + " " + t + "q12 4 13 20q-10 -8 -13 -20zM" + x + " " + t + 'q-12 4 -13 20q10 -8 13 -20z" fill="' + shade(LEAF, -0.25) + '"/>';
  };
  var minaret = function (x, y, h) { return block(x, y - h, 14, h, 9, PALE) + block(x - 3, y - h, 20, 6, 11, WALL) + block(x + 2, y - h - 14, 10, 12, 7, PALE) + dome(x + 7, y - h - 15, 7, TEAL); };
  var sky = function (far) {
    return '<rect width="200" height="220" fill="url(#s)"/><g fill="#fff4cf"><circle cx="38" cy="66" r="1.4"/><circle cx="160" cy="58" r="1.6"/><circle cx="70" cy="40" r="1.1"/><circle cx="126" cy="78" r="1.1"/><circle cx="178" cy="100" r="1.1"/><circle cx="24" cy="108" r="1.2"/></g>' + (far || "");
  };
  var ground = function (c) { return '<rect y="188" width="200" height="32" fill="' + c + '"/><path d="M0 188h200v3H0z" fill="' + shade(c, 0.25) + '"/>'; };

  var PLACES = [
    // Courtyard: a fountain, a palm and one lantern
    sky('<path d="M0 150h18v-14h14v-12h24v12h14v14h60v-14h14v-12h24v12h14v14h18v50H0z" fill="' + NIGHT + '"/>') + ground("#2d6a6e") + palm(44, 192, 66) + glow(142, 128, 52) +
      block(139, 116, 6, 78, 6, "#7a4a2c") + block(133, 104, 18, 18, 9, "#ffe08a") + block(130, 99, 24, 6, 11, GOLD) +
      block(66, 184, 64, 16, 22, WALL) + block(74, 180, 48, 6, 16, "#4fc3d4") + block(94, 160, 8, 20, 6, PALE) + '<path d="M101 160q-14 -14 -20 16M101 160q14 -14 20 16" fill="none" stroke="#bdf0f2" stroke-width="3" stroke-linecap="round"/>',
    // School: one building with a flag of lights and an open door
    sky() + ground("#2d6a6e") + glow(100, 160, 76) + block(38, 122, 116, 70, 26, WALL) + block(32, 114, 128, 9, 30, PALE) + block(76, 90, 42, 25, 18, WALL) + block(72, 84, 50, 7, 20, TEAL) +
      win(84, 94, 12, 18) + win(101, 94, 12, 18) + win(48, 136, 18, 28) + win(128, 136, 18, 28) + win(84, 148, 28, 44) + '<path d="M98 192v-30" stroke="' + BRICK + '" stroke-width="2"/>' + palm(22, 196, 48),
    // City: a masjid with a dome and two minarets, houses in front
    sky('<path d="M0 142h30v-16h26v22h34v-30h28v20h30v-14h24v26h28v40H0z" fill="' + NIGHT + '"/>') + ground("#285c66") + glow(100, 140, 88) + minaret(28, 190, 108) + minaret(154, 190, 108) + block(56, 132, 86, 60, 22, WALL) + block(52, 126, 94, 7, 25, PALE) + dome(104, 122, 34, TEAL) +
      '<path d="M104 60v-12" stroke="' + GOLD + '" stroke-width="3"/>' + win(66, 144, 16, 28) + win(116, 144, 16, 28) + win(88, 146, 22, 46),
    // Country: hills, a river and lights in many towns
    sky('<path d="M0 150q40 -52 84 -20q40 -56 116 6v60H0z" fill="' + NIGHT + '"/>') + '<path d="M0 172q56 -40 108 -10q48 -26 92 4v60H0z" fill="#2c7a66"/>' + ground("#23655c") + '<path d="M112 220q-34 -20 4 -32q34 -10 10 -26" fill="none" stroke="#5fd0dc" stroke-width="13" stroke-linecap="round"/>' +
      glow(48, 160, 40) + glow(158, 156, 40) + block(28, 156, 20, 20, 9, WALL) + block(48, 162, 16, 15, 8, PALE) + dome(40, 153, 11, TEAL) + win(33, 162, 8, 13) + win(52, 166, 7, 10) + block(140, 152, 18, 22, 9, PALE) + block(160, 158, 18, 17, 8, WALL) + win(145, 158, 8, 14) + win(165, 163, 7, 11) + palm(84, 178, 40) + palm(188, 198, 46) + palm(12, 206, 44),
    // World: the round earth at night, dotted with lanterns
    sky() + '<circle cx="100" cy="150" r="96" fill="url(#g)"/><circle cx="100" cy="150" r="66" fill="#1d6f8c"/><path d="M52 106q20 -16 40 -14q6 12 -8 18q4 14 -14 18q-10 16 -24 10q-8 -16 6 -32zM112 98q28 0 42 30q4 22 -10 26q-12 -10 -26 -6q-16 -10 -10 -24q-6 -14 4 -26zM70 164q18 -8 32 6q4 20 -14 38q-20 -4 -26 -20q0 -16 8 -24zM136 176q14 -2 18 8q-6 16 -18 18q-8 -14 0 -26z" fill="#3f9a5a"/><path d="M100 84a66 66 0 0 1 0 132a86 86 0 0 0 0 -132z" fill="#0a1c33" opacity=".28"/>' +
      [[70, 112], [92, 104], [126, 118], [144, 138], [84, 178], [98, 194], [142, 186], [60, 132], [118, 142]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="url(#g)"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.8" fill="#fff2b8"/>'; }).join("") +
      '<ellipse cx="100" cy="150" rx="92" ry="26" transform="rotate(-18 100 150)" fill="none" stroke="' + GOLD + '" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>'
  ];
  function place(i) {
    return '<svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0d2745"/><stop offset="1" stop-color="#2b7c8a"/></linearGradient><radialGradient id="g"><stop offset="0" stop-color="#ffcf5c" stop-opacity=".62"/><stop offset="1" stop-color="#ffcf5c" stop-opacity="0"/></radialGradient></defs>' + PLACES[i] + "</svg>";
  }

  window.LanternArt = { person: function (look) { return uri(person(look)); }, personSvg: person, LAMP: LAMP, place: function (i) { return uri(place(i).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="220" ')); } };
})();

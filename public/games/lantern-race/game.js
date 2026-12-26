/* Lantern Race. Find the hidden answers before your rival does.
   The questions are in questions.js, the spelling rules in match.js, the drawings in art.js. */
(function () {
  "use strict";
  var BOARDS = window.LANTERN_BOARDS, ART = window.LanternArt, MATCH = window.LanternMatch, SITE = window.NoorBridge;
  var screen = document.getElementById("screen"), live = document.getElementById("live"), ask = document.getElementById("ask");
  BOARDS.forEach(function (b) { b.answers.forEach(function (a) { MATCH.learn([a.say].concat(a.also ? a.also.split(",") : [])); }); MATCH.learn(b.wrong.map(function (w) { return w.say; })); });

  // ---- The five levels of competition ------------------------------------------------------
  // time: seconds for a board. type and tap: how many seconds a rival needs for one answer.
  var LEVELS = [
    { id: "courtyard", name: "Courtyard", how: "Easiest", time: 90, type: 15, tap: 8.5, right: 0.72 },
    { id: "school", name: "School", how: "Easy", time: 80, type: 12, tap: 7, right: 0.78 },
    { id: "city", name: "City", how: "Medium", time: 75, type: 10, tap: 5.8, right: 0.84 },
    { id: "country", name: "Country", how: "Tricky", time: 70, type: 8.5, tap: 4.8, right: 0.88 },
    { id: "world", name: "World", how: "Hardest", time: 65, type: 7, tap: 4, right: 0.92 }
  ];
  // Three rivals in every place. The second and third are a little faster.
  var RIVALS = [
    ["Cheerful Camel", "kufi-plain", 0, "#e8b430"], ["Kind Gazelle", "hijab-plain", 2, "#4f9a45"], ["Curious Hoopoe", "kufi-embroidered", 3, "#3f8fcf"],
    ["Gentle Palm", "hijab-gold", 1, "#cdb287"], ["Honest Star", "kufi-star", 4, "#c8553d"], ["Thankful Crescent", "hijab-star", 5, "#1f9e94"],
    ["Patient Camel", "turban", 2, "#4f9a45"], ["Brave Gazelle", "hijab-rose", 3, "#3f8fcf"], ["Honest Falcon", "kufi-embroidered", 5, "#e8b430"],
    ["Curious Star", "hijab-star", 0, "#c8553d"], ["Gentle Hoopoe", "turban", 4, "#1f9e94"], ["Brave Crescent", "kufi-star", 1, "#cdb287"],
    ["Thankful Palm", "hijab-gold", 3, "#3f8fcf"], ["Patient Star", "kufi-plain", 5, "#c8553d"], ["Brave Falcon", "turban", 2, "#e8b430"]
  ];
  var SKINS = ["#f2cfa8", "#e0b083", "#c98f5f", "#a56c42", "#7d4d2d", "#573420"];
  var OUTFITS = { teal: "#1f9e94", sky: "#3f8fcf", leaf: "#4f9a45", sun: "#e8b430", clay: "#c8553d", sand: "#cdb287" };
  var GREETINGS = ["MashaAllah, good race!", "BarakAllahu feek! That was fun.", "Alhamdulillah, what a race!"];
  var LIVES = 3, TURN = 25;
  // Today's race: two sizes, the same boards for everybody on the same day.
  var BANDS = { young: { name: "Easier", level: 0, time: 90 }, older: { name: "Harder", level: 2, time: 75 } };
  var FIRST_DAY = Date.UTC(2026, 11, 25) / 864e5; // Day 1 is December 25, 2026
  var LINK = "noorslanterns.com/play/lantern-race";

  // ---- Small helpers -----------------------------------------------------------------------
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var $ = function (q) { return screen.querySelector(q); };
  var all = function (q) { return Array.prototype.slice.call(screen.querySelectorAll(q)); };
  var shuffle = function (list, random) { list = list.slice(); for (var i = list.length - 1; i > 0; i--) { var j = Math.floor((random || Math.random)() * (i + 1)), t = list[i]; list[i] = list[j]; list[j] = t; } return list; };
  var plural = function (n, one) { return n + " " + one + (n === 1 ? "" : "s"); };
  /** Random numbers that come out the same for everybody who starts from the same words. */
  function sameForAll(words) {
    var h = 2166136261;
    for (var i = 0; i < words.length; i++) { h ^= words.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h = (h + 0x6d2b79f5) | 0;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var tell = function (words) { live.textContent = ""; setTimeout(function () { live.textContent = words; }, 30); };
  var quest = function (id) { if (SITE) SITE.completeQuest(id); };

  // Kept in this browser only: races won, boards already seen, and the choices on the first screen.
  var KEY = "lantern-race";
  // race: the race that is going on, so a refresh does not lose it.
  // missed: answers to bring back, by board. at: how many races had been finished when they were missed.
  var save = { wins: {}, seen: [], players: "one", topic: "both", answer: "", mute: false, missed: {}, races: 0, remembered: 0, daily: {}, days: 0, race: null };
  try { Object.assign(save, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* private window: start fresh */ }
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* still playable */ } }

  /** The explorer the child dressed on the site, if there is one. */
  function myLook() {
    var look = { skin: SKINS[2], outfit: OUTFITS.teal, head: "kufi-plain" };
    try {
      var saved = JSON.parse(localStorage.getItem("noors-lanterns")).look;
      if (SKINS.indexOf(saved.skin) >= 0) look.skin = saved.skin;
      if (OUTFITS[saved.outfit]) look.outfit = OUTFITS[saved.outfit];
      if (/^(kufi|hijab|turban)[a-z-]*$/.test(saved.head)) look.head = saved.head;
    } catch (e) { /* no explorer yet */ }
    return look;
  }
  var rivalOf = function (level, n) { var r = RIVALS[level * 3 + n]; return { name: r[0], look: { head: r[1], skin: SKINS[r[2]], outfit: r[3] } }; };
  var answerBy = function () { return save.answer || "tap"; }; // the same everywhere, until the player picks typing

  // ---- Sound: soft water drops, made on the spot ---------------------------------------------
  var audio;
  function drop(from, to, length, volume, wait) {
    if (save.mute) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var t = audio.currentTime + (wait || 0), wave = audio.createOscillator(), level = audio.createGain();
      wave.frequency.setValueAtTime(from, t); wave.frequency.exponentialRampToValueAtTime(to, t + length * 0.7);
      level.gain.setValueAtTime(0.0001, t); level.gain.exponentialRampToValueAtTime(volume, t + 0.012); level.gain.exponentialRampToValueAtTime(0.0001, t + length);
      wave.connect(level); level.connect(audio.destination); wave.start(t); wave.stop(t + length + 0.02);
    } catch (e) { /* no sound here */ }
  }
  var sound = {
    yes: function () { drop(620, 1250, 0.16, 0.22); drop(820, 1600, 0.16, 0.16, 0.09); },
    them: function () { drop(420, 640, 0.15, 0.1); },
    no: function () { drop(210, 130, 0.14, 0.2); },
    again: function () { [700, 880, 1180].forEach(function (f, i) { drop(f, f * 1.8, 0.2, 0.2, i * 0.09); }); },
    win: function () { [520, 660, 780, 1040].forEach(function (f, i) { drop(f, f * 1.7, 0.22, 0.18, i * 0.13); }); }
  };
  function readAloud(text) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    var line = new SpeechSynthesisUtterance(text.replace(/\s*ﷺ/g, ", peace be upon him,"));
    line.rate = 0.9;
    speechSynthesis.speak(line);
  }
  var EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';

  // ---- Pieces of the page ----------------------------------------------------------------------
  var who = function (look, kind, extra) { return '<div class="who ' + kind + '"' + (extra || "") + '><img src="' + ART.person(look) + '" alt=""><i></i></div>'; };
  function seg(name, label, value, options) {
    return '<fieldset class="seg"><legend>' + label + "</legend><div>" + options.map(function (o) {
      return '<button type="button" data-do="set" data-name="' + name + '" data-value="' + o[0] + '" aria-pressed="' + (o[0] === value) + '">' + o[1] + "</button>";
    }).join("") + "</div></fieldset>";
  }
  function show(html, focus) {
    screen.innerHTML = html;
    window.scrollTo(0, 0);
    var h = $(focus || "h1"); // Moves screen readers to the new page, but never on the first visit.
    if (h && navigator.userActivation && navigator.userActivation.hasBeenActive) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  function fact(a, kind) {
    return '<li class="' + (kind === "learn" ? kind : kind ? "lit " + kind : "") + '">' + ART.LAMP + "<div><b>" + esc(a.say) + "</b>" + esc(a.why) + "<small>" + esc(a.from) + "</small></div></li>";
  }

  // ---- The crowd: people walk to whoever is finding the answers --------------------------------
  var crowd = [];
  function makeCrowd(floor) {
    var W = floor.clientWidth, H = floor.clientHeight, me = H * 0.92 * 0.625, size = H * 0.6 * 0.625;
    var left = me + Math.max(8, W * 0.02) + size * 0.1, room = W - 2 * left;
    var columns = Math.max(3, Math.min(10, Math.floor(room / (size * 0.95))));
    var looks = [["hijab-plain", 1, "clay"], ["kufi-plain", 5, "leaf"], ["kufi-star", 2, "sand"], ["hijab-rose", 3, "sky"], ["kufi-embroidered", 0, "sun"], ["hijab-gold", 1, "sand"], ["turban", 2, "sky"], ["hijab-star", 3, "teal"]]
      .map(function (l) { return ART.person({ head: l[0], skin: SKINS[l[1]], outfit: OUTFITS[l[2]] }); });
    crowd = [];
    for (var i = 0; i < columns * 3; i++) {
      var el = document.createElement("div");
      el.className = "walker";
      el.innerHTML = '<div class="who"><img src="' + looks[(i * 5 + Math.floor(i / 8)) % looks.length] + '" alt=""><i></i></div>';
      floor.appendChild(el);
      crowd.push({ el: el, side: -1, x: null });
    }
    crowd.room = { left: left, room: room, size: size, step: (room - size) / Math.max(1, columns - 1) * 0.78, H: H };
  }
  function moveCrowd(shareA, shareB, still) {
    if (!crowd.length) return;
    var n = crowd.length, r = crowd.room, a = Math.min(n, Math.round(n * shareA)), b = Math.min(n - a, Math.round(n * shareB)), middle = n - a - b;
    var wide = (Math.ceil(middle / 3) - 1) * r.step, from = r.left + (r.room - r.size) / 2 - wide / 2;
    crowd.forEach(function (c, i) {
      var side = i < a ? 0 : i >= n - b ? 1 : -1, k = side === 0 ? i : side === 1 ? n - 1 - i : i - a;
      var column = Math.floor(k / 3), row = k % 3, stagger = row === 1 ? r.step * 0.42 : 0;
      var x = side === 0 ? r.left + column * r.step + stagger : side === 1 ? r.left + r.room - r.size - column * r.step - stagger : from + column * r.step + stagger;
      var y = -r.H * (0.03 + row * 0.13);
      if (c.x === null || Math.abs(c.x - x) > 1 || c.side !== side) {
        if (still) c.el.style.transition = "none";
        c.el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
        c.el.style.zIndex = 30 - row * 10;
        if (still) { c.el.offsetWidth; c.el.style.transition = ""; }
        else { c.el.classList.remove("walk"); c.el.offsetWidth; c.el.classList.add("walk"); }
      }
      c.el.firstChild.className = "who" + (side === 0 ? " you" : side === 1 ? " rival" : "");
      c.x = x; c.side = side;
    });
  }

  // ---- First screen ------------------------------------------------------------------------------
  /** A place opens after one win in the place before it. Two players can race anywhere. */
  var isOpen = function (i) { return i === 0 || save.players === "two" || save.wins[i - 1] > 0 || save.wins[i] > 0; };
  var LOCK = '<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/></svg>';
  function places() {
    return LEVELS.map(function (l, i) {
      var wins = save.wins[i] || 0, open = isOpen(i);
      return '<li><button type="button" class="place' + (open ? "" : " locked") + '" data-do="place" data-level="' + i + '"' + (open ? "" : ' aria-disabled="true"') + '><span class="arch"><img src="' + ART.place(i) + '" alt="">' + (open ? "" : LOCK) +
        '<svg class="edge" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1V.4C0 .22 .2 .14 .5 0C.8 .14 1 .22 1 .4V1Z" fill="none" stroke="#0a1c33" stroke-width="9" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><path d="M0 1V.4C0 .22 .2 .14 .5 0C.8 .14 1 .22 1 .4V1Z" fill="none" stroke="#d79a55" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg></span>' +
        "<b>" + l.name + "</b><small>" + (open ? l.how : "Win a race in the " + LEVELS[i - 1].name + " to open") + "</small>" +
        (open ? '<span class="wins" role="img" aria-label="' + wins + ' of 3 rivals beaten">' + [0, 1, 2].map(function (n) { return "<span" + (n < wins ? ' class="lit"' : "") + ">" + ART.LAMP + "</span>"; }).join("") + "</span>" : "") + "</button></li>";
    }).join("");
  }
  var busy = function (on) { if (SITE && SITE.busy) SITE.busy(on); };

  function home() {
    race = null;
    busy(false);
    if (save.race) { save.race = null; keep(); }
    var today = dayNumber(), waiting = Object.keys(save.missed).reduce(function (n, id) { return n + save.missed[id].say.length; }, 0);
    show('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="arch" clipPathUnits="objectBoundingBox"><path d="M0 1V.4C0 .22 .2 .14 .5 0C.8 .14 1 .22 1 .4V1Z"/></clipPath></svg>' +
      '<div class="home"><header><div><h1>Lantern Race</h1><p>Find the hidden answers from the Quran and hadith before your rival does. Every right answer brings more lanterns to your side.</p>' +
      '<p class="ayah">The Quran tells us to race one another in doing good (2:148).</p></div>' +
      '<section class="daily lit" aria-labelledby="daily"><span class="lamps">' + ART.LAMP + '</span><div><h2 id="daily">Today\'s race</h2><p>Day ' + today + ". Three boards, the same for everyone today. Play it, then compare scores with your family.</p>" +
      '<div class="row">' + Object.keys(BANDS).map(function (id) {
        var done = save.daily[today + id];
        return '<button type="button" class="btn' + (done ? "" : " gold") + '" data-do="daily" data-band="' + id + '">' + BANDS[id].name + (done ? ": " + done.score : "") + "</button>";
      }).join("") + "</div></div></section></header>" +
      '<div class="choose"><h2>Choose your competition</h2><div class="picks">' + seg("players", "Players", save.players, [["one", "Race a rival"], ["two", "Two players"]]) +
      seg("topic", "Questions", save.topic, [["both", "Both"], ["quran", "Quran"], ["hadith", "Hadith"]]) + '</div></div><ol class="places">' + places() + '</ol><div class="foot"><span>Beat three rivals to light a place.' + (waiting ? " " + plural(waiting, "answer") + " you missed will come back in later races." : "") + '</span><button type="button" class="link" data-do="sources">All questions and sources</button>' +
      (SITE && SITE.inSite ? "" : '<button type="button" class="link" data-do="mute">' + (save.mute ? "Turn sound on" : "Turn sound off") + "</button>") + "</div></div>");
  }

  // ---- A race: three boards ------------------------------------------------------------------------
  var race = null, board = null, clock = null, paused = false;

  /** A board with answers the player missed at least two races ago, longest ago first. */
  function comesBack(level) {
    return BOARDS.filter(function (b) { return b.level === level + 1 && (save.topic === "both" || b.topic === save.topic) && save.missed[b.id] && save.races - save.missed[b.id].at >= 2; })
      .sort(function (a, b) { return save.missed[a.id].at - save.missed[b.id].at; })[0];
  }
  function pickBoards(level) {
    var pool = shuffle(BOARDS.filter(function (b) { return b.level === level + 1 && (save.topic === "both" || b.topic === save.topic); }));
    pool.sort(function (a, b) { return save.seen.lastIndexOf(a.id) - save.seen.lastIndexOf(b.id); }); // new ones first, then the longest ago
    var back = save.players === "one" && comesBack(level), first = back || pool[0], others = pool.filter(function (b) { return b !== first; });
    var second = save.topic === "both" ? others.filter(function (b) { return b.topic !== first.topic; })[0] : others[0];
    var third = others.filter(function (b) { return b !== second; })[0];
    return back ? [second, back, third] : [first, second, third]; // a board that comes back goes in the middle
  }

  // ---- Today's race ----------------------------------------------------------------------------------
  function dayNumber() {
    var d = new Date();
    return Math.max(1, Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 - FIRST_DAY + 1);
  }
  /** Goes through all the boards of a level before any comes round again, in an order that is the same for everybody. */
  function inTurn(level, n) {
    var pool = BOARDS.filter(function (b) { return b.level === level; }).sort(function (a, b) { return a.id < b.id ? -1 : 1; });
    return shuffle(pool, sameForAll("level " + level + " round " + Math.floor(n / pool.length)))[n % pool.length];
  }
  function dailyBoards(day, band) {
    var d = day - 1;
    if (band === "older") return [inTurn(3, d), inTurn(4, d), inTurn(5, d)];
    // One from each of the first two levels, and a third that takes turns between them.
    var one = d + Math.floor(d / 2), two = d + Math.ceil(d / 2), a = inTurn(1, one), c = inTurn(2, two), extra;
    for (var skip = 1; !extra || extra === a || extra === c; skip++) extra = d % 2 ? inTurn(1, one + skip) : inTurn(2, two + skip);
    return d % 2 ? [a, extra, c] : [a, c, extra];
  }
  function meetDaily(id) {
    var band = BANDS[id], day = dayNumber(), boards = dailyBoards(day, id);
    race = { solo: true, day: day, band: id, key: day + id, level: band.level, n: 3, two: false, sides: [{ name: myName(), look: myLook() }], boards: boards, at: -1, scores: [0, 0], lit: 0, speed: 0, rows: [], missed: [], worth: worthOf(boards) };
    var done = save.daily[race.key];
    show('<div class="meet"><h1>Today\'s race, ' + band.name.toLowerCase() + '</h1><div class="pair one"><div>' + who(race.sides[0].look, "you") + "<b>" + esc(race.sides[0].name) + "</b><small>Day " + day + "</small></div></div>" +
      '<p class="rules">' + (done ? "Your score today is " + done.score + ". You can play again for practice, but that score stays." :
        "Three boards and no rival. Everyone gets the same ones today. Every second left becomes a point. A wrong tap costs 5 seconds.") + "</p>" +
      seg("answer", "Answer by", answerBy(), [["tap", "Tapping"], ["type", "Typing"]]) +
      '<div class="row"><button type="button" class="btn gold big" data-do="next">' + (done ? "Practice again" : "Start") + '</button><button type="button" class="link" data-do="home">Back</button></div></div>');
  }

  var myName = function () { return SITE && SITE.explorerName() && SITE.explorerName() !== "Explorer" ? SITE.explorerName() : "You"; };
  /** About how many points one race holds, so the crowd knows how far to walk. */
  function worthOf(boards) {
    return boards.reduce(function (sum, b, i) { return sum + b.answers.reduce(function (s, a) { return s + a.points; }, 0) / b.answers.length * b.find * (i === 2 ? 2 : 1); }, 0);
  }

  var sidesOf = function (level, two, which) {
    return [{ name: two ? "Gold team" : myName(), look: myLook() }, two ? { name: "Teal team", look: { head: "hijab-gold", skin: SKINS[4], outfit: OUTFITS.sky } } : rivalOf(level, which)];
  };

  // ---- A race that waits: kept while you play, so a refresh or a closed tab does not lose it -----------------
  var byName = function (list, say) { return list.filter(function (x) { return x.say === say; })[0]; };
  function hold() {
    if (!race || race.at < 0 || race.done) return;
    var b = board && !board.over ? board : null, says = function (list) { return list.map(function (a) { return a.say; }); };
    save.race = {
      level: race.level, n: race.n, two: race.two, which: race.which, solo: race.solo, day: race.day, band: race.band, key: race.key,
      boards: race.boards.map(function (x) { return x.id; }), at: race.at, scores: race.scores, lit: race.lit, speed: race.speed, rows: race.rows,
      missed: race.missed.map(function (a) { return [race.boards.findIndex(function (x) { return x.answers.indexOf(a) >= 0; }), a.say]; }),
      // No board: it was finished, so the next one comes.
      board: b && { tap: b.tap, tiles: b.tap ? says(b.tiles) : 0, gone: b.tap ? says(b.tiles.filter(function (t) { return t.gone; })) : 0, picked: says(b.picked), answers: says(b.answers), again: b.again, remembered: says(b.remembered),
        found: b.found.map(function (f) { return [f.a.say, f.side]; }), time: b.time, hint: b.hint, turn: b.turn, lives: b.lives, wait: b.wait }
    };
    keep();
  }
  /** Builds the kept race again. Gives nothing when the questions have changed since then, or the day of today's race is over. */
  function wake(k) {
    try {
      var boards = k.boards.map(function (id) { return BOARDS.filter(function (b) { return b.id === id; })[0]; });
      if (!boards.every(Boolean) || k.solo && k.day !== dayNumber()) return false;
      race = { level: k.level, n: k.n, two: k.two, which: k.which, solo: k.solo, day: k.day, band: k.band, key: k.key, boards: boards, at: k.at, scores: k.scores, lit: k.lit, speed: k.speed, rows: k.rows, worth: worthOf(boards),
        sides: k.solo ? [{ name: myName(), look: myLook() }] : sidesOf(k.level, k.two, k.which), missed: k.missed.map(function (m) { return byName(boards[m[0]].answers, m[1]); }) };
      if (!k.board) { board = { b: boards[k.at], over: true }; return true; }
      var b = boards[k.at], o = k.board, answer = function (say) { return byName(b.answers, say); }, full = timeFor();
      board = { b: b, tap: o.tap, answers: o.answers.map(answer), again: o.again, remembered: o.remembered.map(answer), found: o.found.map(function (f) { return { a: answer(f[0]), side: f[1] }; }), picked: [],
        double: k.at === 2, time: o.time, full: full, over: false, hint: o.hint, rest: 0, next: [], turn: o.turn, lives: o.lives, bonus: 0, wait: k.solo ? Infinity : o.wait || 5 };
      if (o.tap) {
        board.tiles = o.tiles.map(function (say) { var a = byName(board.answers, say), w = byName(b.wrong, say); return a ? { say: say, a: a } : { say: say, why: w.why, gone: o.gone.indexOf(say) >= 0 }; });
        board.picked = o.picked.map(function (say) { return byName(board.tiles, say); });
      }
      return board.answers.concat(board.found.map(function (f) { return f.a; }), board.remembered, race.missed).every(Boolean);
    } catch (e) { return false; }
  }
  function askCarryOn() {
    var place = race.solo ? "Today's race, " + BANDS[race.band].name.toLowerCase() : LEVELS[race.level].name;
    show('<div class="meet"><h1>Your race is still here</h1><div class="pair' + (race.solo ? " one" : "") + '"><div>' + who(race.sides[0].look, "you") + "<b>" + esc(race.sides[0].name) + "</b><small>" + race.scores[0] + " points</small></div>" +
      (race.solo ? "" : "<span>vs</span><div>" + who(race.sides[1].look, "rival") + "<b>" + esc(race.sides[1].name) + "</b><small>" + race.scores[1] + " points</small></div>") + "</div>" +
      '<p class="rules">' + place + ", board " + (race.at + 1) + " of 3. The clock stopped when you left.</p>" +
      '<div class="row"><button type="button" class="btn gold big" data-do="carryOn">Carry on</button><button type="button" class="link" data-do="home">Leave this race</button></div></div>');
  }

  function meet(level) {
    var n = Math.min(save.wins[level] || 0, 3), two = save.players === "two", which = n === 3 ? Math.floor(Math.random() * 3) : n;
    var boards = pickBoards(level);
    race = {
      level: level, n: n, two: two, which: which, sides: sidesOf(level, two, which), boards: boards, at: -1, scores: [0, 0], missed: [], worth: worthOf(boards)
    };
    drawMeet();
  }
  function drawMeet() {
    var l = LEVELS[race.level], two = race.two;
    show('<div class="meet"><h1>' + (two ? l.name + ", two players" : l.name + (race.n < 3 ? ", rival " + (race.n + 1) + " of 3" : ", friendly race")) + "</h1>" +
      '<div class="pair"><div>' + who(race.sides[0].look, "you") + "<b>" + esc(race.sides[0].name) + "</b><small>" + (two ? "Goes first" : "Gold lanterns") + "</small></div><span>vs</span><div>" +
      who(race.sides[1].look, "rival") + "<b>" + esc(race.sides[1].name) + "</b><small>" + (two ? "Goes second" : "Computer rival") + "</small></div></div>" +
      '<p class="rules">' + (two ? "Take turns on this screen. A right answer lights a lantern. Three misses and you sit out the rest of the board." :
        "Three boards. Light as many lanterns as you can before your rival finds them. The last board gives double points.") + "</p>" +
      seg("answer", "Answer by", answerBy(), [["tap", "Tapping"], ["type", "Typing"]]) +
      '<div class="row"><button type="button" class="btn gold big" data-do="next">Start the race</button><button type="button" class="link" data-do="home">Choose another place</button></div></div>');
  }

  function columns(n) {
    var w = innerWidth, most = w < 560 ? 2 : w < 900 ? 3 : 4;
    return n <= most ? n : most === 4 && (n === 5 || n === 6 || n === 9) ? 3 : most;
  }

  var timeFor = function () { return race.two ? TURN : race.solo ? BANDS[race.band].time : LEVELS[race.level].time; };
  function nextBoard() {
    race.at++;
    var b = race.boards[race.at], tap = answerBy() === "tap", time = timeFor();
    var random = race.solo ? sameForAll(race.key + " board " + race.at) : null; // today's race has the same tiles for everybody
    var again = race.two || race.solo || !save.missed[b.id] ? [] : save.missed[b.id].say;
    var isAgain = function (a) { return again.indexOf(a.say) >= 0; }, mixed = shuffle(b.answers, random);
    var answers = tap ? mixed.filter(isAgain).concat(mixed.filter(function (a) { return !isAgain(a); })).slice(0, b.find) : b.answers;
    board = { b: b, tap: tap, answers: answers, again: again, remembered: [], found: [], picked: [], double: race.at === 2, time: time, full: time, over: false, hint: false, rest: 0, next: [], turn: 0, lives: [LIVES, LIVES], bonus: 0 };
    board.wait = race.solo ? Infinity : pace() * 1.3;
    if (tap) {
      board.wrong = shuffle(b.wrong, random).slice(0, 5);
      board.tiles = shuffle(answers.map(function (a) { return { say: a.say, a: a }; }).concat(board.wrong.map(function (w) { return { say: w.say, why: w.why }; })), random);
    }
    drawRace();
    startClock();
  }
  function startClock() {
    busy(true);
    hold();
    clearInterval(clock);
    var last = performance.now(), kept = 0;
    clock = setInterval(function () {
      var now = performance.now(), dt = Math.min(0.5, (now - last) / 1000);
      last = now;
      if (paused || document.hidden || ask.open) return;
      tick(dt);
      if ((kept += dt) > 2 && board && !board.over) { kept = 0; hold(); }
    }, 100);
  }

  /** Seconds until the rival tries again. */
  function pace() {
    var l = LEVELS[race.level];
    return l[board.tap ? "tap" : "type"] * [1.15, 1, 0.88, 1][race.n] * (0.7 + Math.random() * 0.6);
  }

  function drawRace() {
    var b = board.b, two = race.two, n = board.tap ? board.tiles.length : b.find;
    var side = function (i) {
      if (i && race.solo) return '<div class="side r"><b class="score count" id="score1">' + race.lit + "</b><div><span>Lanterns lit</span></div></div>";
      return '<div class="side ' + (i ? "r" : "") + '" id="side' + i + '"><b class="score" id="score' + i + '">' + race.scores[i] + "</b><div><span>" + esc(race.sides[i].name) + "</span>" + (two ? '<small id="lives' + i + '"></small>' : "") + "</div></div>";
    };
    show('<div class="race"><div class="hud">' + side(0) + '<div class="mid"><b id="time" aria-label="Seconds left"></b><small>Board ' + (race.at + 1) + " of 3</small></div>" + side(1) + '<div class="oil"><i id="oil"></i></div></div>' +
      '<div class="question"><h2>' + esc(b.ask) + (window.speechSynthesis ? '<button type="button" class="icon" data-do="read" aria-label="Read the question aloud">' + EAR + "</button>" : "") + "</h2></div>" +
      '<section class="wall" aria-label="Answers"><div class="scroll">' + (board.tap ?
        '<div class="tiles" style="--cols:' + columns(n) + '">' + board.tiles.map(function (t, i) { return '<button type="button" class="tile" data-do="tap" data-i="' + i + '">' + ART.LAMP + "<span>" + esc(t.say) + "</span></button>"; }).join("") + "</div>" :
        '<ul class="slots" style="--cols:' + columns(n) + '">' + Array(b.find + 1).join('<li class="slot">' + ART.LAMP + "<span></span></li>") + "</ul>") + "</div>" +
      '<div class="answer"><p class="say" id="say">' + (board.again.length ? "This board came back! Look for the " + (board.again.length === 1 ? "answer" : board.again.length + " answers") + " you missed." :
        (board.double ? "Last board, double points! " : "") + "Find " + b.find + " answers.") + "</p>" +
      (board.tap ? "" : '<div class="type" id="form"><input id="typed" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" maxlength="60" aria-label="Your answer" placeholder="Type an answer"><button type="button" class="btn gold" data-do="send">Light it</button></div>') +
      '<div class="under"><button type="button" class="link" data-do="leave">Leave race</button><button type="button" class="link" data-do="hint" id="hint">' + (board.tap ? "Hint: take away 2 wrong ones" : "Hint: show a first letter") + (race.solo ? " (10 seconds)" : "") + "</button></div></div></section>" +
      '<div class="floor" id="floor">' + who(race.sides[0].look, "me you") + (race.solo ? "" : who(race.sides[1].look, "them rival") + '<p class="bubble' + (two ? " turn" : "") + '" id="bubble">' + (two ? "" : "Let me think...") + "</p>") + "</div></div>", "h2");
    makeCrowd($("#floor"));
    crowdNow(true);
    drawClock();
    if (two) drawTurn();
    relight();
    if (!board.tap && matchMedia("(pointer: fine)").matches) $("#typed").focus();
    tell("Board " + (race.at + 1) + " of 3. " + b.ask);
  }
  var worthNow = function (a) { return a.points * (board.double ? 2 : 1); };
  /** Shows what was already found and tried, when a race carries on after a refresh. */
  function relight() {
    var tiles = all(".tile"), slots = all(".slot");
    board.found.forEach(function (f, n) {
      var el = board.tap ? tiles[board.tiles.findIndex(function (t) { return t.a === f.a; })] : slots[n], again = board.remembered.indexOf(f.a) >= 0;
      if (!board.tap) el.querySelector("span").textContent = f.a.say;
      el.classList.add("lit", f.side ? "rival" : "you");
      if (again) el.classList.add("again");
      el.insertAdjacentHTML("beforeend", "<em>" + (worthNow(f.a) + (again ? 10 : 0)) + "</em>");
      if (board.tap) el.disabled = true;
    });
    if (board.tap) board.tiles.forEach(function (t, i) { if (t.gone) { tiles[i].classList.add("no"); tiles[i].disabled = true; } });
    if (board.hint) { $("#hint").disabled = true; $("#hint").style.opacity = 0.4; }
  }
  var crowdNow = function (still) { moveCrowd(race.scores[0] / race.worth, race.solo ? 0 : race.scores[1] / race.worth, still); };

  function drawClock() {
    var s = Math.ceil(board.time);
    if (board.shown === s) return;
    board.shown = s;
    $("#time").textContent = s;
    $("#time").classList.toggle("low", s <= 10);
    $("#oil").style.transform = "scaleX(" + Math.max(0, board.time / board.full) + ")";
  }
  function drawTurn() {
    [0, 1].forEach(function (i) {
      $("#side" + i).classList.toggle("wait", board.turn !== i);
      $("#lives" + i).innerHTML = [0, 1, 2].map(function (n) { return "<span" + (n < board.lives[i] ? ' class="lit"' : "") + ">" + ART.LAMP + "</span>"; }).join("");
    });
    $("#bubble").textContent = race.sides[board.turn].name + ", it is your turn";
  }
  function message(words, kind) {
    var p = $("#say");
    p.textContent = words;
    p.className = "say " + (kind || "");
    tell(words);
  }

  function tick(dt) {
    if (board.over) return;
    if (board.rest > 0 && (board.rest -= dt) <= 0) {
      $(".tiles").classList.remove("rest");
      // Now the taps that came during the rest, in order. A wrong one starts a new rest, and the others wait again.
      while (board.next.length && board.rest <= 0 && !board.over) {
        var i = board.next.shift();
        all(".tile")[i].classList.remove("next");
        tapTile(i);
      }
      if (board.over) return;
    }
    board.time -= dt;
    drawClock();
    if (board.time <= 0) return race.two ? miss("Time is up.") : endBoard();
    if (race.two || race.solo) return;
    board.wait -= dt;
    if (board.wait > 0) return;
    board.wait = pace();
    if (Math.random() > LEVELS[race.level].right) { $("#bubble").textContent = "Hmm, not that one."; return; }
    // Rivals think of the well-known answers first, like people do.
    // They leave the ones you are trying to remember until the end.
    // An answer you have already tapped is yours, even while you wait for the short rest to end.
    var yours = board.next.map(function (i) { return board.tiles[i].a; });
    var open = board.answers.filter(function (a) { return !isFound(a) && yours.indexOf(a) < 0; }), others = open.filter(function (a) { return board.again.indexOf(a.say) < 0; }), hat = [];
    if (others.length) open = others;
    open.forEach(function (a) { for (var i = a.points; i <= 30; i += 10) hat.push(a); });
    if (hat.length) light(hat[Math.floor(Math.random() * hat.length)], 1);
  }
  var isFound = function (a) { return board.found.some(function (f) { return f.a === a; }); };

  /** Somebody found an answer: 0 is the left side, 1 is the right side. */
  function light(a, side) {
    var points = worthNow(a), kind = side ? "rival" : "you", el, remembered = !side && board.again.indexOf(a.say) >= 0;
    if (remembered) { points += 10; board.remembered.push(a); save.remembered++; }
    if (board.tap) el = all(".tile")[board.tiles.findIndex(function (t) { return t.a === a; })];
    else { el = all(".slot")[board.found.length]; el.querySelector("span").textContent = a.say; }
    board.found.push({ a: a, side: side });
    race.scores[side] += points;
    el.classList.add("lit", kind, "pop");
    if (remembered) el.classList.add("again");
    el.insertAdjacentHTML("beforeend", "<em>" + points + "</em>");
    if (board.tap) el.disabled = true; else el.scrollIntoView({ block: "nearest" });
    $("#score" + side).textContent = race.scores[side];
    if (race.solo) $("#score1").textContent = ++race.lit;
    crowdNow();
    if (remembered) { sound.again(); message("You remembered! " + a.say + ". " + points + " points.", "yes"); if (save.remembered >= 10) quest("remember-10"); }
    else     if (race.two || !side) { sound.yes(); message((race.two ? race.sides[side].name + ": " : "Yes! ") + a.say + ". " + points + " points.", side ? "them" : "yes"); }
    else { sound.them(); $("#bubble").textContent = a.say + "!"; message(race.sides[1].name + " found " + a.say + ".", "them"); }
    if (board.found.length >= board.b.find) return endBoard();
    if (race.two) passTurn();
    hold();
  }

  function passTurn() {
    var other = 1 - board.turn;
    if (board.lives[other] > 0) board.turn = other;
    board.time = TURN;
    drawTurn(); drawClock();
  }
  function miss(words) {
    sound.no();
    message(words, "no");
    if (!race.two) return;
    board.lives[board.turn]--;
    if (!board.lives[0] && !board.lives[1]) { drawTurn(); return endBoard(); }
    passTurn();
  }

  function guess(text) {
    if (board.over || !text.trim()) return;
    var fits = MATCH.match(text, board.answers, board.b.exact), open = fits.filter(function (a) { return !isFound(a); });
    if (open.length) return light(open[0], race.two ? board.turn : 0);
    if (fits.length) return message(fits[0].say + " is already lit. Try another.", "");
    var form = $("#form");
    form.classList.remove("shake"); form.offsetWidth; form.classList.add("shake");
    var typed = MATCH.clean(text).join(""), known = board.b.wrong.filter(function (w) { return MATCH.clean(w.say).join("") === typed; })[0];
    miss(known ? known.why : "\u201c" + text.trim() + "\u201d is not on this board. Try another.");
  }
  function tapTile(i) {
    var t = board.tiles[i], el = all(".tile")[i];
    if (board.over || el.disabled) return;
    if (board.rest > 0) {
      if (board.next.length < 3 && board.next.indexOf(i) < 0) { board.next.push(i); el.classList.add("next"); }
      return;
    }
    if (t.a) return light(t.a, race.two ? board.turn : 0);
    el.classList.add("no", "shake"); el.disabled = true; t.gone = true;
    board.picked.push(t);
    if (race.solo) { board.time -= 5; drawClock(); }
    // A short rest, so that tapping everything quickly does not work.
    if (!race.two) { board.rest = 1.5; $(".tiles").classList.add("rest"); }
    miss(t.why + (race.solo ? " That cost 5 seconds." : ""));
    if (!board.over) hold();
  }
  function hint() {
    if (board.hint || board.over) return;
    board.hint = true;
    $("#hint").disabled = true; $("#hint").style.opacity = 0.4;
    if (race.solo) { board.time -= 10; drawClock(); }
    setTimeout(hold, 0);
    if (board.tap) {
      shuffle(board.tiles.map(function (t, i) { return i; }).filter(function (i) { return !board.tiles[i].a && !board.tiles[i].gone; })).slice(0, 2).forEach(function (i) {
        var el = all(".tile")[i]; el.classList.add("no"); el.disabled = true; board.tiles[i].gone = true;
      });
      return message("Two wrong ones are gone.", "");
    }
    var a = shuffle(board.answers.filter(function (x) { return !isFound(x); })).sort(function (x, y) { return x.points - y.points; })[0];
    var word = a.say.replace(/^(The|A|An|Al|As|Ar|At|Ad|Az|Ash|Adh)[ -]/, "");
    message("One answer starts with " + word[0].toUpperCase() + " and has " + word.replace(/[^a-z]/gi, "").length + " letters.", "yes");
    if ($("#typed")) $("#typed").focus();
  }

  function endBoard() {
    board.over = true;
    clearInterval(clock);
    if (save.seen.indexOf(board.b.id) >= 0) save.seen.splice(save.seen.indexOf(board.b.id), 1);
    save.seen.push(board.b.id);
    if (!race.two) toLearn();
    keep();
    board.answers.forEach(function (a) { if (!isFound(a)) race.missed.push(a); });
    if (race.solo) {
      if (board.found.length === board.b.find) { board.bonus = Math.max(0, Math.floor(board.time)); race.scores[0] += board.bonus; race.speed += board.bonus; }
      race.rows.push([board.found.length, board.b.find]);
    }
    if (!race.two && board.found.length === board.b.find && board.found.every(function (f) { return f.side === 0; })) quest("full-board");
    hold();
    if (board.tap) all(".tile").forEach(function (el, i) { el.disabled = true; el.classList.remove("next"); if (board.tiles[i].a && !isFound(board.tiles[i].a)) el.classList.add("lit", "missed"); });
    setTimeout(function () { if (race && board.over) review(); }, 1400);
  }

  /** Remembers up to four answers the player did not find, so the board can come back for them. */
  function toLearn() {
    var id = board.b.id, before = save.missed[id], mine = board.found.filter(function (f) { return f.side === 0; }).map(function (f) { return f.a.say; });
    var left;
    if (before) left = before.say.filter(function (say) { return mine.indexOf(say) < 0; });
    else {
      // On a board with many right answers nobody has to know them all, so only the best known ones count.
      var all = board.b.answers, few = board.tap ? board.answers : all.length <= board.b.find + 2 ? all : all.slice().sort(function (a, b) { return a.points - b.points; }).slice(0, board.b.find);
      left = few.filter(function (a) { return mine.indexOf(a.say) < 0; }).sort(function (a, b) { return a.points - b.points; }).slice(0, 4).map(function (a) { return a.say; });
      if (!board.tap && mine.length >= board.b.find) left = []; // found as many as the board asked for
    }
    if (left.length) save.missed[id] = { at: save.races, say: left }; else delete save.missed[id];
  }
  var learning = function (b) { var m = save.missed[b.id]; return m ? b.answers.filter(function (a) { return m.say.indexOf(a.say) >= 0; }) : []; };
  var facts = function (list, kind) { return '<ul class="facts">' + list.map(function (a) { return fact(a, kind || ""); }).join("") + "</ul>"; };

  function tally(speed) {
    if (race.solo) return '<p class="tally"><span><b class="score">' + race.scores[0] + '</b>Points</span><span><b class="score count">' + race.lit + "</b>Lanterns lit</span>" + (speed ? "<span>" + speed + " of those points are for speed</span>" : "") + "</p>";
    return '<p class="tally"><span><b class="score">' + race.scores[0] + "</b>" + esc(race.sides[0].name) + '</span><span class="r"><b class="score">' + race.scores[1] + "</b>" + esc(race.sides[1].name) + "</span></p>";
  }
  function review() {
    var b = board.b, lit = board.found.length, learn = race.two ? [] : learning(b).filter(function (a) { return !isFound(a) || board.found.some(function (f) { return f.a === a && f.side; }); });
    var mine = board.found.filter(function (f) { return learn.indexOf(f.a) < 0; }), rest = b.answers.filter(function (a) { return !isFound(a) && learn.indexOf(a) < 0; });
    var wrong = board.tap ? board.picked.concat(board.tiles.filter(function (t) { return !t.a && board.picked.indexOf(t) < 0; })) : [];
    show('<div class="page"><h1>' + (lit >= b.find ? "Every lantern is lit!" : lit + " of " + b.find + " lanterns lit") + "</h1>" + tally(board.bonus) +
      (board.remembered.length ? '<p class="cheer lit">' + ART.LAMP + "<span>You remembered " + (board.remembered.length === 1 ? esc(board.remembered[0].say) : board.remembered.length + " answers") + " from last time. MashaAllah!</span></p>" : "") +
      '<div class="row"><button type="button" class="btn gold" data-do="next">' + (race.at < 2 ? (race.at === 1 ? "Last board, double points" : "Next board") : race.solo ? "See my score" : "See who won") + "</button></div>" +
      "<h2>" + esc(b.ask) + "</h2>" + (learn.length ? "<p>" + (learn.length === 1 ? "Learn this one. It" : "Learn these " + learn.length + ". They") + " will come back in a later race.</p>" + facts(learn, "learn") : "") +
      (mine.length + rest.length ? (learn.length ? "<h2>The other answers</h2>" : "") + '<ul class="facts">' + mine.map(function (f) { return fact(f.a, f.side ? "rival" : "you"); }).join("") + rest.map(function (a) { return fact(a, ""); }).join("") + "</ul>" : "") +
      (wrong.length ? "<h2>Why the others were wrong</h2><ul class=\"why\">" + wrong.map(function (t) { return "<li><b>" + esc(t.say) + "</b> " + esc(t.why) + "</li>"; }).join("") + "</ul>" : "") + "</div>");
  }

  /** Says why no gems came, because each quest pays only once. The site shows its own banner when it does pay. */
  var gems = function (words) { return SITE && SITE.inSite && words ? '<p class="gems">' + words + "</p>" : ""; };

  function finishDaily() {
    var s = race.scores[0], of = race.rows.reduce(function (n, r) { return n + r[1]; }, 0), first = !save.daily[race.key];
    save.races++;
    var firstEver = !save.days;
    if (first) {
      if (!save.daily[race.day + (race.band === "young" ? "older" : "young")]) save.days++;
      save.daily[race.key] = { score: s, lit: race.lit, of: of, rows: race.rows, by: answerBy() };
      Object.keys(save.daily).forEach(function (k) { if (parseInt(k, 10) < race.day - 30) delete save.daily[k]; });
    }
    keep();
    quest("first-daily");
    if (save.days >= 7) quest("daily-7");
    var today = save.daily[race.key], repeat = function (sign, n) { return Array(n + 1).join(sign); };
    var text = "Lantern Race, day " + race.day + " (" + BANDS[race.band].name.toLowerCase() + ")\n" + today.rows.map(function (r) { return repeat("\ud83d\udfe1", r[0]) + repeat("\u26ab", r[1] - r[0]); }).join("\n") + "\n" + today.score + " points, by " + (today.by === "tap" ? "tapping" : "typing") + "\n" + LINK;
    var learn = race.boards.reduce(function (list, b) { return list.concat(learning(b)); }, []).slice(0, 6);
    show('<div class="page finish"><h1>' + (race.lit === of ? "You lit every lantern!" : "You lit " + race.lit + " of " + of + " lanterns") + "</h1><p>" +
      (first ? "That is your score for today. Three new boards come tomorrow, in sha Allah." : "That was practice. Your score for today is still " + today.score + ".") + "</p>" + tally(race.speed) +
      gems(firstEver ? "" : save.days < 7 ? "You already have the Noor Gems for your first daily race. Race on 7 days to earn more. So far: " + plural(save.days, "day") + "." : save.days === 7 && first ? "" : "You already have all the Noor Gems for daily races. Each quest pays once.") +
      '<div class="floor" id="floor">' + who(race.sides[0].look, "me you") + "</div>" +
      '<div class="share"><pre id="share">' + esc(text) + '</pre><button type="button" class="btn gold" data-do="copy" id="copy">Copy my score</button><p id="copied">Send it to family or friends. It has no name in it and gives no answers away.</p></div>' +
      '<div class="row"><button type="button" class="btn" data-do="home">Choose a place</button></div>' +
      (learn.length ? "<h2>These will come back in later races</h2>" + facts(learn) : "") + "</div>");
    board = null;
    makeCrowd($("#floor"));
    moveCrowd(0, 0, true);
    var share = race.lit / of;
    setTimeout(function () { if ($(".finish")) moveCrowd(share, 0); }, 350);
    sound.win();
    tell("You lit " + race.lit + " of " + of + " lanterns.");
  }

  function finish() {
    save.race = null;
    race.done = true;
    busy(false);
    if (race.solo) return finishDaily();
    var note = "", s = race.scores, won = s[0] > s[1], tie = s[0] === s[1], l = LEVELS[race.level], names = race.sides, title, words, next;
    var greeting = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    if (race.two) {
      title = tie ? "It is a tie!" : names[won ? 0 : 1].name + " wins!";
      words = "Shake hands and say it together: " + greeting;
      next = '<button type="button" class="btn gold" data-do="again">Race again</button>';
      quest("play-together");
    } else {
      save.races++;
      quest("first-race");
      var before = save.wins[race.level] || 0;
      if (won && race.n < 3 && before === race.n) save.wins[race.level] = before + 1;
      var now = save.wins[race.level] || 0, lit = won && now === 3 && before === 2;
      var opened = won && race.level < 4 && before === 0 && !save.wins[race.level + 1] ? " The " + LEVELS[race.level + 1].name + " is open now!" : "";
      if (won && !lit) note = now < 3 ? "Beat " + plural(3 - now, "more rival") + " here to light the " + l.name + " and earn its Noor Gems." : "You already have the Noor Gems for the " + l.name + ". Each quest pays once, but you can race here as often as you like.";
      if (now === 3) quest("win-" + l.id);
      keep();
      title = tie ? "It is a tie!" : lit ? "You lit the " + l.name + "!" : won ? "You won the race!" : names[1].name + " won this race";
      words = tie || !won ? names[1].name + " says: " + greeting + " Look at the answers below, then race again." : names[1].name + " says: " + greeting + opened;
      next = lit && race.level < 4 ? '<button type="button" class="btn gold" data-do="place" data-level="' + (race.level + 1) + '">Go to the ' + LEVELS[race.level + 1].name + "</button>" :
        '<button type="button" class="btn gold" data-do="again">' + (won && now < 3 ? "Meet the next rival" : "Race again") + "</button>";
    }
    var learn = (race.two ? shuffle(race.missed) : race.boards.reduce(function (list, b) { return list.concat(learning(b)); }, [])).slice(0, 6);
    show('<div class="page finish"><h1>' + esc(title) + "</h1><p>" + esc(words) + "</p>" + tally() + gems(note) +
      '<div class="floor" id="floor">' + who(names[0].look, "me you") + who(names[1].look, "them rival") + "</div>" +
      '<div class="row">' + next + '<button type="button" class="btn" data-do="home">Choose a place</button></div>' +
      (learn.length ? "<h2>" + (race.two ? "Worth remembering" : "These will come back in later races") + "</h2>" + facts(learn) : "") + "</div>");
    makeCrowd($("#floor"));
    moveCrowd(0, 0, true);
    setTimeout(function () { if ($(".finish")) moveCrowd(s[0] / (s[0] + s[1] || 1), s[1] / (s[0] + s[1] || 1)); }, 350);
    if (won || race.two) sound.win();
    tell(title);
  }

  // ---- For parents and teachers: everything in one place ---------------------------------------------
  function sources() {
    var answers = BOARDS.reduce(function (n, b) { return n + b.answers.length; }, 0);
    show('<div class="page"><h1>All questions and sources</h1><p>For parents and teachers. These are all ' + BOARDS.length + " questions and " + answers +
      " answers. Hadith numbers are the ones used on sunnah.com. If you see something to correct, please write to littlenoorslanterns@gmail.com.</p>" +
      '<div class="row"><button type="button" class="btn" data-do="home">Back to the game</button></div>' +
      LEVELS.map(function (l, i) {
        return "<h2>" + l.name + "</h2>" + BOARDS.filter(function (b) { return b.level === i + 1; }).map(function (b) {
          return "<details><summary>" + (b.topic === "quran" ? "Quran: " : "Hadith: ") + esc(b.ask) + '</summary><ul class="facts">' + b.answers.map(function (a) { return fact(a, ""); }).join("") + '</ul><p>Wrong answers it can show:</p><ul class="why">' + b.wrong.map(function (w) { return "<li><b>" + esc(w.say) + "</b> " + esc(w.why) + "</li>"; }).join("") + "</ul></details>";
        }).join("");
      }).join("") + "</div>");
  }

  // ---- Buttons --------------------------------------------------------------------------------------------
  var DO = {
    set: function (el) {
      save[el.dataset.name] = el.dataset.value;
      keep();
      all('[data-name="' + el.dataset.name + '"]').forEach(function (b) { b.setAttribute("aria-pressed", b === el); });
      if (el.dataset.name === "players") $(".places").innerHTML = places();
    },
    place: function (el) {
      var level = Number(el.dataset.level);
      if (isOpen(level)) return meet(level);
      el.classList.remove("shake"); el.offsetWidth; el.classList.add("shake");
      tell("Win a race in the " + LEVELS[level - 1].name + " to open the " + LEVELS[level].name + ".");
    },
    carryOn: function () { if (board.over) return DO.next(); drawRace(); startClock(); },
    again: function () { meet(race.level); },
    daily: function (el) { meetDaily(el.dataset.band); },
    copy: function () {
      var done = function (ok) { $("#copied").textContent = ok ? "Copied. Now paste it into a message." : "Hold or drag over the score to copy it."; };
      // The older way first: it works in every frame. Then the newer way, if the browser refuses.
      getSelection().selectAllChildren($("#share"));
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { /* try the other way */ }
      if (ok) { getSelection().removeAllRanges(); return done(true); }
      try { navigator.clipboard.writeText($("#share").textContent).then(function () { getSelection().removeAllRanges(); done(true); }, function () { done(false); }); } catch (e) { done(false); }
    },
    next: function () { if (race.at < 2) nextBoard(); else finish(); },
    home: home, sources: sources, hint: hint,
    tap: function (el) { tapTile(Number(el.dataset.i)); },
    read: function () { readAloud(board.b.ask); },
    mute: function (el) { save.mute = !save.mute; keep(); el.textContent = save.mute ? "Turn sound on" : "Turn sound off"; },
    send: function () {
      var input = $("#typed"), text = input.value;
      input.value = "";
      guess(text);
      input.focus();
    },
    leave: function () { ask.showModal(); }
  };
  screen.addEventListener("click", function (e) {
    var el = e.target.closest("[data-do]");
    if (el && !el.disabled) DO[el.dataset.do](el);
  });
  // Not a <form>: the site keeps games in a frame where forms are switched off.
  screen.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.id === "typed" && !e.isComposing) { e.preventDefault(); DO.send(); }
  });
  document.getElementById("ask-stay").onclick = function () { ask.close(); };
  document.getElementById("ask-leave").onclick = function () { ask.close(); clearInterval(clock); home(); };

  var again;
  addEventListener("resize", function () {
    clearTimeout(again);
    again = setTimeout(function () {
      var floor = $("#floor"), grid = $(".slots, .tiles");
      if (grid) grid.style.setProperty("--cols", columns(grid.children.length));
      if (!floor || !race) return;
      all(".walker").forEach(function (w) { w.remove(); });
      makeCrowd(floor);
      if ($(".finish") && race.solo) moveCrowd(race.lit / race.rows.reduce(function (n, r) { return n + r[1]; }, 0), 0, true);
      else if ($(".finish")) moveCrowd(race.scores[0] / (race.scores[0] + race.scores[1] || 1), race.scores[1] / (race.scores[0] + race.scores[1] || 1), true); else crowdNow(true);
    }, 150);
  });

  addEventListener("pagehide", hold);
  if (SITE) {
    SITE.onMessage(function (type, value) { if (type === "pause") paused = value; });
    SITE.started();
  }
  if (save.race && wake(save.race)) askCarryOn(); else home();
})();

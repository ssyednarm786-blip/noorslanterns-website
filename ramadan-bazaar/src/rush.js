// The rules of a rush: who comes, what they want, and what every tap does. No pictures here, so a robot can test it.
//
//   scoop   ready at once: dates, yogurt, water
//   pour    a cup that takes a moment to fill, and goes to whoever asked for it
//   pot     many plates, then it needs a refill
//   chop    a few quick taps
//   pan     goes on the tawa, the grill or into the karahi, and has to be caught at the right moment

export const FOOD = {
  paratha: { name: "Paratha", raw: "Dough", rush: "sehri", day: 1, how: "pan", pan: "tawa", cook: [2.4, 1.9], burn: 5, price: 4 },
  chai: { name: "Chai", rush: "both", day: 1, how: "pour", time: 1.3, price: 2 },
  egg: { name: "Eggs", raw: "Eggs", rush: "sehri", day: 2, how: "pan", pan: "tawa", cook: [2.6], burn: 4.5, price: 4 },
  yogurt: { name: "Yogurt", rush: "sehri", day: 3, how: "scoop", price: 2 },
  lassi: { name: "Lassi", rush: "sehri", day: 5, how: "pour", time: 1.7, price: 3 },
  dates: { name: "Dates", rush: "iftari", day: 1, how: "scoop", price: 1 },
  pakora: { name: "Pakoras", raw: "Batter", rush: "iftari", day: 1, how: "pan", pan: "karahi", batch: 3, cook: [3.6], burn: 5, price: 4 },
  water: { name: "Water", rush: "iftari", day: 1, how: "scoop", price: 1 },
  samosa: { name: "Samosas", raw: "Samosas", rush: "iftari", day: 3, how: "pan", pan: "karahi", batch: 3, cook: [4.4], burn: 5, price: 5 },
  sharbat: { name: "Rose sharbat", rush: "iftari", day: 2, how: "pour", time: 1.3, price: 3 },
  chaat: { name: "Fruit chaat", rush: "iftari", day: 6, how: "chop", taps: 3, price: 4 },
  biryani: { name: "Biryani", rush: "after", day: 1, how: "pot", plates: 6, refill: 3.6, price: 6 },
  jalebi: { name: "Jalebi", raw: "Jalebi mix", rush: "after", day: 2, how: "pan", pan: "karahi", batch: 3, cook: [3.2], burn: 4.5, price: 4 },
  kebab: { name: "Kebab and naan", raw: "Skewers", rush: "after", day: 4, how: "pan", pan: "grill", cook: [2.3, 2.0], burn: 5, price: 6 },
  haleem: { name: "Haleem", rush: "after", day: 8, how: "pot", plates: 5, refill: 4, price: 6 },
  shorba: { name: "Lentil soup", rush: "iftari", day: 9, how: "pot", plates: 6, refill: 3.4, price: 4 },
  halwa: { name: "Halwa", rush: "sehri", day: 10, how: "pot", plates: 5, refill: 3.4, price: 5 },
  kunafa: { name: "Kunafa", rush: "after", day: 12, how: "pot", flat: true, plates: 6, refill: 3.6, price: 6 },
  ful: { name: "Ful and bread", rush: "sehri", day: 13, how: "pot", plates: 5, refill: 3.8, price: 5 },
  mint: { name: "Mint lemonade", rush: "after", day: 14, how: "pour", time: 1.4, price: 3 },
  dolma: { name: "Vine leaf rolls", rush: "iftari", day: 15, how: "scoop", price: 4 },
  gulab: { name: "Gulab jamun", rush: "after", day: 17, how: "scoop", price: 3 },
  sheer: { name: "Sheer khurma", rush: "eid", day: 31, how: "scoop", price: 0 },
};
export const RUSHES = ["sehri", "iftari", "after"], DAYS = 30;
const ALWAYS = { sehri: ["paratha", "chai"], iftari: ["dates", "water", "pakora"], after: ["chai", "biryani"] }, ROOM = 6;
/** What is on the counter in this rush. When there are more foods than places, the menu changes from day to day. */
export function menu(kind, day) {
  if (kind === "eid") return ["chai", "dates", "sheer"]; const all = Object.keys(FOOD).filter((f) => { const k = FOOD[f]; return (k.rush === kind || (k.rush === "both" && kind !== "iftari")) && k.day <= day; }); if (all.length <= ROOM) return all;
  const keep = new Set(all.filter((f) => ALWAYS[kind].includes(f) || f === DAYS_OUT[day + kind]?.food || (FOOD[f].day === day && day > 1))), rest = all.filter((f) => !keep.has(f)); for (let i = 0; keep.size < ROOM; i++) keep.add(rest[(day * 2 + i) % rest.length]); return all.filter((f) => keep.has(f));
}
/** Some days are special: more of one food, more of one kind of guest, or simply more people. */
export const DAYS_OUT = {
  "7after": { food: "chai", look: "traveler" }, "11iftari": { food: "sharbat", look: "child" }, "16sehri": { food: "paratha" }, "18after": { guest: "elder" }, "20iftari": { guest: "gift" }, "22sehri": { food: "egg" }, "24after": { food: "kebab" }, "27after": { crowd: 1.2 }, "29sehri": { crowd: 1.2 }, "30after": { crowd: 1.15 },
};
/** What is new today, so it can be shown before the rush. */
export const news = (kind, day) => menu(kind, day).filter((f) => FOOD[f].day === day && day > 1 && !(f === "chai" && kind === "after"));
export const SPEEDS = { calm: { wait: 2.4, come: 1.9 }, busy: { wait: 1.12, come: 1 }, rush: { wait: 0.78, come: 0.74 } };
/** How many taps it takes to make one of these. */
const work = (f) => { const k = FOOD[f]; return k.how === "chop" ? k.taps : k.how !== "pan" ? 1 : k.batch ? 1.7 : 1 + k.cook.length; };

// ---- Things to buy with coins. Coins only come from playing. ----
export const SHOP = [
  { id: "kettle", price: [150, 1200], what: ["Cups fill faster", "Cups fill in a blink"] },
  { id: "pans", price: [300, 2000], what: ["Room for one more on every pan", "Room for two more, and a second karahi"] },
  { id: "fire", price: [500, 2600], what: ["Food cooks faster", "Food cooks much faster"] },
  { id: "counter", price: [900], what: ["Four people can order at once"] },
  { id: "cousin", price: [1600], what: ["Cousin Zaid saves food before it burns, and refills the big pots"] },
  { id: "cloth", price: [300, 300, 300], what: ["A red roof for the stall", "A gold roof for the stall", "A teal roof with gold stripes"] },
];

const pick = (list, r) => list[Math.floor(r() * list.length) % list.length];
export function rng(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export class Rush {
  constructor({ kind = "sehri", day = 1, speed = "busy", have = {}, comfort = 0, seed, cooked = {} } = {}) { // cooked: stars for a pot made by hand, so the first pot holds more plates
    const r = (this.r = rng(seed ?? day * 97 + kind.length * 13)), v = SPEEDS[speed], d = Math.min(30, day), hard = d / 30; Object.assign(this, { kind, day, speed, have, t: 0, coins: 0, happy: 0, missed: 0, combo: 0, best: 0, since: 9, elders: 0, gifts: 0, crispy: 0, fast: 0, out: [], over: false });
    this.foods = menu(kind, day); this.eid = kind === "eid"; const [some, more] = { sehri: [12, 0.6], iftari: [13, 0.62], after: [16, 0.72], eid: [30, 0] }[kind]; // after iftari is the biggest crowd
    const today = (this.today = DAYS_OUT[day + kind] || {}); this.total = Math.round((some + d * more) * (today.crowd || 1)); const guests = Array.from({ length: this.total }, (_, i) => this.guest(i, r, hard)), taps = guests.reduce((n, c) => n + c.want.reduce((m, w) => m + work(w.food), 0), 0); this.long = Math.round((taps / (0.6 + 0.58 * Math.sqrt(hard))) * v.come + 12); this.wait = (25 - hard * 8) * v.wait * (1 + Math.min(0.35, comfort)); this.places = have.counter ? 4 : 3;
    const tops = 1 + (have.pans || 0); this.pans = {}; for (const f of this.foods) { const p = FOOD[f].pan; if (p) this.pans[p] ||= Array.from({ length: p === "karahi" ? ((have.pans || 0) > 1 ? 2 : 1) : 1 + tops }, () => null); }
    this.cups = Object.fromEntries(this.foods.filter((f) => FOOD[f].how === "pour").map((f) => [f, []])); this.pots = Object.fromEntries(this.foods.filter((f) => FOOD[f].how === "pot").map((f) => [f, { plates: FOOD[f].plates + 2 * (cooked[f] || 0), fill: 0 }])); this.board = Object.fromEntries(this.foods.filter((f) => FOOD[f].how === "chop").map((f) => [f, 0])); this.shelf = []; this.trays = Object.fromEntries(this.foods.filter((f) => FOOD[f].batch).map((f) => [f, 0]));
    this.fire = [1, 1.22, 1.5][have.fire || 0]; this.pour = [1, 0.68, 0.4][have.kettle || 0];
    // who comes, and when: singly at first, then small groups
    this.coming = []; let at = 0.5; const last = this.long * 0.8; for (let i = 0; i < this.total; i++) { this.coming.push({ at, ...guests[i] }); const group = r() < 0.2 + hard * 0.25; at += i < 2 ? 1.3 : group ? 0.6 : (last / this.total) * (0.75 + r() * 0.8); } const k = last / Math.max(last, at); this.coming.forEach((c, i) => i > 2 && (c.at *= k)); this.line = []; this.at = Array(this.places).fill(null); this.id = 0;
  }
  guest(i, r, hard) {
    const special = this.eid ? null : i === Math.floor(this.total * 0.55) && this.kind !== "after" && this.day > 1 ? "muezzin" : i > 1 && r() < (this.today.guest === "elder" ? 0.45 : 0.14) ? "elder" : i > 2 && r() < (this.today.guest === "gift" ? 0.45 : 0.1) ? "gift" : null; const two = { sehri: 0.3, iftari: 0.75, after: 0.7, eid: 0.4 }[this.kind], n = Math.min(3, 1 + (r() < two + hard * 0.5 ? 1 : 0) + (r() < two * 0.2 + hard * 0.45 ? 1 : 0)), want = []; const list = this.foods.slice(); // new food is asked for a little more often
    for (const f of news(this.kind, this.day)) list.push(f, f); if (this.today.food) for (let k = 0; k < 6; k++) list.push(this.today.food); while (want.length < (this.day === 1 && i < (this.kind === "sehri" ? 3 : 2) ? 1 : n)) { const f = i === 0 && !want.length ? this.foods[0] : pick(list, r); want.push({ food: f, done: false }); }
    return { special, want, look: Math.floor(r() * 1e6), as: r() < 0.7 ? this.today.look : "" };
  }
  say(type, o = {}) { this.out.push({ type, ...o }); }
  /** What happened since the last time this was asked. */
  news() { const o = this.out; this.out = []; return o; }

  update(dt) {
    if (this.over) return; this.t += dt; this.since += dt; if (this.since > 5.5 && this.combo) this.combo = 0;
    while (this.coming.length && this.coming[0].at <= this.t) { const c = this.coming.shift(); c.id = this.id++; c.lamp = 1; c.state = "line"; c.long = this.wait * (0.8 + 0.2 * c.want.length) * (c.special === "muezzin" ? 0.62 : 1); this.line.push(c); this.say("come", { c }); }
    for (let i = 0; i < this.places; i++) if (!this.at[i] && this.line.length) { const c = this.line.shift(); c.state = "walk"; c.walk = 0.9; c.place = i; this.at[i] = c; this.say("step", { c }); }
    for (const c of this.line) if (!this.eid) c.lamp = Math.max(0.35, c.lamp - (dt / c.long) * 0.18);
    for (const c of this.at) { if (!c) continue; if (c.state === "walk") { c.walk -= dt; if (c.walk <= 0) { c.state = "order"; this.say("order", { c }); for (const s of [...this.shelf]) if (c.state === "order" && this.who(s.food)) this.give(s.food, "shelf", () => this.shelf.splice(this.shelf.indexOf(s), 1)); for (const f in this.cups) for (const u of this.cups[f]) if (u.full && !u.gone) this.give(f, "s:" + f, () => (u.gone = true)); } continue; } if (this.eid) continue; const was = c.lamp; c.lamp -= dt / c.long; if (was > 0.3 && c.lamp <= 0.3) this.say("low", { c }); if (c.lamp <= 0) this.go(c, false); }
    // pans
    for (const p in this.pans) this.pans[p].forEach((s, i) => { if (!s) return; const f = FOOD[s.food]; s.t += dt * (s.state === "cook" ? this.fire : 1); if (s.state === "cook" && s.t >= f.cook[s.side]) { s.t = 0; s.state = s.side < f.cook.length - 1 ? "flip" : "ready"; this.say("ready", { at: `p:${p}:${i}`, food: s.food, flip: s.state === "flip" }); } else if (s.state !== "cook" && s.t >= f.burn) { if (this.have.cousin) { if (s.state === "flip") { s.side++; s.state = "cook"; s.t = 0; } else if (f.batch || this.who(s.food) || this.shelf.length < 3) this.tap(`p:${p}:${i}`); else s.t = 0; this.say("cousin", { at: `p:${p}:${i}` }); return; } this.pans[p][i] = null; this.crispy++; this.combo = 0; this.say("burn", { at: `p:${p}:${i}`, food: s.food }); } });
    for (const f in this.cups) { for (const u of this.cups[f]) if (!u.full) { u.t += dt / (FOOD[f].time * this.pour); if (u.t >= 1) { u.full = true; this.say("full", { at: "s:" + f, food: f }); this.give(f, "s:" + f, () => (u.gone = true)); } } this.cups[f] = this.cups[f].filter((u) => !u.gone); }
    for (const f in this.pots) { const p = this.pots[f]; if (p.fill > 0) { p.fill -= dt; if (p.fill <= 0) { p.fill = 0; p.plates = FOOD[f].plates; this.say("ready", { at: "s:" + f, food: f }); } } else if (!p.plates && this.have.cousin) { p.fill = FOOD[f].refill; this.say("fill", { at: "s:" + f, food: f }); } }
    const left = this.coming.length + this.line.length + this.at.filter(Boolean).length; if (!left || (this.t >= this.long && !this.eid)) { for (const c of [...this.at, ...this.line]) if (c) this.go(c, false, true); this.coming = []; this.over = true; this.say("end", { early: !left }); }
  }
  get stars() { const k = this.happy / Math.max(1, this.total); return this.eid || k >= 0.88 ? 3 : k >= 0.65 ? 2 : 1; }
  /** How close the prayer is, 0 to 1. */
  get sky() { return Math.min(1, this.t / this.long); }

  /** Who wants this food the most: the one whose lantern is dimmest. */
  who(food) { return this.at.filter((c) => c?.state === "order" && c.want.some((w) => w.food === food && !w.done)).sort((a, b) => a.lamp - b.lamp)[0]; }
  give(food, from, used) {
    const c = this.who(food); if (!c) return false; used?.(); c.want.find((w) => w.food === food && !w.done).done = true; this.say("give", { food, from, c }); if (c.want.every((w) => w.done)) this.go(c, true); else c.lamp = Math.min(1, c.lamp + 0.12); return true;
  }
  go(c, happy, late) {
    const i = this.at.indexOf(c); if (i >= 0) this.at[i] = null; else this.line = this.line.filter((k) => k !== c); c.state = "gone"; if (happy) {
      this.happy++; this.combo = this.since < 5.5 ? this.combo + 1 : 1; this.since = 0; this.best = Math.max(this.best, this.combo); let coins = 0; if (c.special === "gift") { this.gifts++; for (const k of [...this.at, ...this.line]) if (k) k.lamp = Math.min(1, k.lamp + 0.3); } else if (!this.eid) { coins = c.want.reduce((s, w) => s + FOOD[w.food].price, 0) + Math.round(c.lamp * 3) + Math.min(5, this.combo - 1); } this.coins += coins; this.say("happy", { c, coins, combo: this.combo });
    } else { this.missed++; if (!late) this.combo = 0; this.say("miss", { c, late }); }
  }

  /** One tap. Returns what it did, or "" when it did nothing. */
  tap(id) {
    if (this.over) return ""; const [k, a, b] = id.split(":");
    if (k === "c") { const c = this.line.find((x) => x.id === +a); if (!c || c.special !== "elder" || c.first) return ""; this.line = [c, ...this.line.filter((x) => x !== c)]; c.first = true; c.lamp = 1; this.elders++; this.say("elder", { c }); return "elder"; }
    if (k === "p") {
      const s = this.pans[a]?.[+b]; if (!s) return ""; const f = FOOD[s.food]; if (s.state === "cook") return ""; if (s.state === "flip") { s.side++; s.state = "cook"; s.t = 0; this.say("flip", { at: id }); return "flip"; }
      if (f.batch) { this.pans[a][+b] = null; this.trays[s.food] += f.batch; this.say("lift", { at: id, food: s.food }); if (this.give(s.food, id)) this.trays[s.food]--; return "lift"; } if (!this.give(s.food, id)) { if (this.shelf.length < 3) { this.shelf.push({ food: s.food }); this.say("shelf", { food: s.food, from: id }); } else return "full"; } this.pans[a][+b] = null; return "give";
    }
    const f = FOOD[a]; if (!f || !this.foods.includes(a)) return "";
    if (f.how === "scoop") return this.give(a, id) ? "give" : "no";
    if (f.how === "pour") { const full = this.cups[a].find((u) => u.full && !u.gone); if (full && this.give(a, id, () => (full.gone = true))) { this.cups[a] = this.cups[a].filter((u) => !u.gone); return "give"; } if (this.cups[a].length >= 2) return "full"; this.cups[a].push({ t: 0 }); this.say("pour", { at: id, food: a }); return "pour"; }
    if (f.how === "pot") { const p = this.pots[a]; if (p.fill > 0) return ""; if (!p.plates) { p.fill = f.refill; this.say("fill", { at: id, food: a }); return "fill"; } if (!this.give(a, id)) return "no"; if (--p.plates === 0) this.say("empty", { at: id, food: a }); return "give"; }
    if (f.how === "chop") { if (!this.who(a)) return "no"; this.board[a]++; this.say("chop", { at: id, food: a, n: this.board[a] }); if (this.board[a] >= f.taps) { this.board[a] = 0; this.give(a, id); return "give"; } return "chop"; }
    if (f.how === "pan") { if (this.trays[a] && this.give(a, id)) { this.trays[a]--; return "give"; } if (this.trays[a] >= 6) return "no"; const i = this.pans[f.pan].indexOf(null); if (i < 0) return "full"; this.pans[f.pan][i] = { food: a, state: "cook", side: 0, t: 0 }; this.say("start", { at: `p:${f.pan}:${i}`, food: a, from: id }); return "start"; }
    return "";
  }

  /** The most useful tap right now. Noor uses it to help, and the robot uses it to play. */
  advise() {
    for (const p in this.pans) for (const [i, s] of this.pans[p].entries()) if (s && (s.state === "flip" || (s.state === "ready" && this.who(s.food)))) return `p:${p}:${i}`;
    const old = this.line.find((c) => c.special === "elder" && !c.first); if (old) return "c:" + old.id;
    const need = {}; const seen = this.at.filter((c) => c?.state === "order").sort((a, b) => a.lamp - b.lamp); for (const c of seen) for (const w of c.want) if (!w.done) need[w.food] = (need[w.food] || 0) + 1;
    for (const c of seen) for (const w of c.want) if (!w.done) {
      const f = FOOD[w.food], id = "s:" + w.food; if (f.how === "scoop" || f.how === "chop") return id; if (f.how === "pot") { if (!this.pots[w.food].fill) return id; continue; } if (f.how === "pour") { if (this.cups[w.food].length < Math.min(2, need[w.food])) return id; continue; }
      if (this.trays[w.food]) return id; const on = this.pans[f.pan].filter((s) => s?.food === w.food).length * (f.batch || 1); if (on < need[w.food] && this.pans[f.pan].includes(null)) return id;
    }
    for (const p in this.pans) for (const [i, s] of this.pans[p].entries()) if (s?.state === "ready" && this.shelf.length < 3 && (FOOD[s.food].batch || 1) === 1) return `p:${p}:${i}`;
    for (const p in this.pans) for (const [i, s] of this.pans[p].entries()) if (s?.state === "ready" && FOOD[s.food].batch) return `p:${p}:${i}`; // lift a batch out of the oil
    for (const f in this.pots) if (!this.pots[f].plates && !this.pots[f].fill) return "s:" + f; return "";
  }
}

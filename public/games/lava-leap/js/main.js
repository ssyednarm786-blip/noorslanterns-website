// The game itself: question, jump, run, rescue, win.
{
const F = FIL, S = F.SETTINGS, $ = q => document.querySelector(q), H = 1 / 60;
const get = (k, d) => { try { return JSON.parse(localStorage.getItem('lava-leap.' + k)) ?? d; } catch { return d; } }, put = (k, v) => { try { localStorage.setItem('lava-leap.' + k, JSON.stringify(v)); } catch { } };
Object.assign(S, { voice: 1, music: 0.5, fx: 0.7, captions: true, reduced: matchMedia('(prefers-reduced-motion:reduce)').matches, colorblind: false, muted: false }, get('set', {}));
const CONF = ['#ffd24a', '#7fe3de', '#f2a5b8', '#fff1c4', '#ef7440'], LAVA = ['#ff5a14', '#ffb52e', '#c9240c', '#ff8a1e'];
const isTouch = matchMedia('(pointer:coarse)').matches; if (!isTouch) { $('#sL small').textContent = '← LEFT'; $('#sR small').textContent = 'RIGHT →'; } if (isTouch) document.body.classList.add('touch');
const view = new F.View($('#c')), audio = new F.Audio();
const voice = new F.Voice(audio, it => { const c = $('#cap'); c.textContent = it && S.captions ? it.text : ''; c.className = it?.who || ''; });
const G = F.game = { state: 'boot', mode: get('mode', 7), paused: false, view, audio, voice, fast: 1, log: [] };
const save = () => get('p' + G.mode, { open: 1, best: {}, friends: {} });
// What the site pays Noor Gems for. The names and the gems are in src/data/games.ts. Never rename an id that is live.
const site = window.NoorBridge, quests = (p, score) => { const done = id => site?.completeQuest(id); if (G.friend) done('first-rescue'); if (G.n === 1) done('lantern-meadow'); if (G.n === 5) done('the-bazaar'); if (G.n === 10) done('great-wave'); if (score === 5) done('full-marks'); if (Object.keys(p.friends).length === 10) done('all-friends'); };
const html = (sel, t) => { $(sel).innerHTML = t; }, show = (sel, b) => { $(sel).hidden = !b; };
let bigT = 0, tipT = 0; const big = (t, sec = 1.2, cls = '') => { const b = $('#big'); b.innerHTML = t; b.className = cls + ' on'; bigT = sec; }, tip = (t, sec = 4) => { $('#tip').textContent = t; $('#tip').className = 'on'; tipT = sec; };
const res = (a, b) => { $('#res').className = a ? 'on' : ''; if (a) { $('#res b').textContent = a; $('#res small').textContent = b ? '(' + b + ')' : ''; } };
const line = (id, text, x) => ({ g: 'common', id, text, ...x });

// ---------- timers on game time ----------
let jobs = []; const after = (t, f) => jobs.push({ t, f }); const clear = () => { jobs = []; voice.stop(); };
// scripted hop from a to b
let arc = null; const hop = (to, T, h, done, lift) => { const m = G.w.me; arc = { x: m.x, y: m.y, z: m.z, to, T, h, t: 0, done, lift }; m.ground = null; if (!lift) audio.play('jump'); if (Math.hypot(to.x - m.x, to.z - m.z) > 0.3) m.face = lift ? 0 : Math.atan2(-(to.x - m.x), -(to.z - m.z)); };

const hud = () => { const M = F.MODES[G.mode]; html('#hearts', Array.from({ length: M.lives }, (_, i) => `<i class="ht ${i < G.lives ? '' : 'no'}"></i>`).join('')); $('#hearts').setAttribute('aria-label', G.lives + ' hearts left'); html('#dots', G.marks.map((k, i) => `<i class="dt ${k === 1 ? 'ok' : k === 2 ? 'mid' : i === G.qi ? 'on' : ''}"></i>`).join('')); $('#dots').setAttribute('aria-label', `Question ${G.qi + 1} of 5`); };
const set = s => { G.state = s; G.st = 0; site?.busy(!['title', 'won', 'over'].includes(s)); document.body.classList.toggle('run', s === 'run' || s === 'dead'); show('#touch', s === 'run' && isTouch); show('#quiz', s === 'ask' || s === 'jump' || s === 'result'); stick.x = stick.z = 0; };

// ---------- playing ----------
G.play = n => {
  audio.start(); clear(); closeMenu(); arc = null; G.again = G.n; G.n = n; G.L = F.buildLevel(n, G.mode); G.w = new F.World(G.L); G.w.lavaOn = true; G.w.lavaY = 0.02; G.lives = G.L.M.lives; G.marks = [0, 0, 0, 0, 0]; G.qi = 0; G.friend = false; G.fromRun = false; G.prepped = -1; G.queued = 0; G.skip = null; G.safe = null; G.runI = 0; G.down = 0; G.sinkI = false; G.walk = null;
  G.qs = F.QUESTIONS[G.mode][n]; G.grp = `q${G.mode}_${n}`; voice.load('common'); voice.load(G.grp); view.load(G.L); view.field(); audio.theme = F.THEMES[G.L.def.theme].song; audio.lava(false); show('#hud', true); hud(); res(); $('#tip').className = ''; set('intro');
  big(`<span>Level <i>${n}</i></span><br><em>${G.L.def.name}</em>`, 99, 'lvl');
  after(0.15, () => { const first = get('seen' + G.mode, 0) < 1; put('seen' + G.mode, 1); const open = () => { view.fieldGo = true; view.shake = 1; audio.play('erupt'); audio.lava(true); big('The Floor<br><em>is lava!</em>', 1.7); after(first ? 2.2 : 1.2, () => ask(0)); };
    G.skip = () => { G.skip = null; jobs = []; if (!view.fieldGo) { view.fieldGo = true; view.shake = 1; audio.play('erupt'); audio.lava(true); } voice.stop(); ask(0); };
    voice.say([...(first ? [voice.pick('welcome_' + G.mode)] : []), ...(G.again === n ? [] : [line('lv' + n + '.0', F.SAY['lv' + n][0], { quiet: true })]), { ...voice.pick(first ? 'lava' : 'lavaq'), on: open }]); });
};
// puts question i on the screen; she can already pick a side while she is still in the air
const prep = i => {
  G.qi = i; const I = G.I = G.L.islands[i], [q, a, b] = G.qs[i]; G.right = Math.random() < 0.5 ? -1 : 1; const L = $('#sL'), R = $('#sR'); $('#qn').textContent = `Question ${i + 1} of 5`; $('#qt').textContent = q; L.className = 'sign teal'; R.className = 'sign orange'; L.lastChild.textContent = G.right < 0 ? a : b; R.lastChild.textContent = G.right < 0 ? b : a;
  for (const e of [L, R]) e.lastChild.classList.toggle('short', e.lastChild.textContent.length < 5); html('#bar', '<i></i>'.repeat(15)); $('#bar').className = 'off'; for (const p of I.pads) { p.want = 1; p.tilt = 0; p.shake = false; } G.queued = 0; G.prepped = i; res(); hud(); show('#quiz', true);
};
const ask = (i, again) => {
  jobs = []; G.skip = null; if (G.prepped !== i || again) prep(i); const I = G.I, m = G.w.me; Object.assign(m, { x: I.x, y: I.y, z: I.z, vx: 0, vy: 0, vz: 0, ground: I, face: 0 }); I.dip = 0; I.shaky = false; G.barT = null; set('ask'); G.canJump = true; const q = G.queued; G.queued = 0; if (q) return G.choose(q);
  const L = $('#sL'), R = $('#sR'), it = (id, on) => ({ g: G.grp, id: id + i, text: '', quiet: true, on }), bar = () => { if (G.state !== 'ask') return; L.className = 'sign teal'; R.className = 'sign orange'; big('Jump!', 0.8, 'jump'); audio.play('tick'); $('#bar').className = ''; G.barT = G.L.M.answerTime; };
  if (i === 0 && !again) tip(isTouch ? 'Tap a sign as soon as you know' : 'Press the left or right arrow key as soon as you know', 4);
  voice.say([...(again ? [] : [it('q')]), { ...it(G.right < 0 ? 'x' : 'y', () => { L.classList.add('say'); }) }, { ...voice.pick('jump'), quiet: true, on: bar }], null, true);
};
G.choose = s => {
  if (G.paused) return; if (G.state === 'hop' && G.prepped === G.qi && !$('#quiz').hidden) { G.queued = s; (s < 0 ? $('#sL') : $('#sR')).classList.add('say'); return; } if (G.state !== 'ask' || !G.canJump || arc) return; clear(); G.prepped = -1;  $('#big').className = ''; $('#tip').className = ''; for (const k of ['#sL', '#sR']) $(k).classList.remove('say'); set('jump'); const p = G.p = G.I.pads[s < 0 ? 0 : 1]; G.I.shaky = false; hop(p, 0.38, 1.1, () => land(s)); };
const lose = () => { G.lives--; hud(); view.shake = 1; audio.play('burn'); };
const splash = (x, z, n = 26) => view.burst(x, 0.2, z, n, LAVA, 3.2, 8, 1.7, 1.2);
const land = s => {
  set('result'); const ok = s === G.right, i = G.qi, [, , , r, ref] = G.qs[i], bad = G.I.pads[G.right < 0 ? 1 : 0], sg = [$('#sL'), $('#sR')], good = sg[G.right < 0 ? 0 : 1], no = sg[G.right < 0 ? 1 : 0]; audio.play('land'); $('#bar').className = 'off';
  if (ok) {
    bad.want = 0; bad.tilt = -bad.s; after(0.25, () => splash(bad.x, bad.z)); good.lastChild.textContent = 'SAFE'; good.classList.add('win'); no.classList.add('lose'); if (!G.marks[i]) G.marks[i] = 1; hud(); res(r, ref); audio.play('star'); view.burst(G.p.x, G.p.y + 2.4, G.p.z, 50, CONF, 4, 4, 1, 2);
    voice.say({ g: G.grp, id: 'r' + i, text: '', quiet: true }); after(ref ? 0.95 : 0.7, () => { res(); G.I.run ? run() : cross(); });
  } else {
    G.marks[i] = 2; no.classList.add('lose'); bad.shake = true; audio.play('crumble');
    after(0.28, () => { bad.shake = false; bad.want = 0; bad.tilt = -s; splash(bad.x, bad.z, 40); lose(); G.down = 1; });
    after(0.6, () => { G.down = 0; if (G.lives <= 0) return over(); voice.say(voice.pick('wrong_' + G.mode)); hop(G.I, 0.85, 1.3, () => ask(i, true), true); });
  }
};
const late = () => { set('result'); clear(); G.marks[G.qi] = 2; $('#bar').className = 'off'; G.I.shaky = false; G.I.dip = 1.7; G.sinkI = true; after(0.45, () => { splash(0, G.I.z, 40); lose(); G.sinkI = false; G.w.me.y = 0.2; if (G.lives <= 0) return over(); voice.say(voice.pick('late')); hop({ x: 0, y: G.I.y + 1.4, z: G.I.z }, 0.7, 0.8, () => { G.I.dip = 0; const i = G.qi; hop(G.I, 0.3, 0, () => ask(i, true), true); }, true); }); };
const cross = () => { set('hop'); if (G.qi < 4) { const n = G.qi + 1; prep(n); hop(G.L.islands[n], 0.55, 1.6, () => { audio.play('land'); ask(n); }); } else hop({ x: 0, y: G.L.exit.y, z: G.L.exit.z + 4.6 }, 0.7, 2.2, win); };
// cushion run: she moves freely
const run = () => {
  const R = G.R = G.L.runs[G.runI++], p = G.p, w = G.w; const pad = { look: 'pad', type: 'static', x: p.x, y: p.y, z: p.z, bx: p.x, by: p.y, bz: p.z, w: p.w, d: p.d, r: 0, yaw: 0, byaw: 0, heading: 0, h: p.y + 0.5, slip: 0, bounce: false, idx: R.from - 1, solid: true, o: {}, st: 0 }; G.L.solids.push(pad); G.safe = pad; G.home = pad; w.events.length = 0; w.spawn(pad); w.me.face = 0; w.wave = R.wave ? p.z + 11 : null; set('run');
  const last = R.to >= G.L.exit.idx; voice.say(voice.pick(R.wave ? 'wave' : last ? 'last' : 'run'), null, true); if (R.wave) { view.shake = 0.7; audio.play('erupt'); } if (!get('ran', 0)) { put('ran', 1); tip(isTouch ? 'Drag the square to run. Tap JUMP to jump.' : 'Run with WASD or the arrow keys. Jump with Space.', 7); } else if (G.L.friend && G.runI === 1) tip('A friend is waiting on the side. Can you save them?', 4);
};
const burn = () => { const w = G.w, m = w.me; set('dead'); splash(m.x, m.z, 40); lose(); G.down = 1; after(0.3, () => { G.down = 0; if (G.lives <= 0) return over(); voice.say(voice.pick('burn_' + G.mode)); const s = G.safe; m.y = 0.3; hop({ x: s.bx, y: s.by, z: s.bz }, 0.7, 1.3, () => { w.events.length = 0; w.spawn(s); m.face = s === G.home ? 0 : m.face; if (G.R.wave) w.wave = s.bz + 11; set('run'); }, true); }); };
const events = () => {
  const w = G.w; for (const e of w.events.splice(0)) {
    if (['jump', 'boing', 'climb', 'land'].includes(e.type)) { audio.play(e.type); if (e.type === 'boing' && e.p) e.p.wob = 0.12; } if (e.type === 'crumble') audio.play('crumble'); if (e.type === 'collapse') { audio.play('collapse'); splash(e.p.x, e.p.z, 14); }
    if (e.type === 'progress') { const p = G.L.route[e.i]; if (p.safe) G.safe = p; } if (e.type === 'near') voice.soft(voice.pick('near'));
    if (e.type === 'friend' && !G.friend) { G.friend = true; view.carry = true; audio.play('checkpoint'); view.burst(w.me.x, w.me.y + 2.4, w.me.z, 30, CONF, 3, 4); voice.say(voice.pick('friend_' + G.L.def.friend)); }
    if (e.type === 'burn') { G.log.push('burn'); return burn(); }
  }
  const g = w.me.ground; if (g && g.idx >= G.R.to) { w.wave = null; const l = G.L.solids.indexOf(G.home); G.L.solids.splice(l, 1); set('hop'); if (g === G.L.exit) win(); else { const n = G.qi + 1; prep(n); hop(g, 0.25, 0.4, () => { G.fromRun = true; ask(n); }); } }
};
const win = () => {
  set('win'); G.w.wave = null; const sc = G.score = G.marks.filter(k => k === 1).length, p = save(); p.open = Math.max(p.open, Math.min(10, G.n + 1)); p.best[G.n] = Math.max(p.best[G.n] ?? 0, sc); if (G.friend) p.friends[G.n] = 1; put('p' + G.mode, p); quests(p, sc); audio.play('win'); audio.lava(false); G.walk = { x: 0, z: G.L.exit.z + (G.L.def.theme === 'living' ? 0.6 : 0.4) }; voice.say(voice.pick('done' + sc));
  for (let i = 0; i < 7; i++) after(0.2 + i * 0.45, () => view.burst((Math.random() - 0.5) * 6, 6.5, G.L.exit.z - 0.5, 30, CONF, 4, 2, 1, 2.4)); after(2.6, () => G.n === 10 ? ending() : wonMenu());
};
const over = () => { set('over'); G.down = 1; audio.play('over'); audio.lava(false); voice.say(voice.pick('over_' + G.mode)); after(0.5, () => menu('dim', `<h1>The floor<br><em>wins this round</em></h1><p>You reached question ${G.qi + 1} of 5.</p><div class="row"><button class="btn orange" data-a="again">Try again</button><button class="btn" data-a="map">Levels</button></div>`)); };
// the movie's ending, after level 10
const ending = () => {
  set('end'); show('#hud', false); view.room(); G.shot = 0; const L = ['end1', 'end2', 'end3', 'end4', 'end5', 'end6'], who = ['aksa', 'mama', 'aksa', '', 'mama', ''], shot = [0, 1, 2, 3, 1, 4]; audio.theme = 'living';
  after(0.8, () => voice.say(L.map((k, i) => line(k + '.0', F.SAY[k][0], { who: who[i], gap: 0.6, on: () => { G.shot = shot[i]; if (i === 5) { audio.play('win'); } } })), () => after(1.5, wonMenu)));
};

// ---------- menus ----------
const menu = (cls, h) => { const m = $('#menu'); m.className = 'on ' + cls; m.innerHTML = h; m.scrollTop = 0; G.menuT = performance.now(); if (G.keyed) m.querySelector('.new,.orange,.btn')?.focus({ preventScroll: true }); }; const closeMenu = () => { $('#menu').className = ''; html('#menu', ''); };
const title = () => { clear(); arc = null; set('title'); show('#hud', false); res(); $('#big').className = ''; view.picnic(); audio.theme = 'playground'; audio.lava(false); titleMenu(); };
const titleMenu = () => menu('title', `<h1 class="name">Lava Leap<em>Aksa's Rescue</em></h1><div style="display:grid;gap:14px;width:100%;justify-items:center"><div class="pair"><button class="sign teal" data-a="mode" data-v="7"><small>LEFT</small><b>Easy</b><span>Easier questions, five hearts, more time</span></button><button class="sign orange" data-a="mode" data-v="13"><small>RIGHT</small><b>Tricky</b><span>Harder questions, three hearts, big waves</span></button></div><div class="row"><button class="btn" data-a="how">How to play</button><button class="btn" data-a="set">Settings</button></div><div class="label">noorslanterns.com</div></div>`);
const mapMenu = () => { if (G.state !== 'title') title(); const p = save(); menu('dim long', `<h1>${G.mode == 7 ? 'Easy' : 'Tricky'} <em>levels</em></h1><div class="map">${Object.entries(F.LEVELS).map(([n, l]) => { const t = F.THEMES[l.theme], o = n <= p.open; return `<button class="lv ${n == p.open && p.best[n] == null ? 'new' : ''}" style="--k:linear-gradient(${t.sky} 45%,${t.grass} 45% 70%,#c9330f 70%)" data-a="lv" data-v="${n}" ${o ? '' : 'disabled'}><b>${n}</b><span>${l.name}</span><i>${!o ? 'Locked' : p.best[n] == null ? 'Play' : `${p.best[n]} of 5${p.friends[n] ? ' + ' + l.friend : ''}`}</i></button>`; }).join('')}</div><div class="row"><button class="btn" data-a="title">Back</button></div>`); };
const wonMenu = () => { const f = G.L.def.friend, F1 = f[0].toUpperCase() + f.slice(1), end = G.n === 10; menu('low' + (end ? '' : ''), `<h1 style="font-size:clamp(30px,6.4vh,56px)">${G.score >= 3 ? 'MashaAllah,<br>' : ''}<em>you made it!</em></h1><div class="lan" role="img" aria-label="${G.score} out of 5">${'<i class="on"></i>'.repeat(G.score)}${'<i></i>'.repeat(5 - G.score)}</div><p class="out">${G.score} out of 5 right the first time.<br>${G.friend ? `You saved ${F1}!` : `${F1} is still out there. Can you save them next time?`}</p><div class="row">${end ? '' : '<button class="btn orange" data-a="next">Next level</button>'}<button class="btn" data-a="again">Play again</button><button class="btn" data-a="map">Levels</button></div><div class="label">Who would you send this to?  noorslanterns.com</div>`); set('won'); };
const setMenu = () => { G.back = $('#menu').className.includes('title') ? 'title' : 'pause'; const r = (k, t) => `<label>${t}<input type="range" min="0" max="1" step="0.1" value="${S[k]}" data-s="${k}"></label>`, c = (k, t) => `<label>${t}<input type="checkbox" ${S[k] ? 'checked' : ''} data-s="${k}"></label>`; menu('dim', `<h1>Settings</h1><div class="set">${r('voice', 'Voice')}${r('music', 'Music')}${r('fx', 'Sounds')}${c('captions', 'Captions')}${c('reduced', 'Less motion')}${c('colorblind', 'Blue lava')}</div><button class="btn teal" data-a="back">Done</button>`); };
const howMenu = () => { G.back = 'title'; menu('dim', `<h1>How to <em>play</em></h1><p>Listen to the question, then jump <b>left</b> or <b>right</b> onto the answer you think is right. The wrong side sinks into the lava.</p><p>Between questions, run and jump across the cushions. If a friend is waiting on the side, jump over and carry them home.</p><p>${isTouch ? 'Tap a sign to answer. In a run, drag the square to move and tap JUMP.' : 'Answer with the left and right arrow keys (or A and D) as soon as you know. You never have to wait for the voice. In a run, move with WASD or the arrows and jump with Space. P pauses.'}</p><p>Playing with your body? Stand up and really jump left or right while someone presses the key.</p><button class="btn teal" data-a="back">Got it</button>`); };
const pauseMenu = () => menu('dim', `<h1>Paused</h1><div class="row" style="flex-direction:column;width:260px"><button class="btn orange" data-a="resume">Keep playing</button><button class="btn" data-a="again">Start level again</button><button class="btn" data-a="set">Settings</button><button class="btn" data-a="map">Levels</button></div>`);
G.pause = b => { if (b && (['title', 'won', 'over', 'boot'].includes(G.state) || G.paused)) return; G.paused = b; audio.hold(b); clearKeys(); b ? pauseMenu() : closeMenu(); };
const act = { mode: v => { G.mode = +v; put('mode', G.mode); mapMenu(); }, lv: v => G.play(+v), title, how: howMenu, set: setMenu, back: () => G.back === 'title' ? titleMenu() : pauseMenu(), resume: () => G.pause(false), again: () => { unpause(); G.play(G.n); }, map: () => { unpause(); title(); mapMenu(); }, next: () => G.play(Math.min(10, G.n + 1)) }, unpause = () => { if (G.paused) { G.paused = false; audio.hold(false); } };
$('#menu').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; audio.start(); voice.load('common'); audio.play('click'); act[b.dataset.a](b.dataset.v); });
$('#menu').addEventListener('input', e => { const k = e.target.dataset.s; if (!k) return; S[k] = e.target.type === 'checkbox' ? e.target.checked : +e.target.value; put('set', S); audio.volumes(); });

// ---------- controls ----------
const keys = {}, stick = { x: 0, z: 0 }; let jumpQ = false; const clearKeys = () => { for (const k in keys) keys[k] = false; stick.x = stick.z = 0; jumpQ = false; };
const inMenu = () => $('#menu').classList.contains('on');
const side = k => /^(ArrowLeft|KeyA|Digit1|Numpad1)$/.test(k) ? -1 : /^(ArrowRight|KeyD|Digit2|Numpad2)$/.test(k) ? 1 : 0;
const menuKey = e => { // every menu works from the keyboard
  const k = e.code, m = $('#menu'), B = [...m.querySelectorAll('button:not(:disabled),input')], at = B.indexOf(document.activeElement), t = document.activeElement; if (k === 'Escape' || k === 'KeyP') { (m.querySelector('[data-a=resume],[data-a=back],[data-a=title]'))?.click(); return; } if (performance.now() - G.menuT < 250) { e.preventDefault(); return; } if (t.type === 'range' && /Left|Right/.test(k)) return;
  if (k.startsWith('Arrow')) { e.preventDefault(); if (m.className.includes('title') && at < 0 || at < 0) { B[/Right/.test(k) ? 1 : 0]?.focus(); return; } const d = /Up|Down/.test(k) && m.querySelector('.map') ? (innerWidth > 760 ? 5 : 2) : 1; B[Math.max(0, Math.min(B.length - 1, at + (/Left|Up/.test(k) ? -d : d)))].focus(); return; }
  if ((k === 'Enter' || k === 'Space' || k === 'NumpadEnter') && at < 0) { e.preventDefault(); m.querySelector('.new,.orange,.btn')?.click(); }
};
addEventListener('keydown', e => { const k = e.code; G.keyed = true; if (e.repeat) { if (/^(Arrow|Space)/.test(k) && !inMenu()) e.preventDefault(); return; } if (inMenu()) return menuKey(e); if (/^(Arrow|Space)/.test(k)) e.preventDefault(); if (k === 'KeyP' || k === 'Escape') { G.pause(true); return; } keys[k] = true; if (k === 'Space') jumpQ = true; if (G.state === 'intro') { if (G.st > 0.3) G.skip?.(); return; } const s = side(k); if (s && !(G.state === 'ask' && G.fromRun && G.st < 0.2)) G.choose(s); });
addEventListener('pointerdown', e => { G.keyed = false; window.focus(); if (G.state === 'intro' && !inMenu() && !G.paused && G.st > 0.3 && e.target.id === 'c') G.skip?.(); }, true);
addEventListener('keyup', e => { keys[e.code] = false; });
$('#sL').addEventListener('click', () => G.choose(-1)); $('#sR').addEventListener('click', () => G.choose(1)); $('#bPause').addEventListener('click', () => G.pause(true));
let sid = null, ox = 0, oy = 0; const T = $('#touch'), knob = $('#stick i'), mv = e => { let x = e.clientX - ox, y = e.clientY - oy; const l = Math.hypot(x, y), k = l > 46 ? 46 / l : 1; x *= k; y *= k; knob.style.transform = `translate(${x}px,${y}px)`; stick.x = Math.abs(l) < 7 ? 0 : x / 46; stick.z = Math.abs(l) < 7 ? 0 : y / 46; };
T.addEventListener('pointerdown', e => { if (e.target.id === 'bJump') { jumpQ = true; return; } if (e.clientX > innerWidth * 0.6) { jumpQ = true; return; } if (sid !== null) return; sid = e.pointerId; T.setPointerCapture?.(sid); const r = $('#stick').getBoundingClientRect(); ox = r.left + r.width / 2; oy = r.top + r.height / 2; if (Math.hypot(e.clientX - ox, e.clientY - oy) > 90) { ox = e.clientX; oy = e.clientY; } mv(e); });
T.addEventListener('pointermove', e => { if (e.pointerId === sid) mv(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) T.addEventListener(n, e => { if (e.pointerId === sid) { sid = null; stick.x = stick.z = 0; knob.style.transform = ''; } });
const input = () => { if (G.bot) return G.bot.input(); const d = (a, b) => keys[a] || keys[b] ? 1 : 0, i = { x: d('ArrowRight', 'KeyD') - d('ArrowLeft', 'KeyA') || stick.x, z: d('ArrowDown', 'KeyS') - d('ArrowUp', 'KeyW') || stick.z, jump: jumpQ }; jumpQ = false; return i; };
// rest time, or a question from the site: the game stops, and the child presses Keep playing to go on
site?.onMessage((type, on) => { if (type !== 'pause') return; if (on) { G.pause(true); audio.hold(true); } else if (!G.paused) audio.hold(false); });
addEventListener('blur', () => { clearKeys(); G.pause(true); }); document.addEventListener('visibilitychange', () => { if (document.hidden) G.pause(true); }); addEventListener('resize', () => view.resize()); addEventListener('contextmenu', e => e.preventDefault());

// ---------- clock ----------
const tick = dt => {
  G.st += dt; voice.update(dt); const due = jobs.filter(j => (j.t -= dt) <= 0); if (due.length) { jobs = jobs.filter(j => j.t > 0); for (const j of due) j.f(); }
  if (bigT > 0 && (bigT -= dt) <= 0) $('#big').className = ''; if (tipT > 0 && (tipT -= dt) <= 0) $('#tip').className = '';
  if (!G.w) return; const m = G.w.me;
  if (arc) { const a = arc; a.t += dt; const k = Math.min(1, a.t / a.T); m.x = a.x + (a.to.x - a.x) * k; m.z = a.z + (a.to.z - a.z) * k; m.y = a.y + (a.to.y - a.y) * k + a.h * 4 * k * (1 - k); m.vy = 1 - 2 * k; if (k >= 1) { arc = null; m.ground = a.to; a.done(); } return; }
  if (G.state === 'run') { G.w.step(dt, input()); events(); audio.danger = G.w.danger(); } else audio.danger = 0;
  if (G.state === 'ask' && G.barT != null) { G.barT = Math.max(0, G.barT - dt); const k = G.barT / G.L.M.answerTime, n = Math.ceil(k * 15); if (n !== G.barN) { G.barN = n; [...$('#bar').children].forEach((e, i) => { e.className = i < n ? '' : 'no'; }); $('#bar').className = k < 0.34 ? 'low' : ''; if (n && n < 5) audio.play('tick'); } if (k < 0.34 && G.L.M.lateHurts) G.I.shaky = true; if (G.barT <= 0) { G.barT = null; if (G.L.M.lateHurts) late(); else tip('Take your time, then choose a side', 4); } }
  if (G.state === 'win' && G.walk) { const dz = G.walk.z - m.z, dx = -m.x, d = Math.hypot(dx, dz); if (d < 0.12) { G.walk = null; m.face = 0; } else { const s = Math.min(d, 6 * dt); m.x += dx / d * s; m.z += dz / d * s; m.y = G.L.exit.y; m.face = Math.atan2(-dx, -dz); m.ground = G.L.exit; } }
};
const frame = dt => {
  const s = G.state; if (s === 'boot') return; if (s === 'title') { view.titleFrame(dt); return; } if (s === 'end' || (s === 'won' && G.n === 10)) { view.roomFrame(dt, G.shot); return; }
  const w = G.w, m = w.me; if (G.sinkI) m.y -= dt * 1.6; const won = s === 'win' || s === 'won', wk = won && G.walk; view.sync(w, dt, { me: m, speed: s === 'run' && m.ground ? Math.hypot(m.vx, m.vz) : wk ? 6 : 0, sink: G.down ? 1.9 : 0, cheer: won && !G.walk, win: won, lift: !!arc?.lift || (s === 'result' && G.w.me.ground?.y > 0 && G.I.dip > 0 && !G.sinkI), play: s === 'run', shadowY: arc || s === 'run' ? undefined : m.y });
  if (S.reduced) view.fieldM && view.fieldGo && (view.fk += dt); view.camera(dt, m, won ? 'win' : s === 'run' ? 'run' : 'ask');
};
G.tick = tick; let last = 0, acc = 0; const loop = t => { requestAnimationFrame(loop); const dt = Math.min(0.1, (t - last) / 1000 || 0); last = t; if (G.paused) return; acc += dt; while (acc >= H) { acc -= H; for (let i = 0; i < G.fast; i++) if (!G.paused) tick(H); } frame(dt); if (!G.nodraw && G.state !== 'boot') view.draw(dt); };
(document.fonts?.ready || Promise.resolve()).then(() => { title(); requestAnimationFrame(loop); });
}

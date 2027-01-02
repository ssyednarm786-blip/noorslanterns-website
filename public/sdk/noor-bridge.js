/* Noor Bridge: the link between a game and the Noor's Lanterns site.
   Load it in a game's index.html BEFORE the engine script. add-game.mjs does this for you.

     NoorBridge.completeQuest("first-trickle")   tell the site a quest is finished
     NoorBridge.explorerName()                   "Kind Falcon", or "" outside the site
     NoorBridge.openGame("before-the-bridge")    go to another game on the site
     NoorBridge.busy(true)                       a race or a story is under way, so Back asks before it leaves
     NoorBridge.onMessage(function (type, a, b) {})
         "reward", questId, gems                 the site paid gems for a quest
         "pause",  true or false                 Pause was pressed, or rest time started or ended

   A game that cannot pause itself: load this file with data-hold, and its pictures and sound stop while it is paused.

   When a computer or phone takes the graphics away from a game, or the game itself breaks down, nothing on the
   screen can be drawn any more. This file then shows a card with a button that opens the game again. Every 3D game
   gets it by itself.

   The game only says WHICH quest is finished. The site decides what it is worth and pays
   it once. Opened on its own, outside the site, every call does nothing and is safe. */
(function () {
  "use strict";
  var inSite = window.parent !== window;
  var self = document.currentScript;
  var site = (self && self.getAttribute("data-site")) || location.origin;
  var name = "";
  var listeners = [];
  var quests = {}; // quest id -> true once the site has answered

  function post(message) {
    if (inSite) window.parent.postMessage(Object.assign({ noor: 1 }, message), site);
  }
  function tell(type, a, b) {
    listeners.forEach(function (f) { f(type, a, b); });
  }

  // ---- Mute: every sound is sent through one volume control that the site can close ----
  var muted = false;
  var volumes = [];
  if (window.AudioNode) {
    var connect = AudioNode.prototype.connect;
    var disconnect = AudioNode.prototype.disconnect;
    var masterOf = function (context) {
      if (!context.noorMaster) {
        var gain = context.createGain();
        gain.gain.value = muted ? 0 : 1;
        connect.call(gain, context.destination);
        context.noorMaster = gain;
        volumes.push(gain);
      }
      return context.noorMaster;
    };
    var reroute = function (original) {
      return function (target) {
        var args = Array.prototype.slice.call(arguments);
        if (target instanceof AudioDestinationNode && target.context.noorMaster !== this) args[0] = masterOf(target.context);
        return original.apply(this, args);
      };
    };
    AudioNode.prototype.connect = reroute(connect);
    AudioNode.prototype.disconnect = reroute(disconnect);
  }
  // Read-aloud voices do not go through game audio, so they are quietened separately.
  if (window.speechSynthesis) {
    var speak = speechSynthesis.speak;
    speechSynthesis.speak = function (line) {
      if (muted) line.volume = 0;
      return speak.call(speechSynthesis, line);
    };
  }
  function setMuted(value) {
    muted = value;
    volumes.forEach(function (gain) { gain.gain.value = value ? 0 : 1; });
    document.querySelectorAll("audio, video").forEach(function (m) { m.muted = value; });
    if (value && window.speechSynthesis) speechSynthesis.cancel();
  }

  // ---- Pause, for games that do not know about it (data-hold) ----
  if (self && self.hasAttribute("data-hold")) {
    var held = false, waiting = [], nextFrame = window.requestAnimationFrame, stopped = [];
    window.requestAnimationFrame = function (draw) {
      if (!held) return nextFrame.call(window, draw);
      waiting.push(draw);
      return 0;
    };
    listeners.push(function (type, on) {
      if (type !== "pause" || on === held) return;
      held = on;
      if (on) {
        stopped = volumes.map(function (gain) { return gain.context; }).filter(function (c) { return c.state === "running"; });
        stopped.forEach(function (c) { c.suspend(); });
        if (window.speechSynthesis) speechSynthesis.pause();
      } else {
        stopped.forEach(function (c) { c.resume(); });
        if (window.speechSynthesis) speechSynthesis.resume();
        waiting.splice(0).forEach(function (draw) { nextFrame.call(window, draw); });
      }
    });
  }

  // ---- When the lantern goes out ----
  var out = false;
  function lightAgain() {
    if (out) return;
    tell("pause", true); // the game saves what it can, and its sound stops
    out = true;
    setMuted(true);
    var css = document.createElement("style");
    css.textContent =
      "#noor-out{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;overflow:auto;padding:16px;background:#bfe6f5;color:#1e2b3a;font:400 19px/1.45 Rubik,'Trebuchet MS',sans-serif;text-align:center}" +
      "#noor-out>div{display:grid;justify-items:center;gap:12px;max-width:440px}" +
      "#noor-out img{width:min(130px,26vh);height:auto;filter:grayscale(1);opacity:.6}" +
      "#noor-out h2{margin:0;font:700 32px/1.1 Pixelify,Rubik,'Trebuchet MS',sans-serif;color:inherit}" +
      "#noor-out p{margin:0;color:inherit}" +
      "#noor-out button{margin-top:6px;padding:16px 36px;border:0;border-radius:0;background:#2e7d32;color:#fff;font:700 23px/1.1 Rubik,'Trebuchet MS',sans-serif;cursor:pointer;box-shadow:inset 5px 5px 0 #66b86a,inset -5px -5px 0 #1b4f1e}" +
      "#noor-out button:hover{background:#27702b}#noor-out button:focus-visible{outline:4px solid #1e2b3a;outline-offset:3px}" +
      "@media (max-height:380px){#noor-out img{width:60px}#noor-out h2{font-size:25px}#noor-out{font-size:16px}}";
    var card = document.createElement("div");
    card.id = "noor-out";
    card.setAttribute("role", "alertdialog");
    card.setAttribute("aria-labelledby", "noor-out-title");
    card.setAttribute("aria-describedby", "noor-out-text");
    card.innerHTML = '<div><img src="/images/lantern.svg" alt=""><h2 id="noor-out-title">The lantern went out</h2>' +
      '<p id="noor-out-text">The game had to stop, and it was not your fault. What you have finished is saved on this device.</p>' +
      '<button type="button">Tap to light it again</button></div>';
    card.querySelector("button").onclick = function () { location.reload(); };
    document.head.appendChild(css);
    document.body.appendChild(card);
    card.querySelector("button").focus({ preventScroll: true });
  }
  // Caught on the way down to the game's own canvas. A spare canvas that is not on the page does not count.
  window.addEventListener("webglcontextlost", function (event) {
    event.stopImmediatePropagation(); // Godot would call alert(), and the site's frame blocks that
    lightAgain();
  }, true);
  // Only a breakdown of the engine itself. After any other mistake a game can go on.
  var broken = function (error) { return !!window.WebAssembly && error instanceof WebAssembly.RuntimeError; };
  window.addEventListener("error", function (event) { if (broken(event.error)) lightAgain(); });
  window.addEventListener("unhandledrejection", function (event) { if (broken(event.reason)) lightAgain(); });

  // ---- The clock: the site counts play time from the first tap or key in the game. No game has to say so itself,
  // because one that forgot would make the parents' sand timer and daily limit stand still. ----
  var begun = false;
  function begin() {
    if (begun) return;
    begun = true;
    post({ type: "started" });
  }
  window.addEventListener("pointerdown", begin, true);
  window.addEventListener("keydown", begin, true);

  window.addEventListener("message", function (event) {
    if (out) return;
    if (event.source !== window.parent || event.origin !== site || !event.data || event.data.noor !== 1) return;
    var m = event.data;
    if (m.type === "welcome") {
      name = String(m.name || "");
      setMuted(!!m.muted);
      // The site may have started after the game: tell it again about anything it missed.
      Object.keys(quests).forEach(function (id) { if (!quests[id]) post({ type: "quest", quest: id }); });
      if (begun) post({ type: "started" });
    }
    if (m.type === "got") quests[m.quest] = true;
    if (m.type === "pause") tell("pause", !!m.paused);
    if (m.type === "reward") tell("reward", String(m.quest), Number(m.gems));
  });

  window.NoorBridge = {
    inSite: inSite,
    completeQuest: function (id) {
      id = String(id);
      if (id in quests) return;
      quests[id] = false;
      post({ type: "quest", quest: id });
    },
    explorerName: function () { return name; },
    /** Leaves this game for the page of another one. The site only opens games it knows. */
    openGame: function (slug) {
      if (inSite) post({ type: "open", game: String(slug) });
      else location.href = "/play/" + encodeURIComponent(slug) + "/";
    },
    /** While a game is busy, the browser's Back button asks before it leaves. */
    busy: function (on) { post({ type: "busy", busy: !!on }); },
    onMessage: function (listener) { listeners.push(listener); },
    /** Play has begun. The first tap or key already says so, and a game may also say it itself. */
    started: begin
  };

  post({ type: "hello" });
})();

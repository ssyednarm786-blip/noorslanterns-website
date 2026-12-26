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

  window.addEventListener("message", function (event) {
    if (event.source !== window.parent || event.origin !== site || !event.data || event.data.noor !== 1) return;
    var m = event.data;
    if (m.type === "welcome") {
      name = String(m.name || "");
      setMuted(!!m.muted);
      // The site may have started after the game: tell it again about anything it missed.
      Object.keys(quests).forEach(function (id) { if (!quests[id]) post({ type: "quest", quest: id }); });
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
    /** Called by the loading page when the child presses Play. */
    started: function () { post({ type: "started" }); }
  };

  post({ type: "hello" });
})();

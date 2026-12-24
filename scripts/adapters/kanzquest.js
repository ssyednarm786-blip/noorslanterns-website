/* KanzQuest adapter. The current KanzQuest build does not know about the site, so this file
   reads the game's own save (kept in this browser) and reports finished puzzles and stories for it.
   It only reads. Once KanzQuest calls NoorBridge itself, this file can be deleted. */
(function () {
  "use strict";
  var PUZZLES = {
    w1: "first-trickle", w2: "share-the-water", w3: "water-wheel", w4: "thirsty-visitors", w5: "garden-of-thanks"
  };

  function report(save) {
    var map = (save && save.world_map) || {};
    var stars = map.stars || {};
    Object.keys(stars).forEach(function (id) {
      // Three stars: finished, without the big hint, hidden kind act. The first one is what counts.
      // Puzzles from later chapters are reported under their own ids (s1 to s5, q1 to q5).
      if (stars[id] && stars[id][0]) NoorBridge.completeQuest(PUZZLES[id] || id);
    });
    Object.keys(map.quiz || {}).forEach(function (id) { if (map.quiz[id] > 0) NoorBridge.completeQuest(id + "-quiz"); });
    // A story's lantern is lit when the child reaches the end of the book.
    ((save && save.story && save.story.lanterns) || []).forEach(function (id) { NoorBridge.completeQuest("story-" + id); });
    (map.chests || []).forEach(function (id) { NoorBridge.completeQuest(id + "-chest"); });
  }

  function look() {
    // Only look once the game has made its storage, so this never creates an empty one.
    indexedDB.databases().then(function (all) {
      if (!all.some(function (d) { return d.name === "/userfs"; })) return;
      var open = indexedDB.open("/userfs");
      open.onsuccess = function () {
        var db = open.result;
        if (!db.objectStoreNames.contains("FILE_DATA")) return db.close();
        var files = db.transaction("FILE_DATA").objectStore("FILE_DATA");
        var read = files.get("/userfs/godot/app_userdata/KanzQuest/noor_save.json");
        read.onsuccess = function () {
          db.close();
          if (!read.result || !read.result.contents) return;
          try { report(JSON.parse(new TextDecoder().decode(read.result.contents))); } catch (e) { /* half-written: try next time */ }
        };
        read.onerror = function () { db.close(); };
      };
    }).catch(function () { /* storage is blocked, so there is no save to read */ });
  }

  if (window.NoorBridge && NoorBridge.inSite && window.indexedDB && indexedDB.databases) setInterval(look, 3000);
})();

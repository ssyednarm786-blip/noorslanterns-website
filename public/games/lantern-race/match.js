/* Lantern Race: decides whether what a player typed is one of the answers.
   Forgives capital letters, "al-", apostrophes, small spelling slips and half-typed words. */
(function (root) {
  "use strict";
  var SMALL = { al: 1, an: 1, as: 1, ar: 1, at: 1, ad: 1, az: 1, ash: 1, adh: 1, el: 1, the: 1, a: 1, surah: 1, surat: 1, sura: 1, prophet: 1, hazrat: 1, yawm: 1, yaum: 1, youm: 1 };

  function clean(text) {
    var words = String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/['’‘`ʿʾʻ]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);
    var kept = words.filter(function (w) { return !SMALL[w]; });
    return kept.length ? kept : words;
  }

  // How many letters have to change to turn one word into the other.
  function distance(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var row = [];
    for (var j = 0; j <= b.length; j++) row[j] = j;
    for (var i = 1; i <= a.length; i++) {
      var last = row[0];
      row[0] = i;
      for (j = 1; j <= b.length; j++) {
        var keep = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, last + (a[i - 1] === b[j - 1] ? 0 : 1));
        last = keep;
      }
    }
    return row[b.length];
  }

  function contains(guess, key) {
    for (var i = 0; i + key.length <= guess.length; i++) {
      var same = true;
      for (var j = 0; j < key.length; j++) if (guess[i + j] !== key[j]) { same = false; break; }
      if (same) return true;
    }
    return false;
  }

  // Real words from every board. "Qarun" is a real name, so it is never a spelling slip for "Harun".
  var known = {};
  function learn(list) { list.forEach(function (w) { known[clean(w).join("")] = 1; }); }
  learn(["peach", "apple", "plum", "lemon", "orange", "house", "mouse", "goose", "bear", "boat", "coat", "food", "good", "light", "kind", "seed", "sand", "stone",
    "play", "sleep", "speak", "army", "being", "back", "cloth", "beast", "feast", "salt", "silk", "soul", "greed", "greet", "lost", "last", "first", "imam", "sabr", "noor", "misr", "shark", "day of", "gate of"]);

  function keysOf(answer) {
    if (!answer.keys) answer.keys = [answer.say].concat(answer.also ? answer.also.split(",") : []).map(clean);
    return answer.keys;
  }

  /** Every answer the guess fits, best way of fitting first. Usually one, sometimes none.
      With exact on, spelling has to be one of the listed ways. */
  function match(typed, answers, exact) {
    var guess = clean(typed);
    var flat = guess.join("");
    if (flat.length < 2) return [];
    var pick = function (test) { return answers.filter(function (a) { return keysOf(a).some(test); }); };

    var found = pick(function (k) { return k.join("") === flat; });
    if (found.length || exact) return found;

    // Whole words inside a longer answer: "helping your parents" fits "parents". The longest fit wins.
    var best = 0;
    var score = answers.map(function (a) {
      var most = 0;
      keysOf(a).forEach(function (k) { var n = k.join("").length; if (n > most && n > 2 && contains(guess, k)) most = n; });
      best = Math.max(best, most);
      return most;
    });
    if (best) return answers.filter(function (a, i) { return score[i] === best; });

    if (known[flat]) return [];

    // Spelling slips.
    var near = 9;
    var gaps = answers.map(function (a) {
      var least = 9;
      keysOf(a).forEach(function (k) {
        var word = k.join("");
        var short = Math.min(word.length, flat.length);
        var allowed = short <= 3 ? 0 : short <= 7 ? 1 : 2;
        if (word[0] !== flat[0]) return;
        var d = distance(flat, word);
        if (d <= allowed && d < least) least = d;
      });
      near = Math.min(near, least);
      return least;
    });
    if (near < 9) return answers.filter(function (a, i) { return gaps[i] === near; });

    // Half-typed words, but only when just one answer starts that way.
    if (flat.length >= 5) {
      found = pick(function (k) { return k.join("").indexOf(flat) === 0; });
      if (found.length === 1) return found;
    }
    return [];
  }

  root.LanternMatch = { match: match, clean: clean, learn: learn };
})(typeof window === "undefined" ? globalThis : window);

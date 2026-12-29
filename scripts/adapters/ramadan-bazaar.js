/* Ramadan Bazaar is made for a wide screen. On a phone held upright this asks the player to turn it,
   the same way the game's own page does when it is exported. */
(function () {
  "use strict";
  var style = document.createElement("style");
  style.textContent = "#turn{display:none;position:fixed;inset:0;z-index:10;background:#0a232c;color:#ffe2a0;font:600 22px/1.4 Rubik,sans-serif;align-items:center;justify-content:center;text-align:center;padding:24px}"
    + "@media (orientation:portrait) and (pointer:coarse){#turn{display:flex}}";
  var turn = document.createElement("div");
  turn.id = "turn";
  turn.setAttribute("role", "status");
  turn.textContent = "Turn your phone sideways to play";
  document.head.appendChild(style);
  document.body.appendChild(turn);
})();

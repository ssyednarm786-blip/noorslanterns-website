// ============================================================
//  DIFFICULTY SETTINGS - change these numbers to tune the game
// ============================================================
globalThis.FIL = globalThis.FIL || {};
FIL.MODES = {
  7: {
    lives: 5,
    answerTime: 9,        // seconds on the answer bar
    lateHurts: false,      // when the bar runs out she just waits
    runsAfter: [2, 4],     // cushion runs come after these questions
    runLength: 4,          // cushions in a run (later levels add more)
    speed: 6.4, jump: 11.3, gravity: 31,
    gap: [0.9, 1.7],       // shortest and longest jump between cushions, metres
    cushion: 2.3,          // cushion size, metres
    climb: 0.95,           // how far below an edge you can be and still climb up
    lateJump: 0.22, earlyJump: 0.18, // forgiveness, seconds
    crumbleTime: 2.8, moveSpeed: 0.65, moveSize: 0.7,
    waveFrom: 10,          // first level where the lava wave chases you
    waveSpeed: 1.7, arrows: true, deskTips: false, lavaRise: 0
  },
  13: {
    lives: 3,
    answerTime: 5,
    lateHurts: true,       // when the bar runs out the island sinks
    runsAfter: [1, 3, 5],
    runLength: 5,
    speed: 7, jump: 10.6, gravity: 29,
    gap: [1.7, 3.2],
    cushion: 1.65,
    climb: 0.55,
    lateJump: 0.12, earlyJump: 0.12,
    crumbleTime: 1.1, moveSpeed: 1, moveSize: 1,
    waveFrom: 3,
    waveSpeed: 3.2, arrows: false, deskTips: true, lavaRise: 0
  }
};

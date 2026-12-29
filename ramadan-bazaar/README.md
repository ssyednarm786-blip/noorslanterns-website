# Ramadan Bazaar, the first version

**This version is not on the site any more.** On December 29, 2026 the site moved to the new Ramadan Bazaar, a Godot game with ten nights. Its build is in `public/games/ramadan-bazaar`, and [REVIEW-GODOT.md](REVIEW-GODOT.md) lists what a scholar should check in it. This folder keeps the 30-day stall game, so it can come back: build it as described below, and take its entry in `src/data/games.ts` and its tests from commit `decc3a3`.

The source of the 30-day game. You run a food stall for the thirty days of Ramadan. People line up for Sehri, before iftari, and in the big crowd after iftari. Cook, pour and serve before the call to prayer.

| To change | Edit |
| --- | --- |
| **Every word in the game** | `src/words.js` |
| Foods, prices, how long things cook, how many people come, the special days, the shop | `src/rush.js` |
| How each dish looks, on the plate and on the counter | `src/dishes.js` |
| The 40 building pieces | `src/pieces.js` |
| What appears in the bazaar on which day | `src/bazaar.js` |
| The neighbors | `src/people.js` |
| The town, the farm road and the sky | `src/town.js` |

The other files put it together: `src/app.js` is the front page, the days and the shop, `src/stall.js` is the rush you see and hear, `src/builder.js` is My bazaar, and `src/world.js` is the light, the camera and the water. The light, stone, cloth, steam and sound tools are in `../game-kit`, so Quran Garden and Sky of Noor can use them too.

After a change, from the website folder:

```
cd ramadan-bazaar
npm install
npm run build
cd ..
node scripts/add-game.mjs ramadan-bazaar ramadan-bazaar/out
npm test
```

`node build.mjs --single` makes the whole game in one file, in `out-single`, to send to somebody.

## How a rush works

- The sky is the clock. There is no number counting down.
- Nobody can lose. People who wait too long get dates from Auntie Salma, food that cooks too long goes to Chutney the goat, and every rush gives at least one star.
- Calm, Busy and Rush change how many people come and how long they wait. In Calm, the food that people want lights up.
- Coins come only from cooking. They cannot be bought.
- The bazaar grows a little every day. A bazaar the child builds in My bazaar takes its place, and lanterns, plants, water and seats make people more patient.

## Before you change the words

Never rename a quest id that is live. The quest ids are in `src/app.js` and `src/stall.js`, and in `src/data/games.ts`.
A scholar has not reviewed the religious wording yet. [REVIEW.md](REVIEW.md) lists everything that should be checked.

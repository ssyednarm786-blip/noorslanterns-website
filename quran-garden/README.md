# Quran Garden

The source of the game in `public/games/quran-garden`. A child learns a short surah in three steps: meet it, put it together, say it. After every step they dig a channel, and real running water goes to their tree. Twelve surahs grow twelve trees on four terraces, and at the end a walk opens among the treetops.

| To change | Edit |
| --- | --- |
| **Every word in the game** | `src/words.js` |
| **The meanings, and the spelling in English letters** | `src/learn.js`, after reading [REVIEW.md](REVIEW.md) |
| The daily duas | `DUAS` in `src/learn.js` (empty until the founder says yes to the eight in REVIEW.md) |
| The 36 digging places, and the free one | `src/maps.js` |
| How soil and water behave | `src/dig.js` |
| Which tree grows for which surah | `src/trees.js` |
| A licensed reciter, later | `RECITER` in `src/page.js`. A Listen button appears by itself |

The other files put it together: `src/app.js` is the front page, the garden and the films, `src/page.js` is the Quran page, `src/digger.js` is digging as you see and hear it, `src/bed.js` and `src/garden.js` are the two places, and `src/world.js` is the light and the camera. The light, stone, water, trees and sound tools are in `../game-kit`, which Ramadan Bazaar uses too.

After a change, from the website folder:

```
cd quran-garden
npm install
npm run build
cd ..
node scripts/add-game.mjs quran-garden quran-garden/out
npm test
```

`node build.mjs --single` makes the whole game in one file, in `out-single`, to send to somebody.

## The Quran text

**Never type or edit the Arabic.** It is in `src/surahs.json`, and only `bring-quran.mjs` writes that file. A second copy from another source is in `check/second-copy.json`. `npm test` compares the two letter by letter, and fails if one letter of either copy changes.

- The two sources spell a few marks with different computer letters. The game shows the spelling that the Amiri Quran font draws correctly. The other one would show an empty box in Al-Ma‘un, Al-Kafirun and Al-Masad, and a wrong mark in four surahs.
- Text is only ever split at a space, never inside a word.
- The full Amiri Quran font is in `fonts`. The smaller one in JannahCraft does not have every sign this text needs.
- The game never reads the Quran with a computer voice.

## How it works

- Nobody can lose. A piece in the wrong place goes back without a sound, the spring never runs out, and soil can be put back.
- The first terrace is open. One grown tree opens the next terrace.
- Everything is saved on the device after every step: the ayah, and even a channel that is half dug.
- Saying a surah again on another day hangs a lantern in its tree, up to seven. Nothing wilts.
- **Pieces** in Settings is how hard "Put it together" is: a few, some or all.

## Before you change the words

Never rename a quest id that is live. They are in `src/learn.js` and `src/app.js`, and in `src/data/games.ts`.
Nobody has reviewed the meanings yet. [REVIEW.md](REVIEW.md) lists everything that should be checked.

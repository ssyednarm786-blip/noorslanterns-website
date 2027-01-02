# JannahCraft

The source of the game in `public/games/jannahcraft`. Path of Light, the night journey that a grown-up opens, is inside it.

| To change | Edit |
| --- | --- |
| The 30 good deeds, Jannah cards and four stories | `src/craft.js` |
| The 82 building pieces and 12 patterns | `src/pieces.js` |
| The village places | `src/village.js` |
| **The Arabic words** | `src/ar.txt`: English on the left of `=>`, Arabic on the right |
| The sounds of each place | `src/sounds.js` |
| What Noor tells on Path of Light, with sources | `src/content.js` and `src/more.js` |
| The ten road chapters | `src/levels.js` |

After a change, from the website folder:

```
cd jannahcraft
npm install
npm run build
cd ..
node scripts/add-game.mjs jannahcraft jannahcraft/out
npm test
```

## Recording real voices

Until there are recordings, the device's own voice reads aloud. To use a real voice:

1. Run `npm run voices` in this folder. It writes `voices/lines.csv`: every line, who says it, and its file name, in English and Arabic.
2. Record a line, save it as an MP3 with that file name, and put it in `voices`.
3. Build the game as above. Lines with a recording use it, and the rest keep the device's voice, so you can add them a few at a time.

If you change the words of a line, its file name changes, so run `npm run voices` again.

## Before you change the words

Never rename a quest id that is live. Read a religious line against its source before you change it. A native reader has not
checked the Arabic. The tellings and accounts are in plain words, not the text of the verses or hadith, and the source is
beside each one. If you change an English line, change the left side of the same line in `src/ar.txt` too; `npm test` tells
you when one is missing.

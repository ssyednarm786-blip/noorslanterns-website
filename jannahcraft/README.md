# JannahCraft

The source of the game in `public/games/jannahcraft`. Path of Light, the night journey for ages 10 and up, is inside it.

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

Never rename a quest id that is live. A scholar has not reviewed the religious wording yet, and a native reader has
not checked the Arabic. Path of Light is in English only until its hadith wording is ready in Arabic.
If you change an English line, change the left side of the same line in `src/ar.txt` too; `npm test` tells you when one is missing.

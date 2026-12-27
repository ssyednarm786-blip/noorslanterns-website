# The NoorKanz page

The source of the page for businesses at `/NoorKanzconsultancy/`. It opens with a game: visitors build the problems that
eat their day in a tiny moonlit shop, work a 20-second rush, light the lantern, and see what could be built first.

| To change | Edit |
| --- | --- |
| The problems, what appears during the rush, and what you would build for each one | `ISSUES` in `src/words.js` |
| The before and after of each workbench | `BENCHES` in `src/words.js` |
| Every other word on the page | `src/body.html` |
| The shop, the moss and the pieces visitors build | `src/scene.js` |
| Stone, wood, water, steam, blur and glow | `src/kit.js` and `src/post.js` |
| Colors and layout | `src/style.css` |
| **The price, session length, hours and email** | Not here. They come from `src/data/market.ts`, `server/times.ts` and `src/data/plans.ts` |

After a change, from the website folder:

```
cd noorkanz
npm install
npm run build
cd ..
npm test
```

Build it again after you change the price, the hours or the email too. `npm test` tells you if you forgot.

## The voice

Professional and humble, in plain language, with a light touch of humor now and then. No jokes at anybody's expense, and
no promises about results.

## Good to know

- **The page never waits for the 3D.** The words, the problem cards and a still picture of the shop (`pictures/`) are in the
  page itself. The live shop is prepared in the background and fades in over the picture. If you change how the shop looks,
  take new pictures, so the two still match.

- **Bookings** use the Shop's server, the same as the session in the Shop. Where it isn't running, or sessions aren't open
  yet, the desk offers a Google Calendar invite and an email instead.
- **Nothing is saved** and nothing is sent until somebody presses a button that says so.
- **Slow devices** get a softer picture by themselves. Without 3D, the game runs on the still picture.
- **The 3D moss is always 32,600 clumps.** "How it's made" says so, so change `MOSS` in `src/scene.js` and `HOW` in `src/words.js` together.
- The address has capital letters. The "Page not found" page sends other spellings to the right one. Never add a second
  folder with the same name in small letters: Windows treats them as one.

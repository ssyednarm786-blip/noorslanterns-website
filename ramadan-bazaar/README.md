# Ramadan Bazaar

The source of the game in `public/games/ramadan-bazaar`. You run a food stall for the thirty days of Ramadan. People line up for Sehri, before iftari, and in the big crowd after iftari. Cook, pour and serve before the call to prayer.

| To change | Edit |
| --- | --- |
| **Every word in the game** | `src/words.js` |
| Foods, prices, how long things cook, how many people come, the special days, the shop | `src/rush.js` |
| How each dish looks, on the plate and on the counter | `src/dishes.js` |
| The 40 building pieces | `src/pieces.js` |
| What appears in the bazaar on which day | `src/bazaar.js` |
| The neighbors | `src/people.js` |
| Cooking biryani by hand: the steps, how long things take, the stars | `src/cook.js` |
| How the kitchen looks and moves | `src/kitchen.js` |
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

## Cooking by hand

Before the crowd after iftari, the child can cook the big pot of biryani. It also opens from "Cook biryani" on the front page.

1. **Slice** the onion wherever you like. Even slices are best.
2. **Fry** it golden by stirring in circles. Hurrying makes the oil splash.
3. **Fill** the pot: chicken, yogurt and spices in any order, and the rice last.
4. **Paint** the rice with saffron before the cup is empty.
5. **Close** the lid, and **wait** for the steam. Lifting it early only makes it take a little longer.

There is no clock, and nobody can lose. A pot holds 6 plates when Auntie Salma cooks it, and 8, 10 or 12 when the child does. "Help me" (or the space bar) does the next bit for anybody who wants it. `cook.js` holds the rules and draws nothing, so `npm test` can cook a pot. Biryani is the first dish; the others can follow the same way.

## Before you change the words

Never rename a quest id that is live. The quest ids are in `src/app.js` and `src/stall.js`, and in `src/data/games.ts`.
A scholar has not reviewed the religious wording yet. [REVIEW.md](REVIEW.md) lists everything that should be checked.

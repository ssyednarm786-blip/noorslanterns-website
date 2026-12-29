# Sky of Noor

A 3D climb through a sky full of stars. Each place has a star that is asleep, and some paths open only when you wait (sabr) or give thanks (shukr). It is an imagined sky, and the game never calls it anything else.

**Built so far: two of five places, Mirror Lake and the Ring House.** Still to come: the Quiet Stair, the Bridge of Thanks and the Star Well. The design is in the doc "Build prompt: Sky of Noor, Quran Garden, Ramadan Bazaar".

The game is **not in the site yet**. Its card in `src/data/games.ts` still says "Coming soon", and it stays that way until all five places are finished. Then: add the quests to `games.ts`, run `add-game.mjs`, and update the About page and the README.

## Build it

```
cd sky-of-noor
npm install
npm run build
```

`node build.mjs --single` makes the whole game in one file, in `out-single`, to send to somebody. Open the game with `?robot` and it plays by itself, one step at a time (`SKY.step(1)` in the console), for tests and pictures. `?q=low`, `medium` or `high` sets the picture quality.

## Mirror Lake

1. **The boat.** Sparks float on the lake. A fast boat pushes them away with its waves, so slow down. When all of them are home, the harbor lantern wakes.
2. **The harbor.** Climb three blocks and glide. Aksa holds on to Noor, and he carries her.
3. **The hidden stones.** Only still water shows where they are. Every landing stirs the lake, so wait before the next jump. In Medium and Tricky there are fish that shine like stones, but fish move.
4. **The lookout.** Climb, then glide through three rings.
5. **The star.** Sit beside it and keep still, and it wakes.

Quest: `mirror-lake`, 20 gems. The game reports it already.

| | Easy | Medium | Tricky |
|---|---|---|---|
| Sparks | 3 | 4 | 5 |
| Hidden stones | 6 | 7 | 9 |
| Fish | 0 | 2 | 4 |
| The lake settles in about | 1 s | 1.5 s | 2 s |

Falling makes a splash, and a small cloud brings her back. If she would land just beside a stone, she lands on it: Easy helps most, Tricky least. Everything is saved on the device after every step.

## The Ring House

1. **The long glide.** Steer through eight rings of light. Whoever misses one sinks into the clouds, and they throw her toward the next.
2. **The slow door.** Stand on the star in front of it and wait. Three lamps light up, and it opens.
3. **The three rings.** They are like the hands of a clock, with 12 places each. Aksa rides on them. Standing still on a ring star turns that ring by 1 and other rings by 2 or 3, always in the same pattern. The beads on the star show it. When two doors line up, a path of light joins them.
4. **The heart.** Stay while the rings turn three times. Then they rise around the star like the globe of an old astronomer, and the dome opens.

Quest: `ring-house`, 30 gems. The game reports it already.

| | Easy | Medium | Tricky |
|---|---|---|---|
| Pattern of the outer ring | 1, 2 | 1, 2, 3 | 1, 2, 3, both ways |
| Turns needed, at best | 5 to 7 | 8 to 12 | 8 to 10 |
| The inner ring | has a star | has a star | has none, so it must be turned from outside |

This is not KanzQuest's ring puzzle. There, rings are turned from outside until gems line up. Here the player is inside, and the puzzle is a way through doors. The doors in `src/rings.js` were found by a search. `npm test` proves that nobody can get stuck, so run it after every change to them.

## Both places

Nobody can lose, and nothing has to be finished first: the child chooses the place on the front page. Everything is saved on the device after every step.

## The files

Every place has three files: rules, pictures, and what joins them. `src/lake.js` and `src/rings.js` hold the rules and draw nothing, so `npm test` can play both places from start to finish. `src/app.js` lists all the files. For a new place, copy `src/place-rings.js` and add it to `PLACES` and `ORDER` in `src/app.js`. Light, surfaces and sounds come from `game-kit`, which is shared with Ramadan Bazaar and Quran Garden.

Nobody has reviewed the words yet. [REVIEW.md](REVIEW.md) lists what should be checked.

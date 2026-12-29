# Sky of Noor

A 3D climb through a sky full of stars. Each place has a star that is asleep, and some paths open only when you wait (sabr) or give thanks (shukr). It is an imagined sky, and the game never calls it anything else.

**Built so far: the first of five places, Mirror Lake.** Still to come: the Ring House, the Quiet Stair, the Bridge of Thanks and the Star Well. The design is in the doc "Build prompt: Sky of Noor, Quran Garden, Ramadan Bazaar".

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

Nobody can lose. Falling makes a splash, and a small cloud brings her back. If she would land just beside a stone, she lands on it: Easy helps most, Tricky least. Everything is saved on the device after every step.

## The files

`src/lake.js` holds every rule and draws nothing, so `npm test` can play the whole place. `src/app.js` lists what the other files do. Light, surfaces and sounds come from `game-kit`, which is shared with Ramadan Bazaar and Quran Garden.

Nobody has reviewed the words yet. [REVIEW.md](REVIEW.md) lists what should be checked.

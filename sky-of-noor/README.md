# Sky of Noor

A 3D climb through a sky full of stars. Each place has a star that is asleep, and some paths open only when you wait (sabr) or give thanks (shukr). It is an imagined sky, and the game never calls it anything else.

**All five places are built:** Mirror Lake, the Ring House, the Quiet Stair, the Bridge of Thanks and the Star Well. The design is in the doc "Build prompt: Sky of Noor, Quran Garden, Ramadan Bazaar".

Its card, its gems and "How to play" are in `src/data/games.ts`. The game in `public/games/sky-of-noor` is made from this folder, so never change it there.

## Build it

```
cd sky-of-noor
npm install
npm run build
cd ..
node scripts/add-game.mjs sky-of-noor sky-of-noor/out
npm test
```

Never rename a quest that is live. Quests are in the `src/place-*.js` files, and the last one is in `src/app.js`.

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

## The Quiet Stair

1. **The foot of the stair.** An old, wide, broken tower stands above the clouds. Two steps are left of its stone stair. When Aksa stands still, more steps appear, made of pale stone and light. When she rushes, they slowly fade.
2. **Two ways up.** From some landings the steps go left and right. One way ends at a small bell. Whoever waits a little longer sees which one goes on.
3. **The wide steps.** They are far apart, so she jumps, and stops on every one.
4. **The open top.** The last steps come one or two at a time, up to the sleeping star. She sits under it, and it wakes. Then the whole stair shows itself, from the bottom to the top.

Quest: `quiet-stair`, 30 gems. The game reports it already.

| | Easy | Medium | Tricky |
|---|---|---|---|
| Flights of steps | 4 | 5 | 6 |
| Landings with two ways | 2 | 3 | 4 |
| Steps that show at once | 6 | 5 | 5 |
| They fade in about | 7 s | 4.5 s | 2.6 s |
| Where the steps stop | she stops too | she can fall | she can fall |

Falling never hurts: a cloud carries her back to where she last stood still. In Tricky one of the ways that end is longer than she can see, so it has to be tried.

## The Bridge of Thanks

1. **The old bridge.** It has lost its middle. At the edge three pictures come, with a question such as "What is good to eat or drink?". The child chooses one to be thankful for, and **every choice is right**. It becomes a plank.
2. **The pictures stand in the railing**, beside their planks, so nobody ever steps on bread or a book. A test checks this.
3. **The old gate** asks which of three pictures is on the bridge, and in Medium and Tricky also which one came first. The bridge itself has the answer. A picture that is not on the bridge is a thank-you too, and is hung on the gate.
4. **The empty frame.** The star sleeps in front of a frame without a picture. "This one is yours. Think of something that only you know about." Nobody asks what it was. She sits still, the star wakes, and light finishes the old arches.

Quest: `bridge-of-thanks`, 20 gems. The game reports it already.

| | Easy | Medium | Tricky |
|---|---|---|---|
| Planks | 7 | 10 | 13 |
| Between them | no gaps | small jumps | bigger jumps, left and right |
| Questions at the gate | 1 | 2 | 3 |
| The pictures | come by themselves | come by themselves | come when she stands still |

Whoever does not find the right picture presses Noor's button, and he brings three others. The choices are saved only on the device, and nobody else sees them.

There are 28 pictures. To add one: draw it in `src/pictures.js`, put it in a group in `src/bridge.js`, name it in `NAME` in `src/words.js`, and add it to REVIEW.md.

## The Star Well

A deep, old well, seen from the inside, with a pool at the bottom and the sky at the top. She climbs around its wall, and needs everything that the other four places have shown her.

1. **The still pool.** The first steps are hidden. When she stands still, the water shows them, and then they rise. In Medium and Tricky, some steps end too soon.
2. **The old rails.** Platforms wait on brass rails, in the pattern of the Ring House: every time she stands still, they move one place. Where two of them meet, she walks on.
3. **The quiet steps** come when she waits, and fade when she rushes.
4. **Her thank-yous.** The pictures she chose on her own bridge come along. She chooses one, it hangs itself on the wall, and a plank grows below it. Every choice is right. If she has not been on the bridge yet, she chooses from all the pictures.
5. **The top.** A bridge of stone leads to the last star. She sits with it, and keeps still.

Quest: `star-well`, 40 gems. The game reports it already.

| | Easy | Medium | Tricky |
|---|---|---|---|
| How deep | 10 m | 17 m | 22 m |
| Steps in the water that end too soon | 0 | 1 | 2 |
| Platforms | 1 | 3 | 4 |
| Planks | 3 | 4 | 5 |
| Jumps | none | small | bigger |
| Where the steps stop | she stops too | she can fall | she can fall |

Nobody throws anything into the well, and nobody makes a wish there.

## All five stars

When the fifth star wakes, in whichever place it is, a last film begins by itself. From the top of the well the camera visits the four other places, and each star wakes with one line about what the child did there. Then the whole sky lies below, and light joins the five stars. A tap skips it. "See the whole sky" on the front page shows it again.

Quest: `all-the-stars`, 50 gems. The game reports it already.

## The Names of Allah

After a star has woken, the camera looks up, and one of the beautiful Names of Allah shines in the open sky: the Arabic, how to say it, what it means, one line about it, a small mission for real life, and where it stands in the Quran. It stays for as long as the child likes. "Names of Allah" on the front page shows the Names a child knows.

| Place | Name | Quran |
|---|---|---|
| Mirror Lake | As-Salam, The Source of Peace | 59:23 |
| Ring House | Al-‘Alim, The All-Knowing | 2:32 |
| Quiet Stair | Al-Fattah, The Opener | 34:26 |
| Bridge of Thanks | Al-Wahhab, The Giver of Gifts | 38:35 |
| Star Well | Ar-Rahman, The Most Merciful | 1:1 |

Rules that must stay:

- **Never type the Arabic.** `src/names.js` is made by `node make-names.mjs <KanzQuest folder>/content/names/names.json`. The tests stop if the Arabic stands anywhere else.
- A Name is only shown. The computer voice never says it. When a real person has recorded the Names, that recording may be used.
- A Name is always high in the sky or on the quiet page. Nothing is written over it (so the gems for the star come after "Go on"), nobody stands or jumps on it, and it is not a prize: there are no gems for it and no test.
- The star is only a star. The first line says who made it.

## All places

Nobody can lose, and nothing has to be finished first: the child chooses the place on the front page. Everything is saved on the device after every step.

## The files

Every place has three files: rules, pictures, and what joins them. `src/lake.js`, `src/rings.js`, `src/stair.js`, `src/bridge.js` and `src/well.js` hold the rules and draw nothing, so `npm test` can play every place from start to finish. `src/app.js` lists all the files. For a new place, copy `src/place-rings.js` and add it to `PLACES` and `ORDER` in `src/app.js`. Light, surfaces and sounds come from `game-kit`, which is shared with Ramadan Bazaar and Quran Garden.

Nobody has reviewed the words yet. [REVIEW.md](REVIEW.md) lists what should be checked.

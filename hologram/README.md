# The floating rings

A small hologram for a phone. The three rings of the Ring House in Sky of Noor seem to float behind a clear sheet, or inside a clear pyramid. Children turn the rings until the three doors make one path, and the star wakes up. Nobody can lose, and there is no clock.

The address is `/hologram/`. It is not in the list of games, it pays no gems, and search engines are asked not to list it.

## Build it

```
cd hologram
npm install
node build.mjs
cd ..
npm test
```

The pages in `public/hologram` are made from this folder, so never change them there.

## How it works

- **The trick** is an old one from the theater, called Pepper's ghost. A clear sheet leans at 45 degrees over a bright picture in a dim room, and the picture seems to float behind it. Black does not show, so only the light is drawn.
- **The little stage** is one sheet, 62 mm wide, and it is seen from the front. This is the biggest picture on a phone.
- **The pyramid** stands on its small end, and it is seen from all four sides. The scene is drawn four times, each from its own side.
- **The sizes** are in `src/folds.js`. The pages to print and the picture on the screen both read them there, so they always fit each other.
- **The rings** are the real ones, from `sky-of-noor/src`. If they change there, build this again.

## The camera

Only for wooden blocks, and only on `/hologram/play/`. `public/_headers` allows it on that page and nowhere else. A grown-up turns it on. The picture is read in page memory and never recorded, saved or sent. The markers are ArUco MIP 36h12, numbers 10 (teal), 20 (gold) and 30 (red). If this ever changes, change the privacy policy first.

## Rules

- No prophets and no angels, as everywhere.
- No Arabic, no verses and no Names of Allah in the hologram. A reflection can turn writing backwards.

## For tests

`?view=stage`, `pyramid` or `screen` picks the picture. `?robot` puts the page in `HOLO` in the console: `HOLO.still = true; HOLO.step(1)`.

## What has been tested

On a computer: the picture through a drawn sheet and a drawn pyramid, from every side, and the block reader with a film of three drawn blocks. **Not yet tested with real plastic, a real phone or real blocks.**

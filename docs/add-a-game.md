# Add a game

## A new version of KanzQuest

Put the new `engine.bin`, `game.bin`, `index.js` and `surfaces.bin` in the `KanzQuest` folder in this
repository and commit to `main`. `surfaces.bin` (gzipped `surfaces.json`, made by `tools/web/collect.mjs` in the
game project) lists what the browser should prepare while the game downloads. It must come from the same build
as `game.bin`, and `npm test` checks that. Without it, a story can take a minute to open on Windows. A browser only
uses this early work again when it was done in exactly the way the game does it, so the list also says which
extensions the game switches on. Before every build, the site picks them up
and adds its own loading screen, mute button and gem link. `noorslanterns.com/KanzQuest` opens it.

`KanzQuest/index.html` is not used on the site any more. The site makes its own from
`scripts/game-shell.html`, so version numbers and file sizes are worked out for you.

**While the game builds its world**, it can keep the loading page up: it sets `window.noorWait` to true when it starts,
`window.noorPart` to how far it is (0 to 1), and `window.noorReady` to true when there is something to see.

**When the graphics are lost** or the engine breaks down, `noor-bridge.js` shows a card, "The lantern went out", with a
button that opens the game again. Every game gets this by itself.

The rest of this page is for the **other** games.

## 1. Export it from Godot

1. **Project > Export > Web.** Check that **Thread Support** and **Extensions Support** are off.
2. Export to an empty folder, with the file name `index.html`.

## 2. Put it in the site

In a terminal in the website folder, with quotes around the path because it has a space:

```
node scripts/add-game.mjs sky-of-noor "C:\Users\YourName\Documents\SkyOfNoor\build\web"
```

The first word is the game's slug: `sky-of-noor`, `quran-garden`, `ramadan-bazaar` or `jannahcraft`.

The tool checks the export, shrinks it (KanzQuest goes from 46 MB to 23 MB), adds the loading
screen, the mute button link and the gem link, and puts it in `public/games/<slug>/`. If the export
has a problem, it says what to change and leaves the old build alone. Games that are not made in
Godot work as well, if the folder has an `index.html`.

**Do not copy an export in by hand.** It would open, but it could not pay gems, and `npm run build`
will stop and tell you so.

## 3. Look at it

`npm run dev`, then open http://localhost:3000/play/sky-of-noor/. Its tray on the home page changes
from "Take a peek" to "Play on screen" by itself, because the site looks for the folder.

## 4. Give it a tray

The home page is a shelf with eight spaces, and they are all taken. A game without a tray is listed near the foot of the page,
under "A note for grown-ups", which is right only for a game for adults. `npm test` says so when another game has no tray.
A new tray needs its own picture, a new picture of the shelf with a space for it, and a few lines in `src/data/shelf.ts`.

## Pay gems for quests

**In the site**, list the quests in `src/data/games.ts`:

```ts
quests: [
  { id: "first-star", name: "First star", gems: 20, learns: "Patience (sabr)", skill: "Waiting" },
],
```

**In the game**, add `godot/noor_bridge.gd` once, under *Project Settings > Globals > Autoload*, with
the name `NoorBridge`. Then call it when a quest is finished:

```gdscript
NoorBridge.complete_quest("first-star")
```

That is all. The site pays the amount in `games.ts`, once per child, however often the game asks.
On phones and in the editor the call does nothing, so the same project works everywhere.

Also there if you want them: `NoorBridge.explorer_name()`, and the signal
`NoorBridge.gems_earned(quest_id, gems)` for a celebration. When play time runs out, the bridge
pauses the game's scene tree and starts it again if a parent gives more time.

### Pause, and leaving by accident

The site has a Pause button under every game. It covers the game and sends it `pause`. A game made with `add-game.mjs`
stops by itself. Other games listen: `NoorBridge.onMessage(function (type, on) { if (type === "pause") ... })`.
If a game has a pause menu of its own, set `ownPause: true` in `games.ts`.

Call `NoorBridge.busy(true)` when a race, a story or a walk starts, and `NoorBridge.busy(false)` when it ends. While a
game is busy, the browser's Back button asks before it leaves.

### A game for adults only

Set `adultsOnly: true` in `games.ts`. The home page and the game bar then say "Adults only", and the parent dashboard never
suggests it as a child's next quest. The lock itself must be inside the game, because anybody can open
`/games/<slug>/` without the site around it. Copy the one at the end of `public/games/before-the-bridge/game.js`.

### KanzQuest pays gems already

This build was made before the bridge, so `scripts/adapters/kanzquest.js` reads KanzQuest's own save
in the browser and reports the five Water Gardens puzzles, the
quiz, the chest and the four full stories. Gems arrive a few
seconds after the "You lit a lantern!" card, when the game writes its save.

When the later chapters go on the web, add their quests to `games.ts` with these ids, which the
adapter already sends: `s1` to `s5`, `sky-quiz`, `sky-chest`, `q1` to `q5`, `garden-quiz`, `garden-chest`, and `story-`
with the prophet's id from `content/stories/index.json`, such as `story-idris`.

If you change where KanzQuest saves (`user://noor_save.json`, project name `KanzQuest`), change the
path in the adapter too, or move to the bridge and delete the adapter.

## Add a brand new game

Copy one of the blocks in `src/data/games.ts`, give it a new slug, and put a square picture (720 by
720) in `public/images`. The card, its page and the parent dashboard appear by themselves. Then run
`npm run make-seed` and `npm test`.

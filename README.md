# noorslanterns.com

The Noor's Lanterns game hub: one explorer, one bag of Noor Gems, many games.
KanzQuest, Lantern Race, Lava Leap, JannahCraft, Before the Bridge, Ramadan Bazaar, Sky of Noor and Quran Garden are playable.

## The things you will change most

| To change | Edit | Then |
|---|---|---|
| **KanzQuest itself** | Put the new build in the `KanzQuest` folder, the same way as before | Commit to `main` |
| **The Subscribe link** | Paste the live monthly Stripe link into `checkoutUrl` of `pass-monthly` in `src/data/plans.ts` | Commit to `main` |
| **Lantern Race questions** | `public/games/lantern-race/questions.js` | Run `npm test`, then commit to `main` |
| **Lava Leap** | `public/games/lava-leap/js/`: the questions are in `questions.js`, and how hard it is in `config.js`. The voice is recorded, so new words need a new recording | Run `npm test`, then commit to `main` |
| **JannahCraft** | `jannahcraft/`, then build it | Follow `jannahcraft/README.md` |
| **Ramadan Bazaar** | `ramadan-bazaar/`, then build it | Follow `ramadan-bazaar/README.md`. `game-kit/` holds the light, stone, cloth and sound tools that the 3D games share |
| **Sky of Noor** | `sky-of-noor/`, then build it | Follow `sky-of-noor/README.md` |
| **The floating rings**, a small hologram for a phone, not in the list of games | `hologram/`, then build it | Follow `hologram/README.md` |
| **Quran Garden** | `quran-garden/`, then build it | Follow `quran-garden/README.md`. Never edit the Arabic by hand |
| **Before the Bridge** | `public/games/before-the-bridge/`: the words and scenes are in `game.js` | Run `npm test`, then commit to `main` |
| **The Shop: things on sale, prices, wording** | `src/data/market.ts` and `src/data/market-words.ts` | Follow [docs/shop.md](docs/shop.md) |
| **The "Work with me" forms** | The questions are in `src/data/work.ts`, and the words around them in `src/app/work-with-me/page.tsx` | Commit to `main` |
| **The NoorKanz page for businesses, and its game** | `noorkanz/src/`, then build it | Follow `noorkanz/README.md` |
| **The Screen-Free pages: Lantern Trays, read-aloud and bedtime stories** | `src/data/trays.ts` | Run `npm test`. Read [docs/screen-free.md](docs/screen-free.md) first |
| **Your story, on the About page** | `src/app/about/page.tsx` | Commit to `main` |
| **Words, games and gems** | `src/data/games.ts` | Commit to `main` |
| **The trays on the home page, and what to do off screen** | `src/data/shelf.ts` | Run `npm test`, then commit to `main` |

Every change to `main` is tested, built and published by itself. You can edit small things right on
github.com with the pencil button. The site is made from `src`, so there is no `index.html` to edit.

## Run it on your computer

You need Node.js 22.18 or newer (you have 24). Open a terminal in this folder:

```
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Work on the site, with changes showing as you save |
| `npm run build` | Make the finished site in the `out` folder |
| `npm run preview` | Look at the finished site, at http://localhost:4000 |
| `npm test` | Check the catalogue and the database rules |
| `node scripts/add-game.mjs <slug> "<folder>"` | Put a game build into the site |

## The stack, and why

**Next.js 16, React 19 and Tailwind CSS 4, exported as plain files.** You get React components to
grow with, and what you publish is a folder of HTML, so hosting is free and fast and there is no
server to look after. It suits Godot because a web export is also just files, on the same address
as the site. That lets a game report finished quests and lets the site mute or pause it.

Games are exported **without Thread Support**, Godot's default since 4.3. Threads need special
headers that GitHub Pages cannot send, and they cause trouble on iPhones. Your preset is already right.

## Where things are

```
src/data/games.ts        THE GAME CATALOGUE: text, categories, quests, gems
src/data/shop.ts         Things to wear (not the Shop), and their prices in gems. Each has a picture in public/images/explorer
src/data/plans.ts        Free, Full Story and Family Pass (hidden while SHOW_PLANS is false)
src/data/explorer.ts     Name words and the ready-made greetings
src/data/shelf.ts        The trays on the home page: a picture, a space on the shelf and something to do off screen

src/app/                 One folder per page. The styles are beside them: globals.css (colors, buttons), shelf.css (home), pages.css, play.css, shop.css, parents.css, explorer.css
src/components/          The pieces of those pages. Town.tsx is the frame around every page
src/components/shelf/    The home page, and the top and the foot of every page
src/components/play/     A game's page: the player in its wooden tray, and the list of beads
src/components/Doll.tsx  The explorer: a peg doll made of pictures on top of each other
src/components/SandTimer.tsx  The sand timer on the Parents page: one sitting, full again after an hour. The daily limit is on the dashboard
src/lib/store.ts         The child's progress (saved in the browser)
src/lib/level.ts         Lantern Levels (not shown at the moment)
src/lib/notes.ts         Notes from the report form and Fanoos, sent to your email
src/data/work.ts         The questions in the two "Work with me" forms
src/data/market.ts       The Shop: everything on sale, bundles and prices. market-words.ts has its lighter lines, and envelopes.ts the Eid envelopes
src/components/shop/     The Shop's pieces: stalls, basket, Biscuit the cat, booking
server/, functions/      The Shop's server: payments, private links, bookings. Only Cloudflare runs it
src/lib/requests.ts      Checks those forms and sends them to your email

KanzQuest/               The released KanzQuest build, as the game project delivers it
kanzquestqa/             The locked testers' page, at /play/kanzquestqa/ (made by scripts/lock-qa.mjs)
noorkanz/                The source of the NoorKanz page for businesses, at /NoorKanzconsultancy/
public/NoorKanzconsultancy/  That page, built by noorkanz/build.mjs
public/games/<slug>/     Builds of the other games. A game opens as soon as its folder is here
public/sdk/              noor-bridge.js, the link between a game and the site
public/images, fonts/    Artwork and fonts

godot/noor_bridge.gd     Add this to a Godot game so it can pay gems
scripts/prepare.mjs      Puts KanzQuest in the site before every build
scripts/add-game.mjs     Packs an export and puts it in public/games
scripts/adapters/        Reads KanzQuest's own save until KanzQuest uses the bridge
supabase/                Database for later, when you add parent accounts
```

## Guides

1. [Add a game](docs/add-a-game.md)
2. [Publish to noorslanterns.com](docs/publish.md)
3. [How progress and gems are saved, now and later](docs/data.md)
4. [The Shop: set it up, test it and go live](docs/shop.md)

## The look

Every page has one look, **The Learning Shelf**: a bright room, wooden trays and photos of handmade things.
The colors are at the top of `src/app/globals.css`. "Dim the lights" has its own set right under them, so every page follows by itself.
A new page is made of `.opening` (words and a photo) and `.band` (a part from edge to edge), both in `src/app/pages.css`.

## House rules this site keeps

- Every page looks like its design on the owner's canvas. Nothing is added without asking her: no extra link, button or section.
  The foot has one link, "Privacy, terms and help". Anything else for grown-ups goes on the page behind it, `src/app/help/page.tsx`.
- Everything in the Shop is a download, so the basket says "Delivery: Free, by email". Never promise free shipping from an amount up:
  that would say that smaller orders pay for shipping.
- No prophet is ever shown, and explorers have no face. No Quran text is typed by hand anywhere.
- No ads, no tracking, no free chat, no gem sales, no loot boxes.
- Fanoos, the helper, uses set replies, not an AI service. Notes are sent only when somebody presses Send,
  and email addresses, phone numbers and links are taken out first.
- The subscription is optional, has its own page and sits behind a grown-up question. It never shows on a game page. When plans open, they
  appear only on the parent dashboard, never during play.
- The "Work with me" forms ask for a name and an email, so they sit behind a grown-up question and are never linked from a game page.
- The NoorKanz page is for grown-ups with a business. Its only link is in the footer, behind the grown-up question, and never on a game page.
- The Shop is on the website only, never inside an app and never on a game page. No jokes near worship, prices or payment problems.
  The files people pay for are never in this project, and previews always carry the strong watermark.
- Children pick a name from two lists, so nobody can enter a real one.
- The three policies (`src/app/privacy`, `src/app/terms`, `src/app/cookies`) are promises. Change them before you add
  accounts, payments, analytics or anything new that is saved, and delete notes from the email within 90 days.

**Read against their sources before you change them:** the learning goals and quest values in `src/data/games.ts`, and the
greetings in `src/data/explorer.ts`.

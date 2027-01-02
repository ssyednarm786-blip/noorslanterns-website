# The Screen-Free pages

| Page | Address | Where it is made |
|---|---|---|
| Welcome, how it works, activities by age | `/screen-free/` | `src/app/screen-free/page.tsx` |
| Lantern Trays | `/screen-free/tray/adam/`, `nuh`, `hud`, `yunus` | Words in `src/data/trays.ts` |
| Parent Guide mode, for reading aloud | `/screen-free/read/adam/` and so on | The same words |
| Printables | `/screen-free/print/matching/`, `timeline`, `names` | `src/app/screen-free/print/[sheet]/page.tsx` |
| Audio bedtime | `/screen-free/bedtime/` | `src/components/screen-free/Bedtime.tsx` |
| Calm Mode | `/calm/` | `src/components/screen-free/CalmPlayer.tsx`, and `calm` in the KanzQuest project |

## Rules

- No prophet or angel is ever drawn. These pages have no people in their pictures at all.
- (AS) after every prophet's name. On the timeline, Muhammad has ﷺ instead, as in KanzQuest.
- Every story point has its source, and nobody types Arabic by hand: `src/data/screen-free-lists.json` was copied from KanzQuest.
- No points, gems, timers, prizes, ads or pop-ups.
- "Montessori-inspired", never "certified".

## Still open

- **Made simpler.** Each tray has its own list, under "Where we made the story simpler". Keep it true when you change a story. The line about our own words (`Review.tsx`) stays.
- **The 99 Names.** Only the 20 that KanzQuest already has are made, as drafts. Take the rest only from the Quran and authentic hadith, because the best-known list comes from a weak hadith.
- **A voice for bedtime.** Until there is one, the phone's own voice reads. Put a recording in `public/audio/bedtime/` as `adam.mp3`, `nuh.mp3`, `hud.mp3` or `yunus.mp3`, and the site uses it by itself.

## Calm Mode and KanzQuest

The page opens KanzQuest with `?calm=1`. The game then keeps a save of its own, so gems and lanterns in the normal game don't change.
At the end it sends `{ noor: 1, type: "hands", story: "adam" }`, and the page answers "Now try it with your hands".
A parent's daily limit still counts, without a clock on the screen.

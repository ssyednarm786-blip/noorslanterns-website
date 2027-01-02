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
- Every story point has its source, and nobody types Arabic by hand: `src/data/screen-free-lists.json` was copied from KanzQuest and, for Names 21 to 99, from published lists.
- No points, gems, timers, prizes, ads or pop-ups.
- "Montessori-inspired", never "certified".

## Still open

- **A scholar's review.** Each tray has its own list, under "Points for a scholar to review". The pages say that they are waiting. Take that note (`Review.tsx`) away only after the review.
- **The 99 Names.** All 99 cards are made, as drafts. Cards 1 to 20 are KanzQuest's. The others were added on January 1, 2027, at the owner's request.
  The Arabic was not typed. It was copied from published lists and compared with the text of Jami at-Tirmidhi 3507: the same Names, in the same order.
  That narration holds 98 Names after "Allah". KanzQuest counts from Ar-Rahman, so Al-Ahad (112:1) is number 67, as in most printed lists.
  The meanings are short forms of the published translations. The good deeds were written for this page. **For the scholar:**
  1. Is this the list to teach? Its chain is graded weak, and scholars differ on some of its Names.
  2. Should Names that are taught as a pair, such as Al-Qabid and Al-Basit, or Ad-Darr and An-Nafi', share one card?
  3. Are the meanings right for children, above all 25, 61, 81, 90 and 91? Is any good deed out of place?
- **A voice for bedtime.** Until there is one, the phone's own voice reads. Put a recording in `public/audio/bedtime/` as `adam.mp3`, `nuh.mp3`, `hud.mp3` or `yunus.mp3`, and the site uses it by itself.

## Calm Mode and KanzQuest

The page opens KanzQuest with `?calm=1`. The game then keeps a save of its own, so gems and lanterns in the normal game don't change.
At the end it sends `{ noor: 1, type: "hands", story: "adam" }`, and the page answers "Now try it with your hands".
A parent's daily limit still counts, without a clock on the screen.

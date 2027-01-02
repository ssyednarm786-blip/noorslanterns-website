# How progress and gems are saved

## Now: in the browser

Everything a child does is one small object in the browser's storage, under the key `noors-lanterns`.
Every page and every game shares it. Nothing is sent anywhere, so the promise in your privacy policy
stays true and there are no accounts to protect.

```json
{
  "version": 1,
  "name": ["Kind", "Falcon"],
  "look": { "skin": "#c98f5f", "outfit": "teal", "head": "kufi-embroidered", "cloak": "cloak-none",
            "lantern": "lantern-brass", "pet": "pet-none", "mount": "mount-none" },
  "gems": { "balance": 30, "lifetime": 70 },
  "owned": ["kufi-embroidered"],
  "quests": {
    "kanzquest": { "first-trickle": "2026-12-23T22:59:16.825Z", "water-chest": "2026-12-24T17:20:03.114Z" },
    "sky-of-noor": {}
  },
  "time": { "limit": 45, "extra": { "day": "", "minutes": 0 }, "days": { "2026-12-23": 1080 } },
  "pin": null,
  "muted": false
}
```

- **Gems** are paid by the site from `games.ts`, never by the game, and once per quest.
- **Lantern Level** comes from `lifetime`, so spending gems never lowers it.
- **The limit of this:** progress stays on one device and in one browser. A child who is good with
  computers could edit it. That is fine for hats, but not for anything paid.

Each game also keeps its own save. The site never changes it.

## Later: parent accounts (Supabase)

`supabase/schema.sql` is the same idea as a database, and `supabase/seed.sql` fills in the games,
quests and items. `npm test` runs both in a small Postgres and tries to cheat. It has not been run
on a live Supabase project yet.

| Browser | Database |
|---|---|
| (the device) | `families`: the parent's login, consent, PIN, time limit |
| `name`, `look`, `gems` | `explorers`: one row per child, several per family |
| `quests` | `quest_completions`: the same quest cannot be stored twice, so it cannot pay twice |
| `owned` | `explorer_items` |
| (none) | `gem_ledger`: every gem earned or spent |
| `time.days` | `play_days` |
| (none) | `game_saves`: optional, so a game can follow a child to another device |
| (none) | `entitlements`: what a family has paid for |

In the database, nobody can write gems, quests, items or paid plans directly. The site calls
`complete_quest`, `buy_item` and `add_play_time`, which check that the explorer belongs to the parent
who is signed in. In `src/lib/store.ts`, the functions marked `[server]` are the ones to connect.

The log in buttons (Google, Apple and email) are hidden in `src/components/LogInDialog.tsx`. When accounts work,
give each button its log in action, then set `LOG_IN_READY` to `true` there.

**Before you turn accounts on, talk to a lawyer about COPPA**, the US law on children's data. Once a
child's progress is stored on a server under an account, you need a parent's verifiable consent first,
a written security program and a posted data retention policy. The updated rule has applied in full
since April 22, 2026. The database already refuses to add a child until `consent_at` is recorded, and
the privacy page must change before launch.

## Payments

Plans and prices are hidden for now: `SHOW_PLANS` is `false` in `src/data/plans.ts`, and only the
optional Subscribe page can show. KanzQuest on the site is the open version from the game's `main` (since Dec 25, 2026), with nothing to buy. When you release the `demolive`
version, set `SHOW_PLANS` to `true`.

The plan buttons say "Not on sale yet" until you fill in `checkoutUrl` in `src/data/plans.ts`. A Stripe
Payment Link would take the money, but nothing would be unlocked, so build these first:

1. Parent accounts, as above, so there is someone to give the purchase to.
2. A small server function that receives Stripe's webhook, checks its signature, and writes a row in
   `entitlements`.
3. A locked home for the paid chapters. Files in `public/games` can be downloaded by anyone who knows
   the address, so a paid build must be served by a function that checks `entitlements` first.
4. Cloudflare Pages in place of GitHub Pages (see [publish.md](publish.md)).

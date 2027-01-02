# Publish noorslanterns.com

After the first time, publishing is automatic: every change to `main` goes live in a few minutes.
These steps are for the first time only. Do them in this order.

## 1. Turn on GitHub Pages

In this repository on github.com: **Settings > Pages > Build and deployment > Source: GitHub Actions**.

## 2. Merge the pull request

Merge **Game hub** into `main`. Open the **Actions** tab and wait for the green check mark.
If you merged before step 1, open the red run there and choose **Re-run all jobs**.

## 3. Add your domain

**Settings > Pages > Custom domain**: type `noorslanterns.com` and press **Save**.
Always do this before step 4, so nobody else can claim the address.

## 4. Point the domain to GitHub (at Namecheap)

Your domain uses Namecheap's own nameservers. Sign in to Namecheap, open **Domain List > Manage >
Advanced DNS**, and delete the parking entries for `@` and `www` (a "URL Redirect" or a "CNAME" to
a parking page). Then add these:

| Type | Host | Value |
|---|---|---|
| A Record | `@` | `185.199.108.153` |
| A Record | `@` | `185.199.109.153` |
| A Record | `@` | `185.199.110.153` |
| A Record | `@` | `185.199.111.153` |
| CNAME Record | `www` | `ssyednarm786-blip.github.io` |

If the domain has email set up, leave its MX and TXT entries alone.
It usually works within an hour, but can take up to a day.

## 5. Turn on the padlock

Back in **Settings > Pages**, tick **Enforce HTTPS** as soon as it can be ticked. This matters: the
parent PIN and the testers' page only work on the secure address.

## 6. Check it

- [ ] https://noorslanterns.com shows the hub, and https://noorslanterns.com/KanzQuest opens the game.
- [ ] Solve First Trickle and see 20 Noor Gems arrive.
- [ ] Play on a real iPhone, an iPad and an Android phone. So far only desktop Chrome and phone-sized screens were tested.
- [ ] The learning goals in `src/data/games.ts` have been read against their sources.
- [ ] When you have a live monthly Stripe link, paste it into `checkoutUrl` of `pass-monthly` in `src/data/plans.ts`. The Subscribe page then opens, with a link in the footer and on the parent dashboard.

## The testers' page

The testers' page at `noorslanterns.com/play/kanzquestqa/` is locked with a username and password. To put a newer
build in it, or to change the login, run `scripts/lock-qa.mjs` (the instructions are at the top of that file).

## Before you sell plans: move to Cloudflare Pages

GitHub's rules say Pages may not be used to run an online shop. Cloudflare Pages is also free, allows
it, and has no traffic limit on plain files (GitHub's is about 100 GB a month, or roughly 7,000
first-time KanzQuest players).

1. In the Cloudflare dashboard, open **Workers & Pages**, create a **Pages** project and connect this repository.
2. Build command `npm run build`, output folder `out`, environment variable `NODE_VERSION` = `24`.
3. Open **Custom domains** and add `noorslanterns.com`. Cloudflare asks you to change the nameservers at Namecheap.
4. Delete `.github/workflows/deploy.yml`, and change the hosting paragraph in `src/app/privacy/page.tsx`.

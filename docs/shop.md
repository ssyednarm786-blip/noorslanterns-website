# The Shop

## How it works

- The pages are in `src/app/shop` and `src/components/shop`, and they are plain files like the rest of the site.
- The server is in `server/`. Cloudflare runs it for every address that starts with `/api/shop/`. **GitHub Pages can't run it.** There, the Shop says it isn't open yet, and nothing can be bought.
- The browser sends only the names of things. The server looks up each price in its own copy of `src/data/market.ts`.
- Stripe tells the server when somebody has paid. Only then do the files and the booking times open.
- **The paid files are never in this project, because it is public.** They are made in the private game project, in `shop/`, and kept in Cloudflare's private storage.

| To change | Edit |
|---|---|
| Things on sale, prices and bundles | `src/data/market.ts` |
| The jokes, and the words that must stay plain | `src/data/market-words.ts` |
| Your hours, and how many sessions a week | `server/times.ts` |
| Refunds and license | `src/app/shop/refunds/page.tsx`, `src/app/shop/license/page.tsx` |
| Stall pictures and book covers | `scripts/shop-art.mjs`, then run it |

## Set up the practice Shop (QA site)

You need a free Cloudflare account. Practice first with Stripe's test keys, so no real money moves.

1. **Make the site.** Workers & Pages > Create application > Pages > Import an existing Git repository. Production branch `kanzQuestqa`, build command `npm run build`, output folder `out`, environment variable `NODE_VERSION` = `24`.
2. **Make the database.** Storage & databases > D1 > Create, named `noors-shop`. The Shop makes its own tables.
3. **Make the private storage.** Storage & databases > KV > Create, named `noors-shop-files`.
4. **Connect them.** In the Pages project: Settings > Bindings. Add the D1 database as `SHOP_DB` and the KV namespace as `SHOP_FILES`.
5. **Upload the files.** In the private game project, on your computer:
   ```
   node shop/build.mjs
   node shop/pack.mjs
   npx wrangler kv bulk put shop/out/kv.json --namespace-id <the id of noors-shop-files> --remote
   ```
6. **Tell Stripe where to send its news.** In your Stripe sandbox: Developers > Webhooks > Add destination. Address: `https://<your QA address>/api/shop/webhook`. Events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed` and `charge.refunded`.
7. **Add the secrets.** In the Pages project: Settings > Variables and Secrets. Choose the type **Secret** for each one. Never paste these into a chat or into this project.

   | Name | Value |
   |---|---|
   | `STRIPE_KEY` | A **restricted** key from the Stripe sandbox, starting with `rk_test_`. It needs only: Checkout Sessions write, PaymentIntents read, Refunds write |
   | `STRIPE_WEBHOOK_SECRET` | The signing secret of the webhook, starting with `whsec_` |
   | `LINK_SECRET` | 40 or more random letters and numbers. It signs the private links |
   | `RESEND_KEY`, `MAIL_FROM` | From Resend, once your domain is verified there. Without them, the practice Shop keeps its emails in the `practice_mail` table of the database |

8. Open **Deployments** and choose **Retry deployment**, so the site picks up the settings.

Pay with the test card `4242 4242 4242 4242`. To see a declined card, use `4000 0000 0000 0002`.

## Your calendar

Sessions can't be sold for real until this is connected. It uses your own Google Calendar, so a time disappears whenever you are busy.

1. Go to script.google.com > New project, and paste in `docs/calendar-script.gs`.
2. Next to **Services**, press **+** and add **Google Calendar API**.
3. Project Settings > Script properties: add `KEY` with 40 or more random letters and numbers.
4. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. (The KEY keeps other people out.) Allow the access Google asks for.
5. In the Pages project, add two secrets: `CALENDAR_URL` (the web app's address) and `CALENDAR_KEY` (the same random text).
6. Book a practice session, and check that it appears in your calendar with a Meet link. Then put something else in your calendar, and check that the time disappears.

## Going live

1. Move noorslanterns.com to Cloudflare Pages ([publish.md](publish.md)). GitHub's rules don't allow an online shop on Pages. Then change "GitHub hosts the website" in `src/app/privacy/page.tsx`.
2. Decide about sales tax, and set `SHOP_TAX`:
   - `managed`: Stripe's Managed Payments sells the downloads and classes for you and takes care of their sales tax. It costs extra, and it does not allow consulting.
   - `stripe-tax`: you stay the seller. Stripe Tax adds tax only in the places where you registered.
   - leave it out: no tax is added.
3. Make a second set of everything (database, storage, webhook, secrets) with **live** keys, on the project that serves noorslanterns.com. Never mix the two.
4. Buy one thing with your own card, download it, and refund it.

## Day to day

- **Refund somebody:** in Stripe, open the payment and press Refund, for the full amount. Their links close by themselves. If it was a session, its time opens again and they get an email.
- **Cancel a session:** use the link in the email you got about it. It refunds the customer and tells them.
- **Put a new item on sale:** add it to `shop/items` in the game project, run steps 5 above, run `node shop/previews.mjs`, then set `previews`, `includes` and `ready: true` in `src/data/market.ts`.
- **Previews always carry the strong watermark,** across every piece that can be cut out. `shop/previews.mjs` adds it.

## Try it on your computer

`npm test` runs the Shop's rules and its whole server with stand-ins. To click through it, run `npm run build`, then
`npx wrangler pages dev out --d1 SHOP_DB --kv SHOP_FILES` with the secrets above in a file called `.dev.vars`.

# The Shop

## How it works

- The pages are in `src/app/shop` and `src/components/shop`, and they are plain files like the rest of the site.
- The server is in `server/`. Cloudflare runs it for every address that starts with `/api/shop/`. **GitHub Pages can't run it.** There, the Shop says it isn't open yet, and nothing can be bought.
- **Only people who have logged in see it.** On this device somebody has to pick an explorer name or open the parent dashboard (`isIn` in `src/lib/store.ts`).
  Before that, the Shop's button is hidden and its pages ask to log in. Refunds, license, and every page a customer opens from an email stay open to all.
  Stripe looks at the website when it checks the account, and has to see what is for sale without a password.
- The browser sends only the names of things. The server looks up each price in its own copy of `src/data/market.ts`.
- Stripe tells the server when somebody has paid. Only then do the files and the booking times open.
- **The paid files are never in this project, because it is public.** They are made in the private game project, in `shop/`, and kept in Cloudflare's private storage.

| To change | Edit |
|---|---|
| Things on sale, prices and bundles | `src/data/market.ts` |
| The Eid envelopes, their prices, and when they go on sale | `src/data/envelopes.ts` |
| The price of the printed books | `HARDCOVER` in `src/data/market.ts` |
| The lighter lines, and the words that must stay plain | `src/data/market-words.ts` |
| Your hours, and how many sessions a week | `server/times.ts` |
| Refunds and license | `src/app/shop/refunds/page.tsx`, `src/app/shop/license/page.tsx` |
| Drawings and book covers | `scripts/shop-art.mjs`, then run it |
| Photos of finished things | `public/images/shop/photo/`, named in `photo` in `src/data/market.ts`. Anything that is cut out must carry the watermark |
| The look of the Shop | `src/app/shop.css` |

## The Eid envelopes

People choose any of the 37 envelopes at `/shop/envelopes/` and pay once: any 4 for $2.99, 50 cents for each one more, and never more than $12.99.

- Each envelope has its own id in the basket, and together they are one line with one price (`envelopePrice` in `src/lib/market.ts`). The server works out the price again from the ids.
- After paying, people get only the envelopes they chose: one ZIP with a folder for each paper and ink, so a folder can be opened and printed in one go.
- The Eidi Vault is no longer sold by itself. It stays in the Ramadan & Eid Pack, and its old address opens the envelopes page. With the pack in the basket, its four envelopes can't be bought again.
  The Shop can't see an earlier order, so somebody who bought the pack last week can still choose them.
- **They are on sale since January 2, 2027** (`ready` in `src/data/envelopes.ts`). Nobody can pay until the Shop is open and the files are uploaded (step 5 below).
  Before it opens with live keys, buy all 37 once on the practice Shop.
- For Next Eid, the envelope from Kahf, waits until that game is open. Its drawing is `WAITING` in the game project's `shop/envelopes/games.mjs`.
- No prophet's name, no Kaaba and no masjid on an envelope, because envelopes end up in the trash. The names are on the page only.
- New pictures: `node shop/envelope-pictures.mjs <this project>/public/images/shop/envelopes` in the game project. It adds the watermark.

## Four Stories from Surah Al-Kahf

The `kahf` printable, from the game Kahf: Four Trials. It is on sale since January 2, 2027, after the owner printed it and said yes.
Upload its files (step 5 below), and buy it once on the practice Shop before the Shop opens. Don't link to the game until the game is open.
If a word or picture changes, change `shop/items/kahf.mjs` in the game project, and make its previews and photo again.

## The printed books

Each of the 25 prophets' books has two prices on its page: the PDF, and a hardcover that people can pre-order. A pre-order is an email to the owner with
a name, an email address and a number of copies. **No money is taken.** In the US, a shop that takes money for something it sends later has to say when it
ships, have good reason to believe that date, and offer the money back if it is late (the FTC's Mail, Internet, or Telephone Order Merchandise Rule).

Before the printed books are sold for real:

1. Every line of the book has been read against its source, and its pages are finished. Lulu prints hardcovers from 24 pages. Amazon needs 75, which is too many for a picture book.
2. Order one printed copy and look at it.
3. Checkout has to ask for an address and add shipping, which is free on orders over $100, and the refund page needs words about returns and damaged books.

## Set up the practice Shop (QA site)

You need a free Cloudflare account. Practice first with Stripe's test keys, so no real money moves.

1. **Make the site.** Workers & Pages > Create application > Pages > Import an existing Git repository. Production branch `kanzQuestqa`, build command `npm run build`, output folder `out`, environment variable `NODE_VERSION` = `24`.
2. **Make the database.** Storage & databases > D1 > Create, named `noors-shop-practice`. The Shop makes its own tables. *(Done on January 2, 2027.)*
3. **Make the private storage.** Storage & databases > KV > Create, named `noors-shop-files-practice`. *(Done on January 2, 2027.)*
4. **Connect them.** In the Pages project: Settings > Bindings. Add the D1 database as `SHOP_DB` and the KV namespace as `SHOP_FILES`. *(Done on January 2, 2027, for `kanzquestqa` only.)*
5. **Upload the files.** In the private game project, on your computer:
   ```
   node shop/build.mjs
   node shop/pack.mjs
   npx wrangler kv bulk put shop/out/kv.json --namespace-id <the id of noors-shop-files-practice> --remote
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

## Notes and work requests

`server/notes.ts` carries notes from Fanoos, Report a problem and the Work with me forms to the owner's email. It needs only `RESEND_KEY`,
made in the Resend account that belongs to littlenoorslanterns@gmail.com. Without `MAIL_FROM` it writes from Resend's own address, which
reaches the owner of that account and nobody else, so no domain has to be verified first. Without the key, FormSubmit is asked instead.

Cloudflare reads a new secret only when it builds the site again: open **Deployments** and choose **Retry deployment**.

## Your calendar

Sessions can't be sold for real until this is connected. The owner chose Google Calendar on December 26, 2026.

**Use the Noor's Lanterns Google account for the script, not your personal one.** Google Meet shows the host's name to
the customer. The script can still see when your personal calendar is busy.

1. **Share your personal calendar's busy times.** In your personal Google Calendar on a computer: Settings > your calendar > Shared with > Add people. Add the Noor's Lanterns address, and choose **See only free/busy (hide details)**.
2. **Make the script.** Sign in to the Noor's Lanterns account and open script.google.com > New project. Delete what is there, and paste in `docs/calendar-script.gs`.
3. Next to **Services**, press **+** and add **Google Calendar API**.
4. **Project Settings > Script properties:** add `ALSO_BUSY`, with your personal calendar's email address as the value.
5. **Test it.** Back in the editor, choose the function `setup` at the top and press **Run**. Google asks for permission, and warns that it hasn't checked this app. That is normal for a script you made for yourself: choose Advanced, then Go to the project. When it works, the log ends with your secret key.
6. **Deploy > New deployment > Web app.** Execute as: **Me**. Who has access: **Anyone**. The secret key is what keeps other people out.
7. **In Cloudflare,** add two secrets to the Pages project: `CALENDAR_URL` (the web app's address) and `CALENDAR_KEY` (the key from the log). Then retry the deployment.
8. Book a practice session, and check that it appears in the calendar with a Meet link. Then add something at 10:00 in your personal calendar, and check that the time disappears from the Shop.

Good to know:

- **The calendar only hides what is in it.** Put appointments, holidays and days off there, or those times can be booked.
- **All-day events don't block anything** until you open them and change **Free** to **Busy**.
- Start each call from the Noor's Lanterns account, so customers see that name.

## Going live

1. Move noorslanterns.com to Cloudflare Pages ([publish.md](publish.md)). GitHub's rules don't allow an online shop on Pages. Then change "GitHub hosts the website" in `src/app/privacy/page.tsx`.
2. Decide about sales tax, and set `SHOP_TAX`:
   - `managed`: Stripe's Managed Payments sells the downloads and classes for you and takes care of their sales tax. It costs extra, and it does not allow consulting.
   - `stripe-tax`: you stay the seller. Stripe Tax adds tax only in the places where you registered.
   - leave it out: no tax is added.
3. Make a second set of everything (database, storage, webhook, secrets) with **live** keys, on the project that serves noorslanterns.com. Name them without "practice": `noors-shop` and `noors-shop-files`. Never mix the two.
4. Buy one thing with your own card, download it, and refund it.

## Day to day

- **Refund somebody:** in Stripe, open the payment and press Refund, for the full amount. Their links close by themselves. If it was a session, its time opens again and they get an email.
- **Cancel a session:** use the link in the email you got about it. It refunds the customer and tells them.
- **Put a new item on sale:** add it to `shop/items` in the game project, run steps 5 above, run `node shop/previews.mjs`, then set `previews`, `includes` and `ready: true` in `src/data/market.ts`.
- **The basket works before the Shop opens.** Only paying is closed, and the basket page says so.
- **Previews always carry the strong watermark,** across every piece that can be cut out. `shop/previews.mjs` adds it.

## Try it on your computer

`npm test` runs the Shop's rules and its whole server with stand-ins. To click through it, run `npm run build`, then
`npx wrangler pages dev out --d1 SHOP_DB --kv SHOP_FILES` with the secrets above in a file called `.dev.vars`.

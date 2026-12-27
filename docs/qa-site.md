# The QA site's password

The QA site is behind one shared password. There is no username. It covers every page, picture, game and Shop address.

## Set it up

1. In Cloudflare, open the `kanzquestqa` project, then **Settings > Variables and Secrets > Add**.
2. Type: **Secret**. Name: `QA_PASSWORD`. Value: at least 10 letters. Four random words are easy to share and hard to guess.
3. Open **Deployments**, and choose **Retry deployment** on the newest one.

Never write the password in this project, because the project is public.

## Good to know

- **Change it at any time** the same way. Everybody then has to type the new one.
- A browser stays let in for 30 days, with one cookie. Only the QA site uses it.
- An address with `kanzquestqa` in it stays closed until it has a password, so it can't be left open by mistake.
- noorslanterns.com has no `QA_PASSWORD`, so there the door does nothing. Don't add one there.
- Stripe can still send its news to `/api/shop/webhook`. The Shop checks Stripe's signature there.
- The KanzQuest testers' page (`/play/kanzquestqa/`) still has its own username and password.

The code is in `server/qa-door.ts`, and `npm test` checks it.

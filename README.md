# SaturnWave games site

The public pages the app stores ask for, for every SaturnWave game:

- `/`: the games anybody can download today, with their Google Play links.
- `/games/<slug>/`: a game's own page.
- `/games/<slug>/privacy/`: the privacy policy (English), with every language at `/games/<slug>/privacy/<language>/`.
  The stores link there, and the games open it in the player's language, so these addresses never change.
- `/support/`: how to reach the developer.
- `/app-ads.txt`: the authorised ad sellers, one file for all games, at the root of the site's domain.

It is a Next.js site with a static export (`output: "export"`), written in TypeScript. Vercel publishes it on every push
to `main`; `.gitlab-ci.yml` can publish the same site with GitLab Pages, but without the security headers below.

## Security

- The pages run no JavaScript: `scripts/remove-scripts.mjs` takes out what Next.js adds, as the last step of the build.
  A component that needs the browser (`"use client"`, `onClick`) will therefore not work.
- `vercel.json` sends the security headers. Its Content-Security-Policy forbids scripts, frames, forms, inline styles and
  anything from another site; whatever the site starts to load from elsewhere must be allowed there first.
- Fonts are downloaded at build time and served from this site, so visitors' browsers contact nobody else.

## GitLab settings it needs

- The project and its group are public, or at least Pages is open to everyone (Settings > General > Visibility):
  stores must reach the privacy policy without signing in.
- Deploy > Pages > "Use unique domain" on, so the site, and with it `app-ads.txt`, sits at the root of its domain.
- The account running the pipeline is verified for GitLab's shared runners.

## Adding a game

Add an entry to `src/content/games.ts`: its slug (it goes into the store listing, so it never changes), its names,
a summary, its Android package and its privacy policy: in English always, and in any other language of
`src/content/site.ts`, whose codes are the ones the games use. The address of a language the policy lacks shows the
English text.

A game appears on the front page once its entry has a `storeUrl`; until then its pages exist but only the support page
links to its policy. Its icon and screenshots go in `src/assets/<slug>/` and are named in `src/content/artwork.ts`.

## Changing a policy

A policy published in many languages has a file for each in `src/content/privacy/<slug>/`. The English one is the
original: change it first, then every other language the same day, paragraph by paragraph, and give all of them the new
date. Name the game's settings and buttons the way the game names them in that language.

## Pictures and clips

A game's screenshots, icon and gameplay clip are listed in `src/content/artwork.ts`. A clip is a short, silent, upright
(9:16) MP4 in `public/clips/` with one still frame; it then plays in place of the first screenshots. A game without
pictures shows a drawing (`src/components/PlaceholderScene.tsx`).

## Moving to its own domain

Change `url` in `src/content/site.ts`, then update the website and privacy policy addresses in every Play listing. Keep
the old address working (or redirecting): published versions of the games may still link to it.

## Working on it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes the static site to out/
```

The contact address lives in `src/content/site.ts`.

# SaturnWave games site

The public pages the app stores ask for, for every SaturnWave game:

- `/`: the games anybody can download today, with their Google Play links.
- `/games/<slug>/`: a game's own page.
- `/games/<slug>/privacy/`: the privacy policy (English), with every language at `/games/<slug>/privacy/<language>/`.
- `/support/`: how to reach the developer.
- `/app-ads.txt`: the authorised ad sellers, one file for all games, at the root of the site's domain.

It is a Next.js site with a static export (`output: "export"`), written in TypeScript and published by GitLab Pages
(`.gitlab-ci.yml`).

## GitLab settings it needs

- The project and its group are public, or at least Pages is open to everyone (Settings > General > Visibility):
  stores must reach the privacy policy without signing in.
- Deploy > Pages > "Use unique domain" on, so the site, and with it `app-ads.txt`, sits at the root of its domain.
- The account running the pipeline is verified for GitLab's shared runners.

## Adding a game

Add an entry to `src/content/games.ts`: its slug (it goes into the store listing, so it never changes), its names,
a summary, its Android package and its privacy policy: in English always, and in any other language of
`src/content/site.ts`. The address of a language the policy lacks shows the English text.

A game appears on the front page once its entry has a `storeUrl`; until then its pages exist but only the support page
links to its policy. Its icon and screenshots go in `src/assets/<slug>/` and are named in `src/content/artwork.ts`.

## Moving to its own domain

Change `url` in `src/content/site.ts`, then update the website and privacy policy addresses in every Play listing. Keep
the old address working (or redirecting): published versions of the games may still link to it.

## Working on it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes the static site to out/
```

The contact address lives in `src/content/site.ts`; while it is absent, the pages say one will be added.

# CLAUDE.md — Ekipa Fanihy Website

## Overview

This is the [Ekipa Fanihy](https://ekipafanihy.org) website — an [Astro](https://astro.build) static site deployed as a Cloudflare Worker (static assets). It shares the same base structure as the [Brook Lab website](https://brooklab.org) ([brooklabteam/www](https://github.com/brooklabteam/www)).

**Not Jekyll any more (since 2026-12-12).** This site was ported to Astro first, as the pilot for the other three Brook Lab sites; see `brooklabteam/www-infra` `topics/ssg-migration.md`. All four Brook Lab sites are on Astro now; the [brooklabteam/www CLAUDE.md](https://github.com/brooklabteam/www/blob/main/CLAUDE.md) is the fullest guide to the shared conventions (news posts are www-only).

## Local Development

```bash
npm install        # first time or after package.json changes
npm run dev        # Astro dev server at http://localhost:4321
npm run build      # build to _site (what Cloudflare deploys)
node scripts/check-links.mjs   # internal link check on _site (CI runs it)
```

Node is pinned in `.node-version`.

## Structure

- `src/pages/*.md`: the pages. The file name is the URL (`team.md` is `/team`). Front matter: `layout: ../layouts/Page.astro` (or `Home.astro`) and `title`.
- `src/layouts/` (`Base`, `Home`, `Page`) and `src/components/` (`Head`, `Header`, `HeaderMg`, `Footer`): the page chrome. The Malagasy header is used when the URL contains `mg`. Navigation is hardcoded in `Header.astro` and `HeaderMg.astro`.
- `src/pages/404.astro`, `feed.xml.ts`, `sitemap.xml.ts`, `robots.txt.ts`: the 404 page and the generated files, with the same URLs as before.
- `src/site.mjs`: site title, description and URL.
- `src/integrations/outbound-ref.mjs`: adds `?ref=ekipafanihy.org` to links to other sites in built pages (not to files in `public/`).
- `public/`: copied as is. `public/assets/` is the images and `style.css`; `public/_redirects` is the redirect list.
- `astro.config.mjs`: `outDir: "_site"` and `build.format: "file"`, so `team.html` is served at `/team`, with no trailing slash, and `wrangler.jsonc` stays the same.

## Ekipa Fanihy–Specific Notes

### Bilingual Content

Many pages (in `src/pages/`) have both English and Malagasy versions:

| English file | Malagasy file | Notes |
|---|---|---|
| `index.md` | `index-mg.md` | Home page |
| `team.md` | `team-mg.md` | Team page |
| `work.md` | `work-mg.md` | Work/research page |

### Site Configuration

`astro.config.mjs` and `src/site.mjs` point to `https://ekipafanihy.org`. Update both if the site URL changes (and `ANALYTICS_HOSTS` in `src/worker.js`).

### Cloudflare Worker

The site runs as the Cloudflare Worker `www-ekipafanihy` (moved from Cloudflare Pages in December 2026; the Pages project is deleted). Workers Builds builds `main` with `npm run build` (set in the dashboard) and runs `npx wrangler deploy`. Preview builds for other branches and PRs have their own build command in the same Builds settings, so set `npm run build` there too. Hosting and DNS details live in `brooklabteam/www-infra`.

- `wrangler.jsonc`: serves `_site`, runs `src/worker.js` first only for `/pio/*`, and enables `workers.dev` preview URLs. The production domain is a Custom Domain set in the dashboard, not here.
- `src/worker.js`: the Plausible proxy. `ANALYTICS_HOSTS` is the one per-site line; canonical copy is `www-infra/shared/src/worker.js`. Only `ekipafanihy.org` forwards to Plausible; previews and `workers.dev` get an inert response.
- Dashboard build settings (Worker → Settings → Builds), both for production and for preview builds: build command `npm run build`, root directory `/`. Production deploys with `npx wrangler deploy`; preview builds use `npx wrangler preview`.
- `package.json` has Astro and `wrangler`; `.node-version` pins Node. CI runs `npm run build`, the link check, `npm audit --audit-level=high` and `wrangler deploy --dry-run`.
- `public/_redirects` rules need an explicit status code (e.g. `301`): Cloudflare defaults to 302 when none is written. CI enforces this.
- `scripts/access_guard.py` and `.github/workflows/guard.yml`: a daily guard that checks, with no credentials, that `ekipafanihy.org` answers 200 on `/` and 404 on unknown paths, and that the Worker's `www-ekipafanihy.carabrook.workers.dev` URL sends you to the Cloudflare Access login, refuses you, or doesn't exist. Every `workers.dev` address is meant to be behind Access (`www-infra` `decisions.md`, 2026-12-13); Preview URLs aren't checked. A red run means the site may be offline or the side door open: check Access in the Cloudflare dashboard first. It only alerts; it changes nothing. Canonical copy is in `www-infra/shared/`; only the two `SITE_` lines in the script differ per site.

# CLAUDE.md — Ekipa Fanihy Website

## Overview

This is the [Ekipa Fanihy](https://ekipafanihy.org) website — a Jekyll static site deployed as a Cloudflare Worker (static assets). It shares the same base structure as the [Brook Lab website](https://brooklab.org) ([brooklabteam/www](https://github.com/brooklabteam/www)).

**Refer to [brooklabteam/www CLAUDE.md](https://github.com/brooklabteam/www/blob/main/CLAUDE.md) for full documentation** on local development, repository structure, adding news posts, top-level pages, navigation, site configuration, and deployment — the conventions are the same.

## Ekipa Fanihy–Specific Notes

### Bilingual Content

Many pages have both English and Malagasy versions:

| English file | Malagasy file | Notes |
|---|---|---|
| `index.md` | `index-mg.md` | Home page |
| `team.md` | `team-mg.md` | Team page |
| `work.md` | `work-mg.md` | Work/research page |

### Site Configuration

`_config.yml` points to `https://ekipafanihy.org`. Update this file if the site URL changes.

### Cloudflare Worker

The site runs as the Cloudflare Worker `www-ekipafanihy` (moved from Cloudflare Pages in December 2026; the Pages project is deleted). Workers Builds builds `main` with `bundle install && bundle exec jekyll build` and runs `npx wrangler deploy`. Hosting and DNS details live in `brooklabteam/www-infra`.

- `wrangler.jsonc`: serves `_site`, runs `src/worker.js` first only for `/pio/*`, and enables `workers.dev` preview URLs. The production domain is a Custom Domain set in the dashboard, not here.
- `src/worker.js`: the Plausible proxy. `ANALYTICS_HOSTS` is the one per-site line; canonical copy is `www-infra/shared/src/worker.js`. Only `ekipafanihy.org` forwards to Plausible; previews and `workers.dev` get an inert response.
- `package.json` exists only for `wrangler`; `.node-version` pins Node. CI runs `wrangler deploy --dry-run` to validate the config.

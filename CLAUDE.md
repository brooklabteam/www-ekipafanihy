# CLAUDE.md — Ekipa Fanihy Website

## Overview

This is the [Ekipa Fanihy](https://ekipafanihy.org) website — a Jekyll static site deployed via Cloudflare Pages. It shares the same base structure as the [Brook Lab website](https://brooklab.org) ([brooklabteam/www](https://github.com/brooklabteam/www)).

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

### Cloudflare Worker (migration in progress)

The site is moving from Cloudflare Pages to a Cloudflare Worker with static assets (see `brooklabteam/www-infra` `TODO.md`, "Next big project"). Until cutover, **Pages still serves production** and `functions/pio/[[path]].js` stays.

- `wrangler.jsonc`: Worker `www-ekipafanihy`, serves `_site`, runs `src/worker.js` first only for `/pio/*`. The production domain is deliberately not declared yet.
- `src/worker.js`: the Plausible proxy (same behavior as the Pages Function); `ANALYTICS_HOSTS` is the one per-site line. Canonical copy: `www-infra/shared/src/worker.js`.
- `package.json` exists only for `wrangler`; `.node-version` pins Node for the Workers build. Jekyll still builds the site (`bundle exec jekyll build`).

# ProvenXP Website

Official public website for ProvenXP, the life RPG app (Android package `com.provenxp.app`), served at `provenxp.com`.

A dependency-free static site on GitHub Pages: plain HTML and CSS with a little JavaScript, no build step.

## What is here

- `index.html`, `404.html`: the home page and the not-found page, with `assets/` (one stylesheet, one script, the
  app's fonts and art). The script runs only on the home page; the other pages have none.
- One folder per page, each with its own `index.html` (added 2026-12-06, to help search engines and AI tools understand
  the app):
  - `proof/`: how proof works (focus timer, check-in, on trust, level and rank)
  - `quests/`: the quest types
  - `streaks/`: streaks, schedules, time off and reminders
  - `modes/`: Chill, RPG and Hardcore
  - `world/`: the heroes and the floating isle
  - `rewards/`: bounties, the weekly boss, achievements, the shop and the optional ads
  - `compare/`: ProvenXP beside the basics of a habit tracker or to-do list (no other app is named)
  - `press/`: the fact sheet for people who write about apps
- `CNAME`: the custom domain, `provenxp.com`.
- `app-ads.txt`: the AdMob seller line. AdMob reads it from the root of the domain given as the website in the app's
  Google Play contact details. Without it ad serving is limited, not switched off.
- `robots.txt`, `sitemap.xml`: for search engines. `robots.txt` keeps this repository's notes (the `.md` files, which
  GitHub Pages serves too) out of search results; `sitemap.xml` lists every page with the date it last changed.
- `.nojekyll`: GitHub Pages serves the files as they are (no Jekyll), so this README never becomes the home page.
- `preview-server.mjs`: the local preview (`node preview-server.mjs`, then <http://localhost:4321/>).
- [AGENTS.md](AGENTS.md): the rules for anyone, person or agent, who changes this site. [DESIGN.md](DESIGN.md): the
  design system. [SOURCES.md](SOURCES.md): where each text and picture came from. [BACKLOG.md](BACKLOG.md): status,
  decisions and what is next.

The privacy policy stays at <https://ugrexat.github.io/provenxp-privacy/> for now; the site links to it. Planned
later: the terms of use, coin terms, community rules and account-deletion pages.

## Deployment

GitHub Pages deploys the `main` branch, repository root. A push to `main` is live within a few minutes, so changes
are committed locally and pushed only after the owner has seen them.

DNS for `provenxp.com` is on Cloudflare. The website records, all **DNS only** (grey cloud), as GitHub Pages
documents (added 2026-12-02):

| Type | Name | Content |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (four records) |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (four records) |
| CNAME | `www` | `ugrexat.github.io` |
| TXT | `@` | `google-site-verification=...` (added 2026-12-03; proves to Google Search Console who owns the domain, so keep it) |
| CNAME | `21f234c444fbe0c29f23e9f0d5663c10` | `verify.bing.com` (added 2026-12-03; the same for Bing Webmaster Tools, so keep it) |

**Enforce HTTPS** (the repository's Settings > Pages) is on since 2026-12-02. If a certificate is ever not issued after a DNS change, remove the custom domain there and set it again: that asks GitHub for a new one.

Leave the email records alone (`resend._domainkey`, `send`, `rsend`, `_dmarc`): they send the app's emails through Resend.

This repository is public: never commit secrets, keys or private notes.

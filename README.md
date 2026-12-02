# ProvenXP Website

Official public website for ProvenXP, the life RPG app (Android package `com.provenxp.app`), served at `provenxp.com`.

A dependency-free static site on GitHub Pages: plain HTML, no build step.

## What is here

- `CNAME`: the custom domain, `provenxp.com`.
- `app-ads.txt`: the AdMob seller line. AdMob reads it from the root of the domain given as the website in the app's
  Google Play contact details, so the site must be listed there before ads are served.
- `.nojekyll`: GitHub Pages serves the files as they are (no Jekyll), so this README never becomes the home page.

There are no pages yet; the root answers with GitHub's 404 until `index.html` exists. Planned: a home page and the
privacy policy, later the terms of use, coin terms, community rules and account-deletion pages. Until the privacy policy
moves here it stays at <https://ugrexat.github.io/provenxp-privacy/>.

## Deployment

GitHub Pages deploys the `main` branch, repository root. A push to `main` is live within a few minutes.

DNS for `provenxp.com` is on Cloudflare. The website records, all **DNS only** (grey cloud), as GitHub Pages documents:

| Type | Name | Content |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (four records) |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (four records) |
| CNAME | `www` | `ugrexat.github.io` |

Once GitHub has issued the certificate, tick **Enforce HTTPS** under the repository's Settings > Pages.

Leave the email records alone (`resend._domainkey`, `send`, `rsend`, `_dmarc`): they send the app's emails through Resend.

This repository is public: never commit secrets, keys or private notes.

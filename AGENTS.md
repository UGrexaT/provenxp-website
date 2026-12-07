# ProvenXP website: instructions for agents

## What this is

The public website of **ProvenXP**, an Android habit tracker game (package `com.provenxp.app`), served at
<https://provenxp.com> by GitHub Pages from this repository's `main` branch. It is a static site: plain
HTML and CSS with a little JavaScript, no framework, no build step, no dependencies.

**This repository is public, and so is every file in it, this one included.** Never commit secrets, keys,
private notes, personal details, internal documents or anything about the owner's business that a visitor
should not read.

| File | What it is |
| --- | --- |
| `index.html`, `404.html` | The home page and the not-found page |
| `proof/`, `quests/`, `streaks/`, `modes/`, `world/`, `rewards/`, `compare/`, `press/` | One page each (`index.html`), added 2026-12-06: the feature pages, the comparison and the fact sheet. The list is in README.md |
| `assets/css/styles.css`, `assets/js/site.js` | The one stylesheet and the one script |
| `assets/fonts/`, `assets/img/` | The app's fonts and art, copied from the app (see SOURCES.md) |
| `assets/img/icons.svg` | The icon sprite: social marks and UI icons, not from the app (see SOURCES.md) |
| `app-ads.txt`, `CNAME`, `.nojekyll` | AdMob's seller file, the custom domain, and "serve files as they are" |
| `preview-server.mjs` | The local preview server |
| [DESIGN.md](DESIGN.md) | The design system: colours, fonts, spacing, components, motion |
| [SOURCES.md](SOURCES.md) | Where every text and picture came from, so the site can follow the app |
| [BACKLOG.md](BACKLOG.md) | Status, the owner's decisions with dates, what is next |
| [README.md](README.md) | Overview, DNS and deployment |

## Source of truth: the app's repository

Every fact, text, colour and picture on this site comes from the app's own repository (the owner's local
checkout at `E:\Gamefy`, called "the app repo" here). **Do not invent any.** If the app repo does not say
it, the site does not say it.

- **Read only.** Never edit, commit to or change branches in the app repo.
- Its checkout may be on an old branch. Run `git fetch` there and read from `origin/main`:
  `git show origin/main:<path>`.
- Copy pictures out with Git Bash (`git archive origin/main <paths> | tar -x -C <folder>`, or
  `git show origin/main:<path> > file` in Git Bash). PowerShell's `>` corrupts binary files.
- When anything is copied or reworded, update [SOURCES.md](SOURCES.md) in the same change (path and commit).

Where to look in the app repo:

| Need | Path |
| --- | --- |
| The free release's description (start here) | `docs/free-release-paperwork.md`, section 4 |
| What we may and may not say | `docs/store-listing.md`, "Claims check" |
| How things work | `docs/features.md`, `docs/game-mechanics.md` |
| Colours, spacing, radius | `src/ui/theme.ts` |
| Fonts (Nunito and Quicksand, hosted in this repo) | `src/ui/fonts.ts` |
| App icon | `assets/icon.png` |
| Isle and campaign pictures that work on their own | `assets/world3d/pictures` |
| Heroes | `assets/world3d/portraits` |
| Single scenes | `assets/world3d/balloon`, `market`, `focus` |
| Badges | `assets/badges` |
| Art rights (read before using any art) | `docs/art-rights.md` |

**Use only art that ships in the app.** Do not use: the store screenshots and feature graphic under `docs/`
(old, being replaced), `docs/art-guide.md` (out of date), the QA images under `docs/`, or any drawn art.
Leave app screenshots out until the new ones exist. The one exception is the icon sprite
`assets/img/icons.svg` (owner, 2026-12-07: social links as icons), which is not art.

## Content rules

- **Describe only the free release:** a free game with optional rewarded ads. No accounts, cloud save,
  boards, subscription, token store or AI quest builder.
- **The app is not released yet; pre-registration is open on Google Play** (owner, 2026-12-03). The store
  link is <https://play.google.com/store/apps/details?id=com.provenxp.app> and its words are "Pre-register on Google Play".
  Do not write "Install", "Download" or "Get it on Google Play", and give no release date, until the owner
  says the app is released. No Google Play badge picture for now (see BACKLOG.md).
- **No invented reviews, ratings, quotes, press logos or player numbers.**
- **Follow the app's claims rules** (`docs/store-listing.md`, "Claims check"). Among them, never write:
  "No account needed", "ad-free", "No ads", "no tracking", "privacy-safe", "never personalised", "stays on
  your phone" about places, "nothing leaves your phone", "verified" (the word is "proven"), "cheat-proof",
  "can't be faked" or "fair". About "free": the app's own rule names the ads with it, but for this website
  the owner decided on 2026-12-02 that it says "Free to play." and that the ads are described under "Your
  data, plainly"; do not write "free" any other way.
  Keep the data lines in the description's own wording.
- **The site itself has no analytics, cookies or tracking,** and makes no third-party requests: no CDN, no
  hosted fonts, no embeds. Everything is served from this repository.
- **Art:** never describe it as hand-drawn or human-made (it was made with the help of AI tools).
  The site carries no line about how the art was made (owner, 2026-12-02). Do not add a copyright claim over
  the art.
- The privacy policy stays at <https://ugrexat.github.io/provenxp-privacy/> for now; link to it.

## Design rules

[DESIGN.md](DESIGN.md) is the design system, taken from the app. It wins over any design skill or tool.

- The app's own colours and fonts. No stock or stand-in photographs. No shader, canvas or WebGL effects.
  No animation library. No AI video.
- The main visual is the isle that grows as the page scrolls, from Newcomer (sapling) to Legend (sky
  palace): seven pictures on one canvas, faded in place. With reduced motion it is shown without animation.
- Plain HTML and CSS with a little JavaScript, mobile first, fast. Pictures sized for the web, with
  `width` and `height` set.

### Design skills

- **Taste Skill** (`design-taste-frontend`, <https://github.com/Leonxlnx/taste-skill>) is installed for this
  project only, in `.claude/skills/` (not committed). It is used for its judgment on copy, layout,
  accessibility and performance, and its checkers are run by hand. Where it disagrees with DESIGN.md or the
  rules above, ours win: the skill bans violet, deals its own palettes and fonts, uses stand-in photographs
  and shader effects, and copies its own kit into the project; none of that applies here.
  Its finish gate (a hook that runs when an agent finishes a turn) is left unarmed: do not run
  `gate.mjs --start` or its `deal` commands, and do not add its `page-type` meta tags.
- **Impeccable** (<https://github.com/pbakaus/impeccable>) is planned for a polish pass after the owner's
  first review. See BACKLOG.md.

## Preview

```bash
node preview-server.mjs
```

Then open <http://localhost:4321/>. It serves this folder as GitHub Pages does (`404.html` for a missing
page). Set `PORT` to use another port. Check every change at phone width (390 and 320 px) and desktop
width (1440 px), with reduced motion on and off, before asking the owner to look.

## Deployment

**A push to `main` publishes the site within a few minutes.** So:

1. Commit locally.
2. Show the owner phone and desktop screenshots.
3. Push only after the owner says so.

DNS and the Pages settings are described in [README.md](README.md). Never change or delete the email DNS
records.

## Keeping the docs current

- A change to the page updates SOURCES.md (if a text or picture changed) and DESIGN.md (if a token or
  component changed) in the same commit.
- A change to what the home page says or shows also updates its `<lastmod>` date in `sitemap.xml`. A new page
  gets its own title, description, canonical link and `sitemap.xml` entry.
- Every owner decision goes into BACKLOG.md with its date, even when no file changes.

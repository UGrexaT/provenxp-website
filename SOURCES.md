# Sources

Where each text and picture on the site came from in the app's repository, so the site can be brought up
to date when the app changes. Paths are in the app repo; "commit" is the last commit on `origin/main` that
touched that path when it was read.

**Read on 2026-12-02 from `origin/main` at `b4155f3`.**

To check whether the site is stale: in the app repo run `git fetch`, then
`git log --oneline b4155f3..origin/main -- <path>` for each path below. Any output means that source has
changed since the site was built.

## Text

| On the site | Source in the app repo | Commit |
| --- | --- | --- |
| Almost every sentence on the home page: the headline, the introduction, "Free to play." (the description says "Free to play, with optional ads."; the owner shortened it for the website on 2026-12-02, and the ads are described under "Your data, plainly"), how it works, proof, habits, goals, modes, the world, progress, who it is for, the data lines, the closing line | `docs/free-release-paperwork.md`, section 4 ("The store listing for the free release"): the title, the short description and the full description | `65a8b90a` (2026-12-02) |
| What may and may not be said (the phrases the site never uses) | `docs/store-listing.md`, "Claims check" and its "Never write" list; the "Claims to check" list under the description in `docs/free-release-paperwork.md` | `658d39be` (2026-12-01) |
| The seven rank names, in order (Newcomer to Legend); the rank counts proven XP only and never goes down | `docs/game-mechanics.md`, "Levels and hero tiers", "Rank" | `65201656` (2026-12-01) |
| The landmark at each rank (sapling, tent, house, windmill, lighthouse, castle, sky palace) | `docs/art-rights.md`, record AR-13 ("one per rank") | `65201656` (2026-12-01) |
| "Choose your hero", the seven classes, "each as a man or a woman" | `docs/features.md`, "First launch (onboarding)", step 2 | `291d8a90` (2026-12-02) |
| Modes can be switched any time in Settings | `docs/game-mechanics.md`, "Modes" | `65201656` (2026-12-01) |
| The site's name, other name and description for search engines (the `WebSite` data in the head of `index.html`) | `docs/free-release-paperwork.md`, section 4: the name, the store title and the short description | as above |
| The FAQ answers | Built only from the sentences of the full description above | as above |
| The footer's account addresses: YouTube `@provenxp`, TikTok `@provenxp` and Instagram `provenxpapp` (read on 2026-12-04 from `origin/main`), and the Facebook Page `profile.php?id=61597380293571` (read on 2026-12-04 from the app repo's local branch `claude/social-check`, commit `80e4f13d`, not on `origin/main` yet) | `docs/social-accounts.md`, "The accounts" | `b5350e00` (2026-12-04) |
| The footer line "The habit tracker game where showing up levels you up." | Reused from the home page's closing section (see the first row of this table) | as above |
| Privacy policy address | `docs/store-listing.md`, "Contact and links" | `658d39be` (2026-12-01) |
| Pre-registration is open and the app is not released yet (read on 2026-12-03 from `origin/main` at `f40fb1fc`) | `docs/backlog.md`, "Where the latest work is": "Pre-registration started by the owner" | `f40fb1fc` (2026-12-03) |
| "to get a notification when it is" released (the FAQ answer "When can I get it?") | `docs/marketing-plan.md`, the pre-registration note taken from Play Console Help 9084187: people who pre-registered get a notification at launch | `a99252e7` (2026-12-03) |
| The store address, <https://play.google.com/store/apps/details?id=com.provenxp.app> | The app's package name, `com.provenxp.app`; the page was opened on 2026-12-03 and shows the app | |

Written for the website and not taken from the app: navigation labels, picture descriptions (`alt` text),
the "Page not found" page, "Pre-register on Google Play" (the button and link, since 2026-12-03; Google's own word for it, and the
app's release checklist, step 33, calls it the "Pre-register" link; before that "Coming soon to Google Play",
the owner's wording of 2026-12-02), and "For everyone 13 and over." (the owner's wording of 2026-12-02, joined with the description's age line; the examples after it are the description's own sentence).

Taken from the Taste Skill copy (branch `versions/taste-skill-copy`), whose rewordings were checked against
the app's documents: "A habit tracker game for Android" (the line above the headline, from its headline),
"See how it works" (the button), and the rewards heading "Rewards for showing up. Daily bounties and a weekly
boss to beat." The modes table's rows (XP, levels and streaks; life stats; loot; rest days you can buy with
coins; HP) restate the published mode sentences from the full description. Short card labels written for the
site: "On trust", "Achievements and titles". The answers under "Questions and answers" about ads, the save and
location point to "Your data, plainly" instead of repeating it in full.

## The pages added on 2026-12-06 (help AI tools find the app)

Read on 2026-12-06 from `origin/main` at `3f388363`. Every sentence about ProvenXP on these pages restates a fact of the
documents below; nothing is taken from anywhere else. Words written for the website alone (headings, the "basics" of
`/compare/`, link texts, picture descriptions) describe no fact about the app.

| On the site | Source in the app repo | Commit |
| --- | --- | --- |
| The six new questions on the home page (studying, the gym, time off, a life RPG, proof, not overwhelming) | `docs/free-release-paperwork.md`, section 4 (the full description); the starter packs and quest form in `docs/features.md` ("First launch", "Creating and editing quests"); time off, modes and the slow unlock in `docs/game-mechanics.md` | `be4a6536`, `caaa23e7` (both 2026-12-03) |
| `/proof/`: the three proof methods, the focus timer's session lengths and away allowance, the check-in, what proof pays (×1.5, Hard and Epic need proof, lanterns, the weekly goal, boss damage), the ranks and Legend II to V, the rank titles, the time to Initiate and to Veteran, the daily limit of 600 proven XP, one proven check-in a day, the lower pay for repeats, the phone's date | `docs/game-mechanics.md`: "XP and coins", "Levels and hero tiers", "Rank", "Proof: on trust vs verified", "Focus timer", "Location", "Weekly boss", "Weekly proven days", "Earned titles" | `caaa23e7` (2026-12-03) |
| `/quests/`: the quest builder, the seven paths and their packs, the five quest types, the skill and campaign templates, base XP by difficulty, the life stats, trophies, when skills, campaigns and trophies open | `docs/features.md` ("First launch", "Creating and editing quests"); `docs/game-mechanics.md` ("Quest types", "XP and coins", "Life stats", "Trophies", "The slow unlock") | `caaa23e7` (2026-12-03) |
| `/streaks/`: schedules and times a week, the streak bonus and its caps, a missed day by mode, streak repair, time off and its limits, rest days, the weekly goal, the week in review, reminders, welcome back, undo | `docs/game-mechanics.md`: "Streaks and weekday schedules", "Times a week", "Time off", "Weekly proven days and the week in review", "Daily reminder", "A quest's own reminder", "Welcome back and the comeback bonus", "Undo the last completion" | `caaa23e7` (2026-12-03) |
| `/modes/`: the modes table, Chill, RPG, Hardcore (HP, knockout, level slipping, the quiet isle), leaving Hardcore, switching, the slow unlock | `docs/game-mechanics.md`: "Modes", "Hardcore mode", "Level decay", "The quiet isle", "Loot", "The slow unlock" | `caaa23e7` (2026-12-03) |
| `/world/`: the seven classes, picked once and the others sold for coins, the isle by rank, 3D or still pictures, lanterns, proof crystals, the eleven decorations, night from 8 pm to 6 am, the stat isles | `docs/features.md` ("First launch", step 2; "Hero tab"); `docs/game-mechanics.md` ("Coin shop", "Isle decorations", "Weekly proven days"); the landmarks per rank from `docs/art-rights.md`, AR-13 | `caaa23e7` (2026-12-03) |
| `/rewards/`: bounties and the re-roll, the weekly boss (examples of the twelve, weakness, size, reward), achievements and earned titles, the shop and what it never sells, loot, the balloon | `docs/game-mechanics.md`: "Daily bounties", "Weekly boss", "Achievements", "Earned titles", "Coin shop", "Loot", "The balloon ad"; "More than 60 achievements and 20 titles" and the ads lines are the full description's own | `caaa23e7`, `be4a6536` (2026-12-03) |
| `/compare/`: every fact in the ProvenXP column, "What ProvenXP asks of you", "What stays simple", "Who it is for" | The pages above and the full description. No other app is named (owner, 2026-12-06) | as above |
| `/press/`: the one-line description (the store's short description of the free release), the few sentences, the main features, the data lines, the age | `docs/free-release-paperwork.md`, section 4 | `be4a6536` (2026-12-03) |
| `/press/`: category Productivity | `docs/store-listing.md`, "What is on Google Play now" ("Category: App, Productivity") | `5475e7e9` (2026-12-03) |
| `/press/`: English only | `docs/features.md`, "Language and region" | `caaa23e7` (2026-12-03) |
| The contact address `provenxp@gmail.com` (fact sheet, every footer, the `Organization` data) | `docs/store-listing.md`, "Contact and links" (owner, 2026-12-03: "for emails from now on we use provenxp@gmail.com"); chosen for the website by the owner on 2026-12-06 | `5475e7e9` (2026-12-03) |
| The structured data on the home page: `Organization` (name, logo, email, the four social accounts) and `MobileApplication` (Android, category Productivity, the store address, price 0, the page's description) | As the footer, the contact and the category above | as above |

**Numbers to check again at the release.** The app's own rules say its numbers are placeholders to balance after play-testing
(`docs/game-mechanics.md`, top). These pages quote some of them: ×1.5 for proof, base XP 5 to 100, focus sessions of 5 to 60
minutes, the away allowance, 600 proven XP a day, the streak bonus (2% a day, +20% and +50%), time off (from tomorrow, 30 days
ahead, 14 in a row, 28 in 365), streak repair for 2 days, the welcome-back bonus (up to 50 XP, once in 14 days), the knockout
(a quarter of the coins, 70 HP), three days before level slips, three levels at most, three bounties, the loot chance (1 in 10)
and 15 collectibles, eleven decorations, twelve small crystals to a large one, night from 8 pm to 6 am, and the unlock days (2nd,
3rd, 5th, 7th). To check: in the app repo, `git log --oneline 3f388363..origin/main -- src/game/constants.ts docs/game-mechanics.md`.

**Not taken over:** the full description's location line changed on the app's side after the home page was written (commit
`f64d2d7e`, "check in or check out"); the home page's data line and its location answer still say "save a place or check in".
The new `/proof/` page uses the newer line.

## Look

| On the site | Source in the app repo | Commit |
| --- | --- | --- |
| Every colour, the spacing steps and the corner sizes in DESIGN.md | `src/ui/theme.ts` (`colors`, `SKY`, `HERO_SKY`, `NIGHT_COLORS`, `NIGHT_SKY`, `NIGHT_STAR_COLOR`, `glass`, `spacing`, `radius`, `MIN_TOUCH_TARGET`, `MAX_CONTENT_WIDTH`) | `74bc3508` (2026-11-23) |
| Which fonts and weights | `src/ui/fonts.ts` (Quicksand for titles, headings and numbers; Nunito for body copy) | `c901c9c7` (2026-11-05) |

## Fonts

The files are the ones the app bundles, unchanged, from the npm packages named in the app's
`package.json`. Both families are under the SIL Open Font License 1.1; each licence file sits beside the
fonts.

| File in `assets/fonts/` | Package and version | Path in the package |
| --- | --- | --- |
| `Quicksand_700Bold.ttf` | `@expo-google-fonts/quicksand` 0.4.1 | `700Bold/Quicksand_700Bold.ttf` |
| `Nunito_600SemiBold.ttf` | `@expo-google-fonts/nunito` 0.4.2 | `600SemiBold/Nunito_600SemiBold.ttf` |
| `Nunito_700Bold.ttf` | `@expo-google-fonts/nunito` 0.4.2 | `700Bold/Nunito_700Bold.ttf` |
| `OFL-Quicksand.txt`, `OFL-Nunito.txt` | the same packages | `LICENSE_FONT` |

Quicksand's licence reserves the font's name: a changed copy (for example one cut down to fewer characters)
may not be called Quicksand. Compressing the unchanged file to WOFF2 is allowed.

## Pictures

Every picture below is a byte-for-byte copy of the app's file (checked against `origin/main` on
2026-12-02), under the same file name. The art-rights log (`docs/art-rights.md`) was read first.

| Files in `assets/img/` | Source folder in the app repo | Commit | What it is in the app |
| --- | --- | --- | --- |
| `isle/isle-day-s1.webp` to `isle-day-s7.webp`, `isle/isle-night-s7.webp` | `assets/world3d/pictures/` | `84d89d2d` (2026-12-01) | Still pictures of the home isle at each of the seven ranks, by day; the Legend isle at night |
| `scenes/cloud-day-0.webp`, `cloud-day-1.webp`, `campaign-day-finish.webp`, `campaign-day-isle0.webp` | `assets/world3d/pictures/` | `84d89d2d` (2026-12-01) | The sky's clouds; isles of the campaign map |
| `scenes/campaign-day-isle1.webp`, `campaign-day-isle2.webp` | `assets/world3d/pictures/` | `7859c88c` (2026-11-19) | Isles of the campaign map. On the site: the campaign row (isle 1 beside isle 0 and the finish) and side quests (isle 2) |
| `scenes/subject-day-flag.webp`, `subject-day-medal.webp`, `subject-day-cup.webp`, `subject-day-crystal.webp` | `assets/world3d/pictures/` | `98e1b9a5` (2026-11-18) | Isles with a flag, a medal, a trophy cup and a crystal. On the site: step 2 (flag), step 3 (medal), trophies (cup), skill trees (crystal) |
| `heroes/starter-*.webp` (14 files) | `assets/world3d/portraits/` | `7b533c55` (2026-11-28) | The portraits of onboarding's "Choose your hero" (art-rights record AR-12) |
| `scenes/market-isle-day.webp` | `assets/world3d/market/` | `45b4cbe4` (2026-12-01) | The shop's isle (AR-14) |
| `scenes/balloon-day.webp` | `assets/world3d/balloon/` | `65201656` (2026-12-01) | The courier balloon that offers the optional ad (AR-15) |
| `scenes/focus-lantern-day-lit.webp` | `assets/world3d/focus/` | `ccc3f3e6` (2026-11-29) | The focus timer's lantern |
| `badges/rank-*.webp` (7), `badges/achievement-*.webp` (15), `badges/template-*.webp` (3), `badges/title-t_proven.webp` | `assets/badges/` | `781dde8d` (2026-11-27) | Catalogue badges (AR-04). Only generic ones are used; the weekly-boss and animal-avatar badges are left out |

Made from the app's files for the website:

| File in `assets/img/` | Made from |
| --- | --- |
| `icon-512.png`, `icon-192.png`, `apple-touch-icon.png` (180 px), `favicon-48.png` | `assets/icon.png` (1024 px, commit `44e77bd0`, 2026-12-03: the gold crest with "XP"; AR-05), resized. Replaced the earlier purple shield with a tick (commit `87e922b8`) on 2026-12-04 |
| `icons.svg` (the icon sprite: `youtube`, `tiktok`, `instagram`, `facebook`, `mail`) | Not from the app repo. The four brand marks are from Simple Icons, <https://simpleicons.org>, CC0 1.0 (files `icons/youtube.svg`, `tiktok.svg`, `instagram.svg`, `facebook.svg` on its `develop` branch, read 2026-12-07); the marks belong to their owners and are used only to link to ProvenXP's own accounts. The envelope and the menu icon are simple shapes drawn for the site. |
| `share.jpg` (1200 x 630, the picture shown when the link is shared) | The page sky colours from `src/ui/theme.ts` (`SKY`), `isle-day-s7.webp`, the two cloud pictures, `assets/icon.png`, the name in Quicksand and the store's short description in Nunito. On 2026-12-04 only the icon in it was replaced (the new crest, same place, size and rounded corners); nothing else in the picture changed |

Not used, by the owner's decision: the store screenshots and feature graphic under `docs/` (old, being
replaced), `docs/art-guide.md` (out of date), QA images, and any drawn art. No app screenshots until the
new ones exist.

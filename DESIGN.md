# ProvenXP website design system

The website wears the app's own look, called "Skyward Isles" in the app's theme: a pastel sky behind white
frosted cards, dark plum ink, and the app's own 3D art. Every value below is taken from the app
(`src/ui/theme.ts`, `src/ui/fonts.ts`); [SOURCES.md](SOURCES.md) records the commit. Nothing here comes from
another brand, a template or a design tool's defaults. Where a design skill or tool disagrees with this
file, this file wins.

## Principles

1. **The app's art is the picture.** Only art that ships in the app. No stock or stand-in photographs, no
   drawn illustrations, no app screenshots until the new ones exist, no shader or canvas effects, no AI video.
2. **Every colour has one job**, as in the app. Coral is the action. Lavender is level and progress. Gold
   means proof and nothing else. Copper means coins and nothing else.
3. **Text sits on white or on the pale sky**, in plum ink. A bright colour is never small text.
4. **Calm motion.** One scroll-driven moment (the isle grows). Everything else rests. Reduced motion shows
   the same content with no animation.
5. **One idea per section, on one grid.** Each section says one thing with its own picture, on the same
   padding and the same column lines as every other section (see "Layout").
5. **Plain HTML and CSS, a little JavaScript.** No framework, no build step, no animation library, no
   third-party requests: fonts, pictures and scripts are all served from this repository.

## Colour tokens

Defined once in `assets/css/styles.css` under `:root`. Names follow the app's roles.

| Token | Value | Job |
| --- | --- | --- |
| `--sky-top`, `--sky-mid`, `--sky-bottom` | `#D9E8FF`, `#ECE4FF`, `#FFEAF1` | The page sky, top to bottom |
| `--bg` | `#F4EFFF` | Flat page colour behind the sky |
| `--surface` | `#FFFFFF` | Cards |
| `--surface-alt` | `#F6F2FF` | Tiles, quiet panels |
| `--track` | `#E6E0F5` | Empty part of a bar, quiet dividers |
| `--track-on-sky` | `#C2B7EA` | Dots and rings drawn straight on the sky |
| `--border` | `#E3DAF7` | Card hairlines |
| `--text` | `#3B3358` | Ink |
| `--text-muted` | `#5F5880` | Secondary text |
| `--text-faint` | `#655E86` | Hints |
| `--on-fill` | `#FFFFFF` | Text on a strong fill |
| `--action`, `--action-strong`, `--action-text`, `--action-soft` | `#EE5F8A`, `#D23C6B`, `#B23462`, `#FFE6EE` | Coral: the one primary action |
| `--level`, `--level-strong`, `--level-text`, `--level-soft` | `#8270EE`, `#6A55E0`, `#5A47C9`, `#ECE8FF` | Lavender: links, progress, level |
| `--proof`, `--proof-strong`, `--proof-text`, `--proof-soft` | `#FFB547`, `#A86200`, `#8F5300`, `#FFF1D6` | Gold: proof, rank, proven XP only |
| `--success`, `--success-strong`, `--success-text`, `--success-soft` | `#4CC9A5`, `#1F8466`, `#1C735A`, `#DDF6EE` | Mint: done, check-in |
| `--streak`, `--streak-text`, `--streak-soft` | `#FF9E7A`, `#A84A1A`, `#FFEADF` | Peach: streaks |
| `--coin`, `--coin-text`, `--coin-soft` | `#C98A55`, `#7E4F2E`, `#F7EDE4` | Copper: coins only |
| `--loot`, `--loot-strong`, `--loot-soft` | `#9C7BFF`, `#6A3FD0`, `#EEE6FF` | Violet: loot, titles, the shop |
| `--glass`, `--glass-border` | `rgba(255,255,255,0.78)`, `rgba(255,255,255,0.95)` | Frosted pills and bars on the sky |
| `--glass-sheet` | `rgba(255,255,255,0.66)` | A frosted sheet over the sky |
| `--shadow-card` | `0 8px 24px rgba(110,80,160,0.24)` | Floating cards (use sparingly) |
| `--shadow-sheet` | `0 -10px 30px rgba(110,80,160,0.16)` | The haze above a sheet |

Deep sky (the app's Hero tab), for one band where white text sits on the top stops:
`#5F66D6`, `#6A62D8`, `#B796EE`, `#F4B3CF`, `#FFD8BE` at 0, 22%, 50%, 75%, 100%. White text only on the
first 22%.

Night (the app's night mode), for the one "sky turns to night" band: sky `#141A44`, `#2B2766`, `#5A3F82`,
`#8A5A8E` at 0, 40%, 70%, 100%; card `#2B2452`; ink `#F3EEFF`; muted ink `#CBC3EA`; star colour `#EDE8FF`.

Rules:

- Body text (paragraphs, list items, answers) is `--text`. `--text-muted` is for captions, labels, the line
  above the headline and the quieter half of a two-tone heading; `--text-faint` for hints (no element uses it now that the footer has no
  art line). All of
  these pass 4.5:1 on `--surface`, `--surface-alt`, frosted glass and the page sky in the app's own tests.
- White text only on a `*-strong` fill, on the top of the deep sky, or on the night band.
- The `*-text` shades are for coloured words on light surfaces; the bright fills are for shapes only.
- No new colours. If a need has no token, pick the closest role or leave the element uncoloured.

## Type

Two families, the app's own, served from `assets/fonts/` as the files the app bundles:

| Use | Family and weight | File |
| --- | --- | --- |
| Headings, numbers, the wordmark | Quicksand 700 | `Quicksand_700Bold.ttf` |
| Body copy | Nunito 600 | `Nunito_600SemiBold.ttf` |
| Emphasis, buttons, labels | Nunito 700 | `Nunito_700Bold.ttf` |

Fallback stack: `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
`font-display: swap`. Never fake a weight: only 600 and 700 are loaded for Nunito and only 700 for Quicksand,
so set those weights explicitly and never italicise.

Scale (fluid between a 360 px phone and a 1200 px desktop):

| Step | Token | Size | Line height | Use |
| --- | --- | --- | --- | --- |
| Statement | `--t-statement` | `clamp(2.5rem, 1.2rem + 6.2vw, 6rem)` (40 to 96 px) | 1.02 | The one statement heading ("The life RPG where your rank is real") |
| Display | `--t-display` | `clamp(2rem, 1.3rem + 3.4vw, 4rem)` (32 to 64 px) | 1.08 | The h1 |
| Title | `--t-title` | `clamp(1.75rem, 1.3rem + 2.2vw, 3rem)` (28 to 48 px) | 1.12 | Section headings (h2) |
| Heading | `--t-heading` | `1.375rem` (22 px); 19 px in a card on a phone | 1.25 | Card headings (h3) |
| Lead | `--t-lead` | `1.25rem` (20 px) | 1.45 | The line under a section heading, the hero's introduction from 960 px |
| Body | `--t-body` | `1.0625rem` (17 px) | 1.55 | Paragraphs and lists |
| Small | `--t-small` | `0.9375rem` (15 px) | 1.45 | Captions, footer, labels, rank names |

Text lines stay under about 65 characters. Headings are sentence case, as in the app.

**Two-tone heading:** a heading that states something, then continues in `--text-muted` in the same size
(`<span class="quiet">`). Used at most twice on a page (now: "Prove what you did" and "Rewards for showing up").

## Space, radius, size

The app's steps, plus three larger web steps for section rhythm (multiples of the app's largest).

| Token | Value |
| --- | --- |
| `--s-xs`, `--s-sm`, `--s-md`, `--s-lg`, `--s-xl`, `--s-xxl` | 4, 8, 12, 16, 24, 32 px (the app's) |
| `--s-3xl`, `--s-4xl`, `--s-5xl` | 48, 64, 96 px (web only) |
| `--r-sm`, `--r-md`, `--r-lg`, `--r-pill` | 8, 12, 18, 999 px (the app's) |
| `--wrap` | 1232 px page width (so the side margins are about 100 px at 1440 px), with a 20 px gutter on phones and 32 px from 768 px |
| `--gap` | The grid's column gap: 24 px |
| `--pad` | Every section's top and bottom padding: 48 px, 64 px from 768 px, 96 px from 960 px |
| `--head-gap` | From a heading block to the section's content: 32 px, 48 px from 768 px |
| `--measure` | 640 px for a text column (the app's content width) |
| Touch target | 44 px at least for anything tappable |

## Layout

- **One section padding.** Every section has the same top and bottom padding, `--pad`: 48 px on phones,
  64 px from 768 px, 96 px from 960 px. The night band uses it too. Sections change background (sky, frosted
  sheet, white, night) but never their padding, so the space between any two sections is the same.
- **One heading block.** A section starts with its h2 (and at most one Lead line) in a block at most 54rem
  wide, followed by `--head-gap` (32 px on phones, 48 px from 768 px) before its content. In a two-column
  section the heading sits at the top of the first column instead.
- **One grid.** Content sits in `.wrap` (1232 px wide at most; 20 px gutters on phones, 32 px from 768 px), so
  every section starts on the same left edge. From 960 px the grid has twelve columns with a 24 px gap
  (`--gap`, the same gap rows of cards use at every width):
  - a **split** (two-column section) puts its first part on columns 1 to 5 and its second on 7 to 12;
  - a **row of two** equal cards lands on columns 1 to 6 and 7 to 12 (the same second line as a split);
  - a **row of three** equal cards lands on columns 1, 5 and 9;
  - the hero's text takes columns 1 to 6 and the growing isle 7 to 12.
  So a second column always starts on column 7, and cards in one row share one height and one padding.
- **Section height.** At 1440 x 900 a section is about one screen tall where its content allows. Heights are
  never forced: no `min-height` to reach a screen, no large empty box.
- **Phones.** Everything is one column. Lists of pictured things are compact rows (a small picture beside
  the words) rather than full-width pictures; small pictures go two or four across. The phone page stays at
  about 15 screens of 844 px, of which the pinned hero is 3.

Left and right content edges are equal at every width.

## Components

- **Sky.** The page background: the three-stop sky gradient over `--bg`, fixed in feel but painted once (no
  `background-attachment: fixed`). Clouds are the app's two cloud pictures, placed as decoration with
  `alt=""`, never over text.
- **Header.** The app icon and wordmark; from 1024 px a bar of seven page links (Proof, Quests, Streaks, Modes,
  World, Rewards, Compare), the current page in `--level-text` with a 2 px underline; below 1024 px a "Menu" button
  (a white pill with three bars that turn into a cross) that opens the menu panel. On inner pages and the 404 page the
  store pill follows the bar from 1024 px; on the home page it is not in the header (its hero has the store button).
  Since 2026-12-07 (owner: the pages should not be only at the bottom). The header is not sticky.
- **Menu panel.** A native `popover` (no JavaScript: the button toggles it; Escape and a tap outside close it): a
  white card with `--r-lg` and the card shadow under the header's right edge, at most 22rem wide, over a dimmed page.
  Rows 48 px tall in Quicksand 700 with a small chevron: Home, the eight pages by their full names, the current page on
  `--level-soft`; the store pill at the bottom, full width. Browsers without popover support never show it; the footer
  links every page for them.
- **Store pill.** "Pre-register on Google Play" in the header of the inner pages and the 404 page from 1024 px (since
  2026-12-03; before that the status "Coming soon to Google Play"), and at the bottom of the menu panel on every page:
  a frosted pill with a small mint dot, at least 36 px tall. It links to the store page; on hover its text turns
  `--level-text` and its border `--level`. No store badge.
- **Primary button.** `--action-strong` fill, white Nunito 700 text, `--r-pill`, 48 px tall. Hover darkens
  to `--action-text`, press moves 1 px. At most one per screen. On the home page it is the store link,
  "Pre-register on Google Play", in the hero and again in the closing section; on the 404 page it is "Go to
  the ProvenXP home page".
- **Second action.** A text link beside a primary button, Nunito 700, with a 44 px touch area: "See how it
  works" in the hero.
- **Hero.** A small line above the headline saying what it is ("A habit tracker game for Android", Small,
  700, `--text-muted`), the h1, the introduction, "Free to play." (the owner shortened it on 2026-12-02; the ads are
  described under "Your data, plainly"), then the store button and the
  "See how it works" link side by side (the link wraps under the button on phones).
- **Text link.** `--level-text`, underlined, underline thickens on hover. Visible focus ring: 3 px
  `--level` outline with a 2 px offset on every focusable element.
- **Card.** `--surface`, 1 px `--border`, `--r-lg`, padding `--s-lg` on phones and `--s-xl` from 768 px. No
  shadow by default; never a card inside a card. Cards in one row share one height.
- **Tile.** A card with a picture, used for the three steps and the three ways to prove. On phones a compact
  row: an 88 px picture box beside the heading and words. From 768 px the picture box (200 px tall, 230 px
  from 1200 px) sits on top. The box is `--surface-alt` (gold `--proof-soft` for proof, mint
  `--success-soft` for "on trust"); the picture is contained, never stretched. A step's heading starts with
  its number in a 32 px `--level-soft` circle.
- **Big tick.** For "tick it on trust", which has no app picture: a `--success-strong` circle with a white
  tick drawn in CSS.
- **Statement.** The one very large heading (Statement step, ink, at most 13 characters a line), followed
  by the level and rank pair (lavender for level, gold for rank, as in the app) and the seven rank badges with
  their names in gold ink, in order: four across on phones, seven from 768 px.
- **Quest row.** A list row with the quest type's isle in a 64 px square (80 px from 768 px) beside one line;
  rows divided by `--track` hairlines. Isles with empty sky above are cropped to their lower square with
  `object-position`, never into the isle.
- **Campaign row.** Three separate campaign isles placed side by side by CSS in a `--surface-alt` box, inside
  a card. They are three files, not one assembled picture.
- **Modes table.** A real `<table>` in a card: modes as columns, features as rows. "Yes" is a mint circle with
  a tick, "No" a short lavender dash; the words stay in the markup for screen readers. Under it, the Chill
  line and the Hardcore sentence.
- **Hero pairs.** Each class is a pair of portraits (woman, man), each in a `.classes__frame`: a 3:5 box on
  `--surface-alt` with a `--border` hairline and rounded corners that clips its picture. Portraits are shown
  from the boots up (2026-12-02): the picture is enlarged to 124% of the frame's height, moved up 5.6% and
  cut at the bottom, the same for all fourteen, and the sides are cropped by `object-fit: cover`. The files
  stay the app's own, unchanged. The class name sits 8 px under the pair. Below 960 px the pair sits
  side by side: two classes across on phones, three from 560 px, four from 768 px, rows starting on the left.
  From 960 px all seven classes stand in one row, the woman above the man.
- **Data and questions.** Both are splits: the heading (and, for data, the balloon and the privacy policy
  link) on the left, the list on the right. "Your data, plainly" holds the data lines in full; the questions
  that touch them answer in a line and link to it.
- **Badge picture.** An app badge (192 px source) shown at 56 to 120 px, `alt` naming it, never recoloured.
- **Isle stage.** The seven isle pictures stacked in one frame with the 756:650 ratio; one visible at a time,
  cross-faded. A caption names the rank and the landmark and shows the rank's badge. Seven dots show the
  position (`--track-on-sky` empty, `--level` filled, the current one larger).
- **Question.** A `<details>` with a `<summary>` at least 44 px tall, a plus that turns into a minus, the
  answer in Body type. Works without JavaScript.
- **Footer.** On `--surface` with a 1 px `--border` line on top, Small type. Four parts: the wordmark with the line
  "The habit tracker game where showing up levels you up." (from the closing section) and the four social accounts as
  round 44 px icon buttons (`--surface-alt`, `--border` hairline, ink glyph; hover `--level-soft`, `--level` border,
  `--level-text` glyph; each named "ProvenXP on YouTube" etc. for screen readers); "The game" (the six feature pages);
  "More" (ProvenXP compared, Fact sheet, Privacy policy); "Contact" (an envelope icon and `provenxp@gmail.com` as a
  `mailto:` link). Column heads in Quicksand 700 Small, ink; column links in `--text-muted`, turning `--level-text`
  and underlined on hover, 44 px tall (36 px from 960 px). Layout: phones two columns (the wordmark part on top, "The game" and "More" side by side, Contact under them), three
  columns from 768 px, one row of four from 960 px. Since 2026-12-07 (before that, plain text links in two rows). No
  line about the art (2026-12-02). Every page has the same footer.
- **Icons.** One SVG sprite, `assets/img/icons.svg` (`<use href>`), 20 px, `currentColor`: the YouTube, TikTok, Instagram
  and Facebook marks from Simple Icons (CC0) and an envelope drawn for the site; the menu button's bars and cross are
  drawn inline. Icons only where they name something (the social accounts, the email, the menu); never as decoration.
- **"See more" link** (`.seemore`, 2026-12-06). A Nunito 700 text link with a 44 px touch area at the end of a home page
  section, to the page that goes deeper ("How proof works", "All the quest types"). At most one per section. On the night
  band it is in the night ink.
- **Section order (home page).** Hero, how it works, proof, rank, habits, goals, modes, heroes, world,
  rewards, who it is for, questions and answers, the closing call, "Your data, plainly", footer. "Your data,
  plainly" is the last section (owner, 2026-12-02); the questions that touch it link to `#data`.
- **Inner pages** (2026-12-06: `/proof/`, `/quests/`, `/streaks/`, `/modes/`, `/world/`, `/rewards/`, `/compare/`,
  `/press/`). Each answers one question and goes deeper than its home page section. They share the one header
  (above), with their own page marked as current, and the same footer as the home page. No script. Then, in order:
  - **Page hero** (`.page-hero`): a split with the line above the headline, the h1 and a Lead line on the left, one app
    picture on the right. The picture is at most 240 px tall on phones and 420 px wide from 960 px, never larger than its
    file. Top padding clears the header, bottom padding is `--pad`. It sits on the page sky.
  - Sections alternating sheet and plain sky, built from the home page's parts: the heading block, splits, rows of two or
    three cards, tiles, `.ticks` lists, quest rows, badge rows, the rank row, hero pairs, the rank isles (`.ranks--page`),
    the night band and questions. Sections with no visible heading carry a hidden h2 (`.sr-only`) for screen readers.
  - The closing section of the home page, word for word (not on `/press/`). It is a frosted sheet, or plain sky where the
    section before it is already a sheet, so two sections never share one background.
- **Word table** (`.ctable` in a `.ctable-card`, 2026-12-06). A real `<table>` with words in its cells (the modes table is
  for yes and no): a row-header column in Nunito 700, cells in Small type on phones and Body from 768 px, `--track`
  hairlines between rows, a fixed layout so nothing scrolls sideways at 320 px. The caption is hidden but read out. At most
  54rem wide (`.ctable-card--narrow`: 26rem, for a two-column table).
- **Fact list** (`.factlist`, `/press/`, 2026-12-06). A `<dl>` in a card: the term in Quicksand 700 Small, `--text-muted`,
  above its value on phones and in an 11rem column beside it from 768 px; rows divided by `--track` hairlines.
- **Text card** (`.textcard`, 2026-12-06). A card with an h3 and paragraphs and no picture, in a row of two or three.
- **Quest rows with a heading** (`.quests--page`, 2026-12-06): the home page's quest rows with an h3 above the words and the
  picture aligned to the top.
- **Who it is for.** The statement line "For everyone 13 and over." (the `.who__text` display line), then a
  normal paragraph of examples, then the Lead line.

## Motion

- **The isle grows (the one scroll moment).** The first section is taller than the screen and its content
  is `position: sticky`; scroll progress through it picks the stage and cross-fades neighbouring pictures in
  place. Plain JavaScript reading scroll position inside `requestAnimationFrame`; no library, no scroll
  hijacking, no snapping. The page scrolls at its normal speed.
- **Clouds rest.** The two clouds beside the hero isle do not drift: a page that moves for ever with no way
  to pause it is tiring (2026-12-02, the combined version).
- **Hover and press** on buttons and links only: colour and a 1 px move, 150 ms.
- **Reduced motion** (`prefers-reduced-motion: reduce`), **no JavaScript** and **short screens** (under 560 px
  tall, or where the hero's words leave the pinned isle less than 180 px, as on a 320 x 640 phone): nothing
  animates and nothing is sticky; the first section is one screen with the Legend isle, and the seven
  stages are shown as a static row of pictures with their rank names. No content is hidden in either case.
- **Very tall windows** (over 2400 px) get the same still version, and the still first section is never made
  taller than 1400 px by the window. This is for search crawlers, which open the page in a window thousands
  of pixels tall: the growing hero is three windows high and would push the rest of the page out of their
  view (2026-12-02). Any new section sized in `vh` or `svh` needs an upper limit for the same reason.
- Never: fade-ins on scroll for ordinary content (a short `IntersectionObserver` fade was allowed for the
  combined version but is not used: it would hide content from full-page captures and from visitors whose
  script fails), parallax on text, carousels, auto-playing anything, cursor effects.

## Pictures

- Use only files under `assets/img/`, each listed in [SOURCES.md](SOURCES.md). They are byte-for-byte copies
  of the app's files, except the icon sizes and `share.jpg`, which are made from them.
- Always set `width` and `height`. `loading="lazy"` and `decoding="async"` below the first screen.
- Never stretch a picture above its source size, crop into a character, recolour, or add text on top. The one
  exception is the hero portraits, shown from the boots up (see "Hero pairs").
- No caption that explains or apologises for a picture. `alt` says what it shows; decoration gets `alt=""`.

## Accessibility

- One h1; headings step one level at a time; landmarks (`header`, `main`, `footer`, `nav` with a label).
- A skip link is the first focusable element.
- Colour is never the only signal.
- Everything works with a keyboard and at 200% zoom; nothing scrolls sideways at 320 px.

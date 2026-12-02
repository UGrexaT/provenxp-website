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

- Body text is `--text` or `--text-muted` on `--surface`, `--surface-alt`, frosted glass or the page sky.
  All of these pass 4.5:1 in the app's own tests.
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

| Step | Size | Line height | Use |
| --- | --- | --- | --- |
| Display | `clamp(2rem, 1.3rem + 3.2vw, 3.5rem)` | 1.1 | The h1 |
| Title | `clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem)` | 1.15 | Section headings (h2) |
| Heading | `1.25rem` | 1.25 | Card headings (h3) |
| Body | `1.0625rem` (17 px) | 1.55 | Paragraphs and lists |
| Small | `0.9375rem` (15 px) | 1.45 | Captions, footer, labels |

Text lines stay under about 65 characters. Headings are sentence case, as in the app.

## Space, radius, size

The app's steps, plus three larger web steps for section rhythm (multiples of the app's largest).

| Token | Value |
| --- | --- |
| `--s-xs`, `--s-sm`, `--s-md`, `--s-lg`, `--s-xl`, `--s-xxl` | 4, 8, 12, 16, 24, 32 px (the app's) |
| `--s-3xl`, `--s-4xl`, `--s-5xl` | 48, 64, 96 px (web only) |
| `--r-sm`, `--r-md`, `--r-lg`, `--r-pill` | 8, 12, 18, 999 px (the app's) |
| `--wrap` | 1120 px page width, with a 20 px gutter on phones and 32 px from 768 px |
| `--measure` | 640 px for a text column (the app's content width) |
| Touch target | 44 px at least for anything tappable |

Left and right content edges are equal at every width. Sections are separated by `--s-4xl` on phones and
`--s-5xl` from 768 px.

## Components

- **Sky.** The page background: the three-stop sky gradient over `--bg`, fixed in feel but painted once (no
  `background-attachment: fixed`). Clouds are the app's two cloud pictures, placed as decoration with
  `alt=""`, never over text.
- **Header.** The app icon (rounded square), the wordmark "ProvenXP" in Quicksand 700, two or three anchor
  links, and the status pill. A frosted glass bar; sticky is optional and must never cover a focused element.
- **Status pill.** "Coming soon to Google Play": a frosted pill with a small mint dot. It is a status, not a
  button: no link, no store badge, no hover state that suggests a click.
- **Primary button.** `--action-strong` fill, white Nunito 700 text, `--r-pill`, 48 px tall. Hover darkens
  slightly, press moves 1 px. At most one per screen. Used for in-page moves only while there is no store link.
- **Text link.** `--level-text`, underlined, underline thickens on hover. Visible focus ring: 3 px
  `--level` outline with a 2 px offset on every focusable element.
- **Card.** `--surface`, 1 px `--border`, `--r-lg`, padding `--s-xl`. No shadow by default; never a card
  inside a card.
- **Chip.** `--surface-alt` or a role's `*-soft` fill with the role's `*-text` ink, `--r-pill`, Small type.
- **Badge picture.** An app badge (192 px source) shown at 56 to 96 px, `alt` naming it, never recoloured.
- **Isle stage.** The seven isle pictures stacked in one frame with the 756:650 ratio; one visible at a time,
  cross-faded. A caption names the rank and the landmark and shows the rank's badge. Seven dots show the
  position (`--track-on-sky` empty, `--level` filled, the current one larger).
- **Step.** A numbered step: the number in Quicksand 700 inside a `--level-soft` circle, a heading and a line.
- **Question.** A `<details>` with a `<summary>` at least 44 px tall, a plus that turns into a minus, the
  answer in Body type. Works without JavaScript.
- **Footer.** Quiet: the wordmark, the privacy policy link, the contact, the art notice. Small type on the
  sky's last stop or on `--surface`.

## Motion

- **The isle grows (the one scroll moment).** The first section is taller than the screen and its content
  is `position: sticky`; scroll progress through it picks the stage and cross-fades neighbouring pictures in
  place. Plain JavaScript reading scroll position inside `requestAnimationFrame`; no library, no scroll
  hijacking, no snapping. The page scrolls at its normal speed.
- **Clouds** may drift slowly with a CSS animation (60 s or longer per pass), as they do in the app.
- **Hover and press** on buttons and links only: colour and a 1 px move, 150 ms.
- **Reduced motion** (`prefers-reduced-motion: reduce`) and **no JavaScript:** nothing animates and nothing
  is sticky; the first section is one screen with the Legend isle, and the seven stages are shown as a static
  row of pictures with their rank names. No content is hidden in either case.
- Never: fade-ins on scroll for ordinary content, parallax on text, carousels, auto-playing anything,
  cursor effects.

## Pictures

- Use only files under `assets/img/`, each listed in [SOURCES.md](SOURCES.md). They are byte-for-byte copies
  of the app's files, except the icon sizes and `share.jpg`, which are made from them.
- Always set `width` and `height`. `loading="lazy"` and `decoding="async"` below the first screen.
- Never stretch a picture above its source size, crop into a character, recolour, or add text on top.
- No caption that explains or apologises for a picture. `alt` says what it shows; decoration gets `alt=""`.

## Accessibility

- One h1; headings step one level at a time; landmarks (`header`, `main`, `footer`, `nav` with a label).
- A skip link is the first focusable element.
- Colour is never the only signal.
- Everything works with a keyboard and at 200% zoom; nothing scrolls sideways at 320 px.

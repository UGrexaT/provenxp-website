# Backlog

Status, the owner's decisions and what is next for the ProvenXP website. Newest first inside each section.
This file is public: it holds no private notes.

## Status (2026-12-07)

- **Header menu, social icons and contact (2026-12-07): built and published on 2026-12-07 (pushed to `main` on
  the owner's word, see Decisions, 2026-12-07).**
  - Every page's header links to the pages: a bar of seven from 1024 px, and below that a "Menu" button that opens
    a panel with Home, the eight pages and the store pill. The panel is a native `popover`, so it needs no script.
  - The footer has four parts: the wordmark with a line from the closing section and the four social accounts as
    round icon buttons; "The game" (six pages); "More" (compared, fact sheet, privacy policy); "Contact" (envelope
    icon and `provenxp@gmail.com`). The icons are one sprite, `assets/img/icons.svg` (Simple Icons, CC0).
  - The home page's header lost its four anchor links (How it works, Modes, Heroes, FAQ).
  - Built by a Sonnet helper from the main session's spec; the main session reviewed the diff and changed two
    footer details (heads in ink and links in the muted colour; 36 px link rows from 960 px).
  - Checked on the local preview in headless Chrome: the home page, `/proof/`, `/press/` and the 404 page at 320,
    390, 768, 1024 and 1440 px, the menu open at 320, 390 and 768 px, the footer at every width, the home page with
    reduced motion; no sideways scroll; the bar and the store pill fit on one line at 1024 px. In the browser pane
    at 375 px: Tab reaches the Menu button, Enter opens the panel, Tab goes into it, Escape closes it and returns
    focus to the button; no console errors; every request goes to the site itself.
  - Not checked: a real phone, browsers other than Chrome, a screen reader.

- **Help AI tools find the app (Next, item 14), built on 2026-12-06 on the branch `ai-visibility`; published on
  2026-12-06 (merged into `main` and pushed on the owner's word).**
  - The home page's structured data is one graph: the `WebSite`, an `Organization` named ProvenXP (the icon as logo, the
    contact address, the four social accounts as `sameAs`) and a `MobileApplication` (Android, category "Productivity",
    the store address, an offer at price 0, published by the `Organization`, the icon, the page's description; no rating,
    reviews, download count or release date). schema.org's validator: 0 errors, 0 warnings. Google's Rich Results Test
    on the live home page (2026-12-07): 2 valid items, `Organization` and "Software Apps"; the app item has two
    non-critical issues, both marked optional: no `aggregateRating` and no `priceCurrency`. The category
    "Productivity" was not flagged. (Before the test the agent expected "not eligible"; see Decisions.)
  - Six new questions on the home page, worded as people ask AI tools (proof, a life RPG, studying, the gym, time off, not
    overwhelming), each linking to a new page. No FAQ structured data.
  - Eight new pages, each a folder with its own title, description, canonical link, share tags, a `WebPage` item linked to
    the home page's items, and a `sitemap.xml` entry: `/proof/`, `/quests/`, `/streaks/`, `/modes/`, `/world/`,
    `/rewards/`, `/compare/` (names no other app) and `/press/` (the fact sheet, no download links yet). Home page sections
    link to them, and every page's footer now has the contact address and a row of links to all the pages.
  - The words were written by the main session from the app repo (`origin/main` at `3f388363`, see SOURCES.md) and the
    pages were built from them by a Sonnet helper; every visible text was compared by script with the written copy.
  - Checked on the local preview on 2026-12-06: every page at 390 and 1440 px (full-page screenshots in headless Chrome)
    and at 320 px (no sideways scroll on any page); the home page with reduced motion on and off; tags balanced, no
    duplicate ids, one h1, no skipped heading levels, every link, anchor and picture resolves, every picture has its size
    and a description; no request leaves the site, no console errors; a missing page still shows `404.html`; none of the
    never-write phrases; schema.org's validator on the home page's graph and on the `WebPage` and `AboutPage` items: 0
    errors, 0 warnings. Fixed after the first look: the page picture on phones was a screen tall (now at most 240 px), two
    sections shared one background on four pages, and "to-dos" broke at its hyphen in a heading.
  - Not checked: a real phone, other browsers, a screen reader. (Google's Rich Results Test was run on the live page on
    2026-12-07, see above.)
  - Search engines told on 2026-12-07 (owner: "Yes, do both"; the owner signed in to the ProvenXP Google account in
    Chrome). Google Search Console: indexing requested and confirmed for the eight new pages (each was "URL is unknown
    to Google") and for the home page (indexed already; asked again because it changed), and `sitemap.xml` submitted
    again (it now shows 9 pages found; Google had last read it on 2026-12-05 with 1). Bing Webmaster Tools: the same nine
    addresses sent through URL Submission ("9 URLs submitted Successfully"; its daily limit is 100), and the sitemap
    submitted again (status "Processing"). To check in a few days: whether the new pages are indexed by each.
  - Left out on purpose: `site.js` on the new pages (they have no growing isle; the 404 page has none either). The script
    itself returns early when a page has no isle (`if (!hero) return;`).
  - Found, not changed: the app's description now says location is read "when you tap to save a place, check in or check
    out" (app commit `f64d2d7e`); the home page's data line and its location answer still say "save a place or check in".
    The new `/proof/` page uses the newer line.

- **Icon and social links (2026-12-04):** the app icon is now the gold crest with "XP" (app commit `44e77bd0`) in the
  header, footer, favicon, touch icon and `share.jpg`. The footer links to YouTube, TikTok and Instagram. A fourth link, to the Facebook Page, was published later the same day.
  Published on 2026-12-04 on the owner's word ("Yes, publish"), after phone and desktop screenshots. Checked
  on the local preview at 1440, 390 and 320 px; not on a real phone.

- **Google Play:** pre-registration is open (owner, 2026-12-03: "we now have store page with
  pre-registration"). The store page is <https://play.google.com/store/apps/details?id=com.provenxp.app>. Both pages
  now say "Pre-register on Google Play" with that link in place of "Coming soon to Google Play" (see
  Decisions, 2026-12-03). Seen on 2026-12-03 in a desktop browser that was not signed in: the store page
  loads and shows the app, but no "Pre-register" button. The agent did not check the page on an Android
  phone, or signed in. Asked "Does the Pre-register button show for you on your phone, and shall I push?",
  the owner: "Yes, push". Published on 2026-12-03.
- **Domain:** the website DNS records for `provenxp.com` were added on Cloudflare on 2026-12-02 (four A,
  four AAAA, the `www` CNAME, all DNS only). The email records were not touched.
  `http://provenxp.com/app-ads.txt` loads.
- **HTTPS:** on since 2026-12-02. GitHub had not issued the certificate hours after the DNS records went
  in, so on the owner's word ("fix that HTTPS") the custom domain was removed and set again in the Pages
  settings, which restarted it. The certificate covers `provenxp.com` and `www.provenxp.com` and runs to
  2027-03-02 (GitHub renews it by itself). **Enforce HTTPS** is switched on. Saving the domain made GitHub
  add two commits to `main` ("Delete CNAME", "Create CNAME"); the file is unchanged in the end.
- **Home page:** the combined version (the third of three, see Next and Decisions) is the published page
  since 2026-12-02, on the owner's word ("Yes, publish it"). The first build, which was live earlier the
  same day, is kept as the branch `versions/first-build`, and the Taste Skill copy as
  `versions/taste-skill-copy`.
- **Search engines (SEO run, 2026-12-02):** checked on the live site, fixed, and published the same day on the
  owner's word ("Yes, push").
  - Already right: one address (`http`, `www` and the GitHub address all redirect to
    <https://provenxp.com/>), canonical link, title and description, one h1, picture descriptions, share
    picture, a real 404 page, `robots.txt` and `sitemap.xml`.
  - Fixed: the growing first section was three windows high, so in the very tall window a search crawler uses
    (tried at 412 x 12000) "How it works" began 36,480 px down and nothing but the isle was in view; it now
    begins at 2,282 px and the whole page is in view. Ordinary phones and desktops look the same as before
    (the first screens at 390 and 1440 px are identical to the published ones, pixel for pixel).
  - Added: the site's name for Google (`WebSite` data), permission for large picture previews, the date of
    the last change in `sitemap.xml`, and a `robots.txt` rule that keeps this repository's `.md` files out of
    search results.
  - Speed on the live site, in Chrome on this PC with a slowed connection and processor, 412 x 915: largest
    picture after 2.3 s (Google's "good" limit is 2.5 s), no layout shift, 571 KB in all. Not measured on a
    real phone.
  - Left out on purpose: FAQ data (Google stopped showing FAQ results in May 2026) and app data (see Next,
    item 6). The title and description stay as they are.
- **Google Search Console:** set up on 2026-12-03 for the whole domain, under the ProvenXP Google account.
  Ownership is proved by one TXT record on Cloudflare (see README.md); the other 13 DNS records were not
  touched. The sitemap was submitted and read (status "Success", 1 page). Google did not know the home page
  yet; indexing was requested, and Google's live test says "Page can be indexed" and draws the page correctly
  on a phone. To check later: whether the home page is indexed (URL inspection, or the Pages report).
- **Bing Webmaster Tools:** set up on 2026-12-03, signed in with the ProvenXP Google account. Ownership is
  proved by one CNAME record on Cloudflare (see README.md). The sitemap was read (status "Success", 1 page),
  indexing of the home page was requested, and Bing's live test says "URL can be indexed by Bing". Its older
  report ("not able to connect to the DNS") is from October 2024, before this site existed. Its one notice,
  35 images without alt text, is not a fault: they have an empty `alt` on purpose, because the words beside
  them say the same thing.
- **Contact:** the footer has a place for a contact address; the owner has not chosen it yet. The page was
  published without it.
- **Taste Skill on the first build (checked 2026-12-02, after publishing):** the page was written with the
  skill's guidance (its `SKILL.md` and its copy, layout, system and motion references), not through the
  skill's own build steps, and it was not built to pass the skill's checkers. Run by hand at 1440 and
  390 px:
  - Copy check (`copy-lint.mjs`): 0 FAIL, 0 WARN.
  - Performance (`perf.mjs`): 6 FAIL, three kinds at two widths. The fonts are 335 KB (see Next, smaller
    font files); the hero's isle pictures load at once on purpose, so the growth has them ready; the hero
    portraits are larger than they are shown. No long tasks, no layout shift.
  - Consistency (`consistency.mjs`): 108 FAIL, 29 WARN. Roughly 30 follow from the owner's decisions (the
    isle that grows with the scroll, no store button yet, no app screenshots). Roughly 75 are the skill's
    layout rules, which the page was not built to: one section per screen, even section heights and gaps,
    one set of column edges. A few are small and real: the drifting cloud has no pause, the hero names sit
    4 px under their portraits, and the secondary text on white reads 6.57:1 (above the 4.5:1 minimum,
    under the skill's 7:1).
  - The skill's layout checker (`assets/layout/check.mjs`) has not been run.

## Next

1. **A second copy of the site, built with Taste Skill fully used** (owner, 2026-12-02), on its own branch
   (`claude/taste-skill-copy-a41832`) and not published. The owner then compares the two and chooses. Until then the
   published page stays as it is.
   - **Built on 2026-12-02** (commit `c385aa8` on that branch, not pushed or merged). The skill dealt a
     near-black plum page with one pink action colour, the fonts Sora and Figtree (downloaded from Google
     Fonts and hosted in the site), one section per screen, a light effect behind the first screen and two
     "moments". Its pictures are put together from the app's art (several isles in one picture).
   - **Not complete in one respect:** the skill's finish gate was never armed. The app's permission check
     refused the arming command, and because the skill's deal command also arms the gate, the palette and
     fonts were drawn from the skill's own lists by a small script instead. The skill's checkers were run
     by hand: copy check 0 FAIL; consistency 0 FAIL and 51 WARN at five widths when the checker is given
     the game's own nouns as its product words (1 FAIL on headings without them); layout check no
     findings; performance 2 FAIL that are one false alarm, and the page is heavier (1.8 MB of pictures on
     desktop, 1.2 MB on a phone).
   - **The owner compared them on 2026-12-02 and asked for a third, combined version** (see Decisions): the
     published page's look on the copy's structure. It is built on its own branch and is not published.
     The two earlier versions are kept as the local branches `versions/first-build` (the page as
     published) and `versions/taste-skill-copy`.
   - **The combined version was built on 2026-12-02** (branch `versions/combined`, commit `e60001d`, not
     pushed or merged). It keeps the app's colours and fonts, the isle that grows with the scroll and the
     app's pictures unchanged (six more were copied from the app), and takes from the copy: one 12-column
     grid, one section padding, larger headings, a picture for each step, the modes as a table, a large
     rank statement with the seven rank badges, all fourteen heroes, and a "See how it works" button with
     the "Coming soon to Google Play" pill on the first screen. The clouds no longer drift, body text is
     in the ink colour, and the growth switches itself off on very short screens.
   - Checked by hand at 1440 and 390 px: copy check 0 FAIL on both pages; pictures 899 KB (published:
     744 KB); the phone page is 14.6 screens (published: about 15). Taste Skill's consistency checker
     still reports 88 FAIL and 33 WARN (published: 108 and 29; the copy: 0 to 1). The faults for uneven
     edges, column starts, spacing, contrast and the looping cloud are gone. What remains is mostly the
     skill's rule that every section fills whole screens (28) and has a large picture (19), which this
     version does not follow, plus the faults that come from the owner's decisions (the growing isle, no
     store button).
   - Not checked on any version: a real phone, other browsers, a keyboard walk-through, a screen reader.
   - **The owner chose the combined version on 2026-12-02 and asked for six changes** (see Decisions).
     They are made on `versions/combined` (commit `dfbec5f`), not pushed or merged.
   - **Whole-site check of that version, 2026-12-02, after the changes:**
     - Both pages: tags balanced, no duplicate ids, every link, anchor and picture resolves, one h1, no
       skipped heading levels, every picture has its size and a description, none of the never-write
       phrases, no outside address besides the privacy policy.
     - Looked at 1440, 1024, 768, 390 and 320 px, with reduced motion at 390, and the 404 page at a deep
       address. No sideways scroll at any width. In Chrome: no console messages, every request goes to
       the site itself, no cookies or local storage.
     - Keyboard: the skip link shows and works, focus is visible on every link and question, the tab
       order follows the page, a question opens with Enter.
     - Copy check 0 FAIL on both pages. Performance check: no long tasks, no layout shift, no broken
       requests; its three faults are the 335 KB of fonts, the hero pictures loading at once (on
       purpose) and small pictures shown from full-size originals. Consistency check 87 FAIL, 26 WARN,
       the same kinds as before the changes.
     - Left as they are: at 320 px the three step cards are cramped; on phones the last hero pair sits
       alone and the rank badges break four and three; phones download full-size isle pictures for
       small thumbnails (smaller copies would save weight).
     - Not checked: a real phone, browsers other than Chrome, a screen reader.
   - **Published on 2026-12-02:** merged into `main` and pushed on the owner's word.
2. The contact email for the footer: the owner chose `provenxp@gmail.com` on 2026-12-06 (see Decisions). It is
   in every page's footer, published on 2026-12-06 with the other changes of item 14.
3. (Done on 2026-12-02: Enforce HTTPS is on, see Status.)
4. **Polish pass with Impeccable** (<https://github.com/pbakaus/impeccable>) after the owner's first review
   (owner, 2026-12-02: "Later, not now"). Read its skill file and scripts before installing, install it for
   this project only, and keep DESIGN.md as the authority.
5. App screenshots: add them when the new ones exist (the old store screenshots and feature graphic are
   being replaced and must not be used).
6. (Pre-registration: done on 2026-12-03, see Status.) When the app is released on Google Play: change
   "Pre-register on Google Play" to the release wording, rewrite the FAQ answer "When can I get it?" and the
   page description, decide on Google's badge picture, and bring the app's structured data up to date (added
   before the release on 2026-12-06, see item 14): its description, and perhaps one of Google's app types in
   place of "Productivity". No rating: Google's review rules say "Don't aggregate reviews or ratings from other
   websites", so Google Play's rating may not be copied into it, and the app item stays without stars in Google
   (checked on 2026-12-06). The fact sheet's "Status" row and
   the new pages' closing button change with the rest.
7. Smaller font files. The fonts are served as the app's own TrueType files (about 340 KB for three, but
   GitHub Pages compresses them: about 159 KB are downloaded). A WOFF2 copy would save roughly 25 KB more, so
   this is low value; it needs a font tool that is not on the owner's machine. Quicksand's licence
   reserves its name, so under that name it may only be compressed, not cut down to fewer characters.
8. Later pages, as the app needs them (see README.md). The privacy policy may move here from its GitHub
   address.
9. At the app's release, read the description again (see SOURCES.md) and bring the page up to date. The
   app's own notes say its counts ("More than 60 achievements and 20 titles") are recounted at release.
10. Checks not done yet on the first build: a keyboard walk-through, a screen reader, an HTML validator, and
    a real iPhone (the first screen relies on `position: sticky` and `svh` units).
11. Hero pictures to fix in the app, then copy again (and update SOURCES.md): the knight man reads as a
    woman (owner, 2026-12-02), and the sky pirate man's right boot is wrong (owner, 2026-12-02; hidden on
    the site by showing every hero from the boots up).

12. (Done on 2026-12-03: Google Search Console and Bing Webmaster Tools, see Status. Google had indexed the home page
    by 2026-12-07.) Still to check: whether
    the home page has been indexed by each.
13. Links to the site from places the owner already has: the website field of this GitHub repository, the
    privacy policy page (it does not link here today), and the Play listing's website field.
14. **Help AI tools find and recommend the app** (owner, 2026-12-06: "do all of them", see Decisions). Six
    website changes: (1) link the site to its social accounts in the page's structured data; (2) more
    questions and answers, worded the way people ask AI tools; (3) structured data for the app, before the
    release; (4) a page for each main feature; (5) a fact sheet page for writers; (6) a comparison page.
    Built on the branch `ai-visibility` and published on 2026-12-06. The owner's answers are under
    Decisions, 2026-12-06. Still open: whether the fact sheet offers the icon and share picture as downloads.

## Decisions

Owner's decisions, in the owner's words where quoted. "Agent" marks a choice an agent made that the owner
has not confirmed yet.

### 2026-12-07: a header menu, social icons and a clear contact

Owner: "the new additions like new pages and social media link look really bad right now, we need to fix
that. pages shouldn't be at the bottom. social media links shouldn't just be text. we need to add contact
email to footer".

- The email was already in the footer (since 2026-12-06), but as one more plain link in a row of six, so it
  did not read as a contact. It now has its own "Contact" column with an envelope icon.
- The plain text social links were an agent's choice on 2026-12-04, not the owner's; they are now icons.
- The pages are in the header on every page: a bar of seven short names from 1024 px (Proof, Quests,
  Streaks, Modes, World, Rewards, Compare), and a "Menu" button below that, which opens a panel with Home and
  all eight pages by their full names. The home page's anchor links (How it works, Modes, Heroes, FAQ) left
  the header to make room. The fact sheet is in the menu and the footer, not the bar.
- The footer still lists the pages, now in two short columns ("The game" and "More"), as most sites do and so
  a browser without the menu still reaches every page.
- The social icons are the brand marks from Simple Icons (CC0), in the site's ink colour, not the brands' own
  colours.
- The three points above were the agent's choices. Shown phone and desktop screenshots, with those choices
  listed as ones the owner could reverse, and asked "Shall I push it live?", the owner: "it's good, push to
  live". Published on 2026-12-07.

### 2026-12-06: helping AI tools find and recommend the app

Owner: "can we somehow make ai agents like chatgpt, gemini ETC start recommending our app?", then "offer
things to do, only for website". Offered six website changes, the owner answered "do all of them, write a
prompt". The agent wrote a prompt for a new session; nothing is built yet.

- The six changes are listed in Next, item 14.
- Change 3 reverses the choice of the SEO run (2026-12-02) to leave structured data for the app until the
  release. Told that Google shows its app result only once there is a rating, so it would show nothing extra
  yet, the owner chose to add it now.
- Checked on 2026-12-06: the live site lets in the crawlers of ChatGPT, Perplexity, Claude and Google's AI
  tools (each got the page). `robots.txt` blocks none of them, and Cloudflare is DNS only, so its bot
  settings do not apply.
- Agent: no `llms.txt` and no IndexNow for now (offered as things to skip; the owner did not speak about
  them).
- The owner's answers to the agent's questions before the build (2026-12-06), on the branch `ai-visibility`:
  - The comparison page: "name none for now". It compares ProvenXP with a plain habit tracker and a to-do list
    and names no other app. A version that names apps can be considered at the release.
  - The contact email: "yes use that email", that is `provenxp@gmail.com`, the app's public support address
    (the app repo's decision of 2026-12-03). It goes on the fact sheet and in the footer of every page
    (Next, item 2).
  - The feature pages: "keep" the agent's list: `/proof/`, `/quests/`, `/streaks/`, `/modes/`, `/world/`
    (heroes and the isle) and `/rewards/`, plus the fact sheet `/press/` and the comparison `/compare/`.
  - The app's category in the structured data: "sure go with recommended", that is "Productivity", the Play
    category recorded in the app repo (`docs/store-listing.md`). Google's list of app types has no
    productivity type, so Search Console may report this value too; at the release it can change to one of
    Google's types.
  - The workflow, effort and models the agent proposed were not objected to: one regular agent at high effort;
    the agent writes the wording and structured data, Sonnet builds the page layouts and screenshots, Haiku
    updates docs.
  - Still open: whether the fact sheet offers the icon and the share picture as downloads (the owner asked for
    an explanation first).
- Search Console's expected flags on the app item (no rating; "Productivity" is not one of Google's app
  types). The owner asked "should we do something about this?". The agent advised leaving both: the item still
  tells search engines and AI tools what the app is, Google names no penalty for a missing rating, and Google's
  review rules ("Don't aggregate reviews or ratings from other websites") rule out copying the Play rating, so
  the stars stay out of reach after the release too. The owner: "Yes, push it" (2026-12-06), so both stay as
  they are, and the branch was merged into `main` and pushed.

### 2026-12-04: new icon and social links

Owner, asked "Shall I fix YouTube's description and the website's three points next?": "Yes, fix both". The
three points named were the old icon in the header, no links to the social accounts, and "Free to play."
without "optional ads".

- Done: the new icon everywhere, including the share picture; footer links to YouTube, TikTok and Instagram
  (plain text, both pages).
- Not changed: "Free to play." The owner decided on 2026-12-02 that the website says it (see AGENTS.md); the
  agent had listed it as a fault by mistake.
- Shown phone and desktop screenshots and the new share picture and asked "Shall I publish the website
  changes?", the owner: "Yes, publish". Published on 2026-12-04.
- Later the same day a Facebook Page was made for the app. Asked "Shall I add the Facebook link to the
  website's footer?", the owner: "Yes, add it". Added to both pages as a fifth plain text link. Checked on
  the local preview at 1440, 390 and 320 px (on phones the link wraps to a second row); not on a real phone.
  Shown phone and desktop screenshots and asked "Shall I publish the Facebook link on the website?", the
  owner: "yes". Published on 2026-12-04.

### 2026-12-03: pre-registration on Google Play

Owner:

- "we now have store page with pre-registration". The site now links to the store page and says
  "Pre-register on Google Play". This ends the rule of 2026-12-02 ("say 'Coming soon to Google Play', with no
  store link or badge"). AGENTS.md is changed to match.
- After seeing the phone and desktop screenshots, and asked "Does the Pre-register button show for you on
  your phone, and shall I push?": "Yes, push". Pushed on 2026-12-03, together with three earlier commits of
  notes (Search Console and Bing). The agent's choices below were in the message the owner answered; the
  owner did not speak about them one by one.

Agent (to confirm when the owner looks at the screenshots):

- The store link is a button in the site's own style, not Google's badge picture. The badge would be a file
  from Google with its own rules of use; the owner has not asked for it.
- The hero's main button is now the store link; "See how it works" became a text link beside it. The closing
  section has the same button. On the 404 page the header pill is now the link.
- The FAQ answer "When can I get it?" reads: "ProvenXP is an Android app and is not released yet.
  Pre-register on Google Play to get a notification when it is." The notification is what Google's help page
  says, as the app's marketing plan records it (see SOURCES.md).
- The page description for search engines ends "Pre-register on Google Play." No release date anywhere.

### 2026-12-02: the first build of the site

Owner:

- The site is the public website for the Android app ProvenXP: plain HTML and CSS with a little JavaScript,
  mobile first, fast, images resized for the web. A home page and a matching 404 page. The home page shows
  what the app is, how it works, the main features and a short FAQ.
- **Source of truth is the app's repository.** "Take every fact, text, colour and picture from there; don't
  invent any." Read only, from `origin/main`. Use only art that ships in the app; read the art-rights log
  first. Not to be used: the old store screenshots and feature graphic, the out-of-date art guide, QA
  images, any drawn art. "Leave app screenshots out until the new ones exist."
- **Describe only the free release:** "a free game with optional rewarded ads. No accounts, cloud save,
  boards, subscription, token store or AI quest builder."
- **Not on Google Play yet:** "say 'Coming soon to Google Play', with no store link or badge."
- "No invented reviews, ratings or player numbers. No analytics, cookies or tracking."
- **Main visual:** "the isle grows as you scroll, from Newcomer (sapling) to Legend (sky palace)", using the
  seven day isle pictures faded in place. "No animation library and no AI video. With reduced motion on,
  show it without animation."
- **Look:** the app's own colours and the fonts Nunito and Quicksand, hosted in this repository. DESIGN.md
  is "our own design system ... taken from the app, not from another brand".
- **Design skill:** Taste Skill (`design-taste-frontend`), installed for this project only. "Where it
  disagrees with this prompt or DESIGN.md, ours win: the app's own colours and fonts, no stock or stand-in
  photos, no shader effects."
- **Footer:** the privacy policy link and a contact. "Ask me which email to show."
- The privacy policy "stays at its GitHub address for now" (<https://ugrexat.github.io/provenxp-privacy/>).
- README correction: without `app-ads.txt`, ads are limited, not off.
- **Publishing:** "Pushing to main publishes the site. Commit locally, show me phone and desktop
  screenshots, and wait for my OK before you push."
- DNS: add the website records as DNS only; never change or delete the email records; switch on Enforce
  HTTPS once the certificate exists.
- "This repo is public, including AGENTS.md and BACKLOG.md: no secrets, private notes, personal details or
  internal docs."
- Polishing with Impeccable comes after the first review, not now.
- After seeing the phone and desktop screenshots: "push." The first build was published the same day,
  without a contact address in the footer (still to be chosen).
- Told that the first build used Taste Skill only in part: "I want another copy made with taste skill
  fully used, then I will compare both websites, for the other copy everything is good, just let it do
  it's thing." So a second copy is built in its own session on the branch `claude/taste-skill-copy-a41832`. For that
  copy only, the design rules of AGENTS.md and DESIGN.md do not bind the skill: its own palette, fonts,
  layouts, effects, kit and finish gate are allowed. Nothing from that branch goes to `main` until the
  owner has compared the two and decided.
- After seeing both side by side, and the agent's view that the published page has the right identity and
  the copy the better layout: "yes build that combined version, do that as separate one so we don't lose
  those 2 versions". The combined version keeps the published page's look (the app's colours and fonts,
  the isle that grows with the scroll, the app's pictures unchanged) and takes the copy's structure (one
  idea per screen, a picture for every feature, the modes as a table, larger headings). It is a third
  branch; the first two stay as they are. Nothing new is published until the owner chooses.
- On the combined version: "I like it, but couple of things to change or fix". The six changes, made on
  the branch `versions/combined`:
  1. "'Free to play, with optional ads.' get rid of ', with optional ads.'" The site now says "Free to
     play." This sets aside, for the website, the app's claims rule that "free" always names the ads
     (`docs/store-listing.md`, "Claims check"); the ads are still described under "Your data, plainly".
     AGENTS.md is changed to match.
  2. "male sky pirates toes are wrongly shown". The fault is in the app's own picture
     (`assets/world3d/portraits/starter-sky-pirate-man.webp`, the right boot), which the site shows
     unchanged. The site now shows all fourteen heroes from the boots up, by cropping in CSS; the files
     stay as they are. The picture itself has to be corrected in the app.
  3. "in who is it for, it should say for everyone and then list as an example whatever is already
     written".
  4. "I think that your data section should be last". It is now the last section before the footer.
  5. "in faq, is provenxp free should say yes free to play".
  6. "get rid of this text 'The game's art was made with the help of AI tools.' why are you even showing
     that?" The line was an agent's choice, not a requirement, and is removed from both pages. The rule
     stays that the art is never called hand-drawn or human-made.
- After those changes and a check of the whole site: "Yes, publish it". The combined version was merged
  into `main` and pushed on 2026-12-02. It replaces the first build as the published page.
- About HTTPS not working after the site was published: "fix that HTTPS". The custom domain was removed
  and set again in the Pages settings, GitHub issued the certificate, and Enforce HTTPS was switched on
  (see Status).
- "we should do SEO run on the website". Done the same day as a check and small fixes (see Status, "Search
  engines"). No visible wording was changed. On publishing it: "Yes, push".
- "add the site to Google Search Console", done in the owner's own Chrome ("use my browser") and under the
  ProvenXP Google account, which the owner chose. Google was not given access to Cloudflare: the TXT record
  was added by hand. Finished on 2026-12-03.
- "can we do it with bing right now?" (2026-12-03). Asked how, the owner chose to sign in with the ProvenXP
  Google account and prove ownership with a DNS record, not to let Bing import from Google Search Console.
- On pushing the notes about HTTPS (BACKLOG.md and README.md only): "Yes, push". Pushed on 2026-12-02.
- On the published page: "knigh is female on both pictures". Checked on 2026-12-02: the page shows the
  app's two knight portraits unchanged, the woman above and the man below (`starter-knight-woman.webp`,
  `starter-knight-man.webp`, the same bytes as the app's at `7b533c55`). The cause is the man's picture
  itself: he has the woman's build and nearly her face, and is the only one of the seven men without a
  beard, so he reads as a woman. It comes from the app's own character (`knightMan`), so the app's
  "Choose your hero" shows the same. Nothing was changed on the site: the fix belongs in the app (Next,
  item 11). The owner has not yet said whether the site should do anything in the meantime.

Agent (to confirm at the first review):

- The first screen is the isle stage itself: the headline stays in place while the isle grows through the
  seven ranks, then the page moves on.
- Fonts are the exact files the app bundles, unchanged (Quicksand 700, Nunito 600 and 700), with their
  licence files beside them.
- (Removed by the owner on 2026-12-02, see above: the line about AI tools.) The footer says "The game's
  art was made with the help of AI tools." and the site carries no copyright
  line, following the app's art-rights log (do not present the art as human-made; claim no exclusive rights
  in it).
- Only generic badges are shown (ranks, medals, starter packs). The weekly-boss and animal-avatar badges are
  left out.
- `share.jpg` (the picture shown when the link is shared) is composed from the app's sky colours, the
  Legend isle, two clouds, the icon, the name and the store's short description.
- Taste Skill is used for its guidance and its checkers are run by hand; its finish gate is left unarmed,
  because several of its fixed rules contradict the owner's (it bans violet, wants stand-in photographs and
  its own kit files).
- `robots.txt` and `sitemap.xml` were added. The preview server uses port 4321.
- "Who it is for" on the combined version reads "For everyone 13 and over", not "For everyone": the age
  comes from the app's description ("ProvenXP is for people 13 and over"), and the app's store paperwork
  says it is not aimed at children.
- The second copy (Taste Skill fully used) still follows the content rules: facts only from the app, the
  app's claims rules, "Coming soon to Google Play" with no store link, no invented reviews or numbers, and
  only art that ships in the app for anything that shows the game. This is the agent's reading of
  "everything is good": the owner lifted the design limits, not the facts.

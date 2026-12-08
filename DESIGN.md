# Design direction

## Design Read

A personal portfolio for recruiters and hiring managers in Indonesian tech, presenting
Ayu as someone who bridges business and technology - business analysis, quality
assurance, and project management combined (owner-written hero statement; the About
title is "Bridging Business, Technology & Quality"). The QA identity is carried by the
motifs. Light and warm, in contrast to the dark-blue "spec sheet" style common in
engineer portfolios.

- Tone: precise, evidence-first. The QA identity shows up in motifs (checkmarks,
  mono labels, a running test report) rather than in dashboards of fake metrics.
- ENERGY 2: confident hero with a personal QA-specimen portrait and a compact
  regression-run card; calm content below.
- RHYTHM 2: one section system; each section composed for its content.
- MOTION 2: playful interactions (the specimen portrait and the QA run card in
  the hero) plus state transitions.
  No scroll-reveal. `prefers-reduced-motion` shows the finished state.

## Decisions and why

| Decision | Reason |
| --- | --- |
| Warm paper `#faf6f0` + emerald `#0e7c66` | Differentiates from typical navy/blue dev portfolios; green reads "passed", amber reads "in progress/warning" - a QA-native palette. |
| Space Grotesk headings, Poppins body, JetBrains Mono labels | Display font gives structure personality; mono is the QA paper-trail voice (chips, periods, kickers). Poppins replaces Inter (owner preference). |
| Hero right panel = QA specimen portrait (framed photo inside corner brackets) + a compact regression-suite run card | The photo is the personal hook; its QA-frame treatment (corner brackets, ring, scan line, chips) keeps the QA identity, and the 6-row run is the signature QA animation. Owner preference: one run card, in the hero only (the earlier copy in About was removed). |
| Works as filterable cards (All / Products / Projects) | 11 items is too many for a flat list; the split mirrors how recruiters think (products vs client projects). |
| Thin case pages + `data.js` | Every case study shares one renderer (`case.js`), so content edits never touch layout code. |
| Work cards sorted newest first by `period` (in `main.js`, a stable sort) | Owner request: latest year to oldest. The sort key is the latest year stated in the period; works without a period follow the dated ones in their `data.js` order, because periods are only stated where the sources state them. |
| Facts only from Notion export + CV | No invented metrics or periods. Project periods left blank where the sources don't state them. |
| Network favicon (`assets/favicon-16.png`, `favicon-32.png` and their `-dark` copies) | Ring nodes joined by lines on a transparent background, redrawn from the owner's reference image as PNGs only (no tile, no SVG). A PNG cannot restyle itself, so each size exists in two colours and every page links both copies through `media="(prefers-color-scheme: light|dark)"`: the browser loads green lines on a light system and mint lines on a dark one (checked in Chromium). A browser that ignores `media` shows one fixed copy; the light links come last, so a browser that takes the last link shows the green one, which reads on light and dark tabs alike. The 32px copy keeps all six rings of the reference. The 16px copy drops the centre ring and the cross lines, which turn into a blob at that size, and keeps the five outer rings in the same silhouette. The Apple touch icon cannot be transparent, so it keeps a full-bleed light mint tile with the green mark. The 512px copies (`favicon-512.png`, its `-dark` twin and the mint-tile `favicon-512-tile.png`) are rendered from the same geometry by `tools/gen_icons.py` (owner request, for uses that need a large icon such as app icons or profile pictures); the pages do not link them. It replaced the earlier "A" monogram (after the logo favicon on rakeshks2k.github.io) and a "D." monogram that was drafted and set aside. |
| Work card option `fit: "contain"` | Wide screenshots (the Galaxy portal is about 2.14:1) would lose both sides to the 16:9 crop. Contain shows the whole image on a white tile, bottom-aligned so it sits below the kind chip. |
| Case screens slider (`slider: true` on a page with two or more images) | Several screenshots of one product read better as a timed slideshow than as cropped tiles. Opt-in, so pages that already work as a grid of figures keep it. |
| Case prose runs full container width | Owner request: the old 72-character measure left a lot of empty paper to the right of the description at desktop width. |
| Work section description (`.intro`) runs full container width | Owner request: the old 62-character measure wrapped the one-line description and left empty paper to its right at desktop width. |
| OG/Twitter meta + a branded cover (`assets/img/og-cover.png`, 1200×628) on all 12 pages | So shared links (LinkedIn, WhatsApp, Twitter) show a preview card instead of bare text. The cover mirrors the hero identity - paper + emerald, Space Grotesk/Poppins/mono, the pas-foto in the QA arch with check chips, the three stats, and the site URL. A local copy (`linkedin-thumbnail.png`, untracked) is kept in the repo root as the owner's LinkedIn upload file. |
| Services section: numbered rows (`01` to `06`) with output chips, then "From request to release" as four joined cards | Recruiters read scope as a list of things they can hand over, so each service is one row: what I do and what comes out of it (owner request, after the Services section on ivanrayhannn.github.io). The rows first carried a role prefix (`BA-01`, `QA-01`); the owner asked for numbers only, so the role is no longer shown per row and each number comes from the row's order. QA gets three rows because it is the lead identity. The outputs are mint chips: the beige chips elsewhere are tools that lift on hover, and these are not interactive. The reference's separate document chain became these output chips, so each document sits beside the service that produces it. That leaves the chevron row for the four-step process (owner request, after keisyazkafathaya2022.github.io/portofolio; user approval of the BRD/FSD and backlog grooming were added by the owner). The rows sit on the paper between rules, not in cards, to differ from the card-heavy rest of the page. |
| About: the role cards start level with the section title | Owner request. In the two-column layout the cards were level with the kicker above the title, so `.about__side` now has a 37px top margin (the height of the kicker line plus its margin) from 961px up. The stacked layout below that keeps no offset. |
| Certification cards: the certificate as a thumbnail, then the year and the title; the card opens a preview | Owner request, after the Certifications cards on rakeshks2k.github.io/portfolio. The list used to be year-and-title lines with a 🎓 mark; the images let a recruiter see each certificate without opening a file. A thumbnail is the whole certificate (A4 landscape, about 1:1.41; `object-fit: contain` keeps any other shape whole), not a crop, because a cropped certificate reads as a mistake. The images are the owner's files (`assets/img/* certified.jpg`, 0.7 to 2.1 MB): thumbnails load lazily and the preview shows the same file, so nothing downloads twice. A certificate without an image gets a text-only card. The Instagram Marketing certificate was removed by the owner. |
| Links to the home page are written `./` and `./#section` (never `index.html`); the home page declares that folder URL as its canonical one | GitHub Pages serves the home page at `https://ayupramadita.github.io/portfolio/` (owner request: this is the default address), but a link written as `index.html#about` puts `/index.html` in the address bar. The relative form keeps the short address and, unlike `/portfolio/#about`, still works in a local preview and at any base path. |

## Structure

`index.html` - hero (stats, QA specimen portrait + regression run) → about (intro
+ role pillars) → services (what-I-do rows + from-request-to-release cards) → skills accordion
(single-open, with a click hint) + tools/certs → work grid (filter) → experience
(sticky intro/education column + timeline) → learning → contact.

`<id>.html` for each of the 11 works - case study: header, meta grid, context,
test scope, what I did, screens, highlights, tools, next-case navigation.

## Interaction notes

- Hero stats count up when scrolled into view (ease-out, ~1.3s; the "+" suffix is
  preserved). Instant final values for `prefers-reduced-motion` users. Four stats
  (4+ / 11+ / 20+ / 300+ users on Space Apps - re-added by owner request), kept
  inside the text column under the actions (owner preference, reverted from a
  brief full-width band).
- QA run card (hero, 6-row regression-suite) checks rows off one by one; it
  plays once when scrolled into view and replays from its Rerun button. The
  engine supports one card per `.run[data-run]`, so another card can be added
  with the markup and a suite. `prefers-reduced-motion` users get the finished
  state immediately. The card is compact and spans the full panel width; both
  hero columns are top-aligned so photo + card fit above the fold on a
  ~600px-tall viewport.
- Hero specimen: the pas-foto's red background is chroma-keyed and replaced with
  a mint studio backdrop (assets/img/ayu-portrait.webp), so the portrait fills
  its white-matte arch frame edge to edge with no empty space at the sides
  (owner request). The frame sits inside test-chart corner brackets with a
  slowly rotating dashed ring behind it. A scan line sweeps down periodically,
  three QA chips ("✓ UAT passed", "✓ bug caught", "✓ shipped") bob on offset
  phases, the whole group floats, and the frame leans gently toward the cursor
  on hover (pointer-only). All motion is disabled for `prefers-reduced-motion`.
  Kept deliberately small (frame about 230px tall, owner preference: "not too
  big") so the run card below it stays visible on short laptop screens.
- Experience: the left column (heading + education) is sticky (top: 90px) while
  the job timeline scrolls, so context stays visible without repeating it; the
  column returns to normal flow below 961px. Each job shows its three lead
  points (data.js orders them first) with a small "Show All" / "Show Less"
  toggle for the rest (owner request; extra points carry `hidden`, so the page
  stays complete without JS).
- Nav: a floating capsule instead of a full-width bar - owner asked for a new navbar
  model, then for its width to match the page content. It is exactly as wide as the
  content column (`.wrap` minus its 22px padding, so 1056px at most) and is laid out
  as three grid columns: nickname "Dita." left, section links centred, a solid CV
  button right. The capsule is in the site's dark tone (`--dark`, slightly
  translucent with the page blurred through; owner asked for a darker navbar),
  with light text and the mint accent (`#9fe3d2`) for the nickname dot, the
  active link and keyboard focus; the CV button stays solid emerald. Its corners
  use the 12px radius (`--r-md`; owner: the full pill was too rounded) and the
  link highlight, CV button and menu button inside use the 8px radius. The sticky
  header behind it is transparent and click-through; the capsule turns more solid
  once the page scrolls (`.is-scrolled`, set from main.js and case.js). On the
  home page the link of the section in view is marked with `aria-current`
  (scroll-spy). On phones the capsule spans the screen (12px margins), keeps the
  CV button, and the menu opens as a solid dark card as wide as the capsule
  (solid on purpose: a backdrop blur inside the capsule's own blur cannot see
  the page; and no `justify-self` on `.nav__links`, which would shrink that
  absolutely-positioned card to its text). case.js also wires the CV link and
  the mobile menu, which previously only worked on the home page. On phones the
  menu button is icon-only (owner request: no "Menu" text): a 40px square whose
  three lines close into an X while the menu is open (CSS on `aria-expanded`);
  its accessible name switches between "Open menu" and "Close menu".
- Case page footer nav ("Next case study" / "All work"): keeps the 22px side
  padding of `.wrap` (it uses `padding-block`; the `padding` shorthand had reset
  the side padding and pinned the links to the screen edges on phones). The
  "All work" fill only applies on hover-capable devices (`@media (hover: hover)`),
  so it no longer sticks after a tap on a touch screen; its label stays white on
  the green fill (the selector has to outweigh `.case-nav a:hover`, which turned
  it deep green and left it unreadable), and the pressed state is a light mint
  fill that replaces the system's tap highlight.
- Section separators: the tinted sections (Skills, Experience) have no border
  line. They fade from the paper background to white and back inside their own
  padding (`--section-pad`: 72px, 54px on phones), so content always sits on solid
  white and the boundary reads as a soft band (owner: "smooth like the reference",
  keisyazkafathaya2022.github.io/portofolio, which fades its tinted sections the
  same way).
- Anchor URLs (`…/#about`, `…/#services`, `…/#skills`, `…/#work`, `…/#experience`, `…/#contact`)
  work for sharing: on load, main.js re-scrolls to the hash after rendering (the
  browser's own jump happens before JS fills the sections), again when web fonts
  arrive, and once more after the skills accordion's initial expansion settles -
  all instant, so the link always opens at the section, just under the sticky nav
  (`scroll-padding-top`). Below the fold the last section simply clamps at page
  bottom.
- Tool chips (home + case pages) lift 2px on hover, turning white with an emerald
  ring - same hover family as the cards, without the old alternating tilt (owner
  disliked it); pointer devices only. On case pages the tool list reuses this chip
  style too (`.case-tools` is excluded from the generic checklist styling), so
  tools read as compact chips with no check marks.
- Skills: one group open at a time (clicking a header auto-collapses the previous
  one), owner preference. Chevron + item count signal expandability; the first
  group starts open. Keyboard and screen-reader accessible (button + aria-expanded
  + labelled region).
- All card components (accordion, pillars, learning) lift on hover with an emerald
  ring, after the expertise-card treatment on rakeshks2k.github.io. Hover styles
  are gated behind `@media (hover: hover)` so touch devices get no sticky states.
- Work grid: 3 cards per row on desktop (2 at tablet, 1 on mobile), 16:9 media.
  Client projects without screenshots show the client's official logo centered on
  a white tile (`logo` field in data.js, files under assets/img/logos/). Logos are
  trademarks of the respective companies, sourced from their official sites. A wide
  screenshot can opt out of the crop with `fit: "contain"`.
- Case screens slider (Galaxy): cross-fades between the page's images and advances
  every 5 seconds while in view; the active dot fills over the interval, so the
  timing of the next change is visible. It pauses on hover, while a control has
  focus, in a hidden tab, off-screen, and from its pause/play button (WCAG 2.2.2);
  a manual change restarts the interval. With `prefers-reduced-motion` there is no
  auto-advance, changes are instant, and the button is hidden.
- Services: the heading column is sticky (top 90px, the offset of the Experience
  side column) while the six rows scroll, and returns to normal flow below 961px.
  "From request to release" is four joined cards with a chevron between
  neighbours. Four across, every title gets the height of two lines, so the
  lists start level when one title wraps. Between 960px and 601px it is 2 x 2:
  every card gets its own border and the chevrons are hidden, because the
  reading order turns a corner. Below that it is one card per row. The nav has a sixth link, "Services" (`#services`
  on the home page, `./#services` on the case pages and in the
  `tools/gen_cases.py` template); the scroll-spy picks it up with the others.
- Certifications: the whole card is one button. Hover and keyboard focus darken
  the thumbnail and show an eye; screens without hover keep a small eye in the
  thumbnail's corner as the tap hint. The preview is a native `<dialog>`: it
  closes with Esc, the close button or a click on the backdrop, and focus
  returns to the card. The page behind it stops scrolling while it is open
  (`html:has(.lightbox[open])`; browsers without `:has()` only lose that). The
  dialog fades in; with `prefers-reduced-motion` it appears at once.
- Contact: icon cards (email / phone / WhatsApp / LinkedIn) with inline Bootstrap
  Icons SVGs, Rakesh-style icon-box layout on the dark contact section. WhatsApp
  points to wa.me with the same number as the phone field.

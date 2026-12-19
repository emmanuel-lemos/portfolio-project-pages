# Design system — DedSec edition

**Underground zine × retro OS × engineering portfolio.** The case study reads like a hacker
collective's printed publication: poster capitals, torn paper, halftone and pixel artwork, and
interface chrome drawn for this project. Underneath it stays a disciplined technical document:
black and white carry the page, and violet appears only where it means something.

## 1. Reference audit (refs_sim, 9 images)

| Principle | Seen in | How it is used here (original artwork) |
| --- | --- | --- |
| Torn paper exposing a patterned layer | collage wallpapers, "OMG it's DedSec" pieces | the Problem sheet: the black-cat artwork, hand-torn top and bottom |
| Flat halftone screens inside bold outlines | the comic hand, the scream panels | **one** flat 45° screen (§4), used only inside bounded shapes |
| Big flat pixels, 1-pixel outlines | the pixel mask, WD2 UI | one pixel icon system (§5), the `</>` mark and the pointer |
| Retro OS dialogs with bevelled chrome | "DedSec takeover" cascade, "Confirmation_" | `Window`: grey title bar, pixel controls |
| White sticker outlines around cut-outs | skull and cat stickers | white fibre on every tear; dilated white border round the pointer |
| Huge cropped display type | DEDSEC wordmarks | condensed poster capitals; condensed poster capitals (the cropped pixel wordmark was retired in round 4) |

Round 3 added eight references. They contribute narrow parallel rips slashing across
compositions (often printed with a small repeated motif), ghosted pixel-type wallpaper on dark
panels, and cascading dialog stacks.

Zoomed measurements behind round 2: the reference halftone is a **uniform** 45° screen (about 7px
pitch at 1920, dots about 55% of the pitch). It is never a size ramp or a scattered dot field.
Pixel art uses 1-pixel strokes at a single scale. No skulls, characters, logos or DedSec
lettering are reproduced.

## 2. Colour tokens (`src/styles/global.css`)

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#000` | page |
| `--paper` | `#fff` | type, rules, print offsets |
| `--violet` | `#9203DD` | the only brand hue |
| `--charcoal` | `#1c1c1c` | cropped ghost type |
| `--gray-700 / 500 / 300` | `#4d4d4d / #8c8c8c / #c2c2c2` | dividers, muted labels |
| `--chrome / -hi / -lo` | `#d4d4d4 / #fff / #7a7a7a` | window chrome bevels |
| `--accent-bg` | violet (default), `#000` on the violet sheet | headline accent slab |
| `--ending-haze` | violet at 5% | the ending's haze: Results drifts into it, Contact holds it |

Contrast: white on violet 6.4:1 (so violet surfaces carry white type); violet on black 3.3:1
(display sizes and non-text only). Violet marks meaning: accent slabs, primary CTA, the selected
pipeline node, the first ("data enters") solution stage, status lights, rail packets, list
bullets, the Problem sheet, the Results checkboxes and status lights, and the artwork. No violet
gradients or washes (the Contact backdrop, an approved artwork, is the exception; no generic glows).
Screenshots keep their own colours. The footer is plain black (`--ink`; the near-violet
`--footer-bg` was retired with the skyline backdrop; the `--code-floor` wallpaper strength was retired with
the wallpaper). `--suit-red` (#d4002a) is the one non-brand colour outside the
screenshots: hearts and diamonds on the Spider Solitaire cards.

**Brand icon (Cat 05, approved 2026-12-18).** The official Project Pages mark: a symmetrical
black cat face, golden eyes with vertical pupils, lavender inner ears, on the brand violet
(`#9203DD`, `#0D0A12`, `#FFCE17`, `#DC76FF`). The masters live outside the app, in
`NEW_PROJECT_PAGES/Project-Pages-Cat-05` (read-only source; never redrawn or regenerated). Used
here, as they are:
- **Favicon**: the rounded icon's own small drawings, `public/favicon-16.png`, `-32.png`, `-48.png`
  (one `<link rel="icon">` each, so a tab picks the art made for its size; the 16px one is
  simplified, not shrunk), `public/apple-touch-icon.png` (the 180px opaque one) and
  `public/favicon.ico` (16–64px, the root fallback, not linked). Declared once, in `CaseLayout.astro`,
  so every case in both languages carries it. No web manifest (the site is not an app).
- **Footer signature**: the violet-outline cat (the version drawn for dark grounds),
  `src/assets/brand/project-pages-cat-outline-28x30.png`: the master `project-pages-cat-outline.png`
  (30 × 32 cells of 32px) sampled one pixel per cell and trimmed of its empty border; scaling it
  back up gives the master pixel for pixel. Shown 1:1, `image-rendering: pixelated`.

The header has no brand mark (back link, sections, language, Contact) and gets none. The mark is
the brand, not a character: the Contact room, the portrait, the Problem poster and Spider keep
their own cats.

**Section surfaces:** `Section tone="ink"` (default) or `tone="violet"`, the brand sheet: white
type, black accent slabs. Only Problem is a violet sheet (the black-cat artwork, whose ground is the brand violet).

## 3. Typography

| Role | Face | Use |
| --- | --- | --- |
| Display | **Big Shoulders Display** 800/900 (opsz 72, self-hosted) | headlines and values, uppercase poster capitals |
| Text | **Archivo** 400–700 | paragraphs, captions, fact values (never uppercase) |
| Machine | **Space Mono** 400/700 | buttons, window titles, labels, logs; every header label (back link, nav items, dropdown, language, contact, mobile menu) at 700 / 0.875rem |
| Pixel | own 5×7 font + grids (`src/art/`) | decorative drawings; the Contact dialogue's question, choice labels and window title (real text visually hidden beside each) |

**Headline fitting** (`Headline.astro`): each headline is its own container and is sized by its
longest line, `clamp(--headline-min, 100cqi / fit, --headline-max)`, so lines never re-wrap on
desktop. Accent runs are inline slabs (`box-decoration-break: clone`). Plain lines stack above
slab lines.

## 4. Halftone — one screen

```
--screen-pitch: 6px;  --screen-dot: 1.5px;          /* flat, 45°, ~39% coverage */
background: var(--screen-ink)  |  var(--screen-violet)
```

The SVG version (`halftone-screen.svg`) uses the same
6px pitch and 1.5px dots. Rules:

- It always fills a **bounded shape**. It is never a page background, never a gradient of dot
  sizes, and never scattered.
- At most one use per section, and never behind running text.

| Where | Shape |
| --- | --- |
| Problem | the offset shadow of each white panel (black dots on violet) |
| Results | the misregistered second print of each readout figure (violet dots) |
| Section titles | the band under each headline tape (see Tape break) |
| Architecture | the plate behind the pipeline console, stepped past its violet print, notched top-left, 60% |
Removed in round 2: the Hero's halftone corner, the Problem sheet's dot corner, the Contact
size-ramp bloom, the dot grid behind the pipeline rail, and the unused grain texture. Removed in
Contact V3: the plate behind the Contact dialog (the pixel-art room carries that section).

## 5. Pixel icon system (`src/art/icons.ts`, `PixelIcon.astro`)

- **One component, one unit.** `PixelIcon` renders any grid, sized `cols × --px` by `rows × --px`.
  `--px` is 2px by default and 3px or 4px where an icon is promoted (Problem panels). Pixels are therefore whole multiples of 2px everywhere, always crisp.
- **ICONS** are 12×12 concept glyphs with 1-pixel strokes: platforms, targets, messages, extract,
  process, metrics, display, erp, pipeline (sync loop), sheet, dashboard, integration,
  processing, automation.
- **GLYPHS** are the interface glyphs: 8×8 arrows, chevrons, close, menu, expand, doc, folder,
  picture (image file) and code;
  5×5 window controls, plus and next; the 5×7 `choice` triangle (the Contact dialogue's RPG
  cursor); the 8×8 footer link marks `linkedin` and `home` (the signature's mark is the Cat 05 brand file, not a glyph). They replaced every outline icon, including the GitHub
  mark (now the pixel `</>`), the stroke chevron, the hamburger and the close X.
- **CODE_MARK** is the display-size `</>` with 2-pixel strokes (the earlier Contact dialog's icon;
  unused since Contact V3, kept in the library).
- **Stack logos** (`src/art/logos.ts`, `PixelLogo.astro`): the case's technologies and channels
  (Bling, Python, Playwright, Chromium, WhatsApp, Instagram, TikTok, Google Sheets, Looker Studio,
  Gmail) redrawn as 16×16 multi-colour pixel art at the same `--px`, never the vendors' vector
  files. Each colour is a layer with a `mono` grey (the neutral state, keeping the logo's own
  light/dark structure) and a `brand` colour; hovering the host (`.logo-host`) swaps them in three
  palette steps. Looker Studio is a stylized chart, not the vendor's mark; brand colours are
  approximations (Instagram's gradient becomes five diagonal steps).
- Exported as standalone SVGs to `src/assets/art/icons/` by `pnpm art`.

## 6. Other graphic motifs (generated, `src/art/` → `src/assets/art/`)

- **RipBand** (`components/art/RipBand.astro`): the reusable torn violet band. The torn outline is
  a CSS mask (`rip-h`, `rip-v`, `rip-slash`) that stretches to the box; the fill is a CSS
  background in pixels (solid, `flow-right`/`flow-down` black chevrons at 3px per pixel, the
  pointer print, or the halftone screen), so patterns stay square. A white fibre layer
  sits behind. Currently unused on the page (kept for reuse): the hero band and the Implementation
  card band were both retired.
- **Tape break** (`tape-break.svg` + `tape-break-left.svg`, 5×10 cells): the two ends of a violet
  slab breaking into square blocks (the hero tape end's language, finer: about 9px per block at
  headline size); the left end is the right one mirrored with its rows rotated by three, so the
  ends never read as a reflection. The **section-title tape** (`Headline` with `tape`): used on the
  accent run of the Solution, Screenshots, Architecture, Implementation and Results headlines
  (Contact's question is dialogue text since Contact V3: its accent run is a plain slab). Three background layers (left break, right break, solid violet between) on an
  inline-block run, plus a violet halftone print (`--screen-violet`) under the solid part as
  `::before`; the fit estimate counts the pixel ends (+1.3em). A tape never wraps
  (`white-space: nowrap`), on any screen: a wrapped tape lost an end per piece and read as broken.
  On phones tape headlines may shrink to 1.375rem instead, and the fit (which counts the tape's
  line) always finds a size at which it fits; measured with no wrap and no overflow at 320–1440px,
  PT and EN. The same break also exists in ink (`tape-break-ink.svg`, `tape-break-left-ink.svg`)
  for the Problem tapes. Replaced the stretched `rip-h-highlight.svg` tear (retired: it distorted
  with the line's aspect ratio).
- **No section tags or chips** (round 29): the mono section labels over the headlines (a violet
  pixel + the nav label) and the technology tag chips in the pipeline panel were removed; the
  page relies on the headlines themselves. Don't reintroduce label clusters or badge rows.
- **Title system**: headline with tape (or a title bar) → lead. Left-aligned leads carry a 3px
  violet rule on their left (Solution, Architecture, Results, and the Problem lead's black
  panel; Contact's line is part of its dialogue box); the centred Implementation lead does not; the Screenshots section has no section lead
  (each capture window carries its own description). The one deliberate exception is the
  Screenshots title, a terminal prompt in the pixel font (see Screenshots).
- **Plain slab** (no tape): the Summary only: one violet band on the accent line, padding
  `0.06em 0.14em` at line-height 1, `inline-block`, 0.1em under the first line, hanging left by
  its padding so both lines' capitals share one edge.
- **Problem's black tapes** (round 29): every headline line is a tape built exactly like the
  violet ones, in black: the same padding (`0.08em 0.58em 0.04em`), the ink breaks at both ends,
  the solid black between them, 0.12em between lines, never wrapping (`Headline tapedLines`: the
  fit counts the ends on every line). The last line carries the violet halftone print, as the
  violet tapes do (ink vanished into the cat's fur). The lead is one black panel with the violet
  lead rule.
- **Pixel bits** (connectors): 4px square bits every 8px, the one way the page draws a
  connection: the Solution pipe (vertical, violet over a grey track of the same bits), the
  Implementation bus (horizontal, behind the row of windows). Never a solid rule or a dashed
  border for these. (The earlier Contact dialog's divider was retired with it in Contact V3.)
- **Pointer print** (`pattern-pointer.svg`, 22×24 tile): black pixel pointers on violet (library
  asset; not on the page now).
- **Code wallpaper** (`pattern-code-ghost.svg`, library asset; not on the page now): the small
  pixel `</>` tiled in violet. It was the ending's ambient texture (Results' lower half, Contact,
  the footer) until the third Contact refinement, when the user found it busy: the ending is now
  one clean dark field over the approved skyline (see Contact backdrop). Never dots, bits or
  repeated motifs there.

- **Sheet tear** (`sheetTear` → `sheet-tear-{top,bottom}[-fibre].svg`, 2400×48 tiles): the Problem
  sheet's edges. Three scales (long swells, uneven notches, occasional bites and tongues), a white
  fibre that is a hairline most of the way and widens where the paper peeled. Used as CSS masks at
  natural size (cropped, never stretched; 36px deep on phones), so it never reads as a zigzag.
- **Problem artwork** (`src/assets/banners/black-cat-4k.jpg`, a copy of the 3840×2160 `/banners/2.jpg`):
  a `<Picture>` with AVIF (4:4:4 colour, q70) and a WebP fallback at 1920/2880/3840w, never enlarged;
  1× screens get 1920 or 2880, dense screens the full 3840. The eyes' centre is at 76.02% × 48.56%
  of the image, and the image is translated by those fractions so the eyes land exactly on
  `--eye-x`/`--eye-y`. Desktop: sized to cover the sheet with the eyes on the right, level with the
  intro. Below 1024px: 1080px tall (half the master), the head crop heading the sheet, fading into
  the flat violet. If the artwork is ever replaced, re-measure the eyes and update both the
  translate and the cover divisors.
- **Torn edge / strip** (`tornEdge`, `tornStrip`; `TornEdge` is currently unused): a jittered fibre line with occasional deep
  bites, plus a white fibre core.
- **Bit field** (`dither` with `gap`): ordered 8×8 Bayer dither drawn as separate 6px square bits.
  Not on the page (kept for reuse): it read as a grey floating element at the Architecture
  console's top-right corner and was replaced by the halftone plate (round 26).
- **Pixel dissolve** (unused since the stack band went black; kept for reuse) (`pixelDissolve` → `pixel-dissolve-top.svg` / `-bottom.svg`): the two edges of
  the Hero's stack band fading into the black above and below it. One cell size, two parts on the
  same grid: a stepped skyline (the solid edge follows a slow wave in terraces of at least 10
  cells, one row per step, up to 3 rows) and blue-noise dust past it (void-and-cluster thresholds,
  so lit cells stay evenly apart: no clumps, rows or stripes). Dust starts at 40% against the
  skyline, eases off over 9 rows and stops below 4%, so no lone cell strays from the band. Tiles of
  240 × 12 cells, periodic, repeated along the band at a whole pixel size per cell (6px, 8px from
  640px); different seeds per side, so the edges never mirror. No second, finer grain.
- **Tape end** (`tape-end.svg`): a 4×6 bitmap, the hero headline's violet tape breaking into blocks
  where it stops. Stretched to the tape's height.
- **Pointer** (`CURSOR`): an 11×17 arrow with an ink outline, a halftone body and a white sticker
  border.

## 7. Components

- **Window**: retro OS frame with pixel controls. Used for the Summary facts, the gallery frames,
  the hero image viewer and log, the pipeline console, the Implementation popups, the
  Results terminal and the Contact dialog. An empty `title` leaves a bare title bar (controls only). `decorativeTitle` hides the
  title text from screen readers. The controls are decorative unless the caller fills the
  `controls` slot with real buttons (the gallery windows' maximize and close).
- **Buttons**: square slabs with a hard 4px offset, a pixel glyph and a press-into-shadow state.
  The Hero CTA is the one variant: face and white print cut with pixel corners (two 4px steps),
  the arrow in its own black key; hover/focus swap face and print as everywhere else.
- **Stack band** (Hero foot): the seam between the hero and the Summary. A full-bleed rail
  (`--stack-band` tall: 76px, 84px from 1024px) on `--surface-raised` (black lifted towards violet,
  solid, no gradient), closed by a 1px violet rule on top and a 1px `--line` below. It lists the
  stack in flow order (ERP → Python → browser automation → channels → Sheets → Looker → alerts):
  each logo (grey mono layers) on a violet key with the CTA's pixel corners, the name in Space Mono
  700, white. Items are 40–72px apart and the seam between loop copies is the same gap; the list
  fades out at both screen edges (mask). It loops right to left at about 50px/s (one visible list
  plus two `aria-hidden` copies); hovering pauses it, turns the item's key black and lights the
  logo's brand colours. Reduced motion: no loop, one list, scrolls sideways by hand.
  Spacing: `--seam-gap` (40–56px, also capped at 6svh) above the band and as the Summary's top
  padding. Snap 1: on desktops ≥720px tall the hero fills the first screen with the band on its
  bottom edge (the copy column shrinks by height: title cap 15svh, tighter gaps), exact from about
  860px of height. Snap 2: the Summary's `scroll-margin-top` counts the header, 24px and the band, so
  "Ver projeto" (#resumo) lands with the band in view above the Summary.
- **Screenshots**: a small desktop of our own. The title is a terminal prompt in the pixel font
  (`> CAPTURAS DE TELA` + a blinking block cursor; EN `> SCREEN CAPTURES`), violet only, centred,
  with a darker violet (#3c015b) one-pixel second print; pixel unit 3/4/5/6px by width (5px on
  screens ≤820px tall); the real `h2` text is visually hidden beside it. Below it, the machine:
  one violet frame almost full width (gutter `clamp(8px, 1.6vw, 28px)`, 6px rim, stepped
  corners) standing on a violet halftone print (6–12px, offset down and right, stepped like the
  frame: the same print as the page's other raised windows), around a black screen, which holds:
  - **Desktop icons** (left column, 110px; a row on phones): two folders (`folder` glyph),
    Capturas de Tela / Screenshots and Jogos / Games, each a 48px violet key with a white print.
    A folder opens a folder window (same chrome and controls as every window; 460px beside the
    icons, Games a step down and right; on phones full width below the icon row) whose files are
    the same keys with mono file names (`picture` for captures; `spider.exe` with the `spider`
    glyph, 11×12, drawn from the user's spider reference: front legs raised, back legs down, a
    teardrop body). File names break only after a hyphen or before the extension.
  - **Windows**: one per capture, complete in itself (file name in the title bar; the image, which
    opens the full-screen viewer; context, title, description). Real controls: minimize,
    maximize/restore (glyph `restore` while maximized; double-click the title bar too), close.
    Inactive windows are dark (charcoal bar, grey frame); the active one is the site's active
    window (violet frame and bar, white print) and sits on top. ≥1200: one row, the lead
    `clamp(38%, --lead-fit, 52%)` wide (`--lead-fit` = the height left for its image at 16:9),
    the other two stepped down by `--stagger` and twice that, like windows left open; 640–1199
    lead across, two below; phones stacked. Two captures: an even pair, each as wide as half the
    row but never wider than the lead may be, centred, the second stepped down. Any image shape
    shows whole: the picture area is 16:9 and the image is contained (letterboxed on black), the
    viewer shows it at its own proportions. Four or more captures: a cascade, every window one
    title bar (34px) below the last and stepped right by up to 112px across the desktop, the
    newest in front; width 380px to 52% on desktops (as large as still fits the screen), about
    72% on tablets, nearly full on phones. Minimized/closed windows keep their slot (no shift).
    Maximized: over the whole desktop, image as tall as it fits, caption beside it (≥768); on
    narrow screens maximize opens the viewer instead.
  - **Taskbar**: raised violet-black bar under a 2px violet rule: the start button (violet,
    `</>` glyph, white print; pressed = white), one button per open window (violet when active,
    dashed while minimized; icon-only on phones), and the tray (a violet 9×9 pixel clock + the
    visitor's local time). Start menu: a violet side strip with the case's slug, then the two
    folders, each opening a submenu of its files beside the menu (in place, indented, on phones):
    hover (with a pause before closing or switching), click/tap, or keys (arrows, Right/Left,
    Enter, Escape one level at a time). It closes on Escape, on outside click and on leaving it.
    Phones: the taskbar's buttons scroll sideways when there are many.
  - **Motion** (WAAPI, eased, never stepped): open = the old-OS zoom outline (white over violet)
    travels from the icon (or start button) to the window in 260ms, then the window draws in from
    its title bar down (220ms); minimize = the window shrinks into its taskbar button (240ms,
    ease-in); restore = it grows back out of it (260ms, ease-out); close = a 140ms fade, then the
    outline folds back into its icon (200ms); maximize/restore = the outline travels between the
    two frames (200ms). A window the visitor opens scrolls into view if it is off screen. First
    arrival: the captures open one after another out of the Screenshots folder (200ms, then 280ms
    apart for three, closer for more: about 1.4s in all) and the lead (row) or the newest
    (cascade) ends active; a window the visitor opened or picked meanwhile stays in front. The
    markup ships them open, so no JS, reduced motion or an already-visible desktop = no run.
  - **Spider Solitaire** (`src/scripts/spider.ts`, loaded with a dynamic import the first time its
    window opens; ~15KB): 104 cards in one, two or four real suits (spades; + hearts; + clubs and
    diamonds), switched by the `Naipes n` / `Suits n` button, which deals a new game; one suit by
    default. 6·6·6·6·5·5·5·5·5·5 dealt with the last card face up, five deals of ten (only with
    every column filled). Any card goes onto the next rank up, but only a one-suit descending run
    moves as a group, and only a one-suit K→A run leaves the table, into an 8-slot counter; score
    500 / −1 per move / +100 per run, undo, new game, a win panel. Every
    card is one persistent element moved by `transform` (300ms ease-out transition), so deals,
    moves, undo and runs leaving all glide; face-down cards flip with a 180ms scaleX. Drag a card
    or a run (pointer events, touch included), or click / Enter to auto-move it to the best place.
    Auto-move prefers a card of the same suit. Columns close up evenly when long. Cards: white
    faces, mono rank + the small suit, a big suit pip: pixel suits (9×9 `suit-spade/heart/club/
    diamond`), spades and clubs black, hearts and diamonds `--suit-red`; backs: violet halftone on
    #1a0028 inside a black edge and violet rim, the big spider (`spider-lg`, 17×17, the reference
    drawn larger) in a black window. The win panel carries the same spider in violet. Its window: 960px wide beside the icons (full width on phones), capped to the
    screen's height. The game's words live in `chrome.ts` (`gallery.spider`).
  ≥1200 the section fits the screen below the header: 1920×1080 869/984px, 1440×900 731/804,
  1366×768 669/672. The viewer is unchanged: the capture maximized over the page, violet title bar
  (file name, "n de 3", close key), black body, violet prev/next keys, white print.
- **Results**: one compact `terminal` window beside a left-aligned headline and lead, read in a
  single view (≈620px tall at 1440; vertical padding `--section-pad-fit` ≥1200, so it also fits
  1366×768). Title: tape headline, ruled lead. Title bar: just `terminal`, like every other
  window's (the pixel clock there was removed in round 31: the cursor and the lights already show
  a run). Inside: the command `./resultados --resumo` (EN
  `./results --summary`) on the raised surface (violet `$`,
  a violet block cursor after the command, blinking while a run plays), four status lights (the
  four steps the pipeline really runs each cycle: sales synced, messages counted, sheet updated,
  run logged), then two panes:
  `# resultados` (`results.checks`: a 14px pixel checkbox with the 5×5 `check` glyph, a status
  line, the one detail behind it: outcomes, not specifications) and the readout
  (`results.figures`: 1 / 3 / 3, one dashboard, three sales channels, three message inboxes, in the display
  face over the halftone print, a mono label each; the readout pane is the raised surface). While a
  run plays, unverified results stay dim (pending 35%; loading: detail dim) and the figures wait
  in grey without their print, landing in white with the violet dots when the run ends. A grey
  status bar closes it: four pixel progress cells and a counter (`0/4` … `4/4 ok`), and the
  refresh action. Lights and checkboxes have three states (pending: an
  empty grey square; loading: grey, blinking in steps; done: violet with a one-frame white
  activation). A small state machine runs the check once on scroll and again on each refresh click
  (≈2.4s: lights, then results, then the counter reaches `ok` and the button is re-enabled); timers
  are cleared on every restart and the button is disabled while a run plays. The replay is purely
  visual and fetches nothing (screen readers are told so); completion of a requested run is
  announced once through a status region. The markup ships finished, so without JS everything is
  checked and the button stays hidden. The panel's own words live in `chrome.ts`. Layout: headline | panel
  from 1200px; headline across, lead | panel from 900px; stacked below, where phones put the
  figures first as a strip of three.
- **Implementation**: a static showcase. Centred tape headline and lead (one line ≥1200),
  then four popup Windows (bare grey title bars, a second frame stacked behind each, drawn as a
  2px violet outline; it used to be grey): 4 in a row
  ≥1200, 2×2 ≥640, stacked below. `timelineLabel` is only the list's accessible name (the visible
  dashed-rule label was removed). Each window: a violet icon key with a white rim and small white
  print (56px; 48px under 960px of height, 40px under 820px), the title, the explanation, and the
  numbered step log on a violet rule pinned to the bottom so the logs line up. No motion: the
  completion run moved to the Solution. ≥1200 it fits one view below the header (padding
  `--section-pad-fit`, a tighter inner rhythm on screens under 960px and 820px tall): measured
  1920×1080 903/984, 1440×900 777/804, 1366×768 669/672. Background accent (≥1200): one bus of
  violet pixel bits (70%) through the middle of the row, edge to edge, faded out over the outer
  14% each side; it shows only in the gaps, so the four fronts read as one line.
- **Solution process**: four stages on the right of the story, each a 56px violet chip (pixel
  icon, white rim, white 4px print), the title's first line centred on the chip, the text below;
  a pipe of violet pixel bits (4px every 8px) runs from under one chip's print to the next chip's
  top edge, over a grey track of the same bits. No numbers and no checkmarks: it is a pipe data
  moves through, not a checklist. The run (the page's one "pipeline activating" moment): the first
  time the list scrolls into view each chip lights in turn, top to bottom, 480ms apart: it fills
  violet (280ms ease-out) and settles from 92% into full size with its white print (360ms,
  ease-out), the text comes up from 40% (360ms), then its pipe's bits light down (340ms ease-in-out,
  after 120ms), landing as the next chip lights; idle = grey outlined black chip at 92%, text at
  40%, pipe empty. Plays once; everything stays lit. Only colour, shadow, opacity, transform and
  clip-path change, so nothing shifts. Markup ships lit; no JS, reduced
  motion or already-on-screen = no run.
- **Pipeline panel**: the name and its role are always stacked, name first, then the text and
  the points. The technology tag chips were removed (round 29; `pipeline.items[].tags` stays in
  the content, unrendered). It carries all the architecture detail; the four supporting cards
  were retired as duplicates.
- **Contact scene** (Contact V3, the closing RPG scene; art: Contact Art v2, `src/assets/contact/`,
  the art pack's four runtime PNGs copied byte for byte): one centred application window,
  `contato.exe` / `contact.exe` (i18n `contactApp`), the page's last active window (violet frame
  and title bar, a 4px black ring, a 10px violet print). Its body is the **room** (the black cat at
  the computer at night, 320 × 180) and, laid over the room's lower edge, the **dialogue box**: one
  pixel panel, a 2px violet frame with 3px stepped corners on `--surface-raised`, drawn as layers
  (`::before`/`::after` clip-paths) so nothing inside is clipped. It overlaps the room by
  `--overlap` (12 / 32 / 48px at 1× / 2× / 3×: the floor and the chair's base, never the cat, the
  monitor or the desk), like a game's message window over the scene; the window's black shows
  below it. In it: the portrait card, the question, the line and the two choices. Nothing else: no
  frame behind, no halftone plate, no pointer sticker, no caption.
  - **Portrait card**: the cat at a whole scale (1×, 2× in the 3× window, so its pixels sit near
    the room's), framed violet with a black ring and a 6px black print, lifted out of the box's
    top edge into the room (20 / 16 / 40px: the desk front and the floor, never the cat, the
    monitor or the mug): the character leaning into the dialogue.
  - **Type** (pixel UI pass): every short text of the window is set in the project's own 5×7
    pixel font (the Screenshots title's), so the dialogue speaks the art's language: the question,
    both choice labels and the window title. Each drawing is `aria-hidden`, with the real text
    visually hidden beside it (headings, link names and translation keep working). The font
    draws PT/EN accents in three rows above the cap and the cedilla below it (`pixelText`'s
    `ascent`/`descent`), so both languages set the same height; `validateCase` fails the build
    if a contact headline or label uses a character it does not draw. Pixel unit `--u`: 2px in
    the 1× window, 3px from the 2× window; labels and title always 2px; always whole pixels.
    Only the supporting line stays in Space Mono (a caps-only 5×7 font over two sentences reads
    poorly): the same mono voice as every label on the page.
  - **Question**: the section's `h2`, the main line of dialogue, in the pixel font: white with a
    one-pixel second print in deep violet (#3c015b, the Screenshots title's). Each word is one
    drawing, so the line wraps between words (the spaces are zero-width wrap points; the word gap
    is one glyph, 6 units). The accent run is the highlighted reply: a violet slab 3 units beyond
    the glyphs, black second print; each word carries its piece of the slab and the pieces meet
    across the gaps; only the run's ends step in (background layers, never a clip). A wrapped
    run's inner piece starts square. **Line**: mono 0.9375rem,
    `--text-body`, up to 68ch, after a short violet pixel rule (three 4px bits). In the 3×
    window the text column takes everything right of the portrait (about 680px), with no
    separate choice box beside it.
  - **Scale**: the room is drawn at a whole multiple of its frame so every art pixel is the same
    size: the largest of 1×, 2×, 3× that fits the width, lowered to fit the height below the
    header on short screens but never under 2× where the width allows it (`round(down, …)`;
    without `round()` support it follows the width). The height counts the footer too (`--chrome-h` = 248px + `--footer-height`), so 3× is
    used only where the 3× window and the footer share the screen. Measured: 960 at 1920×1080,
    640 at 768–1440 (1440×900 included, so its footer shares the view), 320 at 375, the width
    itself (284) at 320.
  - **Sprites**: each sheet is four unpadded frames in one row, inside a frame-sized window; the
    loop slides the image left by its own width in `steps(4)` over 1.25 s, so every step is
    exactly one frame (no tween, no bleed, no drift). Room and portrait share the loop; CSS only.
    With reduced motion each `<picture>` loads its still (frame 1) instead (`<source media>`), so
    only one file is fetched. Room and portrait are `image-rendering: pixelated`.
  - **Monitor**: the project's own image, smooth (not redrawn in pixels), set into the screen's
    rectangle in room coordinates (x 46, y 65, 107 × 52, as percentages of the frame) so it
    scales with the room and the bezel stays untouched. Astro `<Image>` with the hero's widths
    (480, 768), so the browser reuses the file the hero already loaded. A soft dark rim inside the
    glass and a faint top sheen seat it in the room. The hero image by default; `contact.monitor`
    picks another or `false` (blank screen). An image within 25% of the screen's shape fills it
    (`object-fit: cover`, from the top); any other is shown whole (`contain`) on the screen's dark.
  - **Choices**: real links (the portfolio's contact page and home) in the page's call-to-action
    language (the hero's), each one piece: the pixel-font label with its glyph inline after it
    (12px gap), no box inside the button. The primary is the hero CTA: violet face with 3px pixel
    corners on a 4px white print, white label and arrow. The secondary is its quieter sibling:
    the box's dark face in a 2px light violet frame (`--violet-hi`, violet 65% on white), on a
    4px deep violet print (#3c015b), white label, light violet house glyph. Hover, focus and
    press select either the same way (a white face on a violet print, black label, violet glyph),
    and pressing sinks the button onto its print.
    The RPG `choice` cursor stands outside the left edge of the selected one (nudging 2px,
    stepped): the primary until the visitor points at or tabs to a choice, then the pointer's,
    then the focused (`:has()`); focus also gets a 2px white outline 6px out. Arrow keys move
    between the two only while one has focus (no trap, Tab and Enter native). 52px tall.
  - **Layout**: 3× window (≥ 900px): portrait (2×) | question, line, choices, stacked beside it.
    2× window (≥ 560px): portrait | question, then the line and the choices (side by side) at the
    box's full width. Phones: the same, with the choices stacked.
  - **Opening**: the first time the dialogue scrolls in (when the page starts above it), the
    portrait, then the text, then the choices fade up in three steps (~0.5s), never blocking a
    click; none with reduced motion, without JS, or when it is already on screen at load.
  - **Reuse**: the scene is shared (`content/contact-scene.ts`, `catRoom`); a case may bring its
    own through `CaseStudy.contactScene` (sheets checked against their stills by `validateCase`).
    The Python print in the room is part of the art, not a claim about a project's stack.
- **The final screen** (Contact + footer): one composition, two components. The Contact link
  (header button; on phones the menu's) lands `#contato` under the header through the existing
  handler (Lenis, or the native jump with reduced motion; both honour `scroll-margin-top`), and
  the section is at least `100svh − header − --footer-height`, so the footer ends exactly at the
  screen's bottom: the window, the city and the footer in one view, the page's end. No scroll
  snapping, no new navigation code. The spare height goes 2 : 3 above and below the window
  (`grid-template-rows: 2fr auto 3fr`), so the city shows under it; the minimum paddings (8px /
  14px) keep the window's 4px ring and 10px print clear of the header's 2px rule and the footer.
  Where both cannot fit (1280×720; 320×568), the section grows: the window is whole below the
  header and the footer is one short scroll further. `--footer-height`: 100px on phones (two
  rows), 68px from 640px (one row), from 1024px `clamp(44px, round(down, 8svh − 18px, 1px), 72px)`
  (44 at 768px tall, 54 at 900, 68 at 1080), whole pixels so the landing has no half-pixel seam.
  Measured after the click (header 98 / 78px): 1920×1080 window 780 + footer 68 in 982 (3×);
  1440×900 620 + 54 in 802 (2×); 1366×768 and 1024×768 620 + 44 in 670 (2px each side to spare);
  768×1024 620 + 68 in 946; 375×812 596 (EN 620) + 100 in 734; 1280×720 the window 620 in 622,
  footer 48px below; 320×568 the window 624 in 490 (scrolls).
- **Contact backdrop** (`contact-01-skyline`, approved; `src/assets/contact/`, byte-identical
  to `contact-backgrounds/`): a 1920 × 1080 opaque PNG, a 480 × 270 art grid enlarged 4×: black
  sky (the top 300 rows pure black) deepening to violet over a low pixel city. It is the scene's
  `backdrop` (`ContactScene.backdrop`, scale 4; `validateCase` checks the grid), one
  `<img>` in Contact's art layer (`aria-hidden`, no pointer events, `alt=""`, lazy), drawn at
  the smallest whole multiple of 480px that covers the width, never past 1920 (480 on phones, 960
  on tablets, 1440 at 1024–1440, 1920 above): every art pixel is 1–4 whole pixels
  (`image-rendering: pixelated`), centred at a whole-pixel offset (`round()`), never stretched or
  tiled; narrower screens see its centre. Its base stands on the section's bottom edge, right
  above the footer, never behind the links. **The ending's field** (fixed 2026-12-18): Results'
  lower half drifts from black into `--ending-haze`, and Contact's layer holds that haze all the
  way down (it used to fade back to black over 30% while the city's opaque black upper sky was
  masked in over it: a dark trough right under the seam, then the sky brightening again, which
  read as a black band). The city is laid on with `mix-blend-mode: lighten` (the layer is
  `isolation: isolate`): its upper sky, darker than the haze down to about row 120 of 270, lets
  the haze through; below that no art pixel is darker than the haze, so the art shows exactly as
  drawn. The haze goes to black 140–64px above the bottom, always behind sky brighter than it, and
  one mask fades the city's last 16 art rows onto that black, so it settles into the black footer
  with no seam. Past 1920px its sides fade too. (tests: contact, the boundary test samples a
  gutter column from the seam to the footer.) The window sits over it; the city shows beside and below it. It replaces the
  soft violet ambience of the third refinement; the `</>` wallpaper stays retired.
  **The footer**: black (`--ink`), no rule, no pattern, height `--footer-height` (content
  centred). One type style: Space Mono 700, 0.875rem,
  white, for the copyright and the links. Before the signature, the Cat 05 brand mark (violet
  outline, 28 × 30, see Brand icon). One small pixel mark per link (8 × 8 at the 2px unit,
  violet, 10px before the text): `code` (`</>`, the site's GitHub mark) before GitHub, `linkedin`
  (an "in" knocked out of a tile) before LinkedIn, `home` before the portfolio. Links light violet on hover and
  their mark turns white; their 10px hover pads hang into the margin so the first mark lines up
  with the container. Space Mono draws © as a small superscript, so it is set at 1.5em,
  `line-height: 0`, dropped 0.36em onto the baseline: it then matches the digits' height.

### Case content: one role per section (round 32)

Copy lives in `src/content/cases.ts` (PT and EN in parity) and the terminal/log words in
`chrome.ts`. Every technical claim was checked against the public repository
(`api_bling_bot_social_media`): no FastAPI or web framework (it was a false claim), a Python
pipeline run by a Windows tray app (pystray) with a 5-minute pause between cycles, OAuth2 with a
token refresh 60 s before expiry, a re-read window of orders with only new IDs appended, sellers
reused from the sheet, 429 retries on detail lookups, Playwright inbox counts, gspread, Gmail
SMTP alerts. Looker Studio and the sheet's formulas are not in the repository (they rest on the
screenshots and the owner's account). No "tempo real" / "real-time": the data is refreshed in
cycles. Each idea has one primary home:

| Idea | Primary section |
|---|---|
| the client's context (three sales channels, all orders in Bling, three message channels) | Summary lead |
| the operational difficulties (no per-channel view, targets, waiting customers) | Problem cards |
| no manual reports | Solution headline |
| how data moves, each component's responsibility, the 5-minute cycle | Architecture selector |
| token lifecycle, rate limits, only-new orders, inbox sessions, isolated steps and alerts | Implementation (the decisions) |
| what the screenshots show | Gallery captions |
| the outcomes (consolidated view, targets and ranking, support beside sales, current data) | Results checks |

Problem fits one view at 1440×900 and 1366×768: from 1200px its padding is `--section-pad-fit`
(the eyes move with it), and on short desktop screens (≤820px tall) its gaps, lead panel and
panel padding are a little tighter; type sizes are unchanged.

### Release QA fixes (round 33)

- Hero at laptop height (≥1024 wide, 720–800px tall): both columns give a little, since the taller
  sets the height (the copy, and the dashboard plus the log hanging 140px under it): the big
  lines' cap 13.5svh (15svh above 800px), the dashboard window capped at 77svh wide (scaled,
  never cropped, still on the right edge), top padding 28px (round 34; 40px left only ~1px to
  spare). The band lands inside 1366×768 with ~13px to spare, and inside 1280×800 too.
- Summary: the panel's two links sit 12px apart, so the EN pair still shares one row at 1366px.
- Results status bar: one layout through every state. The counter reserves its widest text
  ("n/n ok", 6ch), the refresh button keeps its idle width while it reads "atualizando…", and the
  bar's padding and gap were trimmed (8px, 10px) so the PT bar fits one line at 375px. Before,
  the bar re-wrapped after the first run and pushed every later section 20px down, so an anchor
  to Contact on phones landed short.
- Copy: the Google Sheets sync (verifiable) is kept apart from Looker Studio's own refresh (set in
  Looker, not in the repository): no line says the dashboard itself refreshes.

### Engineering hardening (round 34)

- Scrolling is free: no CSS scroll-snap and no wheel-driven section snapping. Lenis only eases
  the wheel (lerp 0.08, ×0.9); touch and keys stay native; anchors land via `scroll-margin-top`.
  While Lenis glides it rewrites the position every frame, so `smooth-scroll.ts` now stops the
  glide on a key press or a history step (a key during a wheel glide, or Back right after a jump,
  used to do nothing), and ends the anchor state when a wheel or touch takes over a jump (the
  header otherwise stayed pinned for the rest of the visit). In-page links push their history
  entry before scrolling, so Back returns to where the reader was (with reduced motion it
  returned to the destination).
- Spider: the timers of a run leaving the table and of the win panel check that the game is
  still there, so an Undo (or a new game) in that second no longer hides the restored cards or
  shows the panel on seven runs. Rules unchanged.
- Screenshots desktop: Spider, if opened while the captures are still arriving on first view,
  stays in front of them.
- Project period: 2026 (confirmed by the owner), one constant in `cases.ts` shared by PT and EN.
- Round 35 (preservation): the checks above that guard behaviour are kept as browser tests in
  `tests/e2e/` (see `tests/README.md`); verified behaviour and known limits are listed in the
  README. No design or behaviour changed.
- Round 37 (shared desktop): the screenshot desktop is shared by every case and built from its
  screenshot list (any count; cascade from four), with Screenshots and Games folders and Start
  submenus; Dashboard Bling's windows are unchanged. The Architecture link is the case's typed
  `resource` (GitHub, Behance, documentation, live, external) instead of a GitHub repository.
- Round 38 (desktop QA): two captures form an even centred pair (no empty column); any image
  shape is shown whole (verified with phone, square and ultrawide fixtures); taskbar buttons
  carry their file name as a tooltip. Measured fits are listed in the README.
- Round 36 (multi-project): the components are shared by every case; anything that names a
  project moved into its content (hero log window, terminal command and status lights, console
  file name, Problem poster image; the hero window title comes from the slug). Dashboard Bling's
  built HTML is byte-identical to round 35. Structure and how to add a case: README.

## 8. Section rhythm

| Section | Intensity | One idea |
| --- | --- | --- |
| Hero | loud | poster headline: two big white lines and a smaller tape line, a violet band bleeding in from the page's left edge, climbing behind the foot of the line above and breaking into blocks at its end, with the accent run on a black slab inside it; the dashboard as an opened image window with a violet print cut with pixel corners; hanging `pipeline.log` (the active window); at its foot the violet stack band (pixel-art logos, slow loop, both edges dissolving in blocks) carries the page into the Summary |
| Summary | quiet | properties window; the headline's second line on one clean violet band |
| Problem | bold | the black-cat poster sheet, hand-torn; eyes as the focal point; type on black slabs; white panels with halftone shadows |
| Solution | focused | a pipeline activating: violet chips on a violet pipe, lighting one by one on first view |
| Screenshots | product | a small desktop of our own under a pixel terminal title: two folders (the captures, the games), the capture windows (minimize, maximize, close), a taskbar with a start menu of submenus, and Spider Solitaire |
| Architecture | focused | story + the interactive pipeline console mounted on a notched violet halftone plate |
| Implementation | technical | centred headline on a pixel-ended violet tape, four static popup windows |
| Results | editorial | headline beside a compact terminal: status lights, pixel checkboxes, a 1 / 3 / 3 readout, replayable check |
| Contact | playful | the closing RPG scene: a `contato.exe` window with the pixel-art room (the black cat at the computer, the project on its monitor) and a dialogue box (portrait, question, line, two choices); a near-black violet field whose soft `</>` wallpaper stays off the art and settles into a faint floor that runs on into the dark colophon |

## 9. Motion

- One orchestrated load moment: the Hero accent slab (black, inside the tape) slips twice, then holds.
- One scroll moment, once: the Solution pipe activates stage by stage (~1.85s) the first time
  it scrolls into view (see Solution process).
- One scroll moment, replayable: the Results terminal runs its check (~2.4s) when it scrolls into
  view and on each "Clique aqui para atualizar": lights then checkboxes go pending → loading →
  done, discrete steps only, no text ever hidden. Skipped when the panel is already on screen at
  load; with reduced motion a run completes instantly; without JS the finished state is shown.
- One scroll moment, once: the Screenshots captures open out of their desktop icons (~1s) the
  first time the desktop scrolls into view (see Screenshots), and every desktop action animates
  (open, minimize, restore, close, maximize, the cards).
- Ambient, always: the Contact cat breathes (room and portrait, the art's own four frames on one
  1.25 s loop) and the choice cursor nudges; with reduced motion both are still (the still frames).
- One scroll moment, once: the Contact dialogue opens (~0.5s) the first time it scrolls into view.
- Responsive motion only: pipeline name redraw on selection, button press, window lift on hover.
- Stepped timing for pixel UI states (buttons, keys, the Results run); eased timing (ease-out
  in, ease-in out) for things that travel or grow: the Solution activation and the desktop. `prefers-reduced-motion: reduce` disables all of it, including
  smooth scroll.

## 10. Responsive

- Breakpoints follow the content: 480, 640 (Results checks | readout), 900 (Results lead |
  panel), 1024, 1100 (two-column Architecture and Solution), 1200 (Results headline |
  panel), 1280. Height: 820 and 960 (tighter one-view rhythm on laptop screens).
- One view per section on desktop: Solution, Screenshots, Architecture, Implementation, Results and
  Contact each fit the screen below the header (where the menu's anchors land them; there is no
  CSS scroll-snap) at 1920×1080, 1440×900 and 1366×768, using `--section-pad-fit`
  (`clamp(44px, min(7.5vw, 9svh − 16px), 112px)`). Contact (V3) has its own rule (the room's
  whole-pixel scale) and frames the footer with it (see The final screen): window and footer
  in one view at 375×812, 768×1024, 1024×768, 1366×768, 1440×900 and 1920×1080, PT and EN; at
  1280×720 the window is whole and the footer 48px below (tests: contact).
- Below 1200px the Screenshots desktop stacks and scrolls (1024×768 1181px, phones ~1340px); its
  title, icons and taskbar recompose rather than shrink (icon-only taskbar buttons on phones).
- Artwork is recomposed rather than shrunk. On phones the Results figures lead as a strip of three, the timeline rail runs vertically with its packets, and Contact's room sits at 1× above a stacked dialogue.
- Every section has `overflow-x: clip`. Art can bleed past the sides without widening the page,
  and can still cross vertically into a neighbouring section.
- Verified with no horizontal overflow at 375, 768, 1024 and 1440 (rounds 2–3), and 390 and 1920
  (round 1).

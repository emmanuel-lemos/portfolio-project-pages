# Project Pages

Project Pages renders the portfolio's case studies at `https://projects.emmanuellemos.dev`
(`/projects/{slug}` in Portuguese, `/en/projects/{slug}` in English). It is its own application
and deployment: the main portfolio (`https://emmanuellemos.dev`) is a separate app that only links
here. Five cases are published: Dashboard Bling, Fábrica Ecommerce, API de Pedidos, CRM Bling and
the personal portfolio (see "Adding a case study").

Stack: Astro 7 (static output), TypeScript, plain CSS, Lenis (smooth anchor scrolling), sharp
(images); tests with Node's test runner and `playwright-core`. The identity is hacker-zine /
retro-OS (black, one violet `#9203DD`, pixel art); the brand icon is the approved Cat 05 set
(favicons in `public/`, the footer mark in `src/assets/brand/`; see DESIGN-SYSTEM.md, "Brand icon").

**Deployment status.** This repository's earlier React/Vite single-page app is what Vercel serves
today. The Astro application replaces it on the `migration/astro-rebuild` branch (Vercel Preview
only, not merged into `main`). Release tracking and blockers: [docs/MIGRATION.md](docs/MIGRATION.md).

## Run

```sh
pnpm install          # first time only (own lockfile, own node_modules)
pnpm dev              # http://localhost:4323/projects/dashboard-bling
```

| URL | Page |
| --- | --- |
| http://localhost:4323/projects/dashboard-bling | Portuguese (default) |
| http://localhost:4323/en/projects/dashboard-bling | English |
| http://localhost:4323/ | redirects to the PT case study (temporary: there is no project index yet) |

Published cases (each at `/projects/<slug>` and `/en/projects/<slug>`): `dashboard-bling`,
`fabrica-ecommerce`, `api-pedidos`, `crm-bling` and `emmanuel-portfolio`.

Other scripts:

```sh
pnpm check            # astro check (types + templates)
pnpm build            # static build into dist/
pnpm preview          # serve dist/ on :4323
pnpm art              # re-export the generated artwork into src/assets/art/
pnpm build:fixtures   # dev/test build with the fictional fixture case, into dist-fixtures/ (never deploy)
pnpm preview:fixtures # serve dist-fixtures/ on :4323
pnpm test:e2e:install # once per machine: the Chromium for the pinned playwright-core
pnpm test:e2e         # browser tests against a running site (see tests/README.md)
pnpm test:preview     # HTTP checks of a deployed Vercel Preview (PREVIEW_URL; see docs/MIGRATION.md)
```

Port 4323 is fixed (`astro.config.mjs`); the tests expect it unless `BASE_URL` says otherwise.

## Layout

```
src/
  art/            Pure TS generators and registries: pixel font, contextual pixel icons (icons.ts),
                  technology logos (logos.ts), desktop launcher sprites (desktop-sprites.ts), torn paper
  assets/art/     Exported artwork (SVG) — output of `pnpm art`; bit field, screen tile, icons, marks
  assets/fonts/   Big Shoulders Display (opsz 72), self-hosted, OFL
  assets/<slug>/  One folder of images per published case; fixtures/<slug>/ for test fixtures
  assets/art/     Also the shared template art, such as the Problem poster (black-cat-4k.jpg)
  assets/contact/ The shared Contact art (Contact Art v2 runtime PNGs: room and portrait, sheets + stills)
  components/     One component per section + Window chrome, Headline, Section, header/footer
  components/art/ Inline artwork components (PixelText, PixelIcon, PixelLogo, TornEdge, TornStrip, RipBand)
  content/
    types.ts      The case-study content model (published case and fixture contracts)
    cases.ts      The registry: published cases (+ fixtures in dev/fixture builds) and build-time validation
    validation.ts Structural checks run at build time (icons, PT/EN Architecture IDs, Results)
    projects/     One module per published case
    fixtures/     Fictional cases for development and tests only (sample case, galleries, 1–6 item cardinality)
    chrome.ts     Interface labels shared by every case (desktop, Paint, Terminal, Spider, Results terminal)
    contact-scene.ts  The default Contact scene (the cat's room): sprites, loop, monitor rectangle
  i18n.ts         Locales, routes (casePath), section ids and labels, UI strings, portfolio links
  pages/          projects/[slug].astro (PT) and en/projects/[slug].astro (EN): one page per case
  scripts/        Client scripts: smooth-scroll.ts (Lenis, in-page links, scroll settle), gallery-layout.ts
                  (capture tiling and inspection), capture-paint.ts (Paint), spider.ts (Spider Solitaire)
tests/e2e/      Browser tests (node:test + Playwright), see tests/README.md
astro.fixtures.config.mjs  The fixtures build (dist-fixtures/), for development and tests
scripts/export-art.ts   Writes src/assets/art/ from src/art/ generators (Node ≥22.6 strips types)
DESIGN-SYSTEM.md        Tokens, type, textures, motifs, components, motion, responsive rules
docs/ADDING_PROJECT.md  How to add a case study: assets, content, registry, validation
docs/MIGRATION.md       Astro migration: legacy routes, Vercel routing/SEO, release blockers
```

## How case studies are built

- **Routes.** `src/pages/projects/[slug].astro` and `src/pages/en/projects/[slug].astro` call
  `getStaticPaths()` over the registry (`src/content/cases.ts`): one static page per case and
  language. A slug that is not registered has no page: the host answers 404 with
  `src/pages/404.astro` (one static document, Portuguese by default and English under `/en/`: a
  retro title screen built from the approved 404 art over the approved night city). Space or the
  localized prompt plays a stepped violet exit and opens a random published case in the same
  language. Reduced motion opens the case immediately. `/` sends visitors to the Dashboard Bling page (a 307 in
  `vercel.json`, a meta-refresh page from `redirects` in `astro.config.mjs` on local servers;
  there is no project index yet).
- **One template.** `CaseStudy.astro` renders the canonical sequence inside `CaseLayout.astro`.
  The layout owns the header, footer, metadata, and smooth scroll. The section sequence drives
  navigation, and the slug drives the locale switch and canonical and alternate URLs.
- **Sections.** Every published case includes Hero with its marquee and overlapping terminal,
  Summary, Problem with the shared cat poster and torn edges, Solution, the screenshot desktop,
  interactive Architecture, Implementation, the Results terminal, and Contact. Fictional
  fixtures use a separate contract to exercise isolated sections.
- **The mini desktop** (`Gallery.astro`) tiles proportional captures inside a viewport-sized
  workspace. An edge-aware preview appears on hover or keyboard focus. Focused images meet a
  compact dark context terminal at the frame edge on desktop. Narrow layouts stack the
  context below the image. The folders, Start, taskbar and the three applications share the window
  controller: Spider Solitaire, Paint (a fixed 480×272 bitmap with eight tools, undo, colours and local
  PNG export) and a simulated command prompt (HELP, CLS, ECHO, VER, Up/Down history; text only, no
  shell). The desktop boots once, behind a boot screen; keyboard focus arriving on it ends the boot at
  once instead of being lost, and reduced motion skips it.
- **Content contract.** Contextual icons come from the shared pixel registry; Problem and
  Implementation arrange any number of items; Results figures are optional (qualitative results need
  no numbers); PT and EN must share the same Architecture stage IDs, order, links and default.
  Details in [docs/ADDING_PROJECT.md](docs/ADDING_PROJECT.md).
- **Metadata.** Each page has its canonical URL, PT/EN alternates and Open Graph tags, with the case's
  hero image as the social preview (a 1200px JPEG, `og:image:alt` from its localized alt text).
- **Technology icons.** Hero stack entries reference IDs from `src/art/logos.ts`. The marquee
  renders the registry's neutral pixel art and swaps each layer to its brand palette on hover
  and keyboard focus.
- **Contact** (`Contact.astro`) is the closing RPG scene: a `contato.exe` window holding the cat's
  room (Contact Art v2) and a dialogue box with the cat's portrait, the case's `contact.headline`
  as the question, `contact.lead` as its line, and the two choices (links to the portfolio). The
  room and portrait are four-frame sprite sheets animated in CSS (stills with reduced motion).
  The monitor shows the case's hero image as it is, set into the screen's rectangle (the same
  file the hero loads); `contact.monitor` picks another image or `false` for a blank screen. The scene itself is
  shared (`content/contact-scene.ts`).
- **External link.** The Architecture section's call to action is the case's `resource`
  (`{ type, url, label?, icon? }`): `github`, `behance`, `documentation`, `live` or `external`.
  The type picks the default label (`resourceLabels` in `i18n.ts`, PT and EN) and glyph (code,
  picture, page, screen, arrow); `label`/`icon` override them. No `resource`, no link.
- **Validation.** The published schema requires every section in both languages. Registry
  validation checks missing content, mandatory Hero and Results elements, contextual icon and logo
  names, PT/EN Architecture structure, Results checks and figures, malformed or duplicate slugs,
  reserved screenshot IDs, and invalid resource URLs; the build fails with the exact field.

## Adding a case study

The full guide, matching the code, is [docs/ADDING_PROJECT.md](docs/ADDING_PROJECT.md). In short:

1. Images in `src/assets/<slug>/` (the hero image, the screenshots).
2. Add a `CaseStudy` in `src/content/projects/<slug>.ts` with its slug, screenshots, and complete
   `content.pt` and `content.en`.
3. Register it in `publishedCases` in `src/content/cases.ts`.
4. `pnpm check && pnpm build`: the pages appear at `/projects/<slug>` and `/en/projects/<slug>`;
   then the E2E suite against `pnpm preview:fixtures`.
5. In the main portfolio (a separate app and deployment), link its gallery card to
   `https://projects.emmanuellemos.dev/projects/<slug>` (or `/en/...`).

## Verified behaviour and limits

State as of 2026-12-17: provisionally approved after the engineering-hardening pass. Everything
under "Verified" was checked in headless Chromium only (automated by `tests/e2e/` where noted,
otherwise measured by hand-run scripts). The site is **not** cross-browser validated.

### Verified

- **Scrolling.** Lenis eases wheel and trackpad scrolling (lerp 0.08, ×0.9). There is no CSS
  scroll-snap; instead a vertical wheel or one-finger touch gesture that ends within
  min(14% of the viewport, 120px) of a section entry it was heading towards settles on that entry,
  and the next small gesture can leave it (keyboard, pointer, dialogs and anchor jumps are left
  alone). Touch and keyboard scroll natively; with reduced motion Lenis is off. In-page links land each
  section below the sticky header and go into history, and back/forward return to the previous
  positions (tests: navigation).
- **One view per screen.** The Hero and the Summary each fit below the header at 1280×800,
  1366×768, 1440×900 and 1920×1080, PT and EN (smallest headroom: PT Hero +8px at 1280×800,
  +13px at 1366×768). Shorter viewports need normal scrolling: at 1280×720 the PT Hero is 44px
  over, the EN Hero 12px, the Summary 43px; 110% browser zoom on a 1366×768 viewport (a 1241×698
  view) also scrolls.
  Measured, not part of the automated tests.
- **No horizontal overflow** from 320 to 1920px wide, PT and EN (tests: responsive).
- **Screenshots desktop.** The tiles and both inspection states fit a stable workspace across
  phone, tablet, and desktop sizes. Long metadata can scroll within the focused terminal.
  Tests measure window containment, aspect ratios, overlap, and desktop stability.
- **Contact scene** (Contact V3, 2026-12-18). The room renders at a whole multiple of 320 × 180
  (960 at 1920×1080, 640 at 768–1440, 320 at 375); every 3×3 block of the 3× room is
  one colour (checked on a screenshot: crisp, no smoothing). At 320px wide it follows the width
  (284px, an uneven scale). Each sprite steps exactly one frame per step on a 1.25 s loop; reduced
  motion loads the still frames and runs no animation. The monitor shows the hero image itself
  (smooth, the same file the hero loads), set into the art pack's screen rectangle at 1×, 2× and 3×
  (46, 65, 107 × 52 room pixels). The dialogue box overlaps the room's lower edge (12 / 32 / 48px).
  The Contact link lands on the final screen: the window and the whole footer in one view at
  375×812, 768×1024, 1024×768, 1366×768, 1440×900 and 1920×1080, PT and EN (the page ends
  there); at 1280×720 the window is whole and the footer 48px below; at 320×568 it scrolls. The
  approved skyline (`contact-01-skyline`) stands right above the black footer at whole art pixels
  (1–4px by width), fading into it with no seam. Results ends on the violet haze and Contact holds
  it with no darker band under the seam (checked on rendered pixels from 320×568 to 1920×1080). The portrait card is 2× in the 3× window, 1× elsewhere, and rises
  into the room's lower edge only (below the monitor). The question, the choice labels and
  the window title are drawn in the project's pixel font (real text visually hidden beside each;
  `validateCase` rejects characters the font does not draw). Choices: real links in the hero CTA's
  style, the glyph inline (no inner box), the secondary framed in light violet, keyboard (Tab, arrows within the pair, Enter), focus outline, the RPG cursor following
  hover and focus, 52px tall. No `</>` wallpaper behind Contact, Results or the footer; one pixel
  mark per footer link and the Cat 05 brand mark (28 × 30, 1:1) before the signature (tests:
  contact). The favicon links (16, 32, 48, apple-touch 180) and `/favicon.ico` are served at the
  sizes they declare on both routes and are in the production build (tests: routes, build-output).
- **Spider Solitaire** plays in 1-, 2- and 4-suit modes; rules, undo, victory and restart are
  covered per mode (tests: spider). Closing and reopening its window resumes the game in progress
  (cards, moves, score, mode and undo history); only "New game" starts over. Deals count as moves
  and cost no score.
- **Content.** Dashboard Bling's period is 2026 in both languages, from one constant in
  `projects/dashboard-bling.ts`. The
  Google Sheets sync (every 5 minutes, per the source repository) and the Looker Studio dashboard
  that reads the sheet are described as separate steps; the page claims no real-time behaviour and
  no automatic Looker refresh. PT and EN carry the same facts (tests: routes, for the period).

### Assumptions (cannot be checked from the source repository)

- Looker Studio's own data-freshness settings and the sheet's formulas are not in the repository.
- The "manual reports" before-state rests on the source README only.
- A physical 1366×768 laptop leaves a browser viewport shorter than 768px (browser bars); the fit
  above is for viewport sizes.
- If the self-hosted fonts fail to load entirely, the fallback fonts make the PT Hero taller (it
  then overflows by 19px at 1366×768 and 69px at 1440×900). A normal load only flashes them.

### Not validated

- Safari, Firefox, and real phones and tablets (iOS Safari, Android Chrome).
- Real trackpad and touch scrolling (touch was emulated), screen readers, and high-contrast modes.
- Animations were judged from state and timing in headless Chromium, not watched on a display.

## Git workflow

Lightweight GitFlow on `github.com/emmanuel-lemos/portfolio-project-pages` (whose `main` keeps the
earlier React/Vite history). The Astro rebuild lives on `migration/astro-rebuild`, branched from
that `main`; once it is reviewed and merged, `develop` is created from `main` and the table below
applies. Migration branches (`migration/<topic>`) are for one-off foundation changes like this one.

| Branch | From | Purpose |
| --- | --- | --- |
| `main` | — | The stable, reviewed baseline. No unfinished or experimental work. |
| `develop` | `main` | Integration of approved work; the starting point for new case studies and template improvements. |
| `feature/<topic>` | `develop` | One coherent unit of work (`feature/project-<slug>`, `feature/gallery-enhancement`). Merged back into `develop`. |
| `fix/<topic>` | the branch carrying the bug (usually `develop`) | A non-urgent correction (`fix/contact-background`). |
| `release/vX.Y.Z` | `develop` | Only when preparing an actual release: final checks, then merged into `main` (tagged there) and back into `develop`. |
| `hotfix/<topic>` | `main` | An urgent fix to a released version; merged into `main` and then into `develop`. |

Branches are created when there is work for them (no empty feature/release/hotfix branches) and
named after the work, never after a tool. A new case study:

```
develop
  └─ feature/project-<slug>
       ├─ add assets and content, register the case (docs/ADDING_PROJECT.md)
       ├─ validate PT/EN; pnpm check, pnpm build, pnpm build:fixtures, pnpm test:e2e
       ├─ review the diff (git diff develop...)
       └─ merge into develop
```

```sh
git switch develop && git switch -c feature/project-<slug>
# … work, commit (conventional messages: feat(content): …, fix(contact): …, docs: …)
git switch develop && git merge --no-ff feature/project-<slug>
```

Read-only checks: `git status`, `git branch -vv`, `git log --oneline --graph --all`,
`git log -1 --format=fuller`, `git remote -v`, `git tag`, `git status --ignored`.

Protect `main` (and `develop`) with reviews and integrate work through pull requests opened from
the owner's account.

Line endings: `.gitattributes` stores text as LF on every platform and marks images and fonts as
binary (Windows' `core.autocrlf` would otherwise convert). No file uses Git LFS. If a working copy
lives in OneDrive, pause sync or keep the clone outside it if OneDrive ever reports conflicts in
`.git`.

## Deployment

Vercel builds this repository (`vercel.json`): framework Astro, `pnpm install --frozen-lockfile`,
`pnpm build`, output `dist/` (static files, no server adapter). Unknown paths get `dist/404.html`
with status 404 (no SPA fallback); `/` is a 307 to Dashboard Bling; `trailingSlash: false` gives
each page one URL. Case pages are indexable; Vercel adds `X-Robots-Tag: noindex` to preview
deployments. Node ≥ 22.12 and pnpm 11 (`packageManager` in `package.json`) are required; the
project's Node version and pnpm/Corepack support must match in the Vercel project settings. Never
deploy `dist-fixtures/`. `pnpm test:preview` checks a deployed Preview's real HTTP behaviour (see
docs/MIGRATION.md).

## Git and authorship

Rules for every repository operation here, permanent:

- The owner is the only author and committer of every commit, branch, tag, release and pull
  request. Commits use the owner's own Git identity, set in this repository's local config; nothing
  overrides it (no `--author`, no `GIT_AUTHOR_*` / `GIT_COMMITTER_*` variables, no changes to the
  global config).
- No assistant or tool attribution anywhere: no `Co-authored-by` or `Signed-off-by` trailers
  naming a tool, no "generated by" lines in commit messages, PR titles or descriptions, release
  notes, branch names, documentation or source comments.
- Before committing: check `git config user.name`, `git config user.email`, the
  `GIT_AUTHOR_*` / `GIT_COMMITTER_*` variables, `commit.template` and the hooks
  (`.git/hooks`, `core.hooksPath`) for anything that adds attribution; if the identity is not
  confirmed as the owner's, stop. After each commit: `git log -1 --format=fuller` to check the
  author, the committer and the message.
- Signing and other security controls stay on. If a platform records an action under a bot or
  tool account, say so instead of claiming owner-only attribution.

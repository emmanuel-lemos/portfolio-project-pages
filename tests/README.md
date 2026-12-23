# Browser tests

End-to-end checks of the case-study pages in headless Chromium, written with Node's built-in
test runner (`node:test`, `node:assert`) and the Playwright library. They drive the real pages from
outside, through the DOM: the site has no test hooks, and nothing here is part of the build.

| File | Covers |
| --- | --- |
| `e2e/spider.test.mjs` | Spider Solitaire rules in the 1-, 2- and 4-suit modes, PT and EN: K→A runs leave the table, mixed-suit K→A does not, run counter and score, deal refused with an empty column, undo after a deal / a run / the win, victory panel, new game, minimize/restore/close/reopen. Plus the two timing regressions (undo during a run's exit, undo during the victory delay) with animations on. |
| `e2e/spider-decks.mjs` | Fixtures: designed deals (a 53-move win, the same with two aces swapped, an empty-column deal) and the Math.random values that make the game's own shuffle produce them. |
| `e2e/desktop.test.mjs` | Window controls and taskbar, maximized image and terminal, focus return, folder and Start controls, keyboard capture browsing, first arrival and Spider foreground. |
| `e2e/navigation.test.mjs` | Every section link lands its section below the header and is marked current (dropdown at 1366×768, menu at 375×812); Hero CTA → Summary; back/forward positions, with and without reduced motion. |
| `e2e/interactions.test.mjs` | Architecture selector (click, arrows with wrap, Home/End, roving tabindex, focus outline); Results refresh run (state, counter, announcement, stable status bar) with animations and with reduced motion. |
| `e2e/routes.test.mjs` | PT/EN routes answer 200, an unknown case 404; `lang`, hreflang alternates, the brand icon links (16/32/48, apple-touch 180) served at their declared sizes plus `/favicon.ico` (16-64), all sections and in-page link targets present, period 2026, language switch keeps the section. |
| `e2e/responsive.test.mjs` | No horizontal overflow from 320×640 to 1920×1080, PT and EN. |
| `e2e/multi-project.test.mjs` | Multi-project behaviour, with the fictional `sample-case` fixture: PT/EN routes for every case, unknown slugs 404 in both languages, the fixture's own metadata and canonical URLs on the Project Pages domain, only its sections in its own order, navigation built from them, the scripts of omitted sections neither rendered nor shipped, media kept per case, language switch keeping the project, no overflow. |
| `e2e/desktop-layouts.test.mjs` | Shared desktop with 2, 3, 6 and 8 captures and mixed image formats. Geometry, fixed workspace containment, nonoverlap, aspect ratios, reachable controls, desktop fit, folders, Start, taskbar and Spider. |
| `e2e/universal-refinement.test.mjs` | Bilingual external-action popup navigation, Dashboard CTA destinations and Hero terminal content, and marquee palettes on hover and keyboard focus. |
| `e2e/gallery-v3.test.mjs` | Both projects and locales at eight viewports, a 12-capture fixture, stable geometry, hover and keyboard previews, touch, overlapping terminal, restore and reopen. |
| `e2e/universal-template-v4.test.mjs` | Taller fixed Gallery, frame-edge and hover placement, one-line CTAs, contextual icons, shared Contact, and pixel checks for acute accents. |
| `e2e/published-cases.test.mjs` | Every published case (`PUBLISHED_SLUGS` in support.mjs), PT and EN: canonical, alternates and Open Graph with a served 1200px JPEG and the hero alt, the nine sections in order, language switch, CTA, external links in a new tab, Contact destinations, identical Architecture stage ids and default in both languages, capture images that load; and at eight viewports no horizontal overflow, no clipped headings, tiled captures. |
| `e2e/capture-apps.test.mjs` | Each published case, PT and EN, at 390 and 1440px: boot, capture inspection, Terminal, Paint and Spider with no console errors. Paint press accuracy and the command prompt (Up/Down history, unknown commands, help, focus, labels, PT/EN) are in `capture-paint.test.mjs`. |
| `e2e/desktop-focus.test.mjs` | Keyboard focus through the desktop boot: Tab into the waiting or booting desktop keeps focus on the first icon and ends the boot once, nothing launches, reduced motion is ready at once, anchor navigation focuses the section, a click on the boot screen opens nothing. |
| `e2e/template-cardinality.test.mjs` | The fictional `sample-cardinality-1` … `-6` fixtures at eight viewports: Problem and Implementation arrangements for 1–6 items (rows, centred last row, one card width, no overlap or clipping, text fits), the bus only behind one row, Results with and without figures. |
| `e2e/template-contract.test.mjs` | No browser: the content validation (`src/content/validation.ts`): PT/EN Architecture stage IDs, order, links and default; contextual icon and logo names; Results checks, optional figures and terminal; and the card arrangement rules (`card-grid.ts`). |
| `e2e/resources.test.mjs` | The Architecture link per resource type, PT and EN: GitHub (Dashboard Bling), Behance (`sample-case`), documentation (`sample-gallery-6`) with their labels, glyphs, URLs and `rel`; no link and no empty space without a resource (`sample-gallery-2`). |
| `e2e/contact.test.mjs` | The final screen, PT and EN at 320×568 to 1920×1080: the Contact link (header, or the phone menu) landing with the window whole below the header and, where they fit, the whole footer in the same view at the page's end (else one scroll further), the footer black and right after the section, the skyline at the smallest whole multiple of its 480px grid covering the width, centred at a whole pixel, unstretched, its base on the footer's top edge, masked, decorative and click-through; the ending's background on rendered pixels (320×568 to 1920×1080): no step at the Results → Contact seam, no darker band below it, the skyline settling into the black footer; with motion (Lenis) the landing plus Back and Forward; Tab from the last choice through the three footer links with visible focus. The Contact RPG scene, PT and EN: the question as the section heading, the line, the decorative window title, the accent run as the highlighted reply (never clipped), the question drawn word by word in the pixel font, every drawing (question, labels, title) hidden from assistive technology with its real text beside it, no box inside a choice and its glyph inline, the described room; the two choices' labels and destinations, primary selected at first, no focus taken on arrival; keyboard (Tab in, arrows between the two with wrap, Tab out, arrows elsewhere untouched, Enter follows), focus outline, hover selection, click; room and portrait sheets stepping exactly one frame per step on the 1.25 s loop, pixelated; reduced motion (stills, no animation, no opening); the first-arrival opening; Dashboard Bling's hero image on the monitor's screen (smooth, filling it, the same file the hero loads) at 1440×900, 1366×768, 375×812 and 320×568; a blank screen (`sample-case`, `monitor: false`) and a case-picked phone capture shown whole in the screen (`sample-gallery-mixed`); the room's whole-pixel scale from 320×568 to 1920×1080, portrait size, the portrait card (2× in the widest window) rising into the room below the monitor, pixel type at whole units, the question wrapping inside the box, touch-sized and (on phones) stacked choices, footer links with one pixel mark each and the Cat 05 brand mark before the signature (loaded, 1:1, pixelated), no `</>` wallpaper behind the ending, no overflow; the window fitting below the header at 1024×768, 1280×720, 1366×768, 1440×900 and 1920×1080. |
| `e2e/not-found.test.mjs` | The 404 title screen as the local server serves it: unknown PT/EN/nested paths answer 404 with the custom document, case routes 200; the language from the address (PT default, EN under `/en/`), title, a visually hidden heading in that language, only that language's ribbon and plate art, one localized continuation button, `noindex`, and no navigation without activation. Pixels against the art: the canvas assembled here (sharp) from the copied layers equals the approved masters in `e2e/reference/`, and the page equals that assembly sampled block by block, with reduced motion (the settled master, nothing animated) and, with motion, at seeked ticks through the entrance (palette steps, the still beat, the rise) and the idle (rest, paw up, blinks, paw in). The entrance plays once (one start each; the cat and city loop on at 25× speed through resizes, focus, visibility and scroll; only the idle animations remain); the city's strips step `floor(t × speed)` whole art pixels, two touching copies, and the screen after three 32 s loops equals the first. From 320×568 to 1920×1080, PT and EN: whole art pixels, the emblem whole on screen and most of the width, the city covering the screen, every layer loaded and pixelated, no overflow, no scroll, no layout shift. Without JavaScript the CSS entrance still plays. Case pages carry no robots meta. Local status codes do not prove Vercel's routing (see `preview/`). |
| `preview/vercel-http.test.mjs` | A deployed Vercel Preview, by HTTP (no browser; `pnpm test:preview` with `PREVIEW_URL`, plus `VERCEL_AUTOMATION_BYPASS_SECRET` behind Deployment Protection; skipped otherwise): `/` 307 to the case, both case routes 200 with no robots meta, trailing slash redirected, unknown paths 404 with the custom page, the unported legacy case routes 404, brand icons served, the preview `X-Robots-Tag: noindex`. |
| `e2e/build-output.test.mjs` | The production `dist/` (no browser): the published cases and the 404 are built, the 404 pools in both builds match the production case routes, every declared icon file is in it, case pages carry no robots meta, `vercel.json` has no SPA rewrite and a temporary redirect for `/` to a built page, and no fixture page, fixture image or test code is in it. |

Every page also fails its test on a console error or an uncaught page error.

The Fábrica Ecommerce regression compares both published cases across all eight viewports and both
languages. It checks the full component structure, chrome, section links, capture inspection,
interactive Architecture, Results refresh, Spider state, and deterministic 404 destination selection.

## Requirements

- Node ≥ 22.12 (the project's engine) and pnpm (the version in `package.json`, via Corepack or a
  matching install).
- `playwright-core`, a pinned dev dependency: `pnpm install --frozen-lockfile` installs it with the
  rest of the project. It is the library only; nothing else is resolved from outside the project.
- Its Chromium, once per machine and again after `playwright-core` is upgraded:

  ```sh
  pnpm test:e2e:install             # = playwright-core install chromium
  ```

  The browser goes to Playwright's per-user cache (Windows `%LOCALAPPDATA%\ms-playwright`,
  macOS `~/Library/Caches/ms-playwright`, Linux `~/.cache/ms-playwright`), not into the project.
  On a fresh Linux machine or CI image, `pnpm exec playwright-core install --with-deps chromium`
  also installs the system libraries it needs. If the browser is missing, the run stops and says
  to run this command.
- `PW_CHROMIUM_PATH` (optional): another Chromium or Chrome executable to use instead. Not needed
  normally; a browser that does not match `playwright-core`'s version may not work.

## Run

The tests need the site served **with the fixture case**, and a production build on disk:

```sh
pnpm build                        # production dist/ (checked by build-output.test.mjs)
pnpm build:fixtures               # dist-fixtures/: the same site plus the fixture cases
pnpm preview:fixtures             # serves dist-fixtures/ on :4323
pnpm test:e2e                     # in a second terminal
```

The dev server also has the fixture: `pnpm dev`, then `pnpm test:e2e` (slower). Against plain
`pnpm preview` everything passes except `multi-project.test.mjs`, which stops and says why. Another address:
`BASE_URL=http://localhost:4324 pnpm test:e2e` (PowerShell: `$env:BASE_URL = '…'; pnpm test:e2e`).

One file, or matching tests only:

```sh
node --test tests/e2e/spider.test.mjs
node --test --test-name-pattern="victory" tests/e2e/spider.test.mjs
```

Files run one at a time (`--test-concurrency=1`): several browsers at once would make the timing
tests unreliable. A full run takes about 4–6 minutes against `pnpm preview:fixtures` (Spider is about half); the dev server is slower.

## Notes

- **Determinism.** Spider deals come from fixtures, not chance; a fixture check also fails if the
  game's shuffle changes. Most tests run with `prefers-reduced-motion: reduce`, where each update
  lands within a frame; tests that need animations wait on state, and fixed waits are kept to the
  few timing regressions.
- **Test-only code.** Replacing Math.random (Spider) and observing window states (desktop) happens
  in the test browser only, through Playwright. Do not add hooks to `src/` for tests. The fixture
  cases (`sample-case`, `sample-gallery-2`, `sample-gallery-6`, `sample-gallery-mixed`) live in
  `src/content/fixtures/` and
  are only built by `astro dev` and `pnpm build:fixtures`.
- **Cleanup.** Each page gets its own browser context, closed after its test; browsers close in
  `after` hooks. The run writes no files.
- **Not covered here**: Safari, Firefox and real devices; real touch scrolling and trackpads;
  visual appearance (no screenshot comparison); font-loading failure; browser zoom. See
  "Verified behaviour and limits" in the project README.

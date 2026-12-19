# Changelog

## Unreleased

### Changed

- The application is rebuilt in Astro (static output): one shared, content-driven template for
  every case study, PT routes at `/projects/<slug>` and EN at `/en/projects/<slug>`, build-time
  validation of each case, an interactive screenshot desktop, the closing Contact scene and the
  Cat 05 brand icon. Dashboard Bling is the first case in the new model.
- Browser tests (node:test + Playwright) and a fixtures build replace manual checks.

- The 404 page is a retro title screen: the approved 404 emblem (wings, ring, ribbon, nameplate,
  PT/EN lettering) and its black cat over the approved night city in four parallax layers, with a
  one-time entrance (stepped reveal, palette fade, the cat rising) and a continuous idle (the city
  scrolling, the cat's 32.7 s gesture loop); a static composition with reduced motion. The window
  card, its copy, actions and language link are gone; the words are in the art.

### Removed

- The React/Vite single-page implementation (components, sections, styles, `src/data/` cases,
  `public/projects/` images, CSS analysis scripts and reports, Prettier/Stylelint configs).
- The SPA rewrite in `vercel.json` (every path to `/index.html`); unknown routes are real 404s now.
- Git LFS rules in `.gitattributes` (no file used LFS any more).

## 1.0.0

Initial release

### Added

- Dynamic project architecture
- Reusable sections
- Typed ProjectData schema
- Project template
- SEO metadata
- Responsive layout
- Navigation system
- Architecture viewer
- Summary section
- Contact section
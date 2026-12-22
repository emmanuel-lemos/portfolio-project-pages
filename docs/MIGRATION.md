# Astro migration: release tracking

The Astro application replaces the earlier React/Vite single-page app on `migration/astro-rebuild`
(branched from `main` at `c424702`). Production (`main`, Vercel) still serves the old app until the
branch is reviewed and merged. This page tracks what must be true before that merge.

## Legacy routes

The old app (`src/router.tsx` at `c424702`) answered `/projects/:slug` for the five slugs in
`src/data/projects/index.ts`, and everything else with its not-found screen (HTTP 200 through the
SPA rewrite, then a countdown redirect to a random project). It had no English URLs: the language
was a toggle on the same path. The main portfolio links all five as
`https://emmanuellemos.dev/projects/<slug>`, which Cloudflare redirects (302) to
`https://projects.emmanuellemos.dev/projects/<slug>`.

| Legacy route | Previous behaviour | Available content | Treatment | Release status |
| --- | --- | --- | --- | --- |
| `/projects/dashboard-bling` | case study (200) | ported: the Astro case | **Preserve** (same URL) + new `/en/projects/dashboard-bling` | ready |
| `/projects/api-pedidos` | case study (200) | old PT/EN content (`src/data/projects/api-pedidos/`, 35 files) and 5 images, in git history only | **Port** (owner review of facts and art, then a `CaseStudy`) | **blocker**: 404 if released today |
| `/projects/crm-bling` | case study (200) | old PT/EN content and 5 images, history only | **Port** | **blocker** |
| `/projects/emmanuel-portfolio` | case study (200) | old PT/EN content and 12 images, history only | **Port** | **blocker** |
| `/projects/fabrica-ecommerce` | case study (200) | bilingual copy and original artwork recovered from `c424702` | ported at the original path and `/en/projects/fabrica-ecommerce` | local owner review |
| `/projects/example` | not registered (not-found screen) | template data only | **Retire** (never public) | ready |
| any other path | not-found screen, 200, random redirect | — | custom HTTP 404, continuation to a random published case upon activation | ready (verify on Preview) |

No other destination exists for the three unported cases, so there is no legitimate redirect target:
redirecting them to Dashboard Bling or to the portfolio would hide a missing page behind an
unrelated one. Each needs a real port (`docs/ADDING_PROJECT.md`) with its facts checked against
its source (the old Dashboard Bling copy, for one, claimed a FastAPI middleware the code never had).
The alternative is an owner decision to retire them, with the portfolio's links updated first.
The content can be recovered with `git show c424702:src/data/projects/<slug>/...` and
`git show c424702:public/projects/<slug>/...`.

## Routing and SEO on Vercel (`vercel.json`)

- Static output (`framework: astro`, `dist/`), no rewrites: unknown paths get `dist/404.html` with
  status 404 in both languages (one document; it switches to English under `/en/`).
- `/` → `/projects/dashboard-bling` with **307** (temporary) until there is a project index.
  The Astro `redirects` entry keeps a meta-refresh page for local servers.
- `trailingSlash: false`: `/path/` redirects to `/path` (Astro builds `trailingSlash: 'never'`
  links), so each page has one URL.
- Case pages carry no robots meta (they were `noindex, nofollow` in the prototype). Preview and
  other non-production deployment URLs get `X-Robots-Tag: noindex` from Vercel; the 404 page is
  `noindex` itself. Canonical and `hreflang` URLs use `https://projects.emmanuellemos.dev`, the
  domain the live site answers on.

## Preview checks

Deployment URLs are behind Vercel Authentication. To run `pnpm test:preview`, the owner creates a
"Protection Bypass for Automation" secret (Settings → Deployment Protection) and runs:

```sh
PREVIEW_URL=https://<preview>.vercel.app VERCEL_AUTOMATION_BYPASS_SECRET=<secret> pnpm test:preview
BASE_URL=https://<preview>.vercel.app pnpm test:e2e   # needs the protection lifted for the browser, or a bypass cookie
```

Visual acceptance on the Preview: Dashboard Bling in PT and EN at phone and laptop sizes (Hero,
screenshot desktop and Spider Solitaire, Architecture selector, Results terminal, Contact scene and
the Results → Contact → footer transition), the 404 under `/projects/x` and `/en/projects/x`, the
favicon.

## Release blockers (before merging into `main`)

1. The three unported legacy cases linked from the portfolio (port them, or retire them after the
   portfolio links change).
2. The Preview's HTTP checks (`pnpm test:preview`) passing: 307 on `/`, 404 on unknown paths,
   trailing-slash redirect, and 200 on each published case in both languages.
3. Visual acceptance of the Preview by the owner.
4. Vercel project settings confirmed by the owner: production branch `main`, Node ≥ 22.12, pnpm 11
   accepted (`packageManager`), framework Astro (vercel.json overrides the old Vite preset).

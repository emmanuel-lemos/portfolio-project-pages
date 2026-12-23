# Adding a case study

A case study is content, not code: one TypeScript module describing the project, its images, and
one line in the registry. The routes, navigation, language switch, metadata, screenshot desktop and
Contact scene follow from it. The workflow:

**add assets → add content → register → validate → build → commit** (on a `feature/project-<slug>`
branch from `develop`, see README "Git workflow").

Everything below matches `src/content/types.ts` (the content model) and `src/content/cases.ts`
(the registry and its build-time validation). When in doubt, the types are the reference.

## 1. Assets: `src/assets/<slug>/`

One folder per case, named after its slug. Import every image from the content module (never from
`public/`), so Astro fingerprints, resizes and ships only what a page uses.

- **Hero image**: the project's main screen or mockup. A 16:9 source works best. It is also what the Contact monitor shows unless you choose otherwise (§7).
- **Screenshots**: any shape and format (desktop, phone, square, ultrawide; PNG, JPEG, WebP). Each
  window follows the image's original ratio in the desktop and in its maximized state. Supply
  the largest original to allow Astro to generate smaller variants that preserve the original ratio.
The template owns the Problem cat poster and torn edges, the Contact room and portrait, the skyline,
and the brand and pixel decoration.

## 2. Content: `src/content/projects/<slug>.ts`

Export one `CaseStudy`:

| Field | Required | What it is |
| --- | --- | --- |
| `slug` | yes | The URL segment; lowercase words joined by hyphens (`sales-portal`). |
| `content.pt`, `content.en` | yes | One `CaseContent` per language: `title` and `description` (page metadata), plus one entry for **every** canonical section. |
| `screenshots` | with `capturas` | The captures, in display order (§5). |
| `resource` | no | The Architecture section's external link (§6). Without it, no link and no empty space. |

Section ids and their content key (in `content.pt` / `content.en`):

| Id | Content | Notes |
| --- | --- | --- |
| `visao-geral` | `hero` | headline, description, CTA, image, technology `stack` and overlapping `log` |
| `resumo` | `summary` | headline, lead, role, facts panel with links (`repository` / `readme` / `live`) |
| `problema` | `problem` | intro and `points` (any number, each with a contextual icon) over the shared poster |
| `solucao` | `solution` | ordered steps, each with a contextual icon |
| `capturas` | `study.screenshots` | the mini desktop; any number of captures |
| `arquitetura` | `architecture` | source-backed pipeline stages, relationships, and a valid initial stage |
| `implementacao` | `implementation` | cards (any number) with contextual icon, title, text and step sequence |
| `resultados` | `results` | outcome checks, optional verified `figures`, the terminal's command and status lines |
| `contato` | `contact` | question (`headline`), `lead`, optional `monitor`. Labels and destinations are universal. |

The section sequence comes from `caseSectionIds` in `src/i18n.ts`. Fictional fixture routes can
exercise a subset. The published registry requires the full sequence.

Headlines are `Inline[][]`: lines of runs, where `{ text, accent: true }` paints a run in the
accent. Text that names the project (window titles, log lines, terminal status) belongs in the
content, never in a component.

The Hero marquee takes technology IDs from `src/art/logos.ts`. An existing icon only needs its ID
in `hero.stack.items`. To add a technology, give the registry a canonical ID, a display name, and
16×16 pixel layers with neutral and brand palettes.

**Contextual icons.** Problem points, Solution steps, Implementation cards and the context of each
Architecture stage take any icon ID of the shared pixel registry (`ContextIcon`, the names in
`src/art/icons.ts`); pick the one whose meaning fits the item. They are drawn in the section's own
treatment (white or violet), never as technology logos, which stay a separate set (`LogoName`).
A name outside the registry is a type error and also fails the build.

**Variable counts.** Problem and Implementation arrange any number of items from the content alone
(`src/components/card-grid.ts`): cards keep their full-row width, rows hold up to three Problem
panels (desktop) or four Implementation windows (desktop; two on tablet), a count that fills no row
evenly ends on a centred row (5 → 3 + 2), and 4 Problem points form two by two. The Implementation
bus is drawn only behind a single row.

**Results without invented numbers.** The checks are the qualitative evidence every case gives.
`figures` is optional: omit it when the project has no verified measurement, and the terminal shows
the checks alone (no empty pane). When present it lists at least one figure, each with a value and a
label. Terminal copy can be an explicitly illustrative inventory of verified deliverables. Figures
can be short values or factual counts of deliverables. Avoid unmeasured business metrics. The
reviewed figures of each published case are listed in `tests/e2e/case-facts.test.mjs`: a new or
changed figure needs a source (note it in the record's header comment) and an entry there.

## 3. Register it: `src/content/cases.ts`

```ts
import { dashboardBling } from './projects/dashboard-bling';
import { fabricaEcommerce } from './projects/fabrica-ecommerce';
import { salesPortal } from './projects/sales-portal';

export const publishedCases: readonly CaseStudy[] = [dashboardBling, fabricaEcommerce, salesPortal].map(validatePublishedCase);
```

The registry rejects duplicate slugs. `validatePublishedCase` checks both locales and the data needed
by the mandatory components. The structural checks in `src/content/validation.ts` run for every
case, fixtures included, and fail the build with the exact field:

- icon and logo names resolve in their registries;
- Architecture stage IDs are unique per language, and PT and EN list the same stages in the same
  order, with the same `next` links and the same `defaultId` (which must be one of the stages).
  Tabs, names and descriptions are translated freely; only the IDs are structure;
- Results has checks with a title and detail, a terminal command and status lines, and well-formed
  figures when it has any.

## 4. Slug → routes

`/projects/<slug>` (PT, the default locale) and `/en/projects/<slug>` (EN), both generated by
`getStaticPaths()` in `src/pages/projects/[slug].astro` and `src/pages/en/projects/[slug].astro`.
An unregistered slug has no page (404). Changing a published slug changes its URLs: update the
portfolio's links too. The root route redirects to Dashboard Bling while the project index is pending.

## 5. PT and EN

Both languages are mandatory for every canonical section. Validation stops the build naming the
missing key (`section "resultados" needs content.en.results`). Keep the same facts in both. Section
labels, buttons and the desktop's words come from `src/i18n.ts` and `src/content/chrome.ts`, already
translated. The Contact question, its choice labels and window title are drawn in the project's
5×7 pixel font: the build fails on a character it does not draw (accents of PT/EN are covered).

## 6. Screenshots

Add one entry per capture in the `screenshots` array.

```ts
screenshots: [
  {
    id: 'sales-overview', // lowercase-hyphenated; shown as the file name (sales-overview.webp)
    image: salesOverview, // imported from src/assets/<slug>/
    title: { pt: 'Visão geral de vendas', en: 'Sales overview' },
    context: { pt: 'Painel completo', en: 'Whole dashboard' },
    description: { pt: '…', en: '…' },
    alt: { pt: '…', en: '…' },
  },
],
```

Ids must be unique and not `spider`, `folder-shots` or `folder-games` (the desktop's own windows).
Captures tile automatically in a fixed desktop. The first capture gets a larger size budget when
space permits. The preview and inspection terminal use the localized title, context, and description.
The shared desktop handles placement and interaction for every case, including its three
applications (Paint, the simulated command prompt and Spider Solitaire), whose labels live in
`src/content/chrome.ts`: a case never adds desktop strings or components of its own.

Architecture stages accept a contextual pixel icon ID, or `{ context: iconId, technology: logoId }`
to pair it with a logo from the shared logo registry. The selector draws these logos in brand colors.
Add `companion: anotherLogoId` when one stage represents two technologies, such as HTML and CSS.
Implementation cards take the same 12×12 contextual icon IDs from `src/art/icons.ts`.

## 7. External link (Architecture)

```ts
resource: { type: 'github', url: 'https://github.com/<owner>/<repo>' },
```

`type` is `github`, `behance`, `documentation`, `live` or `external`; it picks the default label
(`resourceLabels` in `i18n.ts`) and glyph. Optional `label: { pt, en }` (both languages) and `icon`
override them. The URL must be absolute http(s). The link only shows with the `arquitetura` section.

## 8. Contact monitor

The monitor in the Contact room shows the hero image by default (the same file, no extra download).
In `content.<locale>.contact`:

- `monitor: someImage` shows another image (import it from the case's folder);
- `monitor: false` leaves the screen blank.

Never put a made-up screenshot there. The room, portrait, skyline and the two choices (links to the
portfolio) are shared and need nothing from the case.

## 9. Validate and build

```sh
pnpm check            # types and Astro diagnostics
pnpm build            # production dist/: the new pages are listed in the output
pnpm dev              # http://localhost:4323/projects/<slug> and /en/projects/<slug>
```

Look at both languages at a phone width (375) and a laptop (1366×768, 1440×900): every section,
the header's section menu, the language switch (it keeps the section), the screenshot desktop and
the Contact link landing on the final screen.

Then the regression suite (see `tests/README.md`):

```sh
pnpm build:fixtures   # stop any running preview first on Windows (it locks dist-fixtures/)
pnpm preview:fixtures # serves dist-fixtures/ on :4323
pnpm test:e2e         # in a second terminal
```

The suite exercises both published cases and the isolated fixtures.
Add tests only for behaviour the new case introduces.

## 10. Production and fixture isolation

Fixtures (`src/content/fixtures/`, `src/assets/fixtures/`) are fictional and exist only in
`pnpm dev` and `pnpm build:fixtures` (`dist-fixtures/`). A real case goes in `projects/` and
`publishedCases`, never in the fixtures list. After `pnpm build`, `tests/e2e/build-output.test.mjs`
checks that `dist/` holds the published cases and no fixture page, image or test code:

```sh
node --test tests/e2e/build-output.test.mjs
```

## 11. What should not change

A new case needs no edit to `CaseStudy.astro`, the section components, `CaseLayout.astro`, the
header/footer, `Gallery.astro`, `Contact.astro`, the route pages or `i18n.ts`. If one seems
necessary, the need is probably a new shared capability: do it as its own feature branch, with the
component taking the new content through `types.ts`.

A genuinely new section is: a component in `src/components/`, an id and labels in `src/i18n.ts`, a
content type in `types.ts`, an entry in `validateCase`'s `needs`, and a `case` in `CaseStudy.astro`.

## 12. Working examples

Every file in `src/content/projects/` is a complete bilingual record, and every one carries figures counted from its source (code, configuration or deliverables). `api-pedidos.ts`, `crm-bling.ts` and `emmanuel-portfolio.ts` show how a migrated case records, in its header comment, what was checked against the source, what was left out, and the provenance of claims that could not be verified.

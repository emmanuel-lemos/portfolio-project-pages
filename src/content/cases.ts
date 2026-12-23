/**
 * The project registry: every case study the site builds, one page per case and language.
 *
 * To add a case: create `projects/<slug>.ts` exporting a `CaseStudy`, put its images in
 * `src/assets/<slug>/`, and add it to `publishedCases` below. The routes, navigation, language switch
 * and metadata follow from the definition. Validation requires the full template in both languages.
 *
 * Fixtures (fictional cases for development and tests) are added only in `astro dev` and in the
 * `fixtures` build mode (`pnpm build:fixtures`); a production build never contains them.
 */
import { pixelIconNames } from '../art/icons';
import { logoNames } from '../art/logos';
import { pixelSupports } from '../art/pixels';
import { contactLabels, caseSectionIds, locales, type SectionId } from '../i18n';
import { apiPedidos } from './projects/api-pedidos';
import { crmBling } from './projects/crm-bling';
import { dashboardBling } from './projects/dashboard-bling';
import { emmanuelPortfolio } from './projects/emmanuel-portfolio';
import { fabricaEcommerce } from './projects/fabrica-ecommerce';
import type { CaseContent, CaseStudy, FixtureCase } from './types';
import { iconIssues, pipelineIssues, resultsIssues } from './validation';

export type * from './types';

/** Builds that include the fixtures. */
export const withFixtures = import.meta.env.DEV || import.meta.env.MODE === 'fixtures';

// Imported only when needed, so a production build neither renders nor bundles them (nor their images).
const fixtures: FixtureCase[] = withFixtures
  ? await Promise.all([import('./fixtures/sample-case'), import('./fixtures/sample-galleries'), import('./fixtures/sample-cardinality')]).then(([{ sampleCase }, { sampleGallery2, sampleGallery6, sampleGallery12, sampleGalleryMixed }, { cardinalityCases }]) => [
      sampleCase,
      sampleGallery2,
      sampleGallery6,
      sampleGallery12,
      sampleGalleryMixed,
      ...cardinalityCases,
    ])
  : [];

/** What each section needs from the case, per language (content key) or for the whole case. */
const needs: Record<SectionId, { content?: keyof CaseContent; check?: (study: CaseStudy | FixtureCase) => boolean; what?: string } | null> = {
  'visao-geral': { content: 'hero' },
  resumo: { content: 'summary' },
  problema: { content: 'problem' },
  solucao: { content: 'solution' },
  capturas: { check: (study) => Boolean(study.screenshots?.length), what: 'screenshots' },
  arquitetura: { content: 'architecture' },
  implementacao: { content: 'implementation' },
  resultados: { content: 'results' },
  aprendizados: null, // reserved: no section component yet
  contato: { content: 'contact' },
};

/** Window ids the screenshot desktop uses itself; a capture may not take one. */
export const RESERVED_WINDOW_IDS = ['spider', 'folder-shots', 'folder-games'];
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Throws (failing the build) when a case is not renderable as declared. */
function validateCase<T extends CaseStudy | FixtureCase>(study: T, sections: readonly SectionId[]): T {
  const fail = (problem: string) => {
    throw new Error(`Case study "${study.slug}": ${problem}`);
  };
  if (!ID.test(study.slug)) fail('the slug must be lowercase words joined by hyphens');
  if (!sections.length) fail('it lists no sections');
  if (new Set(sections).size !== sections.length) fail('a section is listed twice');
  for (const id of sections) {
    const need = needs[id];
    if (!need) fail(`section "${id}" has no component yet`);
    if (need?.check && !need.check(study)) fail(`section "${id}" needs ${need.what}`);
    for (const locale of locales) {
      if (need?.content && !study.content[locale]?.[need.content]) fail(`section "${id}" needs content.${locale}.${need.content}`);
    }
  }
  const shots = study.screenshots ?? [];
  for (const { id } of shots) {
    if (!ID.test(id)) fail(`screenshot id "${id}" must be lowercase words joined by hyphens`);
    if (RESERVED_WINDOW_IDS.includes(id)) fail(`screenshot id "${id}" is reserved by the desktop`);
  }
  if (new Set(shots.map(({ id }) => id)).size !== shots.length) fail('two screenshots share an id');
  // Icons resolve in their registries; Architecture stages and Results hold together in every language.
  const registry = { icons: new Set<string>(pixelIconNames), logos: new Set<string>(logoNames) };
  const issues = locales.flatMap((locale) => iconIssues(study.content[locale] ?? {}, locale, registry));
  if (sections.includes('arquitetura')) issues.push(...pipelineIssues(Object.fromEntries(locales.map((locale) => [locale, study.content[locale]?.architecture?.pipeline]))));
  if (sections.includes('resultados')) issues.push(...locales.flatMap((locale) => resultsIssues(study.content[locale]?.results, locale)));
  if (issues.length) fail(issues.join('; '));
  // Contact sets its question, its choices and its window title in the pixel font.
  for (const locale of locales) {
    const contact = study.content[locale].contact;
    if (!contact) continue;
    const texts = [contact.headline.flat().map((run) => run.text).join(' '), contactLabels[locale].primary, contactLabels[locale].secondary];
    const bad = texts.join('').split('').filter((char) => !pixelSupports(char));
    if (bad.length) fail(`content.${locale}.contact uses characters the pixel font does not draw: ${[...new Set(bad)].join(' ')}`);
  }
  if (study.contactScene) {
    const { room, portrait, screen } = study.contactScene;
    for (const [name, { sheet, still, frames }] of [['room', room], ['portrait', portrait]] as const) {
      if (!Number.isInteger(frames) || frames < 1 || sheet.width !== still.width * frames || sheet.height !== still.height) {
        fail(`the contact scene's ${name} sheet must be ${frames} frames the size of its still, in one row`);
      }
    }
    if (screen.x < 0 || screen.y < 0 || screen.x + screen.width > room.still.width || screen.y + screen.height > room.still.height) {
      fail("the contact scene's screen must lie inside the room frame");
    }
    const backdrop = study.contactScene.backdrop;
    if (backdrop && (!Number.isInteger(backdrop.scale) || backdrop.scale < 1 || backdrop.image.width % backdrop.scale || backdrop.image.height % backdrop.scale)) {
      fail("the contact scene's backdrop must be a whole number of art pixels at its scale");
    }
  }
  if (study.resource) {
    const { url, label } = study.resource;
    if (!/^https?:\/\/[^/\s]+/.test(url) || !URL.canParse(url)) fail(`resource URL "${url}" must be an absolute http(s) URL`);
    if (label && locales.some((locale) => !label[locale]?.trim())) fail('the resource label needs every language');
  }
  return study;
}

export function validatePublishedCase(study: CaseStudy): CaseStudy {
  const fail = (field: string) => {
    throw new Error(`Case study "${study.slug}": published template requires ${field}`);
  };
  if (study.sections !== undefined) fail('the canonical section sequence (omit sections from the record)');
  validateCase(study, caseSectionIds);
  for (const locale of locales) {
    const content = study.content[locale];
    const prefix = `content.${locale}.`;
    if (!content.title?.trim() || !content.description?.trim()) fail(prefix + 'title and description');
    if (!content.hero.log?.title?.trim() || !content.hero.log.lines?.length) fail(prefix + 'hero.log with a title and lines');
    if (!content.hero.stack?.items?.length) fail(prefix + 'hero.stack.items');
    // Stage IDs, the default stage and the Results contract are checked by validateCase above.
    if (!content.problem.points?.length) fail(prefix + 'problem.points');
    if (!content.solution.steps?.length) fail(prefix + 'solution.steps');
    if (!content.implementation.cards?.length) fail(prefix + 'implementation.cards');
  }
  return study;
}

export const publishedCases: readonly CaseStudy[] = [dashboardBling, fabricaEcommerce, apiPedidos, crmBling, emmanuelPortfolio].map(validatePublishedCase);

function register(list: readonly (CaseStudy | FixtureCase)[]): (CaseStudy | FixtureCase)[] {
  const slugs = list.map((study) => study.slug);
  const twice = slugs.find((slug, i) => slugs.indexOf(slug) !== i);
  if (twice) throw new Error(`Case study slug "${twice}" is registered twice`);
  return [...list];
}

export const cases = register([...publishedCases, ...fixtures.map((study) => validateCase(study, study.sections))]);

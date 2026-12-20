/**
 * The project registry: every case study the site builds, one page per case and language.
 *
 * To add a case: create `projects/<slug>.ts` exporting a `CaseStudy`, put its images in
 * `src/assets/<slug>/`, and add it to `publishedCases` below. The routes, navigation, language switch
 * and metadata follow from the definition; `validateCase` stops the build if a listed section has
 * no content in a language.
 *
 * Fixtures (fictional cases for development and tests) are added only in `astro dev` and in the
 * `fixtures` build mode (`pnpm build:fixtures`); a production build never contains them.
 */
import { pixelSupports } from '../art/pixels';
import { locales, type SectionId } from '../i18n';
import { dashboardBling } from './projects/dashboard-bling';
import type { CaseContent, CaseStudy } from './types';

export type * from './types';

/** Builds that include the fixtures. */
export const withFixtures = import.meta.env.DEV || import.meta.env.MODE === 'fixtures';

export const publishedCases: readonly CaseStudy[] = [dashboardBling];
// Imported only when needed, so a production build neither renders nor bundles them (nor their images).
const fixtures: CaseStudy[] = withFixtures
  ? await Promise.all([import('./fixtures/sample-case'), import('./fixtures/sample-galleries')]).then(([{ sampleCase }, { sampleGallery2, sampleGallery6, sampleGalleryMixed }]) => [
      sampleCase,
      sampleGallery2,
      sampleGallery6,
      sampleGalleryMixed,
    ])
  : [];

/** What each section needs from the case, per language (content key) or for the whole case. */
const needs: Record<SectionId, { content?: keyof CaseContent; check?: (study: CaseStudy) => boolean; what?: string } | null> = {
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
export function validateCase(study: CaseStudy): CaseStudy {
  const fail = (problem: string) => {
    throw new Error(`Case study "${study.slug}": ${problem}`);
  };
  if (!ID.test(study.slug)) fail('the slug must be lowercase words joined by hyphens');
  if (!study.sections.length) fail('it lists no sections');
  if (new Set(study.sections).size !== study.sections.length) fail('a section is listed twice');
  for (const id of study.sections) {
    const need = needs[id];
    if (!need) fail(`section "${id}" has no component yet`);
    if (need?.check && !need.check(study)) fail(`section "${id}" needs ${need.what}`);
    for (const locale of locales) {
      if (need?.content && !study.content[locale][need.content]) fail(`section "${id}" needs content.${locale}.${need.content}`);
    }
  }
  const shots = study.screenshots ?? [];
  for (const { id } of shots) {
    if (!ID.test(id)) fail(`screenshot id "${id}" must be lowercase words joined by hyphens`);
    if (RESERVED_WINDOW_IDS.includes(id)) fail(`screenshot id "${id}" is reserved by the desktop`);
  }
  if (new Set(shots.map(({ id }) => id)).size !== shots.length) fail('two screenshots share an id');
  // Contact sets its question, its choices and its window title in the pixel font.
  for (const locale of locales) {
    const contact = study.content[locale].contact;
    if (!contact) continue;
    const texts = [contact.headline.flat().map((run) => run.text).join(' '), contact.primaryLabel, contact.secondaryLabel];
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

function register(list: readonly CaseStudy[]): CaseStudy[] {
  const slugs = list.map((study) => study.slug);
  const twice = slugs.find((slug, i) => slugs.indexOf(slug) !== i);
  if (twice) throw new Error(`Case study slug "${twice}" is registered twice`);
  return list.map(validateCase);
}

export const cases: CaseStudy[] = register(withFixtures ? [...publishedCases, ...fixtures] : publishedCases);

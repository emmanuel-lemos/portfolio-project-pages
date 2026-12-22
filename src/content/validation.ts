/**
 * Structural checks of case content. This module has no runtime imports, so the tests load it
 * directly (`node --test` strips the types); content/cases.ts runs the same checks at build time and
 * fails the build on any issue. Each check returns readable issues, empty when the content is sound.
 */
import type { ArchitecturePipeline, CaseContent, HeroContent, ResultsContent } from './types';

/** One language's content as published cases and fixtures both provide it (any section may be absent). */
type SectionContent = Partial<Omit<CaseContent, 'hero'>> & { hero?: HeroContent };

type Issues = string[];
const q = (value: unknown) => JSON.stringify(value);
const blank = (value: unknown) => typeof value !== 'string' || !value.trim();

/**
 * Architecture stage IDs are structure, not copy: within a language they are unique and the default
 * is one of them; across languages every pipeline lists the same stages, in the same order, with the
 * same connectors, and opens on the same stage. Tabs, names and descriptions are free to differ.
 */
export function pipelineIssues(pipelines: Readonly<Record<string, ArchitecturePipeline | undefined>>): Issues {
  const issues: Issues = [];
  const present = Object.entries(pipelines).filter((entry): entry is [string, ArchitecturePipeline] => Boolean(entry[1]));
  for (const [locale, pipeline] of present) {
    const at = `content.${locale}.architecture.pipeline`;
    const ids = (pipeline.items ?? []).map(({ id }) => id);
    if (!ids.length) {
      issues.push(`${at} lists no stages`);
      continue;
    }
    if (ids.some(blank)) issues.push(`${at} has a stage without an id`);
    const repeated = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
    if (repeated.length) issues.push(`${at} repeats stage id ${repeated.map(q).join(', ')}`);
    if (!ids.includes(pipeline.defaultId)) issues.push(`${at}.defaultId ${q(pipeline.defaultId)} is not one of its stages (${ids.map(q).join(', ')})`);
  }
  const [reference, ...others] = present;
  if (!reference) return issues;
  const [base, basePipeline] = reference;
  const baseIds = (basePipeline.items ?? []).map(({ id }) => id);
  for (const [locale, pipeline] of others) {
    const at = `content.${locale}.architecture.pipeline`;
    const ids = (pipeline.items ?? []).map(({ id }) => id);
    const missing = baseIds.filter((id) => !ids.includes(id));
    const extra = ids.filter((id) => !baseIds.includes(id));
    if (missing.length) issues.push(`${at} is missing stage ${missing.map(q).join(', ')} that content.${base} has`);
    if (extra.length) issues.push(`${at} has stage ${extra.map(q).join(', ')} that content.${base} does not`);
    if (!missing.length && !extra.length && ids.join('\n') !== baseIds.join('\n')) {
      issues.push(`${at} orders its stages ${ids.map(q).join(' → ')}, content.${base} ${baseIds.map(q).join(' → ')}`);
    }
    if (!missing.length && !extra.length) {
      const connectors = (list: ArchitecturePipeline['items']) => new Map(list.map(({ id, next }) => [id, next ?? 'none']));
      const mine = connectors(pipeline.items);
      const theirs = connectors(basePipeline.items);
      const differing = baseIds.filter((id) => mine.get(id) !== theirs.get(id));
      if (differing.length) issues.push(`${at} links stage ${differing.map(q).join(', ')} differently from content.${base} (next)`);
    }
    if (pipeline.defaultId !== basePipeline.defaultId) {
      issues.push(`${at}.defaultId ${q(pipeline.defaultId)} differs from content.${base} (${q(basePipeline.defaultId)})`);
    }
  }
  return issues;
}

/** The registries an icon reference must resolve in: contextual pixel glyphs and technology logos. */
export interface IconRegistry {
  icons: ReadonlySet<string>;
  logos: ReadonlySet<string>;
}

/**
 * Every contextual glyph (Problem, Solution, Implementation, Architecture context) names an icon of
 * the shared pixel registry, and every technology reference (hero stack, Architecture technology and
 * companion) names a logo. TypeScript already enforces this for typed records; this catches anything
 * that reaches the build untyped, so a bad name fails the build instead of drawing an empty glyph.
 */
export function iconIssues(content: SectionContent, locale: string, { icons, logos }: IconRegistry): Issues {
  const issues: Issues = [];
  const at = `content.${locale}`;
  const icon = (where: string, name: unknown) => {
    if (typeof name !== 'string' || !icons.has(name)) issues.push(`${at}.${where} uses ${q(name)}, which is not a registered pixel icon`);
  };
  const logo = (where: string, name: unknown) => {
    if (typeof name !== 'string' || !logos.has(name)) issues.push(`${at}.${where} uses ${q(name)}, which is not a registered technology logo`);
  };
  content.problem?.points?.forEach((point, i) => icon(`problem.points[${i}].icon`, point.icon));
  content.solution?.steps?.forEach((step, i) => icon(`solution.steps[${i}].icon`, step.icon));
  content.implementation?.cards?.forEach((card, i) => icon(`implementation.cards[${i}].icon`, card.icon));
  content.hero?.stack?.items?.forEach((item, i) => logo(`hero.stack.items[${i}]`, item));
  content.architecture?.pipeline?.items?.forEach((item, i) => {
    const where = `architecture.pipeline.items[${i}].icon`;
    if (typeof item.icon === 'string') return icon(where, item.icon);
    icon(`${where}.context`, item.icon?.context);
    logo(`${where}.technology`, item.icon?.technology);
    if (item.icon?.companion !== undefined) logo(`${where}.companion`, item.icon.companion);
  });
  return issues;
}

/**
 * Results: at least one check, each with a status line and its detail, and the terminal's command
 * and status lights. Figures are optional; a case without verified numbers omits the field, and a
 * case that lists figures gives each a value and a label.
 */
export function resultsIssues(results: ResultsContent | undefined, locale: string): Issues {
  const at = `content.${locale}.results`;
  if (!results) return [`${at} is missing`];
  const issues: Issues = [];
  if (!results.checks?.length) issues.push(`${at}.checks lists no checks`);
  results.checks?.forEach(({ title, detail }, i) => {
    if (blank(title) || blank(detail)) issues.push(`${at}.checks[${i}] needs a title and a detail`);
  });
  if (results.figures !== undefined) {
    if (!Array.isArray(results.figures) || !results.figures.length) issues.push(`${at}.figures is empty: omit it when there are no verified figures`);
    else results.figures.forEach(({ value, label }, i) => {
      if (blank(value) || blank(label)) issues.push(`${at}.figures[${i}] needs a value and a label`);
    });
  }
  if (blank(results.terminal?.command) || !results.terminal?.status?.length) issues.push(`${at}.terminal needs a command and status lines`);
  return issues;
}

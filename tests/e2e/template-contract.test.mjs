/**
 * The universal template's content contract, checked without a browser: the same functions
 * content/cases.ts runs at build time (src/content/validation.ts), and the card arrangement the
 * Problem and Implementation sections derive from their item counts (src/components/card-grid.ts).
 * Both modules have no runtime imports, so Node loads them directly (types stripped).
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { iconIssues, pipelineIssues, resultsIssues } from '../../src/content/validation.ts';
import { cardGrid } from '../../src/components/card-grid.ts';
import { pixelIconNames } from '../../src/art/icons.ts';
import { logoNames } from '../../src/art/logos.ts';

const stage = (id, text, next) => ({ id, icon: 'pipeline', tab: text, name: text, role: text, text, points: [text], tags: [], ...(next ? { next } : {}) });
const pipeline = (items, defaultId) => ({ label: 'Pipeline', file: 'pipeline.log', defaultId, items });
// Valid bilingual data: same structure, translated copy.
const pt = () => pipeline([stage('erp', 'Origem', 'then'), stage('python', 'Processamento', 'then'), stage('sheets', 'Planilha')], 'python');
const en = () => pipeline([stage('erp', 'Source', 'then'), stage('python', 'Processing', 'then'), stage('sheets', 'Spreadsheet')], 'python');
const only = (issues, pattern) => {
  assert.equal(issues.length, 1, `exactly one issue expected, got: ${issues.join(' | ')}`);
  assert.match(issues[0], pattern);
};

describe('Architecture stages across languages (F-16)', () => {
  test('valid bilingual data passes, whatever the translated copy says', () => {
    assert.deepEqual(pipelineIssues({ pt: pt(), en: en() }), []);
  });

  test('a stage missing in one language names the stage and both languages', () => {
    const english = en();
    english.items = english.items.filter(({ id }) => id !== 'sheets');
    only(pipelineIssues({ pt: pt(), en: english }), /content\.en\.architecture\.pipeline is missing stage "sheets" that content\.pt has/);
  });

  test('an extra stage in one language is reported as well', () => {
    const english = en();
    english.items.push(stage('looker', 'Dashboard'));
    only(pipelineIssues({ pt: pt(), en: english }), /content\.en\.architecture\.pipeline has stage "looker" that content\.pt does not/);
  });

  test('a duplicate stage id within a language fails', () => {
    const portuguese = pt();
    portuguese.items.push(stage('erp', 'Outra origem'));
    const issues = pipelineIssues({ pt: portuguese, en: en() });
    assert.ok(issues.some((issue) => /content\.pt\.architecture\.pipeline repeats stage id "erp"/.test(issue)), issues.join(' | '));
  });

  test('a default that is not one of the stages fails', () => {
    const issues = pipelineIssues({ pt: pipeline(pt().items, 'missing'), en: pipeline(en().items, 'missing') });
    assert.ok(issues.some((issue) => /content\.pt\.architecture\.pipeline\.defaultId "missing" is not one of its stages \("erp", "python", "sheets"\)/.test(issue)), issues.join(' | '));
    assert.ok(issues.some((issue) => /content\.en\.architecture\.pipeline\.defaultId "missing" is not one of its stages/.test(issue)), issues.join(' | '));
  });

  test('divergent default selections fail', () => {
    only(pipelineIssues({ pt: pt(), en: pipeline(en().items, 'erp') }), /content\.en\.architecture\.pipeline\.defaultId "erp" differs from content\.pt \("python"\)/);
  });

  test('the same stages in another order, or linked differently, fail', () => {
    const english = en();
    english.items.reverse();
    assert.ok(pipelineIssues({ pt: pt(), en: english }).some((issue) => /orders its stages "sheets" → "python" → "erp", content\.pt "erp" → "python" → "sheets"/.test(issue)));
    const linked = en();
    linked.items[0].next = 'and';
    only(pipelineIssues({ pt: pt(), en: linked }), /content\.en\.architecture\.pipeline links stage "erp" differently from content\.pt \(next\)/);
  });

  test('a language without the section is not compared', () => {
    assert.deepEqual(pipelineIssues({ pt: pt(), en: undefined }), []);
  });
});

describe('Contextual icons resolve in the shared registries (F-04)', () => {
  const registry = { icons: new Set(pixelIconNames), logos: new Set(logoNames) };
  const content = () => ({
    problem: { points: [{ icon: 'catalog', title: 't', text: 't' }] },
    solution: { steps: [{ icon: 'storefront', title: 't', text: 't' }] },
    implementation: { cards: [{ icon: 'access-key', title: 't', text: 't', sequence: [] }] },
    architecture: { pipeline: pipeline([{ ...stage('erp', 'x'), icon: { context: 'erp', technology: 'bling', companion: 'python' } }], 'erp') },
    hero: { stack: { label: 'x', items: ['python', 'figma'] } },
  });

  test('any registered pixel icon is accepted in Problem, Solution and Implementation', () => {
    assert.deepEqual(iconIssues(content(), 'pt', registry), []);
    for (const icon of pixelIconNames) {
      const c = content();
      c.problem.points[0].icon = c.solution.steps[0].icon = icon;
      assert.deepEqual(iconIssues(c, 'pt', registry), [], icon);
    }
  });

  test('an unknown contextual icon fails with its exact location', () => {
    const c = content();
    c.problem.points[0].icon = 'not-an-icon';
    c.solution.steps[0].icon = 'python'; // a technology logo is not a contextual glyph
    assert.deepEqual(iconIssues(c, 'en', registry), [
      'content.en.problem.points[0].icon uses "not-an-icon", which is not a registered pixel icon',
      'content.en.solution.steps[0].icon uses "python", which is not a registered pixel icon',
    ]);
  });

  test('technology references must be logos, never contextual glyphs', () => {
    const c = content();
    c.architecture.pipeline.items[0].icon.technology = 'catalog';
    c.hero.stack.items.push('unknown-tool');
    assert.deepEqual(iconIssues(c, 'pt', registry), [
      'content.pt.hero.stack.items[2] uses "unknown-tool", which is not a registered technology logo',
      'content.pt.architecture.pipeline.items[0].icon.technology uses "catalog", which is not a registered technology logo',
    ]);
  });
});

describe('Results without invented metrics (F-05)', () => {
  const results = (extra = {}) => ({
    headline: [[{ text: 'R' }]],
    lead: 'l',
    checks: [{ title: 'Delivered', detail: 'A qualitative outcome.' }],
    terminal: { command: 'run', status: ['step'] },
    ...extra,
  });

  test('qualitative-only, quantitative and mixed results are valid', () => {
    assert.deepEqual(resultsIssues(results(), 'pt'), []);
    assert.deepEqual(resultsIssues(results({ figures: [{ value: '3', label: 'channels' }] }), 'pt'), []);
    assert.deepEqual(resultsIssues(results({ figures: [{ value: '3', label: 'a' }, { value: '2', label: 'b' }, { value: '1', label: 'c' }, { value: '9', label: 'd' }] }), 'en'), []);
  });

  test('an empty figures list is rejected: omit the field instead', () => {
    only(resultsIssues(results({ figures: [] }), 'pt'), /content\.pt\.results\.figures is empty: omit it when there are no verified figures/);
  });

  test('malformed figures, checks and terminal content are rejected', () => {
    only(resultsIssues(results({ figures: [{ value: '4', label: ' ' }] }), 'en'), /content\.en\.results\.figures\[0\] needs a value and a label/);
    only(resultsIssues(results({ checks: [] }), 'pt'), /content\.pt\.results\.checks lists no checks/);
    only(resultsIssues(results({ checks: [{ title: 'ok', detail: '' }] }), 'pt'), /content\.pt\.results\.checks\[0\] needs a title and a detail/);
    only(resultsIssues(results({ terminal: { command: '', status: [] } }), 'pt'), /content\.pt\.results\.terminal needs a command and status lines/);
    only(resultsIssues(undefined, 'en'), /content\.en\.results is missing/);
  });
});

describe('Card arrangement derived from the item count (F-03)', () => {
  const shape = (count, max) => {
    const { columns, rows, remainder } = cardGrid(count, max);
    return `${columns}x${rows}${remainder ? `+${remainder}` : ''}`;
  };

  test('Problem (up to three per row): 1, 2, 3 in one row; 4 as two by two; 5 as three and two; 6 as two rows of three', () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6].map((n) => shape(n, 3)), ['1x1', '2x1', '3x1', '2x2', '3x2+2', '3x2']);
  });

  test('Implementation desktop (up to four per row): 1 to 4 in one row; 5 as three and two; 6 as two rows of three', () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6].map((n) => shape(n, 4)), ['1x1', '2x1', '3x1', '4x1', '3x2+2', '3x2']);
  });

  test('Implementation tablet (two per row): odd counts end on one centred window', () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6].map((n) => shape(n, 2)), ['1x1', '2x1', '2x2+1', '2x2', '2x3+1', '2x3']);
  });

  test('full rows whenever some column count allows them, otherwise the fullest possible last row', () => {
    for (const max of [3, 4]) {
      const options = Array.from({ length: max - 1 }, (_, i) => max - i); // max … 2
      for (let n = max + 1; n <= 24; n++) {
        const { columns, remainder } = cardGrid(n, max);
        const fills = options.some((c) => n % c === 0);
        if (fills) assert.equal(remainder, 0, `${n} of ${max}: ${columns} columns leave ${remainder}`);
        else assert.equal(remainder, Math.max(...options.map((c) => n % c)), `${n} of ${max}: ${columns} columns leave ${remainder}`);
      }
    }
  });
});

/**
 * FICTIONAL fixture cases (development and tests only) for the template's variable content: case N
 * has N Problem points, N Implementation cards and N Results checks, N from 1 to 6. Odd cases are
 * qualitative only (no Results figures); even ones read out N / 2 placeholder figures, labelled as
 * placeholders. Every word here is sample copy: no real project, no measured value.
 */
import type { PixelIconName } from '../../art/icons';
import type { FixtureCase } from '../types';

const glyphs: PixelIconName[] = ['platforms', 'targets', 'messages', 'catalog', 'manual', 'storefront'];
const ordinal = {
  pt: ['Primeiro', 'Segundo', 'Terceiro', 'Quarto', 'Quinto', 'Sexto'],
  en: ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth'],
};
// One longer text per case, so wrapping and equal heights are exercised, not just the count.
const longer = {
  pt: ' Este item tem um texto um pouco mais longo, para verificar a quebra de linha e as alturas iguais na mesma fileira.',
  en: ' This item has a slightly longer text, to check line wrapping and equal heights within a row.',
};

const cardinalityCase = (count: number): FixtureCase => {
  const items = (locale: 'pt' | 'en') =>
    Array.from({ length: count }, (_, i) => ({
      icon: glyphs[i % glyphs.length],
      name: `${ordinal[locale][i]} item`,
      text: (locale === 'pt' ? `Texto de exemplo do item ${i + 1}.` : `Sample text for item ${i + 1}.`) + (i === count - 1 ? longer[locale] : ''),
    }));
  const figures = (locale: 'pt' | 'en') =>
    count % 2
      ? undefined
      : Array.from({ length: count / 2 }, (_, i) => ({ value: String(i + 1).padStart(2, '0'), label: locale === 'pt' ? 'Valor fictício' : 'Placeholder value' }));
  return {
    slug: `sample-cardinality-${count}`,
    sections: ['problema', 'implementacao', 'resultados'],
    content: {
      pt: {
        title: `Caso de exemplo com ${count} itens — Project Pages`,
        description: `Fixture fictícia: ${count} pontos, ${count} cartões e ${count} verificações.`,
        problem: {
          headline: [[{ text: 'Um problema' }], [{ text: `com ${count} pontos.`, accent: true }]],
          intro: 'Conteúdo fictício para testar a seção com outra quantidade de pontos.',
          points: items('pt').map(({ icon, name, text }) => ({ icon, title: name, text })),
        },
        implementation: {
          headline: [[{ text: `${count} decisões` }], [{ text: 'de exemplo.', accent: true }]],
          lead: 'Conteúdo fictício para testar a seção com outra quantidade de cartões.',
          timelineLabel: 'Decisões de exemplo',
          sequenceLabel: 'Etapas',
          cards: items('pt').map(({ icon, name, text }) => ({ icon, title: name, text, sequence: ['Etapa um', 'Etapa dois'] })),
        },
        results: {
          headline: [[{ text: 'Resultados' }], [{ text: 'de exemplo.', accent: true }]],
          lead: count % 2 ? 'Resultado apenas qualitativo: este caso não informa números.' : 'Os números abaixo são marcadores fictícios.',
          checks: items('pt').map(({ name, text }) => ({ title: `${name} verificado`, detail: text })),
          figures: figures('pt'),
          terminal: { command: 'exemplo --verificar', status: ['etapa de exemplo', 'outra etapa'] },
        },
      },
      en: {
        title: `Sample case with ${count} items — Project Pages`,
        description: `Fictional fixture: ${count} points, ${count} cards and ${count} checks.`,
        problem: {
          headline: [[{ text: 'A problem' }], [{ text: `with ${count} points.`, accent: true }]],
          intro: 'Fictional content to test the section with another number of points.',
          points: items('en').map(({ icon, name, text }) => ({ icon, title: name, text })),
        },
        implementation: {
          headline: [[{ text: `${count} sample` }], [{ text: 'decisions.', accent: true }]],
          lead: 'Fictional content to test the section with another number of cards.',
          timelineLabel: 'Sample decisions',
          sequenceLabel: 'Steps',
          cards: items('en').map(({ icon, name, text }) => ({ icon, title: name, text, sequence: ['Step one', 'Step two'] })),
        },
        results: {
          headline: [[{ text: 'Sample' }], [{ text: 'results.', accent: true }]],
          lead: count % 2 ? 'Qualitative outcome only: this case reports no numbers.' : 'The numbers below are fictional placeholders.',
          checks: items('en').map(({ name, text }) => ({ title: `${name} checked`, detail: text })),
          figures: figures('en'),
          terminal: { command: 'sample --check', status: ['sample step', 'another step'] },
        },
      },
    },
  };
};

export const cardinalityCases: FixtureCase[] = [1, 2, 3, 4, 5, 6].map(cardinalityCase);

/**
 * A FICTIONAL case study, for development and tests only (see `withFixtures` in ../cases.ts).
 * It is structurally different from Dashboard Bling on purpose: six sections in its own order,
 * no Problem / Solution / Results, no hero log, two implementation cards, eight captures (a
 * cascade on the desktop), a Behance link in Architecture, its own images. Never publish it as
 * portfolio content.
 */
import cover from '../../assets/fixtures/sample-case/cover.svg';
import type { CaseStudy } from '../types';
import { sampleArchitecture, sampleScreenshots } from './shared';

const repository = 'https://example.com/sample-case';

export const sampleCase: CaseStudy = {
  slug: 'sample-case',
  sections: ['visao-geral', 'implementacao', 'capturas', 'arquitetura', 'resumo', 'contato'],
  screenshots: sampleScreenshots(8),
  // The URL is a placeholder on a reserved domain; the type, not the domain, makes it a Behance link.
  resource: { type: 'behance', url: 'https://example.com/sample-case-behance' },
  content: {
    pt: {
      title: 'Caso de exemplo (fixture de teste) — Emmanuel Lemos',
      description: 'Estudo de caso fictício, usado apenas para testar o modelo de várias páginas de projeto.',
      hero: {
        headline: [[{ text: 'Caso' }], [{ text: 'de exemplo' }], [{ text: 'fixture de teste', accent: true }]],
        description: 'Um projeto fictício com menos seções, usado para validar a arquitetura de estudos de caso.',
        cta: { label: 'Ver resumo', href: '#resumo' },
        image: { src: cover, alt: 'Imagem de exemplo com blocos violeta e branco sobre uma grade.' },
        stack: {
          label: 'Tecnologias do exemplo',
          items: [
            { logo: 'python', name: 'Python' },
            { logo: 'sheets', name: 'Google Sheets' },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Duas decisões' }], [{ text: 'de exemplo.', accent: true }]],
        lead: 'Conteúdo fictício para testar uma seção com menos cartões.',
        timelineLabel: 'Decisões de exemplo',
        sequenceLabel: 'Etapas',
        cards: [
          { icon: 'integration', title: 'Primeira decisão', text: 'Texto de exemplo para o primeiro cartão.', sequence: ['Etapa um', 'Etapa dois'] },
          { icon: 'automation', title: 'Segunda decisão', text: 'Texto de exemplo para o segundo cartão.', sequence: ['Etapa um', 'Etapa dois'] },
        ],
      },
      architecture: sampleArchitecture('pt'),
      summary: {
        headline: [[{ text: 'Um resumo' }], [{ text: 'de exemplo.', accent: true }]],
        lead: 'Este caso existe apenas para os testes do Project Pages.',
        role: { label: 'Papel', body: [{ text: 'Nenhum: este projeto é fictício.' }] },
        panel: {
          eyebrow: 'Fixture',
          name: 'Sample Case',
          facts: [
            { label: 'Tipo', value: 'Fixture de teste' },
            { label: 'Período', value: '—' },
          ],
          links: [{ kind: 'repository', label: 'Repositório de exemplo', href: repository }],
        },
      },
      contact: {
        headline: [[{ text: 'Fim do' }], [{ text: 'caso de exemplo.', accent: true }]],
        lead: 'As ações levam ao portfólio, como em qualquer estudo de caso.',
        primaryLabel: 'Enviar mensagem',
        secondaryLabel: 'Ver portfólio',
        // A placeholder hero (an SVG of blocks) is no screen content: the monitor stays blank.
        monitor: false,
      },
    },
    en: {
      title: 'Sample case (test fixture) — Emmanuel Lemos',
      description: 'A fictional case study, used only to test the multi-project page model.',
      hero: {
        headline: [[{ text: 'Sample' }], [{ text: 'case' }], [{ text: 'test fixture', accent: true }]],
        description: 'A fictional project with fewer sections, used to validate the case-study architecture.',
        cta: { label: 'View summary', href: '#resumo' },
        image: { src: cover, alt: 'Sample image with violet and white blocks over a grid.' },
        stack: {
          label: 'Sample technologies',
          items: [
            { logo: 'python', name: 'Python' },
            { logo: 'sheets', name: 'Google Sheets' },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Two sample' }], [{ text: 'decisions.', accent: true }]],
        lead: 'Fictional content to test a section with fewer cards.',
        timelineLabel: 'Sample decisions',
        sequenceLabel: 'Steps',
        cards: [
          { icon: 'integration', title: 'First decision', text: 'Sample text for the first card.', sequence: ['Step one', 'Step two'] },
          { icon: 'automation', title: 'Second decision', text: 'Sample text for the second card.', sequence: ['Step one', 'Step two'] },
        ],
      },
      architecture: sampleArchitecture('en'),
      summary: {
        headline: [[{ text: 'A sample' }], [{ text: 'summary.', accent: true }]],
        lead: 'This case exists only for the Project Pages tests.',
        role: { label: 'Role', body: [{ text: 'None: this project is fictional.' }] },
        panel: {
          eyebrow: 'Fixture',
          name: 'Sample Case',
          facts: [
            { label: 'Type', value: 'Test fixture' },
            { label: 'Period', value: '—' },
          ],
          links: [{ kind: 'repository', label: 'Sample repository', href: repository }],
        },
      },
      contact: {
        headline: [[{ text: 'End of the' }], [{ text: 'sample case.', accent: true }]],
        lead: 'The actions lead to the portfolio, as on any case study.',
        primaryLabel: 'Send message',
        secondaryLabel: 'View portfolio',
        monitor: false,
      },
    },
  },
};

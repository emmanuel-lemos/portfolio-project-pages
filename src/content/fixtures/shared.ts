/**
 * Building blocks for the FICTIONAL fixture cases (development and tests only): eight placeholder
 * captures and a small Architecture section. Never publish them as portfolio content.
 */
import activity from '../../assets/fixtures/sample-case/screen-8-activity.webp';
import alerts from '../../assets/fixtures/sample-case/screen-7-alerts.webp';
import customers from '../../assets/fixtures/sample-case/screen-3-customers.webp';
import inventory from '../../assets/fixtures/sample-case/screen-4-inventory.webp';
import orders from '../../assets/fixtures/sample-case/screen-2-orders.webp';
import overview from '../../assets/fixtures/sample-case/screen-1-overview.webp';
import reports from '../../assets/fixtures/sample-case/screen-5-reports.webp';
import settings from '../../assets/fixtures/sample-case/screen-6-settings.webp';
import type { ArchitectureContent, Screenshot } from '../types';
import type { Locale } from '../../i18n';

const screens = [
  { id: 'sample-overview', image: overview, pt: 'Visão geral', en: 'Overview' },
  { id: 'sample-orders', image: orders, pt: 'Pedidos', en: 'Orders' },
  { id: 'sample-customers', image: customers, pt: 'Clientes', en: 'Customers' },
  { id: 'sample-inventory', image: inventory, pt: 'Estoque', en: 'Inventory' },
  { id: 'sample-reports', image: reports, pt: 'Relatórios', en: 'Reports' },
  { id: 'sample-settings', image: settings, pt: 'Configurações', en: 'Settings' },
  { id: 'sample-alerts', image: alerts, pt: 'Alertas', en: 'Alerts' },
  { id: 'sample-activity', image: activity, pt: 'Atividade', en: 'Activity' },
];

/** The first `count` (1–8) placeholder captures. */
export const sampleScreenshots = (count: number): Screenshot[] =>
  screens.slice(0, count).map(({ id, image, pt, en }, i) => ({
    id,
    image,
    title: { pt: `Tela de exemplo: ${pt}`, en: `Sample screen: ${en}` },
    context: { pt: `Fixture · tela ${i + 1}`, en: `Fixture · screen ${i + 1}` },
    description: {
      pt: `Captura fictícia ${i + 1}, usada só para testar a área de trabalho.`,
      en: `Fictional capture ${i + 1}, used only to test the desktop.`,
    },
    alt: { pt: `Tela fictícia de exemplo número ${i + 1}.`, en: `Fictional sample screen number ${i + 1}.` },
  }));

/** A two-component Architecture section. */
export const sampleArchitecture = (locale: Locale): ArchitectureContent =>
  locale === 'pt'
    ? {
        headline: [[{ text: 'Uma arquitetura' }], [{ text: 'de exemplo.', accent: true }]],
        lead: 'Dois componentes fictícios, para testar o seletor fora do Dashboard Bling.',
        summary: 'A origem de exemplo alimenta o painel de exemplo.',
        pipeline: {
          label: 'Componentes de exemplo',
          file: 'sample.py',
          defaultId: 'source',
          items: [
            { id: 'source', icon: 'erp', tab: 'Origem', name: 'Origem de exemplo', role: 'Dados fictícios', text: 'Uma fonte de dados de exemplo.', points: ['Primeiro ponto', 'Segundo ponto'], tags: [], next: 'then' },
            { id: 'panel', icon: 'dashboard', tab: 'Painel', name: 'Painel de exemplo', role: 'Visualização fictícia', text: 'Um painel de exemplo.', points: ['Primeiro ponto'], tags: [] },
          ],
        },
      }
    : {
        headline: [[{ text: 'A sample' }], [{ text: 'architecture.', accent: true }]],
        lead: 'Two fictional components, to test the selector outside Dashboard Bling.',
        summary: 'The sample source feeds the sample dashboard.',
        pipeline: {
          label: 'Sample components',
          file: 'sample.py',
          defaultId: 'source',
          items: [
            { id: 'source', icon: 'erp', tab: 'Source', name: 'Sample source', role: 'Fictional data', text: 'A sample data source.', points: ['First point', 'Second point'], tags: [], next: 'then' },
            { id: 'panel', icon: 'dashboard', tab: 'Dashboard', name: 'Sample dashboard', role: 'Fictional view', text: 'A sample dashboard.', points: ['First point'], tags: [] },
          ],
        },
      };

import type { ResourceType } from './content/types';

export const locales = ['pt', 'en'] as const;
export type Locale = (typeof locales)[number];

export const htmlLang: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };

export function casePath(locale: Locale, slug: string): string {
  return locale === 'pt' ? `/projects/${slug}` : `/en/projects/${slug}`;
}

/** Known section IDs, including the reserved learnings anchor. */
export const sectionIds = [
  'visao-geral',
  'resumo',
  'problema',
  'solucao',
  'capturas',
  'arquitetura',
  'implementacao',
  'resultados',
  'aprendizados',
  'contato',
] as const;
export type SectionId = (typeof sectionIds)[number];
export const caseSectionIds: readonly SectionId[] = sectionIds.filter((id) => id !== 'aprendizados');

export const sectionLabels: Record<Locale, Record<SectionId, string>> = {
  pt: {
    'visao-geral': 'Visão Geral',
    resumo: 'Resumo',
    problema: 'Problema',
    solucao: 'Solução',
    capturas: 'Capturas',
    arquitetura: 'Arquitetura',
    implementacao: 'Implementação',
    resultados: 'Resultados',
    aprendizados: 'Aprendizados',
    contato: 'Contato',
  },
  en: {
    'visao-geral': 'Overview',
    resumo: 'Summary',
    problema: 'Problem',
    solucao: 'Solution',
    capturas: 'Screenshots',
    arquitetura: 'Architecture',
    implementacao: 'Implementation',
    resultados: 'Results',
    aprendizados: 'Lessons Learned',
    contato: 'Contact',
  },
};

export const ui = {
  pt: {
    skipToContent: 'Pular para o conteúdo',
    backToSite: 'Voltar ao site',
    sectionsNav: 'Seções do estudo de caso',
    home: 'Início',
    sections: 'Seções',
    language: 'Idioma',
    switchLanguage: 'Switch to English',
    contact: 'Contato',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    galleryTitle: 'Capturas de tela',
    expandScreenshot: 'Ampliar captura',
    closeViewer: 'Fechar',
    previousScreenshot: 'Captura anterior',
    nextScreenshot: 'Próxima captura',
    screenshotPosition: '{current} de {total}',
    footerLinks: 'Links de Emmanuel Lemos',
    portfolioLabel: 'Portfólio',
    contactApp: 'contato.exe',
  },
  en: {
    skipToContent: 'Skip to content',
    backToSite: 'Back to site',
    sectionsNav: 'Case study sections',
    home: 'Home',
    sections: 'Sections',
    language: 'Language',
    switchLanguage: 'Mudar para português',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    galleryTitle: 'Screenshots',
    expandScreenshot: 'Enlarge screenshot',
    closeViewer: 'Close',
    previousScreenshot: 'Previous screenshot',
    nextScreenshot: 'Next screenshot',
    screenshotPosition: '{current} of {total}',
    footerLinks: 'Emmanuel Lemos links',
    portfolioLabel: 'Portfolio',
    contactApp: 'contact.exe',
  },
} satisfies Record<Locale, Record<string, string>>;

/** Default label of a project's external link, per resource type (a case may set its own). */
export const resourceLabels: Record<Locale, Record<ResourceType, string>> = {
  pt: {
    github: 'Ver código no GitHub',
    behance: 'Ver projeto no Behance',
    documentation: 'Ler documentação',
    live: 'Acessar projeto',
    external: 'Abrir página do projeto',
  },
  en: {
    github: 'View code on GitHub',
    behance: 'View project on Behance',
    documentation: 'Read documentation',
    live: 'Visit project',
    external: 'Open project page',
  },
};

/** The 404 page: one static document for every unknown path, in both languages (src/pages/404.astro). */
export const notFound = {
  pt: {
    pageTitle: '404 — Não tem nada aqui · Emmanuel Lemos',
    heading: '404 — Não tem nada aqui',
    description: 'Este caminho não leva a nenhum projeto.',
    keyboardPrompt: 'APERTE ESPAÇO',
    touchPrompt: 'TOQUE PARA CONTINUAR',
  },
  en: {
    pageTitle: '404 — There is nothing here · Emmanuel Lemos',
    heading: '404 — There is nothing here',
    description: 'This path does not lead to any project.',
    keyboardPrompt: 'PRESS SPACE',
    touchPrompt: 'TAP TO CONTINUE',
  },
} satisfies Record<Locale, Record<string, string>>;

export const contactLabels = {
  pt: { primary: 'Entre em contato', secondary: 'Ver portf\u00f3lio' },
  en: { primary: 'Get in touch', secondary: 'View portfolio' },
} as const;

export const portfolio = {
  owner: 'Emmanuel Lemos',
  home: 'https://emmanuellemos.dev',
  contact: 'https://emmanuellemos.dev/#contact',
  github: 'https://emmanuellemos.dev/github',
  linkedin: 'https://emmanuellemos.dev/linkedin',
};

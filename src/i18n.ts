import type { ResourceType } from './content/types';

export const locales = ['pt', 'en'] as const;
export type Locale = (typeof locales)[number];

export const htmlLang: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };

export function casePath(locale: Locale, slug: string): string {
  return locale === 'pt' ? `/projects/${slug}` : `/en/projects/${slug}`;
}

/** Every section a case study can have, in page order. A case only renders the ones it implements. */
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
    pageTitle: '404 — Projeto não encontrado · Emmanuel Lemos',
    app: 'erro.exe',
    status: 'erro 404: rota não encontrada',
    heading: 'Projeto não encontrado',
    message: 'Parece que este caminho não leva a nenhum projeto. Vamos encontrar a rota certa?',
    primary: 'Ver projeto',
    secondary: 'Voltar ao portfólio',
    other: 'English',
  },
  en: {
    pageTitle: '404 — Project not found · Emmanuel Lemos',
    app: 'error.exe',
    status: 'error 404: route not found',
    heading: 'Project not found',
    message: 'This path does not lead to any project. Shall we find the right route?',
    primary: 'View project',
    secondary: 'Back to portfolio',
    other: 'Português',
  },
} satisfies Record<Locale, Record<string, string>>;

export const portfolio = {
  owner: 'Emmanuel Lemos',
  home: 'https://emmanuellemos.dev',
  contact: 'https://emmanuellemos.dev/#contact',
  github: 'https://emmanuellemos.dev/github',
  linkedin: 'https://emmanuellemos.dev/linkedin',
};

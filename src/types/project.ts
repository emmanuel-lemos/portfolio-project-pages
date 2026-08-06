/* =======================================================
   GERAIS
======================================================= */

export interface Metric {
  value: string
  label: string
}


export interface NavLink {
  label: string
  id: string
}


export interface HeroAction {
  label: string
  href: string
}





/* =======================================================
   HERO
======================================================= */

export interface HeroData {

  tag: string

  title: string

  highlight: string

  description: string

  primaryAction?: HeroAction

  secondaryAction?: HeroAction

}



/* =======================================================
   PROBLEMA
======================================================= */

export interface ProblemItem {

  n: string

  title: string

  desc: string

}


export interface ProblemData {

  title: string

  highlight: string

  items: ProblemItem[]

  quote: string

  quoteAuthor: string

}



/* =======================================================
   SOLUÇÃO
======================================================= */

export interface SolutionStep {

  icon: string

  label: string

  desc: string

}


export interface SolutionData {

  title: string

  highlight: string

  description: string[]

  steps: SolutionStep[]

}



/* =======================================================
   ARQUITETURA
======================================================= */

export interface StackItem {

  name: string

  role: string

  color: string

}


export interface ArchitectureDiagram {

  caption: string

}


export interface ArchitectureSnippet {

  tech: string

  lang: string

  code: string

}


export interface ArchitectureCode {

  snippets: ArchitectureSnippet[]

}


export interface ArchitectureData {

  title: string

  highlight: string

  stack: StackItem[]

  diagram: ArchitectureDiagram

  code: ArchitectureCode

}



/* =======================================================
   IMPLEMENTAÇÃO
======================================================= */

export interface ImplementacaoCard {

  num: string

  title: string

  desc: string

  code: string

  lang: string

}


export interface ImplementacaoData {

  title: string

  highlight: string

  cards: ImplementacaoCard[]

}



/* =======================================================
   IMAGEM DE COMPONENTE
   (gerado pelo transform)
======================================================= */


export interface ImageScreen {

  title: string

  description: string

  src: string

}



/* =======================================================
   RESPONSIVIDADE
======================================================= */


export interface ResponsiveImage {

  title: string

  description: string

}



export interface ResponsiveData {

  enabled: boolean

  label: string

  title: string

  highlight: string

  description: string

  enlarge: string


  desktop: {

    hero: ResponsiveImage

    items: ResponsiveImage[]

  }


  mobile: {

    hero: ResponsiveImage

    left: ResponsiveImage

    right: ResponsiveImage

    items: ResponsiveImage[]

  }

}



/* =======================================================
   RESULTADOS
======================================================= */

export interface Resultado {

  value: string

  label: string

  desc: string

}


export interface ResultadosData {

  title: string

  highlight: string

  cards: Resultado[]

}



/* =======================================================
   APRENDIZADOS
======================================================= */

export interface Aprendizado {

  icon: string

  title: string

  desc: string

}


export interface AprendizadosData {

  title: string

  highlight: string

  cards: Aprendizado[]

}



/* =======================================================
   RESUMO
======================================================= */

export interface SummaryItem {

  k: string

  v: string

}


export interface SummaryData {

  title: string

  highlight: string

  infos: SummaryItem[]

  paragraphs: string[]

}



/* =======================================================
   CONTATO
======================================================= */

export interface ContactLink {

  label: string

  url: string

}

export interface ContactAction {
  label: string
  href: string
}



export interface ContactData {

  title: string

  highlight: string

  description: string

  footerName: string

  primaryAction: ContactAction
  secondaryAction: ContactAction

  links: ContactLink[]

}



/* =======================================================
   PRINTS
======================================================= */


export interface PrintItem {

  label: string

  tag: string

  desc: string

  accent: string

  status?: string

  featured?: boolean

}



export interface PrintsData {

  label?: string

  title: string

  highlight: string

  action: string

  description: string

  items: PrintItem[]

}



/* =======================================================
   META
======================================================= */


export interface ProjectLink {

  label: string

  url: string

}


export interface ProjectMeta {

  year: string

  featured: boolean

  tags?: string[]

  links: ProjectLink[]

}



/* =======================================================
   ASSETS
======================================================= */


export interface ProjectAssets {


  cover: string



  hero: {

    image: string

    browserUrl: string

  }



  architecture: {

    image: string

  }



  prints: {

    web: {

      first: string

      second: string

      third: string

    }

  }



  responsive?: {


    desktop: {

      hero: string

      items: string[]

    }



    mobile: {

      left: string

      hero: string

      right: string

      items: string[]

    }


  }


}



/* =======================================================
   LOCALE
======================================================= */


export interface ProjectLocale {


  meta: ProjectMeta


  navigation: NavLink[]


  metrics: Metric[]


  hero: HeroData


  resumo: SummaryData


  problema: ProblemData


  solucao: SolutionData


  arquitetura: ArchitectureData


  prints: PrintsData


  implementacao: ImplementacaoData


  resultados: ResultadosData


  aprendizados: AprendizadosData


  contato: ContactData


  responsividade?: ResponsiveData



  sectionLabels: {

    hero: string

    resumo: string

    problema: string

    solucao: string

    prints: string

    responsividade: string

    arquitetura: string

    implementacao: string

    resultados: string

    aprendizados: string

    contato: string

  }


}



/* =======================================================
   PROJETO
======================================================= */


export interface ProjectData {


  slug: string


  siteUrl: string


  assets: ProjectAssets



  locales: {

    pt: ProjectLocale

    en: ProjectLocale

  }


}
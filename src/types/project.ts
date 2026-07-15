export interface Metric {
  value: string
  label: string
}

export interface NavLink {
  label: string
  id: string
}

export interface StackItem {
  name: string
  role: string
  color: string
}

export interface ImplementacaoCard {
  num: string
  title: string
  desc: string
  code: string
}

export interface Resultado {
  value: string
  label: string
  desc: string
}

export interface Aprendizado {
  icon: string
  title: string
  desc: string
}

export interface HeroData {
  tag: string
  title: string
  highlight: string
  description: string
  image: string
}

export interface ProjectData {
  slug: string

  hero: HeroData

  navLinks: NavLink[]

  metrics: Metric[]

  stack: StackItem[]

  implementacao: ImplementacaoCard[]

  resultados: Resultado[]

  aprendizados: Aprendizado[]

  contato: ContactData
}

export interface HeroAction {

  label:string

  href:string

}


export interface HeroData {

  tag:string

  title:string

  highlight:string

  description:string

  image:string

  browserUrl:string

  primaryAction?: HeroAction

  secondaryAction?: HeroAction

}

export interface ContactData {

  title:string

  highlight:string

  description:string

  email:string

  linkedin:string

  footerName:string

  links:{
    label:string
    url:string
  }[]

}


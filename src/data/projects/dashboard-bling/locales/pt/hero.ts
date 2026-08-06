import type { HeroData } from '@/types/project'

const hero: HeroData = {
  tag:
    'Backend • Pipeline de Dados • Estudo de Caso',

  title:
    'Analytics de Vendas',

  highlight:
    'com a API do Bling',

  description:
    'Pipeline automatizado que sincroniza vendas do ERP Bling com o Google Sheets para alimentar um dashboard em tempo real no Looker Studio, utilizando OAuth2, sincronização incremental, cache inteligente e automação de processos.',

  primaryAction: {
    label:
      'Ver projeto',

    href:
      '#resumo',
  },

  secondaryAction: {
    label:
      'Entrar em contato',

    href:
      '#contato',
  },
}

export default hero
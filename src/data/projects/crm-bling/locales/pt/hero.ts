import type { HeroData } from '@/types/project'

const hero: HeroData = {
  tag:
    'Backend • CRM • Estudo de Caso',

  title:
    'CRM Inteligente',

  highlight:
    'de Clientes',

  description:
    'Uma plataforma de relacionamento que transforma dados de vendas do ERP em um fluxo automatizado de CRM. Desenvolvida com FastAPI, Google Sheets e Google Apps Script, conta com sincronização incremental, reconstrução histórica, cache inteligente e priorização automática de clientes.',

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
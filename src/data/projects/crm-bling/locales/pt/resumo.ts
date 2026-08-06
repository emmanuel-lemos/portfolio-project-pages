import type { SummaryData } from '@/types/project'

const resumo: SummaryData = {

  title:
    'Visão geral',

  highlight:
    'do projeto.',

  infos: [

    {
      k: 'Cliente',

      v: 'Empresa do varejo',
    },

    {
      k: 'Categoria',

      v: 'CRM • Automação de Dados',
    },

    {
      k: 'Período',

      v: '2026',
    },

    {
      k: 'Equipe',

      v: 'Desenvolvimento Solo',
    },

  ],

  paragraphs: [

    'Este projeto foi desenvolvido para centralizar as informações de clientes do ERP Bling em um CRM estruturado, substituindo dados dispersos por uma base única contendo histórico de compras, perfil do cliente, ticket médio, valor gasto e informações para relacionamento.',

    'Com FastAPI, Google Sheets, Google Apps Script e estratégias de sincronização inteligente, desenvolvi um pipeline completo com importação histórica, sincronização incremental, ranqueamento de clientes, gerenciamento de follow-ups, segmentação VIP e regras de negócio que geram automaticamente uma fila diária priorizada para atendimento.',

  ],

}

export default resumo
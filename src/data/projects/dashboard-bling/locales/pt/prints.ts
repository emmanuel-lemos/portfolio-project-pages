import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Capturas',

  title:
    'Veja o',

  highlight:
    'dashboard em funcionamento.',

  description:
    'Explore o dashboard em tempo real, seus indicadores de desempenho e métricas operacionais geradas pelo pipeline automatizado.',

  action:
    'Ver tela',

  items: [

    {

      label:
        'Dashboard de Vendas',

      tag:
        'Visão Geral',

      desc:
        'Painel completo reunindo vendas do dia, KPIs, metas, rankings e indicadores operacionais em uma única interface.',

      accent:
        '#a855f7',

      status:
        'Ativo',

      featured:
        true,

    },

    {

      label:
        'Ranking de Vendedores',

      tag:
        'Desempenho',

      desc:
        'Ranking atualizado em tempo real com destaque automático para os três melhores vendedores utilizando medalhas e cores condicionais.',

      accent:
        '#38bdf8',

      status:
        'Ativo',

    },

    {

      label:
        'Monitoramento do WhatsApp',

      tag:
        'Automação',

      desc:
        'Indicador em tempo real das conversas pendentes de resposta, permitindo acompanhar rapidamente a fila de atendimento.',

      accent:
        '#4ade80',

      status:
        'Ativo',

    },

  ],

}

export default prints
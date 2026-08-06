import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'Da extração',

  highlight: 'ao relacionamento.',

  cards: [
    {
      num: '01',

      title: 'Sincronização',

      desc:
        'Importação de vendas em modo incremental ou histórico.',

      code: 'ERP → Cache → Raw',

      lang: 'Sync',
    },

    {
      num: '02',

      title: 'Processamento',

      desc:
        'Consolidação de clientes e cálculo das métricas comerciais.',

      code: 'Raw → Fórmulas → CRM',

      lang: 'Processamento',
    },

    {
      num: '03',

      title: 'Priorização',

      desc:
        'Fila diária baseada em regras de negócio e follow-ups.',

      code: 'Ranking → Fila',

      lang: 'Negócio',
    },

    {
      num: '04',

      title: 'Fluxo CRM',

      desc:
        'Atualização do histórico, VIP e próximos contatos.',

      code: 'CRM → Histórico → Retorno',

      lang: 'Automação',
    },
  ],
}

export default implementacao
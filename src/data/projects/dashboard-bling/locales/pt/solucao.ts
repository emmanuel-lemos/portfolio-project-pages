import type { SolutionData } from '@/types/project'

const solucao: SolutionData = {
  title:
    'Uma solução construída',

  highlight:
    'para automação e confiabilidade.',

  description: [
    'A arquitetura foi projetada como um pipeline automatizado de dados responsável por sincronizar continuamente as vendas entre a API do ERP Bling, o Google Sheets e o Looker Studio. Em vez de depender de relatórios manuais, todo o processo ocorre automaticamente, reduzindo requisições desnecessárias à API.',

    'FastAPI e Python compõem o middleware responsável pela autenticação, sincronização incremental, cache inteligente, renovação automática de tokens, notificações de falha e automação de navegador. O Google Sheets atua como uma camada leve de dados, realizando os cálculos de negócio consumidos pelo dashboard no Looker Studio.',
  ],

  steps: [
    {
      icon:
        '◈',

      label:
        'Extração de Dados',

      desc:
        'As vendas são obtidas pela API do Bling utilizando autenticação OAuth2, renovação automática de tokens, paginação e sincronização incremental.',
    },

    {
      icon:
        '◈',

      label:
        'Processamento',

      desc:
        'Os dados são normalizados, validados, armazenados em cache e sincronizados com o Google Sheets, evitando registros duplicados e requisições desnecessárias.',
    },

    {
      icon:
        '◈',

      label:
        'Métricas de Negócio',

      desc:
        'O Google Sheets realiza os cálculos de KPIs, metas, rankings e indicadores operacionais utilizados como fonte de dados para os relatórios.',
    },

    {
      icon:
        '◈',

      label:
        'Visualização',

      desc:
        'O Looker Studio apresenta dashboards atualizados em tempo real, enquanto a automação de navegador monitora continuamente mensagens pendentes nos canais de atendimento.',
    },
  ],
}

export default solucao
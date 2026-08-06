import type { SolutionData } from '@/types/project'

const solucao: SolutionData = {
  title:
    'Uma solução construída',

  highlight:
    'para o fluxo comercial.',

  description: [
    'A solução integra um middleware em FastAPI, Google Sheets e Google Apps Script para automatizar a extração, consolidação e priorização de clientes, mantendo o CRM sincronizado com o ERP.',

    'Sincronização incremental, reconstrução histórica, cache inteligente, validação de dados e regras de negócio garantem atualizações confiáveis, reduzem requisições desnecessárias e geram diariamente uma fila de atendimento para a equipe comercial.',
  ],

  steps: [
    {
      icon:
        '◈',

      label:
        'Extração',

      desc:
        'Obtém vendas do ERP em modo incremental ou histórico.',
    },

    {
      icon:
        '◈',

      label:
        'Processamento',

      desc:
        'Consolida clientes, valida dados e calcula métricas comerciais.',
    },

    {
      icon:
        '◈',

      label:
        'Priorização',

      desc:
        'Classifica clientes por follow-up, histórico e regras de negócio.',
    },

    {
      icon:
        '◈',

      label:
        'Fluxo CRM',

      desc:
        'Gera filas diárias, mantém histórico e controla clientes VIP.',
    },
  ],
}

export default solucao
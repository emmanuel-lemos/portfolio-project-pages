import type { ProblemData } from '@/types/project'

const problema: ProblemData = {
  title:
    'Compreendendo o',

  highlight:
    'desafio do negócio.',

  items: [
    {
      n: '01',

      title:
        'Contexto',

      desc:
        'As informações dos clientes estavam distribuídas no ERP, dificultando o acompanhamento comercial, a segmentação e as ações de relacionamento.',
    },

    {
      n: '02',

      title:
        'Desafios',

      desc:
        'Projetar um pipeline confiável com sincronização incremental, importação histórica, remoção de duplicidades, cache inteligente e priorização baseada em regras de negócio.',
    },

    {
      n: '03',

      title:
        'Objetivo',

      desc:
        'Construir um CRM automatizado capaz de gerar diariamente uma fila priorizada de clientes, preservando histórico, follow-ups e indicadores comerciais em um único fluxo.',
    },
  ],

  quote:
    'Um bom CRM não organiza apenas clientes, mas define quem deve ser atendido primeiro.',

  quoteAuthor:
    'Visão do Projeto',
}

export default problema
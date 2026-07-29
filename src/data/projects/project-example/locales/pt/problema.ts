import type { ProblemData } from '@/types/project'

const problema: ProblemData = {
  title:
    'Entendendo o',

  highlight:
    'problema a ser resolvido.',

  items: [
    {
      n: '01',

      title:
        'Contexto',

      desc:
        'Descreva o cenário inicial do projeto e o motivo pelo qual a solução precisou ser desenvolvida.',
    },

    {
      n: '02',

      title:
        'Desafios',

      desc:
        'Explique as principais limitações técnicas, de negócio ou de experiência do usuário enfrentadas durante o desenvolvimento.',
    },

    {
      n: '03',

      title:
        'Objetivo',

      desc:
        'Apresente o resultado esperado e o impacto que a solução deveria gerar para usuários ou clientes.',
    },
  ],

  quote:
    'Um bom projeto começa com um problema bem definido e termina com uma solução que gera valor.',

  quoteAuthor:
    'Project Template',
}

export default problema
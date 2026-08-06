import type { SolutionData } from '@/types/project'

const solucao: SolutionData = {
  title:
    'Uma solução construída',

  highlight:
    'com foco no usuário.',

  description: [
    'Explique como a solução foi planejada, quais decisões técnicas foram tomadas e de que forma elas atenderam aos objetivos do projeto.',

    'Descreva as principais tecnologias, arquitetura e estratégias utilizadas para entregar uma aplicação escalável, performática e de fácil manutenção.',
  ],

  steps: [
    {
      icon:
        '◈',

      label:
        'Planejamento',

      desc:
        'Definição dos requisitos, objetivos e da estratégia de desenvolvimento.',
    },

    {
      icon:
        '◈',

      label:
        'Design',

      desc:
        'Estruturação da interface priorizando clareza, consistência e experiência do usuário.',
    },

    {
      icon:
        '◈',

      label:
        'Desenvolvimento',

      desc:
        'Implementação da solução utilizando tecnologias modernas e boas práticas.',
    },

    {
      icon:
        '◈',

      label:
        'Entrega',

      desc:
        'Publicação da aplicação e validação dos resultados obtidos.',
    },
  ],
}

export default solucao
import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Capturas de tela',

  title:
    'Conheça o',

  highlight:
    'projeto em ação.',

  description:
    'Apresente aqui as principais interfaces, funcionalidades e experiências desenvolvidas durante o projeto.',

  action:
    'Ver tela',

  items: [

    {

      label:
        'Tela principal',

      tag:
        'Visão geral',

      desc:
        'Destaque a interface principal e explique brevemente seu objetivo dentro da aplicação.',

      accent:
        '#a855f7',

      status:
        'Produção',

      featured:
        true,

    },

    {

      label:
        'Funcionalidade principal',

      tag:
        'Experiência do usuário',

      desc:
        'Mostre a funcionalidade mais importante do projeto e como ela resolve o problema proposto.',

      accent:
        '#38bdf8',

      status:
        'Produção',

    },

    {

      label:
        'Detalhes da interface',

      tag:
        'Design System',

      desc:
        'Apresente componentes, responsividade ou qualquer outro diferencial visual da solução.',

      accent:
        '#4ade80',

      status:
        'Produção',

    },

  ],

}

export default prints
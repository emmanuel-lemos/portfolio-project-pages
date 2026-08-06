import type { ResponsiveData } from '@/types/project'

const responsividade: ResponsiveData = {

  enabled: false,

  label:
    'Responsividade',

  title:
    'Uma experiência consistente',

  highlight:
    'em qualquer dispositivo.',

  description:
    'Demonstre como a interface se adapta a diferentes tamanhos de tela, preservando usabilidade, desempenho e identidade visual.',

  enlarge:
    'Ampliar',

  desktop: {

    hero: {

      title:
        'Versão desktop',

      description:
        'Layout otimizado para telas maiores, aproveitando melhor o espaço disponível.',

    },

    items: [

      {

        title:
          'Layout amplo',

        description:
          'A interface utiliza o espaço horizontal para organizar informações de forma clara.',

      },

      {

        title:
          'Hierarquia visual',

        description:
          'Componentes distribuídos com espaçamento e organização consistentes.',

      },

      {

        title:
          'Produtividade',

        description:
          'Fluxos otimizados para mouse, teclado e multitarefa em desktops.',

      },

    ],

  },

  mobile: {

    hero: {

      title:
        'Versão mobile',

      description:
        'Experiência adaptada para telas menores sem comprometer a navegação.',

    },

    left: {

      title:
        'Navegação simplificada',

      description:
        'Menus e ações reorganizados para facilitar o uso em dispositivos móveis.',

    },

    right: {

      title:
        'Conteúdo otimizado',

      description:
        'Elementos redimensionados para melhorar leitura, desempenho e acessibilidade.',

    },

    items: [

      {

        title:
          'Layout responsivo',

        description:
          'Componentes adaptados automaticamente a diferentes resoluções.',

      },

      {

        title:
          'Experiência consistente',

        description:
          'A interface mantém identidade visual e usabilidade em qualquer dispositivo.',

      },

      {

        title:
          'Performance',

        description:
          'Imagens e elementos preparados para carregamento rápido em conexões móveis.',

      },

    ],

  },

}

export default responsividade
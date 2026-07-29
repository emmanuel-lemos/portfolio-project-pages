import type { ResponsiveData } from '@/types/project'


const responsividade: ResponsiveData = {

  enabled: true,


  label:
    'Responsividade',


  title:
    'Uma experiência adaptada',


  highlight:
    'para todos os dispositivos.',


  description:
    'O projeto foi desenvolvido pensando em diferentes tamanhos de tela, garantindo uma experiência consistente entre desktop, tablet e dispositivos móveis.',

  enlarge:
  'Ampliar',

  desktop: {

    hero: {

      title:
        'Versão desktop',

      description:
        'Layout principal desenvolvido para telas maiores, aproveitando melhor o espaço disponível.',

    },


    items: [

    {
      title: "Interface Adaptável",
      description:
        "Animações e elementos interativos preservam desempenho, alinhamento e usabilidade em diferentes resoluções.",
    },

    {
      title: "Navegação Consistente",
      description:
        "Projetos organizados em uma galeria responsiva que mantém contexto, destaque visual e acessibilidade em qualquer dispositivo.",
    },

    {
      title: "Experiência Completa",
      description:
        "Área de contato otimizada para diferentes telas, priorizando clareza, acessibilidade e facilidade de interação.",
    },

  ],

  },


  mobile: {

    hero: {

      title:
        'Versão mobile',

      description:
        'Interface reorganizada para telas pequenas mantendo navegação simples e intuitiva.',

    },


    left: {

      title:
        'Navegação adaptada',

      description:
        'Elementos reposicionados para melhorar a usabilidade em dispositivos móveis.',

    },


    right: {

      title:
        'Conteúdo otimizado',

      description:
        'Imagens e informações ajustadas para carregamento e leitura confortável.',

    },


    items: [

    {
      title: "Hero Otimizado",
      description:
        "A seção inicial foi adaptada para dispositivos móveis, preservando as animações e incorporando uma navegação compacta com menu hambúrguer.",
    },

    {
      title: "Navegação Intuitiva",
      description:
        "Menu mobile limpo e organizado, oferecendo acesso rápido às seções, seleção de idioma e alternância entre os modos claro e escuro.",
    },

    {
      title: "Contato Mobile",
      description:
        "Sessão de contato redesenhada para telas menores, garantindo melhor usabilidade, legibilidade e uma experiência fluida no envio de mensagens.",
    },

  ],

  },

}


export default responsividade
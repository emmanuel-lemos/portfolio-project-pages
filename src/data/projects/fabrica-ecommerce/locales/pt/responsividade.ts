import type { ResponsiveData } from '@/types/project'

const responsividade: ResponsiveData = {

  enabled: true,

  label:
    'Experiência Responsiva',

  title:
    'Criado para',

  highlight:
    'todos os dispositivos.',

  description:
    'A experiência do ecommerce foi adaptada para desktop e mobile, mantendo identidade visual, componentes personalizados e navegação consistente em qualquer tela.',

  enlarge:
    'Ampliar',


  desktop: {

    hero: {

      title:
        'Experiência desktop completa',

      description:
        'Uma apresentação responsiva exibida em mockups de desktop, tablet e celular, demonstrando a adaptação final da loja virtual.',

    },


    items: [

      {
        title:
          'Galeria da Fábrica',

        description:
          'Uma galeria personalizada criada com JavaScript através de uma rota própria, expandindo as possibilidades do tema original Tray.',
      },

      {
        title:
          'Página de Produto Premium',

        description:
          'Página personalizada com imagens tratadas, variações organizadas, preço e elementos visuais focados em uma experiência de compra superior.',
      },

      {
        title:
          'Árvore de Links Customizada',

        description:
          'Uma estrutura criada em JavaScript dentro do próprio domínio, organizada para conectar marketplaces, canais de contato e páginas importantes da marca.',
      },

    ],

  },


  mobile: {

    hero: {

      title:
        'Experiência mobile',

      description:
        'A loja foi adaptada para telas menores mantendo organização visual, facilidade de navegação e padrão premium da marca.',

    },


    left: {

      title:
        'Navegação intuitiva',

      description:
        'Menu mobile estruturado com categorias e subcategorias para facilitar a descoberta dos produtos.',

    },


    right: {

      title:
        'Fluxo otimizado',

      description:
        'Componentes personalizados adaptados para garantir uma experiência consistente em qualquer dispositivo.',

    },


    items: [

      {
        title:
          'Loja Mobile',

        description:
          'A página principal adapta banners, produtos e elementos visuais para uma experiência de compra limpa e responsiva.',
      },

      {
        title:
          'Menu Inteligente',

        description:
          'Menu hamburguer personalizado organiza categorias e subcategorias, tornando a navegação mais rápida e intuitiva.',
      },

      {
        title:
          'Árvore de Links Mobile',

        description:
          'A página criada em JavaScript segue conceito mobile-first, centralizando marketplaces, contatos e principais canais da marca.',
      },

    ],

  },

}


export default responsividade
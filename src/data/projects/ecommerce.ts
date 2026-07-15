import { ProjectData } from '@/types/project'


const ecommerce: ProjectData = {


  slug: 'commerceflow',



  hero: {

    tag: 'Estudo de caso • 2025',

    title: 'Plataforma de',

    highlight: 'comércio digital inteligente.',

    description:
      'Uma infraestrutura completa de e-commerce criada para automatizar vendas, integrar canais e transformar dados em crescimento previsível.',

    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400',

    browserUrl:
      'app.commerceflow.dev/dashboard',


      primaryAction:{
        label:'Ver o projeto',
        href:'#problema'
      },


      secondaryAction:{
        label:'Entrar em contato',
        href:'#contato'
      }

  },




  navLinks: [

    {
      label:'Visão Geral',
      id:'visao-geral'
    },

    {
      label:'Problema',
      id:'problema'
    },

    {
      label:'Solução',
      id:'solucao'
    },

    {
      label:'Arquitetura',
      id:'arquitetura'
    },

    {
      label:'Resultados',
      id:'resultados'
    },

    {
      label:'Contato',
      id:'contato'
    },

  ],





  metrics:[


    {

      value:'+52%',

      label:'Conversão de vendas'

    },


    {

      value:'4.5×',

      label:'Processamento de pedidos'

    },


    {

      value:'99.95%',

      label:'Disponibilidade'

    },


    {

      value:'8 sem.',

      label:'Entrega do projeto'

    },


  ],







  stack:[


    {

      name:'Next.js',

      role:'Frontend',

      color:'#ffffff'

    },


    {

      name:'TypeScript',

      role:'Aplicação',

      color:'#3178c6'

    },


    {

      name:'Node.js',

      role:'Backend',

      color:'#22c55e'

    },


    {

      name:'PostgreSQL',

      role:'Banco de dados',

      color:'#4ade80'

    },


    {

      name:'Redis',

      role:'Cache',

      color:'#ef4444'

    },


    {

      name:'Docker',

      role:'Infraestrutura',

      color:'#38bdf8'

    },


  ],







  implementacao:[


    {


      num:'01',


      title:'Catálogo inteligente',


      desc:
      'Sistema de produtos com variações, estoque sincronizado e busca otimizada.',


      code:
      'products.sync() → inventory.update()'


    },



    {


      num:'02',


      title:'Checkout otimizado',


      desc:
      'Fluxo de compra simplificado com validações automáticas e recuperação de carrinho.',


      code:
      'checkout.validate(order)'


    },



    {


      num:'03',


      title:'Integrações',


      desc:
      'Conexão com gateways de pagamento, marketplaces e sistemas externos.',


      code:
      'api.connect(provider)'


    },



    {


      num:'04',


      title:'Analytics em tempo real',


      desc:
      'Painel administrativo com indicadores de vendas e comportamento do cliente.',


      code:
      'dashboard.update(metrics)'


    },


  ],







  resultados:[


    {


      value:'+52%',


      label:'Conversão',


      desc:
      'Melhoria da jornada de compra aumentou a taxa de conversão dos usuários.'


    },



    {


      value:'4.5×',


      label:'Processamento',


      desc:
      'Automação reduziu tarefas manuais da operação comercial.'


    },



    {


      value:'99.95%',


      label:'Disponibilidade',


      desc:
      'Arquitetura preparada para alta demanda e picos de acesso.'


    },



    {


      value:'8 semanas',


      label:'Entrega',


      desc:
      'Projeto desenvolvido da arquitetura ao ambiente produtivo.'


    },


  ],







  aprendizados:[



    {


      icon:'⬡',


      title:'Arquitetura escalável',


      desc:
      'Separação clara entre serviços facilitou crescimento futuro da plataforma.'


    },



    {


      icon:'⬡',


      title:'Experiência do usuário',


      desc:
      'Pequenas melhorias no fluxo geraram grande impacto nas vendas.'


    },



    {


      icon:'⬡',


      title:'Automação comercial',


      desc:
      'Integrações reduziram processos repetitivos da operação.'


    },



    {


      icon:'⬡',


      title:'Dados como produto',


      desc:
      'Métricas operacionais ajudaram decisões estratégicas.'


    },


  ],







  contato:{


    title:'Precisa escalar seu',


    highlight:'produto digital?',



    description:
    'Vamos conversar sobre tecnologia, automação e soluções digitais para transformar sua operação.',



    email:
    'contato@commerceflow.dev',



    linkedin:
    '#',



    footerName:
    'Emmanuel Lemos',



    links:[


      {

        label:'GitHub',

        url:'#'

      },


      {

        label:'LinkedIn',

        url:'#'

      },


      {

        label:'Portfólio',

        url:'#'

      }


    ]


  }


}



export default ecommerce
import { ProjectData } from '@/types/project'


const lattice: ProjectData = {


  slug: 'lattice',



  hero: {


    tag: 'Estudo de caso • 2024',


    title: 'Plataforma de',


    highlight: 'inteligência operacional.',


    description:
      'Uma solução end-to-end construída para transformar dados fragmentados em decisões rápidas.',



    image:
      'https://images.unsplash.com/photo-1625838144804-300f3907c110?w=1400',



    browserUrl:
      'app.lattice.dev/dashboard',



    primaryAction: {

      label:
        'Ver o projeto',

      href:
        '#problema'

    },



    secondaryAction: {

      label:
        'Entrar em contato',

      href:
        '#contato'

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
    }


  ],





  metrics:[


    {
      value:'+38%',
      label:'Taxa de conversão'
    },


    {
      value:'3.2×',
      label:'Velocidade operacional'
    },


    {
      value:'99.9%',
      label:'Uptime da plataforma'
    },


    {
      value:'6 sem.',
      label:'Tempo de entrega'
    }


  ],






  stack:[


    {
      name:'Python',
      role:'Backend',
      color:'#3b82f6'
    },


    {
      name:'FastAPI',
      role:'API REST',
      color:'#22c55e'
    },


    {
      name:'React',
      role:'Frontend',
      color:'#38bdf8'
    },


    {
      name:'TypeScript',
      role:'Tipagem',
      color:'#a855f7'
    },


    {
      name:'Docker',
      role:'Deploy',
      color:'#f59e0b'
    },


    {
      name:'PostgreSQL',
      role:'Banco de dados',
      color:'#4ade80'
    }


  ],







  implementacao:[


    {

      num:'01',

      title:'Ingestão de dados',

      desc:
      'Coleta automática de múltiplas fontes, normalização e armazenamento estruturado.',

      code:
      'fetch() → normalize() → database'

    },



    {

      num:'02',

      title:'Motor de regras',

      desc:
      'Processamento inteligente com validações e regras de negócio configuráveis.',

      code:
      'rules.validate(record)'

    },



    {

      num:'03',

      title:'API',

      desc:
      'Endpoints REST tipados com autenticação e contratos bem definidos.',

      code:
      '@router.get("/metrics")'

    },



    {

      num:'04',

      title:'Dashboard',

      desc:
      'Interface em tempo real com atualização dinâmica de indicadores.',

      code:
      'socket.on("update")'

    }


  ],






  resultados:[


    {

      value:'+38%',

      label:'Conversão',

      desc:
      'Identificação de gargalos aumentou a eficiência do funil.'

    },


    {

      value:'3.2×',

      label:'Performance',

      desc:
      'Automação reduziu significativamente tarefas manuais.'

    },


    {

      value:'99.9%',

      label:'Disponibilidade',

      desc:
      'Arquitetura resiliente com alta disponibilidade.'

    },


    {

      value:'6 semanas',

      label:'Entrega',

      desc:
      'Desenvolvimento completo dentro do prazo planejado.'

    }


  ],






  aprendizados:[


    {

      icon:'⬡',

      title:'FastAPI',

      desc:
      'APIs performáticas utilizando recursos assíncronos modernos.'

    },


    {

      icon:'⬡',

      title:'React',

      desc:
      'Componentização acelerou manutenção e evolução da interface.'

    },


    {

      icon:'⬡',

      title:'Observabilidade',

      desc:
      'Logs e métricas melhoraram decisões em produção.'

    },


    {

      icon:'⬡',

      title:'Deploy',

      desc:
      'Automação reduziu erros e aumentou confiabilidade.'

    }


  ],






  contato:{


    title:
    'Tem um problema',


    highlight:
    'a ser resolvido?',



    description:
    'Estou disponível para novos projetos, consultorias e conversas sobre tecnologia.',



    email:
    'contato@lattice.dev',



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



export default lattice
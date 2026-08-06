import type { ProblemData } from '@/types/project'

const problema: ProblemData = {
  title:
    'Compreendendo o',

  highlight:
    'desafio do projeto.',

  items: [
    {
      n: '01',

      title:
        'Contexto',

      desc:
        'A empresa dependia de relatórios manuais e de diferentes plataformas para acompanhar as vendas diárias. Gestores e vendedores não possuíam uma visão centralizada e em tempo real do desempenho da operação, dificultando o acompanhamento de indicadores, metas e resultados durante o dia.',
    },

    {
      n: '02',

      title:
        'Desafios',

      desc:
        'A solução exigiu integrar a API do ERP Bling aos serviços do Google, lidando com autenticação OAuth2, renovação automática de tokens, sincronização incremental, paginação da API, cache inteligente e automação de navegador para coletar métricas de atendimento em diferentes canais.',
    },

    {
      n: '03',

      title:
        'Objetivo',

      desc:
        'Construir um pipeline de dados confiável e automatizado, capaz de sincronizar as vendas em intervalos regulares, consolidar as informações da empresa em um único dashboard e fornecer indicadores atualizados para apoiar decisões baseadas em dados.',
    },
  ],

  quote:
    'Decisões confiáveis começam com dados confiáveis.',

  quoteAuthor:
    'Princípio do projeto',
}

export default problema
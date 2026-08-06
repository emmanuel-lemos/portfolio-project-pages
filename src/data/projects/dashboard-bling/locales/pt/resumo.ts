import type { SummaryData } from '@/types/project'

const resumo: SummaryData = {

  title:
    'Visão geral',

  highlight:
    'do projeto.',

  infos: [

    {
      k: 'Cliente',

      v: 'Empresa privada do varejo',
    },

    {
      k: 'Categoria',

      v: 'Data Pipeline & Business Intelligence',
    },

    {
      k: 'Período',

      v: '2025',
    },

    {
      k: 'Equipe',

      v: 'Desenvolvimento solo',
    },

  ],

  paragraphs: [

    'Este projeto foi desenvolvido para uma empresa do varejo que precisava acompanhar, em tempo real, o desempenho das vendas realizadas na loja física, no atendimento online e nos marketplaces. Antes da implementação, as informações estavam distribuídas em diferentes plataformas, dificultando o acompanhamento de metas, indicadores e resultados durante o expediente.',

    'Fui responsável por projetar e desenvolver toda a solução, criando um middleware em FastAPI que integra a API do ERP Bling ao Google Sheets e alimenta automaticamente um dashboard no Looker Studio. O sistema também monitora mensagens pendentes de atendimento no WhatsApp, Instagram e TikTok Shop por meio de automação de navegador, consolidando indicadores operacionais e comerciais em uma única interface. A arquitetura inclui autenticação OAuth2, renovação automática de tokens, sincronização incremental, cache inteligente e notificações de falha, garantindo confiabilidade e facilidade de manutenção.',

  ],

}

export default resumo
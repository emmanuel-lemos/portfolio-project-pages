import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'Da extração dos dados',

  highlight: 'aos indicadores de negócio.',

  cards: [
    {
      num: '01',

      title: 'Integração da API',

      desc:
        'Autenticação OAuth2, renovação automática de tokens e sincronização incremental com o ERP Bling.',

      code: 'OAuth2 → Sync → Cache',

      lang: 'Backend',
    },

    {
      num: '02',

      title: 'Processamento',

      desc:
        'Normalização das vendas, prevenção de duplicidades e sincronização com o Google Sheets.',

      code: 'Fetch → Process → Sheets',

      lang: 'Pipeline',
    },

    {
      num: '03',

      title: 'Automação',

      desc:
        'Coleta de métricas de atendimento no WhatsApp, Instagram e TikTok Shop via automação de navegador.',

      code: 'Playwright → DOM → Metrics',

      lang: 'Automação',
    },

    {
      num: '04',

      title: 'Dashboard',

      desc:
        'Geração de KPIs, metas, rankings e indicadores atualizados no Looker Studio.',

      code: 'Sheets → Looker Studio',

      lang: 'Analytics',
    },
  ],
}

export default implementacao
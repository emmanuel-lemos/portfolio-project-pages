import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'From data extraction',

  highlight: 'to business insights.',

  cards: [
    {
      num: '01',

      title: 'API Integration',

      desc:
        'OAuth2 authentication, token refresh, and incremental synchronization with the Bling ERP API.',

      code: 'OAuth2 → Sync → Cache',

      lang: 'Backend',
    },

    {
      num: '02',

      title: 'Data Processing',

      desc:
        'Normalize sales, prevent duplicates, and synchronize data with Google Sheets.',

      code: 'Fetch → Process → Sheets',

      lang: 'Pipeline',
    },

    {
      num: '03',

      title: 'Automation',

      desc:
        'Collect support metrics from WhatsApp, Instagram, and TikTok Shop using browser automation.',

      code: 'Playwright → DOM → Metrics',

      lang: 'Automation',
    },

    {
      num: '04',

      title: 'Dashboard',

      desc:
        'Generate real-time KPIs, sales targets, rankings, and operational metrics in Looker Studio.',

      code: 'Sheets → Looker Studio',

      lang: 'Analytics',
    },
  ],
}

export default implementacao
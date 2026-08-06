import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'From extraction',

  highlight: 'to customer follow-up.',

  cards: [
    {
      num: '01',

      title: 'Synchronization',

      desc:
        'Import sales using incremental or historical modes.',

      code: 'ERP → Cache → Raw',

      lang: 'Sync',
    },

    {
      num: '02',

      title: 'Processing',

      desc:
        'Aggregate customers and calculate business metrics.',

      code: 'Raw → Formulas → CRM',

      lang: 'Processing',
    },

    {
      num: '03',

      title: 'Prioritization',

      desc:
        'Generate the daily queue using business rules and follow-ups.',

      code: 'Ranking → Queue',

      lang: 'Business',
    },

    {
      num: '04',

      title: 'Workflow',

      desc:
        'Update history, VIP groups, and future contact schedules.',

      code: 'CRM → History → Next',

      lang: 'Automation',
    },
  ],
}

export default implementacao
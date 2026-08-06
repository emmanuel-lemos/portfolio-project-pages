import type { SolutionData } from '@/types/project'

const solucao: SolutionData = {
  title:
    'A solution built',

  highlight:
    'around business workflows.',

  description: [
    'The solution combines a FastAPI middleware, Google Sheets, and Google Apps Script to automate customer extraction, consolidation, and prioritization while keeping the CRM synchronized with the ERP.',

    'Incremental synchronization, historical rebuilds, intelligent caching, data validation, and business rules ensure reliable updates, reduce unnecessary API requests, and generate a daily action list for the sales team.',
  ],

  steps: [
    {
      icon:
        '◈',

      label:
        'Extraction',

      desc:
        'Retrieve ERP sales using incremental or historical synchronization.',
    },

    {
      icon:
        '◈',

      label:
        'Processing',

      desc:
        'Aggregate customers, validate data, and calculate commercial metrics.',
    },

    {
      icon:
        '◈',

      label:
        'Prioritization',

      desc:
        'Rank customers using follow-ups, purchase history, and business rules.',
    },

    {
      icon:
        '◈',

      label:
        'CRM Workflow',

      desc:
        'Generate daily queues, maintain history, and manage VIP follow-ups.',
    },
  ],
}

export default solucao
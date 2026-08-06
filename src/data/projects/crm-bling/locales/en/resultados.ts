import type { ResultadosData } from '@/types/project'

const resultados: ResultadosData = {
  title: 'Results that',

  highlight: 'improved customer management.',

  cards: [
    {
      value: '120+',

      label: 'New Registrations',

      desc:
        'The CRM exposed missing customer information, contributing to the creation of more than 120 new valid registrations.',
    },

    {
      value: '10k+',

      label: 'Sales Consolidated',

      desc:
        'Thousands of sales records were consolidated into a single customer database with purchase history and commercial metrics.',
    },

    {
      value: '20',

      label: 'Daily Priorities',

      desc:
        'Business rules automatically generate a prioritized list of customers for the sales team every business day.',
    },

    {
      value: '1',

      label: 'Unified CRM',

      desc:
        'Customer history, follow-ups, VIP management, and future contacts are managed from a single centralized workflow.',
    },
  ],
}

export default resultados
import type { SummaryData } from '@/types/project'

const resumo: SummaryData = {

  title:
    'Project',

  highlight:
    'overview.',

  infos: [

    {
      k: 'Client',

      v: 'Retail Company',
    },

    {
      k: 'Category',

      v: 'CRM • Data Automation',
    },

    {
      k: 'Period',

      v: '2026',
    },

    {
      k: 'Team',

      v: 'Solo Developer',
    },

  ],

  paragraphs: [

    'This project was developed to centralize customer information from the Bling ERP into a structured CRM, replacing fragmented data with a single database containing purchase history, customer profile, spending, and engagement information.',

    'Using FastAPI, Google Sheets, Google Apps Script, and intelligent synchronization strategies, I built a complete automation pipeline featuring historical imports, incremental updates, customer ranking, follow-up management, VIP segmentation, and business rules that generate a prioritized daily contact list.',

  ],

}

export default resumo
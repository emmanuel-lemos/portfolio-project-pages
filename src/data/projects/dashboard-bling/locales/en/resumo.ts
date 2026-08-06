import type { SummaryData } from '@/types/project'

const resumo: SummaryData = {

  title:
    'Project',

  highlight:
    'overview.',

  infos: [

    {
      k: 'Client',

      v: 'Private retail business',
    },

    {
      k: 'Category',

      v: 'Data Pipeline & Business Intelligence',
    },

    {
      k: 'Period',

      v: '2025',
    },

    {
      k: 'Team',

      v: 'Solo development',
    },

  ],

  paragraphs: [

    'This project was developed for a retail business that needed real-time visibility into daily sales performance across physical stores, online sales, and marketplaces. Before the implementation, sales data was scattered across different systems, making it difficult for managers and sales representatives to monitor KPIs, goals, and performance throughout the day.',

    'I designed and implemented the entire solution, including a FastAPI middleware that integrates with the Bling ERP API, synchronizes data incrementally with Google Sheets, and powers a Looker Studio dashboard. The project also monitors unanswered customer messages on WhatsApp, Instagram, and TikTok Shop using browser automation, providing operational metrics alongside sales indicators. Features such as OAuth2 authentication, automatic token refresh, intelligent caching, and failure notifications ensure a reliable and maintainable data pipeline.',

  ],

}

export default resumo
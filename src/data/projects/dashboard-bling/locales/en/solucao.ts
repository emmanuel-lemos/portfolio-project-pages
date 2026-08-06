import type { SolutionData } from '@/types/project'

const solucao: SolutionData = {
  title:
    'A solution built',

  highlight:
    'for automation and reliability.',

  description: [
    'The architecture was designed as an automated data pipeline that continuously synchronizes sales information between the Bling ERP API, Google Sheets, and Looker Studio. Instead of relying on manual reports, the entire process executes automatically while minimizing unnecessary API requests.',

    'FastAPI and Python power the middleware responsible for authentication, incremental synchronization, intelligent caching, automatic token renewal, error notifications, and browser automation. Google Sheets acts as a lightweight data layer, processing business metrics consumed by the dashboard in Looker Studio.',
  ],

  steps: [
    {
      icon:
        '◈',

      label:
        'Data Extraction',

      desc:
        'Sales are retrieved from the Bling API using OAuth2 authentication, automatic token refresh, pagination handling, and incremental synchronization.',
    },

    {
      icon:
        '◈',

      label:
        'Data Processing',

      desc:
        'Business data is normalized, validated, cached, and synchronized with Google Sheets while preventing duplicate records and unnecessary API requests.',
    },

    {
      icon:
        '◈',

      label:
        'Business Metrics',

      desc:
        'Google Sheets calculates KPIs, sales targets, rankings, and operational indicators that serve as the data source for reporting.',
    },

    {
      icon:
        '◈',

      label:
        'Visualization',

      desc:
        'Looker Studio presents real-time dashboards, while browser automation continuously monitors unanswered messages across multiple customer support channels.',
    },
  ],
}

export default solucao
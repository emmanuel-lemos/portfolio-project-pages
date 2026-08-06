import type { ProblemData } from '@/types/project'

const problema: ProblemData = {
  title:
    'Understanding the',

  highlight:
    'business challenge.',

  items: [
    {
      n: '01',

      title:
        'Context',

      desc:
        'The company relied on manual reports and multiple disconnected platforms to monitor daily sales. Managers and sales representatives lacked a centralized, real-time view of performance, making it difficult to track KPIs, sales targets, and operational indicators throughout the day.',
    },

    {
      n: '02',

      title:
        'Challenges',

      desc:
        'The solution required integrating the Bling ERP API with Google services while handling OAuth2 authentication, automatic token refresh, incremental synchronization, API pagination, intelligent caching, and browser automation to collect customer support metrics from multiple platforms.',
    },

    {
      n: '03',

      title:
        'Goal',

      desc:
        'Build a reliable and automated data pipeline capable of synchronizing sales data every few minutes, consolidating business information into a single dashboard, and providing decision-makers with accurate, up-to-date operational insights.',
    },
  ],

  quote:
    'Reliable business decisions begin with reliable data.',

  quoteAuthor:
    'Project principle',
}

export default problema
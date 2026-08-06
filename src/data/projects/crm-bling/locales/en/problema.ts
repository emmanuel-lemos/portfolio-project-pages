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
        'Customer information was scattered across ERP records, making follow-ups, segmentation, and relationship management slow and inconsistent.',
    },

    {
      n: '02',

      title:
        'Challenges',

      desc:
        'Designing a reliable synchronization pipeline with incremental updates, historical imports, deduplication, intelligent caching, and business-driven customer prioritization.',
    },

    {
      n: '03',

      title:
        'Goal',

      desc:
        'Build an automated CRM capable of generating a prioritized daily contact list while maintaining customer history, follow-ups, and sales insights in a single workflow.',
    },
  ],

  quote:
    'Good CRM is not about storing customers, but helping teams know who to contact next.',

  quoteAuthor:
    'Project Insight',
}

export default problema
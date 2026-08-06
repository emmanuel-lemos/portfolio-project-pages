import type { AprendizadosData } from '@/types/project'

const aprendizados: AprendizadosData = {
  title: 'Key',

  highlight: 'project takeaways.',

  cards: [
    {
      icon: '⬡',

      title: 'Reliable API Integration',

      desc:
        'Designing resilient integrations with OAuth2, automatic token refresh, pagination, and incremental synchronization for long-running services.',
    },

    {
      icon: '⬡',

      title: 'Data Pipeline Design',

      desc:
        'Building automated workflows that collect, transform, validate, and deliver business data across multiple services.',
    },

    {
      icon: '⬡',

      title: 'Performance Optimization',

      desc:
        'Implementing intelligent caching and duplicate prevention to reduce API requests while keeping data consistently updated.',
    },

    {
      icon: '⬡',

      title: 'Business-Oriented Engineering',

      desc:
        'Transforming raw operational data into actionable KPIs that support faster decision-making and improve business visibility.',
    },
  ],
}

export default aprendizados
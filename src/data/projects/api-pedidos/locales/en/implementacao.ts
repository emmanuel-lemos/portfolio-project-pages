import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'From authentication',

  highlight: 'to business rules.',

  cards: [
    {
      num: '01',

      title: 'Authentication',

      desc:
        'Implement secure account creation, login, JWT authentication, and refresh tokens.',

      code: 'OAuth2 → JWT → Access',

      lang: 'Security',
    },

    {
      num: '02',

      title: 'Business Layer',

      desc:
        'Centralize validation and business rules through dedicated service classes.',

      code: 'Route → Service → Domain',

      lang: 'Backend',
    },

    {
      num: '03',

      title: 'Persistence',

      desc:
        'Manage users, orders, and items with SQLAlchemy and Alembic migrations.',

      code: 'API → ORM → SQLite',

      lang: 'Database',
    },

    {
      num: '04',

      title: 'REST API',

      desc:
        'Expose standardized endpoints using typed schemas and response envelopes.',

      code: 'Request → Response',

      lang: 'Architecture',
    },
  ],
}

export default implementacao
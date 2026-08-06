import type { ResultadosData } from '@/types/project'

const resultados: ResultadosData = {
  title: 'Engineering',

  highlight: 'foundations.',

  cards: [
    {
      value: 'JWT',

      label: 'Secure Auth',

      desc:
        'OAuth2 authentication with access tokens, refresh tokens, and protected API routes.',
    },

    {
      value: '100%',

      label: 'Typed Contracts',

      desc:
        'Standardized API responses using Pydantic schemas for predictable data structures.',
    },

    {
      value: 'DDD',

      label: 'Domain Structure',

      desc:
        'Clear separation between domain models, services, repositories, and business rules.',
    },

    {
      value: 'REST',

      label: 'API Standards',

      desc:
        'Organized endpoints following REST principles with consistent request and response flows.',
    },
  ],
}

export default resultados
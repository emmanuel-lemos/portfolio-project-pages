import type { SolutionData } from '@/types/project'

const solucao: SolutionData = {
title:
  'A backend',

highlight:
  'solution.',

  description: [
    'The API was designed using FastAPI with a layered architecture, separating routes, services, repositories, domain models, schemas, and mappers to keep responsibilities isolated and the codebase maintainable.',

    'JWT authentication, dependency injection, SQLAlchemy ORM, Alembic migrations, standardized response envelopes, and domain-driven business rules provide a solid foundation for scalable backend applications and future e-commerce evolution.',
  ],

  steps: [
    {
      icon:
        '◈',

      label:
        'Authentication',

      desc:
        'Secure user access with OAuth2 Password Flow, JWT access tokens, and refresh tokens.',
    },

    {
      icon:
        '◈',

      label:
        'Business Layer',

      desc:
        'Implement business rules through dedicated services and domain-driven organization.',
    },

    {
      icon:
        '◈',

      label:
        'Data Layer',

      desc:
        'Persist users, orders, and items using SQLAlchemy with versioned Alembic migrations.',
    },

    {
      icon:
        '◈',

      label:
        'REST API',

      desc:
        'Expose consistent endpoints with typed schemas and standardized API responses.',
    },
  ],
}

export default solucao
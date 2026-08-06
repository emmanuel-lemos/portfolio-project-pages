import type { AprendizadosData } from '@/types/project'

const aprendizados: AprendizadosData = {
  title: 'Technical',

  highlight: 'growth areas.',

  cards: [
    {
      icon: '⬡',

      title: 'API Evolution',

      desc:
        'Designing the project with future migration to PostgreSQL, Docker, and a more complete e-commerce architecture.',
    },

    {
      icon: '⬡',

      title: 'Code Organization',

      desc:
        'Understanding how modular structures, clear responsibilities, and reusable services improve maintainability.',
    },

    {
      icon: '⬡',

      title: 'Error Handling',

      desc:
        'Creating custom exceptions and centralized handlers to deliver consistent and predictable API responses.',
    },

    {
      icon: '⬡',

      title: 'Developer Experience',

      desc:
        'Improving workflow quality through Swagger documentation, typed schemas, and structured development practices.',
    },
  ],
}

export default aprendizados
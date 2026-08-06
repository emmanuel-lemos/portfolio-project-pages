import type { AprendizadosData } from '@/types/project'

const aprendizados: AprendizadosData = {
  title: 'Key',
  highlight: 'project takeaways.',

  cards: [
    {
      icon: '⬡',

      title: 'Scalable architecture',

      desc:
        'Organize the project into reusable modules to simplify maintenance and future growth.',
    },

    {
      icon: '⬡',

      title: 'Component-driven development',

      desc:
        'Build reusable, decoupled components focused on a single responsibility.',
    },

    {
      icon: '⬡',

      title: 'Strong typing',

      desc:
        'Use TypeScript to keep clear contracts between data structures, components, and application logic.',
    },

    {
      icon: '⬡',

      title: 'Documentation',

      desc:
        'Document technical decisions, project structure, and best practices to improve long-term maintainability.',
    },
  ],
}

export default aprendizados
import type { SolutionData } from '@/types/project'

const solucao: SolutionData = {
  title:
    'A solution designed',

  highlight:
    'around user needs.',

  description: [
    'Explain how the solution was planned, which technical decisions were made, and how they addressed the project goals.',

    'Describe the main technologies, architecture, and strategies used to deliver a scalable, high-performance, and maintainable application.',
  ],

  steps: [
    {
      icon:
        '◈',

      label:
        'Planning',

      desc:
        'Definition of requirements, objectives, and the overall development strategy.',
    },

    {
      icon:
        '◈',

      label:
        'Design',

      desc:
        'Structuring the interface with a focus on clarity, consistency, and user experience.',
    },

    {
      icon:
        '◈',

      label:
        'Development',

      desc:
        'Implementation of the solution using modern technologies and best practices.',
    },

    {
      icon:
        '◈',

      label:
        'Delivery',

      desc:
        'Application deployment and validation of the achieved results.',
    },
  ],
}

export default solucao
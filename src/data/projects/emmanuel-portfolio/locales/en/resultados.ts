import type { ResultadosData } from '@/types/project'

const resultados: ResultadosData = {
  title: 'My first',
  highlight: 'project published on the web.',

  cards: [
    {
      value: '100%',

      label: 'Frontend',

      desc:
        'Project entirely built using client-side technologies.',
    },

    {
      value: '3',

      label: 'Core technologies',

      desc:
        'HTML, CSS and JavaScript applied in a real-world application.',
    },

    {
      value: '1st',

      label: 'Portfolio',

      desc:
        'My first professional online presence.',
    },

    {
      value: '∞',

      label: 'Learning',

      desc:
        'The foundation that later evolved into React and TypeScript.',
    },
  ],
}

export default resultados
import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'From idea',
  highlight: 'to deployment.',

  cards: [
    {
      num: '01',

      title: 'Planning',

      desc:
        'Definition of the visual identity, sections, and initial website structure.',

      code: 'Frame → Auto Layout',

      lang: 'figma',
    },

    {
      num: '02',

      title: 'Development',

      desc:
        'Building pages using HTML, CSS and vanilla JavaScript.',

      code: '<main class="portfolio">',

      lang: 'HTML',
    },

    {
      num: '03',

      title: 'Review',

      desc:
        'Responsive improvements, visual refinements and user experience.',

      code: '@media (max-width:768px) {}',

      lang: 'CSS',
    },

    {
      num: '04',

      title: 'Deployment',

      desc:
        'Publishing the project using a modern hosting platform.',

      code: '"framework": "vite"',

      lang: 'vercel',
    },
  ],
}

export default implementacao
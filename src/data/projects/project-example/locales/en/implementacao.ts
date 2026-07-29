import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'From planning',
  highlight: 'to delivery.',

  cards: [
    {
      num: '01',

      title: 'Discovery',

      desc:
        'Gathering requirements, defining project goals, and understanding the problem to be solved.',

      code: 'Requirements → Scope',

      lang: 'Planning',
    },

    {
      num: '02',

      title: 'Development',

      desc:
        'Implementing the solution using the selected architecture, technologies, and best development practices.',

      code: 'Feature → Component → Integration',

      lang: 'Development',
    },

    {
      num: '03',

      title: 'Validation',

      desc:
        'Reviewing the interface, testing functionality, improving responsiveness, and refining the user experience.',

      code: 'Review → Test → Improve',

      lang: 'QA',
    },

    {
      num: '04',

      title: 'Deployment',

      desc:
        'Preparing the production environment, deploying the application, and performing initial monitoring.',

      code: 'Build → Deploy → Production',

      lang: 'Deployment',
    },
  ],
}

export default implementacao
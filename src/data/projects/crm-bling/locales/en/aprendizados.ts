import type { AprendizadosData } from '@/types/project'

const aprendizados: AprendizadosData = {
  title: 'Key',

  highlight: 'project takeaways.',

  cards: [
    {
      icon: '⬡',

      title: 'Business Rules',

      desc:
        'Translate commercial workflows into reliable and maintainable automation logic.',
    },

    {
      icon: '⬡',

      title: 'Data Modeling',

      desc:
        'Design customer datasets that eliminate duplicates and support CRM decision-making.',
    },

    {
      icon: '⬡',

      title: 'Incremental Sync',

      desc:
        'Reduce API usage through intelligent caching and incremental synchronization strategies.',
    },

    {
      icon: '⬡',

      title: 'Automation',

      desc:
        'Combine FastAPI, Google Sheets, and Apps Script into a complete business workflow.',
    },
  ],
}

export default aprendizados
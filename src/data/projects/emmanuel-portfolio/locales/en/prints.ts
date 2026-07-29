import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Screenshots',

  title:
    'The product',

  highlight:
    'in production.',

  action:
    'View Screen',

  description:
    'Screenshots showcasing the main interfaces developed throughout the project.',

  items: [

    {

      label:
        'Infinite Project Gallery',

      tag:
        'Responsive Design',

      desc:
        'Gallery built with vanilla JavaScript using an infinite carousel behavior.',

      accent:
        '#a855f7',

      status:
        'Online',

      featured:
        true,

    },

    {

      label:
        'Skills Section',

      tag:
        'JavaScript',

      desc:
        'Interface inspired by modern software design, organized to highlight the technologies used.',

      accent:
        '#38bdf8',

      status:
        'Online',

    },

    {

      label:
        'Native Light / Dark Theme',

      tag:
        'Page Design',

      desc:
        'Visual system that seamlessly adapts between light and dark themes while preserving interface consistency.',

      accent:
        '#4ade80',

      status:
        'Online',

    },

  ],

}

export default prints
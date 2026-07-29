import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Screenshots',

  title:
    'See the',

  highlight:
    'project in action.',

  description:
    'Showcase the main interfaces, features, and user experiences developed throughout the project.',

  action:
    'View screen',

  items: [

    {

      label:
        'Main screen',

      tag:
        'Overview',

      desc:
        'Highlight the primary interface and briefly explain its purpose within the application.',

      accent:
        '#a855f7',

      status:
        'Live',

      featured:
        true,

    },

    {

      label:
        'Core feature',

      tag:
        'User experience',

      desc:
        'Present the most important feature of the project and how it solves the proposed problem.',

      accent:
        '#38bdf8',

      status:
        'Live',

    },

    {

      label:
        'Interface details',

      tag:
        'Design System',

      desc:
        'Showcase components, responsiveness, or any visual aspect that makes the solution stand out.',

      accent:
        '#4ade80',

      status:
        'Live',

    },

  ],

}

export default prints
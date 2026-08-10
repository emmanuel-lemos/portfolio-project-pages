import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Screenshots',

  title:
    'The product',

  highlight:
    'in production.',

  description:
    'Screenshots of the main screens and experiences developed for the project.',

  action:
    'View screen',

  items: [

    {

      label:
        'Project Gallery',

      tag:
        'Responsive design',

      desc:
        'Gallery developed using JavaScript to create seamless navigation between projects.',

      accent:
        '#a855f7',

      status:
        'Live',

      featured:
        true,

    },

    {

      label:
        'Skills Section',

      tag:
        'JavaScript applied',

      desc:
        'Interface built with custom interactions inspired by modern software experiences.',

      accent:
        '#38bdf8',

      status:
        'Live',

    },

    {

      label:
        'Native Light/Dark Theme',

      tag:
        'Page Design',

      desc:
        'Visual system adapted to different themes while maintaining consistency and readability.',

      accent:
        '#4ade80',

      status:
        'Live',

    },

  ],

}

export default prints

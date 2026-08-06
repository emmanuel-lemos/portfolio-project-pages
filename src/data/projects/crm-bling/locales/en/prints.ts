import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Screenshots',

  title:
    'Explore the',

  highlight:
    'CRM workflow.',

  description:
    'A closer look at the customer prioritization process, daily workflow, and automation scripts that power the CRM.',

  action:
    'View screen',

  items: [

    {

      label:
        'Daily CRM Queue',

      tag:
        'Overview',

      desc:
        'The daily customer list with priorities, follow-ups, VIP status, dropdown fields, and commercial information used by the sales team.',

      accent:
        '#a855f7',

      status:
        'Live',

      featured:
        true,

    },

    {

      label:
        'Data Validation',

      tag:
        'Business Rules',

      desc:
        'Conditional formatting highlights incomplete phone numbers, helping maintain a clean and reliable customer database.',

      accent:
        '#38bdf8',

      status:
        'Live',

    },

    {

      label:
        'Automation Scripts',

      tag:
        'Google Apps Script',

      desc:
        'The scripts responsible for generating the daily CRM queue and finalizing customer interactions while updating history and follow-ups.',

      accent:
        '#4ade80',

      status:
        'Live',

    },

  ],

}

export default prints
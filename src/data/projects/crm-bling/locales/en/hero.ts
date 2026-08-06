import type { HeroData } from '@/types/project'

const hero: HeroData = {
  tag:
    'Backend • CRM • Case Study',

  title:
    'Smart Customer',

  highlight:
    'CRM Automation',

  description:
    'A customer relationship platform that transforms ERP sales data into an automated CRM workflow. Built with FastAPI, Google Sheets, and Google Apps Script, it features incremental synchronization, historical rebuilds, intelligent caching, and customer prioritization based on business rules.',

  primaryAction: {
    label:
      'View project',

    href:
      '#resumo',
  },

  secondaryAction: {
    label:
      'Get in touch',

    href:
      '#contato',
  },
}

export default hero
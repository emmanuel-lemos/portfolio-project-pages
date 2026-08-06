import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Ready to automate',

  highlight: 'your business data?',

  description:
    'If you are looking for API integrations, business intelligence dashboards, or workflow automation, I would be happy to discuss your next project.',

  primaryAction: {
    label: 'Send message',

    href: 'https://emmanuel-lemos.vercel.app/#contact',
  },

  secondaryAction: {
    label: 'View LinkedIn',

    href: 'https://www.linkedin.com/in/emmanuel-lemos-1a2400125/',
  },

  footerName: 'Emmanuel Lemos',

  links: [
    {
      label: 'GitHub',

      url: 'https://github.com/emmanuel-lemos',
    },

    {
      label: 'LinkedIn',

      url: 'https://www.linkedin.com/in/emmanuel-lemos-1a2400125/',
    },

    {
      label: 'Portfolio',

      url: 'https://emmanuel-lemos.vercel.app/',
    },
  ],
}

export default contato
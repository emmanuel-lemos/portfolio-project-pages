import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Ready to automate',

  highlight: 'your business data?',

  description:
    'If you are looking for API integrations, business intelligence dashboards, or workflow automation, I would be happy to discuss your next project.',

  primaryAction: {
    label: 'Send message',

    href: 'https://emmanuellemos.dev/#contact',
  },

  secondaryAction: {
    label: 'View LinkedIn',

    href: 'https://emmanuellemos.dev/linkedin',
  },

  footerName: 'Emmanuel Lemos',

  links: [
    {
      label: 'GitHub',

      url: 'https://emmanuellemos.dev/github',
    },

    {
      label: 'LinkedIn',

      url: 'https://emmanuellemos.dev/linkedin',
    },

    {
      label: 'Portfolio',

      url: 'https://emmanuellemos.dev',
    },
  ],
}

export default contato
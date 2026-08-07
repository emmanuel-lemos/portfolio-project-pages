import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Need a',

  highlight: 'custom web solution?',

  description:
    'I build customized e-commerce experiences, SaaS enhancements, and modern web interfaces focused on performance, usability, and scalability.',

  primaryAction: {
    label: 'Get in touch',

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

      url: 'https://emmanuellemos.dev/',
    },
  ],
}

export default contato
import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Need a',

  highlight: 'custom web solution?',

  description:
    'I build customized e-commerce experiences, SaaS enhancements, and modern web interfaces focused on performance, usability, and scalability.',

  primaryAction: {
    label: 'Get in touch',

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
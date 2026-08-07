import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Looking for a',

  highlight: 'backend solution?',

  description:
    'Whether you need REST APIs, authentication, database modeling, workflow automation, or scalable backend architectures, I am available to help turn ideas into reliable software.',

  primaryAction: {
    label: 'Contato',

    href: 'https://emmanuellemos.dev/#contact',
  },

  secondaryAction: {
    label: 'Ver LinkedIn',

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
      label: 'Portfólio',

      url: 'https://emmanuellemos.dev',
    },
  ],
}

export default contato
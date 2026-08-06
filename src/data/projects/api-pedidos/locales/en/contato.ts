import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Looking for a',

  highlight: 'backend solution?',

  description:
    'Whether you need REST APIs, authentication, database modeling, workflow automation, or scalable backend architectures, I am available to help turn ideas into reliable software.',

  primaryAction: {
    label: 'Start a project',

    href: 'https://emmanuel-lemos.vercel.app/#contact',
  },

  secondaryAction: {
    label: 'Connect on LinkedIn',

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
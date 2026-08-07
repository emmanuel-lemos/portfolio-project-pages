import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Let’s build',

  highlight: 'your next digital solution',

  description:
    'Whether you need a modern web application, backend APIs, business automation, or a complete digital product, I’m always open to discussing new ideas and challenging projects.',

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
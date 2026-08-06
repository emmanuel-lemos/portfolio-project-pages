import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Let’s build',

  highlight: 'your next digital solution',

  description:
    'Whether you need a modern web application, backend APIs, business automation, or a complete digital product, I’m always open to discussing new ideas and challenging projects.',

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
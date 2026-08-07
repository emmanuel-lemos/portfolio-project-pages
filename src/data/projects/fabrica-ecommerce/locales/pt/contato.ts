import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Vamos criar',

  highlight: 'uma experiência única?',

  description:
    'Se você busca um e-commerce personalizado, melhorias em plataformas SaaS ou soluções que unam design, tecnologia e operação, será um prazer conversar sobre seu projeto.',

  primaryAction: {
    label: 'Entrar em Contato',

    href: 'https://emmanuellemos.dev/#contact',
  },

  secondaryAction: {
    label: 'Ver Linkedin',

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
import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Vamos criar',

  highlight: 'uma experiência única?',

  description:
    'Se você busca um e-commerce personalizado, melhorias em plataformas SaaS ou soluções que unam design, tecnologia e operação, será um prazer conversar sobre seu projeto.',

  primaryAction: {
    label: 'Entrar em contato',

    href: 'https://emmanuel-lemos.vercel.app/#contact',
  },

  secondaryAction: {
    label: 'Ver LinkedIn',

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
      label: 'Portfólio',

      url: 'https://emmanuel-lemos.vercel.app/',
    },
  ],
}

export default contato
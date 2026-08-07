import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Vamos construir',

  highlight: 'sua próxima solução digital',

  description:
    'Se você procura desenvolvimento de aplicações web, APIs, automações de processos ou soluções digitais sob medida, será um prazer conversar sobre seu próximo projeto.',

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
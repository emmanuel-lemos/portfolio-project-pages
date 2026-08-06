import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Vamos construir',

  highlight: 'sua próxima solução digital',

  description:
    'Se você procura desenvolvimento de aplicações web, APIs, automações de processos ou soluções digitais sob medida, será um prazer conversar sobre seu próximo projeto.',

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
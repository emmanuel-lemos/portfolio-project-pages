import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Vamos automatizar',

  highlight: 'seus dados de negócio?',

  description:
    'Se você busca integrações entre APIs, dashboards de Business Intelligence ou automação de processos, será um prazer conversar sobre o seu próximo projeto.',

  primaryAction: {
    label: 'Enviar Mensagem',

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

      url: 'https://emmanuellemos.dev',
    },
  ],
}

export default contato
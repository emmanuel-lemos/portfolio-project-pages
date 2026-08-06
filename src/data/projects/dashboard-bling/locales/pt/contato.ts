import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Vamos automatizar',

  highlight: 'seus dados de negócio?',

  description:
    'Se você busca integrações entre APIs, dashboards de Business Intelligence ou automação de processos, será um prazer conversar sobre o seu próximo projeto.',

  primaryAction: {
  label: 'Enviar mensagem',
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
      label: 'Portfolio',

      url: 'https://emmanuel-lemos.vercel.app/',
    },
  ],
}

export default contato
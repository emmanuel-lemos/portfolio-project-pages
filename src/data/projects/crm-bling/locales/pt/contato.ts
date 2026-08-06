import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Quer otimizar',

  highlight: 'o relacionamento com seus clientes?',

  description:
    'Se você procura automação de CRM, integrações com ERP ou fluxos comerciais inteligentes, será um prazer transformar seus processos em soluções escaláveis.',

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
      label: 'Portfólio',

      url: 'https://emmanuel-lemos.vercel.app/',
    },
  ],
}

export default contato
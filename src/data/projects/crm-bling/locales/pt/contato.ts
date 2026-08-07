import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Quer otimizar',

  highlight: 'o relacionamento com seus clientes?',

  description:
    'Se você procura automação de CRM, integrações com ERP ou fluxos comerciais inteligentes, será um prazer transformar seus processos em soluções escaláveis.',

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
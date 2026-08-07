import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Precisa de uma',

  highlight: 'solução backend?',

  description:
    'Se você procura APIs REST, autenticação segura, modelagem de banco de dados, automação de processos ou arquiteturas backend escaláveis, ficarei feliz em conversar sobre o seu próximo projeto.',

  primaryAction: {
    label: 'Contato',

    href: 'https://emmanuellemos.dev/#contact',
  },

  secondaryAction: {
    label: 'Ver LinkedIn',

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
      label: 'Portfólio',

      url: 'https://emmanuellemos.dev',
    },
  ],
}

export default contato
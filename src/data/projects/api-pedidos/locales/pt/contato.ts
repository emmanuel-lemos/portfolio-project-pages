import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Precisa de uma',

  highlight: 'solução backend?',

  description:
    'Se você procura APIs REST, autenticação segura, modelagem de banco de dados, automação de processos ou arquiteturas backend escaláveis, ficarei feliz em conversar sobre o seu próximo projeto.',

  primaryAction: {
    label: 'Iniciar projeto',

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
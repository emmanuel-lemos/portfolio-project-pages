import type { ContactData } from '@/types/project'

const contato: ContactData = {
  title: 'Vamos construir',
  highlight: 'o próximo projeto?',

  description:
    'Substitua estas informações pelos seus dados de contato para que recrutadores e clientes possam falar com você.',

  email: 'seu-email@exemplo.com',

  linkedin: 'https://linkedin.com/in/seu-perfil',

  footerName: 'Seu Nome',

  links: [
    {
      label: 'GitHub',

      url: 'https://github.com/seu-usuario',
    },

    {
      label: 'LinkedIn',

      url: 'https://linkedin.com/in/seu-perfil',
    },

    {
      label: 'Portfólio',

      url: 'https://seu-portfolio.com',
    },
  ],
}

export default contato
import type { AprendizadosData } from '@/types/project'

const aprendizados: AprendizadosData = {
  title: 'Principais',
  highlight: 'aprendizados do projeto.',

  cards: [
    {
      icon: '⬡',

      title: 'Arquitetura escalável',

      desc:
        'Organize o projeto em módulos reutilizáveis para facilitar manutenção e evolução ao longo do tempo.',
    },

    {
      icon: '⬡',

      title: 'Componentização',

      desc:
        'Desenvolva componentes desacoplados, reutilizáveis e focados em uma única responsabilidade.',
    },

    {
      icon: '⬡',

      title: 'Tipagem consistente',

      desc:
        'Utilize TypeScript para manter contratos claros entre dados, componentes e regras da aplicação.',
    },

    {
      icon: '⬡',

      title: 'Documentação',

      desc:
        'Registre decisões técnicas, estrutura do projeto e boas práticas para facilitar futuras manutenções.',
    },
  ],
}

export default aprendizados
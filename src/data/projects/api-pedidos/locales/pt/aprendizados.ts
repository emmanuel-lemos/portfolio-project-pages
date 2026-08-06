import type { AprendizadosData } from '@/types/project'

const aprendizados: AprendizadosData = {
  title: 'Evolução',

  highlight: 'técnica.',

  cards: [
    {
      icon: '⬡',

      title: 'Evolução da API',

      desc:
        'Planejamento do projeto considerando futuras migrações para PostgreSQL, Docker e uma arquitetura de e-commerce mais completa.',
    },

    {
      icon: '⬡',

      title: 'Organização de Código',

      desc:
        'Entendimento de como estruturas modulares, responsabilidades claras e serviços reutilizáveis melhoram a manutenção.',
    },

    {
      icon: '⬡',

      title: 'Tratamento de Erros',

      desc:
        'Implementação de exceções personalizadas e handlers centralizados para respostas consistentes na API.',
    },

    {
      icon: '⬡',

      title: 'Experiência de Desenvolvimento',

      desc:
        'Melhoria do fluxo de trabalho através de documentação Swagger, schemas tipados e práticas estruturadas.',
    },
  ],
}

export default aprendizados
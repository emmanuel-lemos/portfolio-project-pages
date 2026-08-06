import type { SummaryData } from '@/types/project'

const resumo: SummaryData = {

  title:
    'Visão geral',

  highlight:
    'do projeto.',

  infos: [

    {
      k: 'Cliente',

      v: 'Estudo Pessoal',
    },

    {
      k: 'Categoria',

      v: 'API Backend • Gestão de Pedidos',
    },

    {
      k: 'Período',

      v: '2025',
    },

    {
      k: 'Equipe',

      v: 'Desenvolvimento Solo',
    },

  ],

  paragraphs: [

    'Este projeto foi desenvolvido como minha primeira aplicação backend completa em Python, com o objetivo de aplicar na prática conceitos de APIs REST, autenticação, persistência de dados e arquitetura em camadas em um cenário realista de gerenciamento de pedidos.',

    'Construída com FastAPI, SQLAlchemy, autenticação JWT, Alembic e Pydantic, a API implementa conceitos de Clean Architecture, injeção de dependências, respostas padronizadas e regras de negócio para gerenciamento de usuários, pedidos e itens, servindo como base escalável para uma futura evolução para um e-commerce.',

  ],

}

export default resumo
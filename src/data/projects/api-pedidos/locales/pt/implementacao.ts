import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'Da autenticação',

  highlight: 'às regras de negócio.',

  cards: [
    {
      num: '01',

      title: 'Autenticação',

      desc:
        'Implementação de cadastro, login seguro, JWT e refresh tokens.',

      code: 'OAuth2 → JWT → Access',

      lang: 'Segurança',
    },

    {
      num: '02',

      title: 'Camada de Negócio',

      desc:
        'Centralização das validações e regras de negócio em serviços dedicados.',

      code: 'Route → Service → Domain',

      lang: 'Backend',
    },

    {
      num: '03',

      title: 'Persistência',

      desc:
        'Gerenciamento de usuários, pedidos e itens com SQLAlchemy e Alembic.',

      code: 'API → ORM → SQLite',

      lang: 'Banco',
    },

    {
      num: '04',

      title: 'API REST',

      desc:
        'Endpoints padronizados utilizando schemas tipados e Response Envelope.',

      code: 'Request → Response',

      lang: 'Arquitetura',
    },
  ],
}

export default implementacao
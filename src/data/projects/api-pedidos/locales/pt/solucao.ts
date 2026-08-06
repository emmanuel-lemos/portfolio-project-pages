import type { SolutionData } from '@/types/project'

const solucao: SolutionData = {
title:
  'Uma solução',

highlight:
  'backend.',

  description: [
    'A API foi desenvolvida com FastAPI utilizando arquitetura em camadas, separando rotas, serviços, repositórios, modelos de domínio, schemas e mappers para manter responsabilidades isoladas e facilitar a manutenção.',

    'Autenticação JWT, injeção de dependências, SQLAlchemy, migrações com Alembic, respostas padronizadas e regras de negócio centralizadas criam uma base sólida para aplicações escaláveis e para a futura evolução do projeto.',
  ],

  steps: [
    {
      icon:
        '◈',

      label:
        'Autenticação',

      desc:
        'Controle seguro de acesso utilizando OAuth2 Password Flow, JWT e refresh tokens.',
    },

    {
      icon:
        '◈',

      label:
        'Camada de Negócio',

      desc:
        'Implementação das regras de negócio em serviços dedicados seguindo organização por domínio.',
    },

    {
      icon:
        '◈',

      label:
        'Persistência',

      desc:
        'Gerenciamento de usuários, pedidos e itens com SQLAlchemy e migrações versionadas pelo Alembic.',
    },

    {
      icon:
        '◈',

      label:
        'API REST',

      desc:
        'Endpoints consistentes utilizando schemas tipados e respostas padronizadas para todos os recursos.',
    },
  ],
}

export default solucao
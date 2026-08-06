import type { HeroData } from '@/types/project'

const hero: HeroData = {
  tag:
    'Backend • FastAPI • Estudo de Caso',

  title:
    'API de Gestão',

  highlight:
    'de Pedidos',

  description:
    'Uma API REST desenvolvida com FastAPI para simular um sistema real de gerenciamento de pedidos. O projeto enfatiza Clean Architecture, autenticação JWT, SQLAlchemy, migrations com Alembic e boas práticas de desenvolvimento backend.',

  primaryAction: {
    label:
      'Ver projeto',

    href:
      '#resumo',
  },

  secondaryAction: {
    label:
      'Entrar em contato',

    href:
      '#contato',
  },
}

export default hero
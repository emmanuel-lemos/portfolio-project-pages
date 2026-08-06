import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {
title: 'Structure',

highlight: 'well defined.',

  stack: [
    {
      name: 'FastAPI',
      role: 'Framework',
      color: '#009688',
    },

    {
      name: 'SQLAlchemy',
      role: 'ORM',
      color: '#d97706',
    },

    {
      name: 'JWT',
      role: 'Authentication',
      color: '#2563eb',
    },

    {
      name: 'Alembic',
      role: 'Migrations',
      color: '#8b5cf6',
    },

    {
      name: 'SQLite',
      role: 'Database',
      color: '#003b57',
    },

    {
      name: 'Docker',
      role: 'Container',
      color: '#2496ed',
    },
  ],

  diagram: {

    caption:
      'The project uses a layered structure inspired by Clean Architecture, separating responsibilities between routes, services, domain models, repositories, and schemas. This organization improves maintainability, testing, and future application evolution.',
  },

  code: {
    snippets: [
      {
        tech: 'FastAPI',
        lang: 'py',
        code: `@router.post("/pedido")
async def criar_pedido():
    return {"success": True}`,
      },

      {
        tech: 'JWT',
        lang: 'py',
        code: `payload = {
  "sub": user_id,
  "exp": expires
}

jwt.encode(...)`,
      },

      {
        tech: 'SQLAlchemy',
        lang: 'py',
        code: `pedido = Pedido(usuario=user)

session.add(pedido)
session.commit()`,
      },

      {
        tech: 'Alembic',
        lang: 'bash',
        code: `alembic revision --autogenerate
alembic upgrade head`,
      },

      {
        tech: 'Response',
        lang: 'py',
        code: `return ResponseEnvelope(
  success=True,
  data=data
)`,
      },

      {
        tech: 'SQLite',
        lang: 'py',
        code: `DATABASE_URL = "sqlite:///database.db"

engine = create_engine(
  DATABASE_URL,
  connect_args={
    "check_same_thread": False
  }
)`,
      },

      {
        tech: 'Docker',
        lang: 'yaml',
        code: `services:
  api:
    build: .
    ports:
      - "8000:8000"`,
      },
    ],
  },
}

export default arquitetura
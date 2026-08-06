import type { SummaryData } from '@/types/project'

const resumo: SummaryData = {

  title:
    'Project',

  highlight:
    'overview.',

  infos: [

    {
      k: 'Client',

      v: 'Personal Study',
    },

    {
      k: 'Category',

      v: 'Backend API • Order Management',
    },

    {
      k: 'Period',

      v: '2025',
    },

    {
      k: 'Team',

      v: 'Solo Developer',
    },

  ],

  paragraphs: [

    'This project was developed as my first complete backend application using Python, with the goal of applying REST API principles, authentication, data persistence, and layered architecture in a realistic order management scenario.',

    'Built with FastAPI, SQLAlchemy, JWT authentication, Alembic, and Pydantic, the API implements Clean Architecture concepts, dependency injection, standardized response envelopes, and business rules for managing users, orders, and order items while providing a scalable foundation for future e-commerce development.',

  ],

}

export default resumo
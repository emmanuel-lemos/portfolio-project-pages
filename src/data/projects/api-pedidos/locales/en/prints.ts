import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Screenshots',

  title:
    'Explore the',

  highlight:
    'API workflow.',

  description:
    'A closer look at the FastAPI documentation, authentication flow, and complete order management process.',

  action:
    'View screen',

  items: [

    {

      label:
        'API Documentation',

      tag:
        'Swagger • OpenAPI',

      desc:
        'Interactive FastAPI documentation displaying all available endpoints, request models, response schemas, and API contracts.',

      accent:
        '#009688',

      status:
        'Live',

      featured:
        true,

    },

    {

      label:
        'Complete API Flow',

      tag:
        'Authentication • Orders',

      desc:
        'A complete workflow demonstrating user creation, JWT authentication, item addition, and order retrieval with real API responses.',

      accent:
        '#2563eb',

      status:
        'Live',

    },

    {

      label:
        'OAuth2 Security',

      tag:
        'JWT • Schemas',

      desc:
        'FastAPI OAuth2 authentication flow with bearer tokens, login validation, and documented request and response schemas.',

      accent:
        '#8b5cf6',

      status:
        'Live',

    },

  ],

}

export default prints
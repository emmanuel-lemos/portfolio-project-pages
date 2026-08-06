import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Capturas',

  title:
    'Explore o',

  highlight:
    'fluxo da API.',

  description:
    'Uma visão da documentação FastAPI, autenticação e do fluxo completo de gerenciamento de pedidos.',

  action:
    'Ver tela',

  items: [

    {

      label:
        'Documentação da API',

      tag:
        'Swagger • OpenAPI',

      desc:
        'Documentação interativa do FastAPI exibindo endpoints, modelos de requisição, schemas de resposta e contratos da API.',

      accent:
        '#009688',

      status:
        'Ativo',

      featured:
        true,

    },

    {

      label:
        'Fluxo Completo da API',

      tag:
        'Autenticação • Pedidos',

      desc:
        'Fluxo completo demonstrando criação de usuário, autenticação JWT, adição de itens e consulta de pedidos com respostas reais.',

      accent:
        '#2563eb',

      status:
        'Ativo',

    },

    {

      label:
        'Segurança OAuth2',

      tag:
        'JWT • Schemas',

      desc:
        'Fluxo de autenticação OAuth2 do FastAPI utilizando bearer token, validação de login e schemas documentados de entrada e saída.',

      accent:
        '#8b5cf6',

      status:
        'Ativo',

    },

  ],

}

export default prints
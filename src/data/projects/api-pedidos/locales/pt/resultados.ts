import type { ResultadosData } from '@/types/project'

const resultados: ResultadosData = {
  title: 'Fundamentos',

  highlight: 'de engenharia.',

  cards: [
    {
      value: 'JWT',

      label: 'Autenticação Segura',

      desc:
        'Autenticação OAuth2 com access tokens, refresh tokens e rotas protegidas da API.',
    },

    {
      value: '100%',

      label: 'Contratos Tipados',

      desc:
        'Respostas padronizadas utilizando schemas Pydantic para estruturas de dados previsíveis.',
    },

    {
      value: 'DDD',

      label: 'Estrutura de Domínio',

      desc:
        'Separação clara entre modelos, serviços, repositórios e regras de negócio.',
    },

    {
      value: 'REST',

      label: 'Padrões de API',

      desc:
        'Endpoints organizados seguindo princípios REST com fluxos consistentes de requisição e resposta.',
    },
  ],
}

export default resultados
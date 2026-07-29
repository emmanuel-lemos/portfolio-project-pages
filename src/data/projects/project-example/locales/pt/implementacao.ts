import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'Do planejamento',
  highlight: 'à entrega.',

  cards: [
    {
      num: '01',

      title: 'Descoberta',

      desc:
        'Levantamento dos requisitos, definição dos objetivos e entendimento do problema a ser resolvido.',

      code: 'Requirements → Scope',

      lang: 'Planning',
    },

    {
      num: '02',

      title: 'Desenvolvimento',

      desc:
        'Implementação das funcionalidades utilizando a arquitetura e as tecnologias escolhidas para o projeto.',

      code: 'Feature → Component → Integration',

      lang: 'Development',
    },

    {
      num: '03',

      title: 'Validação',

      desc:
        'Refinamento da interface, testes, ajustes de responsividade e melhorias na experiência do usuário.',

      code: 'Review → Test → Improve',

      lang: 'QA',
    },

    {
      num: '04',

      title: 'Publicação',

      desc:
        'Preparação do ambiente de produção, deploy da aplicação e monitoramento inicial.',

      code: 'Build → Deploy → Production',

      lang: 'Deployment',
    },
  ],
}

export default implementacao
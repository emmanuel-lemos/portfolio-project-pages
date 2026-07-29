import type { ResultadosData } from '@/types/project'

const resultados: ResultadosData = {
  title: 'Resultados que',

  highlight: 'demonstram impacto.',

  cards: [
  {
    value: '100%',
    label: 'Responsivo',
    desc:
      'Interface adaptada para diferentes tamanhos de tela mantendo uma experiência consistente.',
  },

  {
    value: '<1s',
    label: 'Performance',
    desc:
      'Projeto otimizado para oferecer carregamento rápido e boa experiência de navegação.',
  },

  {
    value: '100%',
    label: 'Acessibilidade',
    desc:
      'Estrutura semântica e componentes preparados para melhorar a usabilidade.',
  },

  {
    value: '10x',
    label: 'Escalabilidade',
    desc:
      'Arquitetura organizada para facilitar manutenção, evolução e reutilização do código.',
  },
],
}

export default resultados
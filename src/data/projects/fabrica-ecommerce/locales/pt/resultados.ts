import type { ResultadosData } from '@/types/project'

const resultados: ResultadosData = {
  title: 'A base para',

  highlight: 'projetos maiores.',

  cards: [
    {
      value: '100%',

      label: 'Responsivo',

      desc:
        'Interface desenvolvida para oferecer uma experiência consistente em desktops, tablets e smartphones.',
    },

    {
      value: 'HTML',

      label: 'Fundamentos',

      desc:
        'Estrutura semântica aplicada como base para evolução em frameworks modernos.',
    },

    {
      value: 'CSS',

      label: 'Interface',

      desc:
        'Estilização personalizada com foco em organização visual e identidade própria.',
    },

    {
      value: 'JS',

      label: 'Interatividade',

      desc:
        'Comportamentos dinâmicos implementados sem dependência de bibliotecas externas.',
    },
  ],
}

export default resultados
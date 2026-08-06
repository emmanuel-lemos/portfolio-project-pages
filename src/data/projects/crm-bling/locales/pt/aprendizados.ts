import type { AprendizadosData } from '@/types/project'

const aprendizados: AprendizadosData = {
  title: 'Principais',

  highlight: 'aprendizados.',

  cards: [
    {
      icon: '⬡',

      title: 'Regras de Negócio',

      desc:
        'Transformar processos comerciais em regras de automação confiáveis e fáceis de manter.',
    },

    {
      icon: '⬡',

      title: 'Modelagem de Dados',

      desc:
        'Estruturar bases de clientes sem duplicidades e preparadas para decisões comerciais.',
    },

    {
      icon: '⬡',

      title: 'Sincronização Incremental',

      desc:
        'Reduzir chamadas à API utilizando cache inteligente e sincronização incremental.',
    },

    {
      icon: '⬡',

      title: 'Automação',

      desc:
        'Integrar FastAPI, Google Sheets e Apps Script em um fluxo completo de CRM.',
    },
  ],
}

export default aprendizados
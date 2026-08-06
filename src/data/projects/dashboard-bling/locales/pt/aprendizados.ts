import type { AprendizadosData } from '@/types/project'

const aprendizados: AprendizadosData = {
  title: 'Principais',

  highlight: 'aprendizados.',

  cards: [
    {
      icon: '⬡',

      title: 'Integrações Confiáveis',

      desc:
        'Desenvolvimento de integrações robustas utilizando OAuth2, renovação automática de tokens, paginação e sincronização incremental para serviços executados continuamente.',
    },

    {
      icon: '⬡',

      title: 'Arquitetura de Pipeline',

      desc:
        'Criação de fluxos automatizados capazes de extrair, transformar, validar e distribuir dados entre diferentes serviços de forma organizada.',
    },

    {
      icon: '⬡',

      title: 'Otimização de Performance',

      desc:
        'Uso de cache inteligente e prevenção de registros duplicados para reduzir requisições à API sem comprometer a atualização dos dados.',
    },

    {
      icon: '⬡',

      title: 'Engenharia Orientada ao Negócio',

      desc:
        'Conversão de dados operacionais em indicadores estratégicos que apoiam decisões rápidas e aumentam a visibilidade do negócio.',
    },
  ],
}

export default aprendizados
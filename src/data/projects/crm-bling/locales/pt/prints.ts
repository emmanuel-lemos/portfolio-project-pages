import type { PrintsData } from '@/types/project'

const prints: PrintsData = {

  label:
    'Capturas',

  title:
    'Veja o',

  highlight:
    'CRM em funcionamento.',

  description:
    'Uma visão do fluxo diário de atendimento, das validações da base e da automação responsável pela geração do CRM.',

  action:
    'Ver tela',

  items: [

    {

      label:
        'Fila Diária do CRM',

      tag:
        'Visão Geral',

      desc:
        'Lista diária de clientes com prioridades, follow-ups, status VIP, campos de atendimento e informações comerciais utilizadas pela equipe.',

      accent:
        '#a855f7',

      status:
        'Ativo',

      featured:
        true,

    },

    {

      label:
        'Validação de Dados',

      tag:
        'Regras de Negócio',

      desc:
        'A formatação condicional destaca telefones incompletos, auxiliando na manutenção de uma base de clientes consistente.',

      accent:
        '#38bdf8',

      status:
        'Ativo',

    },

    {

      label:
        'Scripts de Automação',

      tag:
        'Google Apps Script',

      desc:
        'Scripts responsáveis por gerar a fila diária de atendimento e finalizar o fluxo atualizando histórico, retornos e controles.',

      accent:
        '#4ade80',

      status:
        'Ativo',

    },

  ],

}

export default prints
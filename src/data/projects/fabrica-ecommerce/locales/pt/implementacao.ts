import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'Da operação',

  highlight: 'à experiência.',

  cards: [
    {
      num: '01',

      title: 'Padronização',

      desc:
        'Definição das regras para códigos, variações, categorias e organização dos produtos no ERP.',

      code: 'Produto → Código → ERP',

      lang: 'Bling',
    },

    {
      num: '02',

      title: 'Customização',

      desc:
        'Extensão do tema da Tray com CSS, HTML e JavaScript para criar uma identidade visual exclusiva.',

      code: 'Theme → CSS → JS',

      lang: 'Frontend',
    },

    {
      num: '03',

      title: 'Conteúdo',

      desc:
        'Curadoria de imagens, descrições, SEO e organização do catálogo para múltiplos canais de venda.',

      code: 'Imagem → SEO → Loja',

      lang: 'Catálogo',
    },

    {
      num: '04',

      title: 'Documentação',

      desc:
        'Criação de manuais operacionais para manter a padronização e facilitar a evolução da plataforma.',

      code: 'Manual → Processo',

      lang: 'Figma',
    },
  ],
}

export default implementacao
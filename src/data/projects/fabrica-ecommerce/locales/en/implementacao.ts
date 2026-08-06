import type { ImplementacaoData } from '@/types/project'

const implementacao: ImplementacaoData = {
  title: 'From process',

  highlight: 'to experience.',

  cards: [
    {
      num: '01',

      title: 'Standardization',

      desc:
        'Defined rules for product codes, variations, categories, and ERP organization.',

      code: 'Product → Code → ERP',

      lang: 'Bling',
    },

    {
      num: '02',

      title: 'Customization',

      desc:
        'Extended the native Tray theme with custom CSS, HTML, and JavaScript.',

      code: 'Theme → CSS → JS',

      lang: 'Frontend',
    },

    {
      num: '03',

      title: 'Content',

      desc:
        'Curated images, descriptions, SEO, and catalog organization for multiple sales channels.',

      code: 'Image → SEO → Store',

      lang: 'Catalog',
    },

    {
      num: '04',

      title: 'Documentation',

      desc:
        'Created operational manuals to maintain consistency and support future platform growth.',

      code: 'Guide → Workflow',

      lang: 'Figma',
    },
  ],
}

export default implementacao
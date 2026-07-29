import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {

  title:
    'Uma base construída',

  highlight:
    'com fundamentos web.',


  stack: [

    {
      name:
        'HTML5',

      role:
        'Estrutura',

      color:
        '#e34f26',
    },


    {
      name:
        'CSS3',

      role:
        'Estilização',

      color:
        '#1572b6',
    },


    {
      name:
        'JavaScript',

      role:
        'Interações',

      color:
        '#f7df1e',
    },


    {
      name:
        'Tailwind CSS',

      role:
        'Estudo',

      color:
        '#06b6d4',
    },


    {
      name:
        'Git',

      role:
        'Versionamento',

      color:
        '#f05032',
    },


    {
      name:
        'Vercel',

      role:
        'Deploy',

      color:
        '#ffffff',
    },

  ],



  diagram: {

    caption:
      'Estrutura frontend baseada em arquivos estáticos, estilos organizados e scripts responsáveis pelas interações da página.',

  },


  code: {

    snippets: [

      {
        tech:
          'HTML5',

        lang:
          'html',

        code:
`<header>
  <h1>Portfolio</h1>
</header>`,
      },


      {
        tech:
          'CSS3',

        lang:
          'css',

        code:
`.card{
  border-radius:16px;
}`,
      },


      {
        tech:
          'JavaScript',

        lang:
          'javascript',

        code:
`const app = "Portfolio";

console.log(app);

export {};`,
      },


      {
        tech:
          'Tailwind CSS',

        lang:
          'tsx',

        code:
`<div className="flex items-center">
  <Hero />
</div>`,
      },


      {
        tech:
          'Git',

        lang:
          'bash',

        code:
`git add .
git commit -m "feat"
git push`,
      },


      {
        tech:
          'Vercel',

        lang:
          'json',

        code:
`{
  "framework": "vite"
}`,
      },

    ],

  },

}


export default arquitetura
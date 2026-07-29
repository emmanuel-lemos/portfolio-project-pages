import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {
  title: 'A foundation built',
  highlight: 'on web fundamentals.',

  stack: [
    {
      name: 'HTML5',
      role: 'Structure',
      color: '#e34f26',
    },

    {
      name: 'CSS3',
      role: 'Styling',
      color: '#1572b6',
    },

    {
      name: 'JavaScript',
      role: 'Interactions',
      color: '#f7df1e',
    },

    {
      name: 'Tailwind CSS',
      role: 'Study',
      color: '#06b6d4',
    },

    {
      name: 'Git',
      role: 'Version Control',
      color: '#f05032',
    },

    {
      name: 'Vercel',
      role: 'Deployment',
      color: '#ffffff',
    },
  ],

  diagram: {
    image: '/projects/emmanuel-portfolio/arch.webp',

    caption:
      'Frontend architecture based on static files, organized styles, and scripts responsible for page interactions.',
  },

  code: {
    snippets: [
      {
        tech: 'HTML5',
        lang: 'html',
        code: `<header>
  <h1>Portfolio</h1>
</header>`,
      },

      {
        tech: 'CSS3',
        lang: 'css',
        code: `.card{
  border-radius:16px;
}`,
      },

      {
        tech: 'JavaScript',
        lang: 'javascript',
        code: `const app = "Portfolio";
console.log(app);
export {};`,
      },

      {
        tech: 'Tailwind CSS',
        lang: 'tsx',
        code: `<div className="flex items-center justify-center">
  <Hero />
</div>`,
      },

      {
        tech: 'Git',
        lang: 'bash',
        code: `git add .
git commit -m "feat"
git push`,
      },

      {
        tech: 'Vercel',
        lang: 'json',
        code: `{
  "framework":"vite"
}`,
      },
    ],
  },
}

export default arquitetura
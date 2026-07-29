import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {
  title: 'Architecture designed for',
  highlight: 'scalability and maintainability.',

  stack: [
    {
      name: 'React',
      role: 'UI',
      color: '#61dafb',
    },

    {
      name: 'TypeScript',
      role: 'Typing',
      color: '#3178c6',
    },

    {
      name: 'Vite',
      role: 'Build',
      color: '#646cff',
    },

    {
      name: 'CSS',
      role: 'Styling',
      color: '#1572b6',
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
    image: '/projects/example/architecture.webp',

    caption:
      'Example of a modular architecture separating components, data, business logic, and static assets for easier maintenance and scalability.',
  },

  code: {
    snippets: [
      {
        tech: 'React',
        lang: 'tsx',
        code: `export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  )
}`,
      },

      {
        tech: 'TypeScript',
        lang: 'ts',
        code: `interface Project {
  title: string
  description: string
}`,
      },

      {
        tech: 'Vite',
        lang: 'ts',
        code: `import { defineConfig } from 'vite'

export default defineConfig({})`,
      },

      {
        tech: 'CSS',
        lang: 'css',
        code: `.card {
  border-radius: 1rem;
  padding: 1.5rem;
}`,
      },

      {
        tech: 'Git',
        lang: 'bash',
        code: `git add .
git commit -m "feat: add project"
git push`,
      },

      {
        tech: 'Vercel',
        lang: 'json',
        code: `{
  "framework": "vite"
}`,
      },
    ],
  },
}

export default arquitetura
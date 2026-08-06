import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {
title: 'Plataforma',

highlight: 'estendida.',

  stack: [
    {
      name: 'Tray',
      role: 'Plataforma',
      color: '#6b7280',
    },

    {
      name: 'HTML5',
      role: 'Estrutura',
      color: '#e34f26',
    },

    {
      name: 'CSS3',
      role: 'Customização',
      color: '#1572b6',
    },

    {
      name: 'JavaScript',
      role: 'Recursos',
      color: '#f7df1e',
    },

    {
      name: 'Bling ERP',
      role: 'Catálogo',
      color: '#2563eb',
    },

    {
      name: 'Figma',
      role: 'Documentação',
      color: '#a259ff',
    },
  ],

  diagram: {

    caption:
      'O projeto estende o tema nativo da Tray através de customizações em HTML, CSS e JavaScript, preservando a compatibilidade com a plataforma. A padronização do catálogo no Bling ERP e a documentação operacional complementam a arquitetura da solução.',
  },

  code: {
    snippets: [
      {
        tech: 'Tray',
        lang: 'html',
        code: `<!-- Custom section -->
<section id="brand-story">
</section>`,
      },

      {
        tech: 'HTML5',
        lang: 'html',
        code: `<section class="gallery">
  <div class="carousel">
  </div>
</section>`,
      },

      {
        tech: 'CSS3',
        lang: 'css',
        code: `.product-card{
  border-radius:20px;
  transition:.3s;
}`,
      },

      {
        tech: 'JavaScript',
        lang: 'javascript',
        code: `initGallery();
createLinkTree();
bindEvents();`,
      },

      {
        tech: 'Bling ERP',
        lang: 'text',
        code: `Produto
├─ Código
├─ Variações
└─ SEO`,
      },

      {
        tech: 'Figma',
        lang: 'text',
        code: `Manual
80+ páginas
Padronização`,
      },
    ],
  },
}

export default arquitetura
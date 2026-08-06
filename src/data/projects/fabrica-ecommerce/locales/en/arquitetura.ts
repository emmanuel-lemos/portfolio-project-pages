import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {
title: 'Platform',

highlight: 'extended.',

  stack: [
    {
      name: 'Tray',
      role: 'Platform',
      color: '#6b7280',
    },

    {
      name: 'HTML5',
      role: 'Markup',
      color: '#e34f26',
    },

    {
      name: 'CSS3',
      role: 'Customization',
      color: '#1572b6',
    },

    {
      name: 'JavaScript',
      role: 'Features',
      color: '#f7df1e',
    },

    {
      name: 'Bling ERP',
      role: 'Catalog',
      color: '#2563eb',
    },

    {
      name: 'Figma',
      role: 'Documentation',
      color: '#a259ff',
    },
  ],

  diagram: {

    caption:
      'The project extends the native Tray theme through HTML, CSS, and JavaScript customizations while maintaining platform compatibility. Product standardization in Bling ERP and detailed operational documentation complete the overall solution architecture.',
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
        code: `Product
├─ Code
├─ Variations
└─ SEO`,
      },

      {
        tech: 'Figma',
        lang: 'text',
        code: `Manual
80+ pages
Standards`,
      },
    ],
  },
}

export default arquitetura
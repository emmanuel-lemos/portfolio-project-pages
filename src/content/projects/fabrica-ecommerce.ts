import storefrontMockup from '../../assets/fabrica-ecommerce/storefront-mockup.webp';
import homeDesktop from '../../assets/fabrica-ecommerce/home-desktop.webp';
import erpManual from '../../assets/fabrica-ecommerce/erp-manual.webp';
import institutionalStore from '../../assets/fabrica-ecommerce/institutional-store.webp';
import factoryGallery from '../../assets/fabrica-ecommerce/factory-gallery.webp';
import productDetail from '../../assets/fabrica-ecommerce/product-detail.webp';
import channelsDesktop from '../../assets/fabrica-ecommerce/channels-desktop.webp';
import homeMobile from '../../assets/fabrica-ecommerce/home-mobile.webp';
import menuMobile from '../../assets/fabrica-ecommerce/menu-mobile.webp';
import channelsMobile from '../../assets/fabrica-ecommerce/channels-mobile.webp';
import type { CaseStudy, Headline, HeroContent } from '../types';

// Content and original WebPs recovered from the bilingual legacy case at c424702.
const brand: Headline = [[{ text: 'Fábrica' }], [{ text: 'de Véus' }], [{ text: 'E-commerce', accent: true }]];
const storefront = 'https://fabricadeveus.com.br';
const manual = 'https://www.behance.net/gallery/253799561/Manual-do-Bling-ERP-Demo';
const technologies: HeroContent['stack']['items'] = ['bling', 'tray', 'html', 'css', 'javascript', 'figma'];

export const fabricaEcommerce: CaseStudy = {
  slug: 'fabrica-ecommerce',
  resource: {
    type: 'behance',
    url: manual,
    label: { pt: 'Ver demonstração do manual', en: 'View manual demonstration' },
  },
  screenshots: [
    {
      id: 'home-desktop',
      image: homeDesktop,
      title: { pt: 'Página inicial', en: 'Storefront homepage' },
      context: { pt: 'Loja · desktop', en: 'Store · desktop' },
      description: {
        pt: 'Página inicial com navegação por categorias, banners da marca e destaques do catálogo.',
        en: 'Homepage with category navigation, branded banners, and catalog highlights.',
      },
      alt: { pt: 'Página inicial da Fábrica de Véus com banner de canecas personalizadas e produtos em destaque.', en: 'Fábrica de Véus homepage with a custom mug banner and featured products.' },
    },
    {
      id: 'product-detail',
      image: productDetail,
      title: { pt: 'Página de produto', en: 'Product details' },
      context: { pt: 'Catálogo · desktop', en: 'Catalog · desktop' },
      description: {
        pt: 'A página do Véu Cornely 23 Lorena reúne galeria de fotos, opções de formato e tecido e controles de compra.',
        en: 'The Véu Cornely 23 Lorena page combines a photo gallery, shape and fabric options, and purchase controls.',
      },
      alt: { pt: 'Página do Véu Cornely 23 Lorena com fotos do véu e seletores de formato e tecido.', en: 'Véu Cornely 23 Lorena product page with veil photos and shape and fabric selectors.' },
    },
    {
      id: 'erp-manual',
      image: erpManual,
      title: { pt: 'Manual de padronização', en: 'Catalog standards manual' },
      context: { pt: 'Documentação · Bling ERP', en: 'Documentation · Bling ERP' },
      description: {
        pt: 'O manual divide o código de produto em categoria, produto, cor ou aplicação e tipo ou tamanho.',
        en: 'The manual divides the product code into category, product, color or application, and type or size.',
      },
      alt: { pt: 'Diagrama do manual com quatro blocos do código de produto e um exemplo preenchido.', en: 'Manual diagram showing the four parts of a product code and a completed example.' },
    },
    {
      id: 'institutional-store',
      image: institutionalStore,
      title: { pt: 'Loja física', en: 'Physical store' },
      context: { pt: 'Página institucional', en: 'Brand page' },
      description: {
        pt: 'A página institucional apresenta o espaço da loja e as linhas de produtos em uma galeria própria.',
        en: 'The brand page uses a custom gallery to show the physical store and its product lines.',
      },
      alt: { pt: 'Galeria institucional com fotos das prateleiras e dos produtos da loja física.', en: 'Brand gallery with photos of shelves and products in the physical store.' },
    },
    {
      id: 'factory-gallery',
      image: factoryGallery,
      title: { pt: 'Galeria da fábrica', en: 'Factory gallery' },
      context: { pt: 'Página institucional · desktop', en: 'Brand page · desktop' },
      description: {
        pt: 'A seção “Sobre a Fábrica de Véus” mostra o ambiente de produção e os detalhes dos tecidos.',
        en: 'The About Fábrica de Véus section shows the production space and fabric details.',
      },
      alt: { pt: 'Galeria com máquinas de costura, produção de véus e detalhes de renda.', en: 'Gallery showing sewing machines, veil production, and lace details.' },
    },
    {
      id: 'channels-desktop',
      image: channelsDesktop,
      title: { pt: 'Canais oficiais', en: 'Official channels' },
      context: { pt: 'Central de links · desktop', en: 'Link hub · desktop' },
      description: {
        pt: 'Página da marca que reúne links para a loja, Shopee, WhatsApp e TikTok Shop.',
        en: 'The brand’s link hub groups links to the store, Shopee, WhatsApp, and TikTok Shop.',
      },
      alt: { pt: 'Central de links em desktop com quatro canais oficiais empilhados.', en: 'Desktop link hub with four official channels stacked vertically.' },
    },
    {
      id: 'home-mobile',
      image: homeMobile,
      title: { pt: 'Loja no celular', en: 'Mobile storefront' },
      context: { pt: 'Loja · mobile', en: 'Store · mobile' },
      description: {
        pt: 'Na versão móvel, a busca, o banner de véus Cornely e os produtos em destaque aparecem em uma coluna.',
        en: 'On mobile, search, the Cornely veil banner, and featured products appear in a single column.',
      },
      alt: { pt: 'Página inicial móvel com busca, banner de véus Cornely e a seção Novidades.', en: 'Mobile homepage with search, a Cornely veil banner, and the new arrivals section.' },
    },
    {
      id: 'menu-mobile',
      image: menuMobile,
      title: { pt: 'Menu de categorias', en: 'Category menu' },
      context: { pt: 'Navegação · mobile', en: 'Navigation · mobile' },
      description: {
        pt: 'O menu móvel organiza as categorias e apresenta suas subcategorias em listas expansíveis.',
        en: 'The mobile menu groups categories and presents their subcategories in expandable lists.',
      },
      alt: { pt: 'Menu aberto no celular, com categorias de produtos e a lista de tipos de véus.', en: 'Open mobile menu with product categories and a list of veil types.' },
    },
    {
      id: 'channels-mobile',
      image: channelsMobile,
      title: { pt: 'Canais no celular', en: 'Mobile link hub' },
      context: { pt: 'Central de links · mobile', en: 'Link hub · mobile' },
      description: {
        pt: 'A central mantém os mesmos quatro canais em uma coluna adequada à tela do celular.',
        en: 'The link hub keeps the same four channels in a column sized for a phone screen.',
      },
      alt: { pt: 'Central de links no celular com botões para loja, Shopee, WhatsApp e TikTok Shop.', en: 'Phone view of the link hub with store, Shopee, WhatsApp, and TikTok Shop buttons.' },
    },
  ],
  content: {
    pt: {
      title: 'Fábrica de Véus — E-commerce · Emmanuel Lemos',
      description: 'Estudo de caso sobre a loja Fábrica de Véus na Tray, a padronização do catálogo no Bling ERP e a documentação operacional.',
      hero: {
        headline: brand,
        description: 'Personalização da loja Bling by Tray para a Fábrica de Véus, com reorganização do catálogo no ERP e adaptação da experiência de compra para desktop e celular.',
        cta: { label: 'Ver projeto', href: '#resumo' },
        image: { src: storefrontMockup, alt: 'Montagem da loja Fábrica de Véus em notebook, tablet e celular.' },
        stack: { label: 'Tecnologias do projeto', items: technologies },
        log: {
          title: 'entregas.txt',
          lines: [
            { text: '# entregas do projeto', tone: 'cmd' },
            { text: 'vitrine personalizada', tone: 'info' },
            { text: 'códigos padronizados', tone: 'info' },
            { text: 'navegação móvel', tone: 'info' },
            { text: 'manual de cadastro', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'Uma loja,' }], [{ text: 'um catálogo.', accent: true }]],
        lead: 'A Fábrica de Véus vende artigos religiosos no varejo. O projeto alinhou a apresentação da loja à identidade da marca e organizou o cadastro dos produtos para servir à loja virtual e à futura expansão para marketplaces.',
        role: {
          label: 'Meu papel',
          body: [{ text: 'Atuei no desenvolvimento solo, com customização do tema Tray, padronização de produtos no Bling ERP e documentação do fluxo de cadastro.' }],
        },
        panel: {
          eyebrow: 'Ficha do projeto',
          name: 'Fábrica de Véus',
          facts: [
            { label: 'Cliente', value: 'Fábrica de Véus' },
            { label: 'Categoria', value: 'E-commerce de varejo' },
            { label: 'Plataforma', value: 'Bling by Tray' },
            { label: 'Equipe', value: 'Desenvolvimento solo' },
          ],
          links: [
            { kind: 'live', label: 'Site da loja', href: storefront },
            { kind: 'readme', label: 'Demonstração do manual', href: manual },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'O desafio' }], [{ text: 'do catálogo.', accent: true }]],
        intro: 'O cadastro no ERP carecia de um padrão comum. Isso dificultava a expansão do catálogo para a loja virtual e para novos canais de venda.',
        points: [
          { icon: 'product-record', title: 'Dados de produto', text: 'Definir regras para códigos, categorias e variações antes de ampliar o catálogo.' },
          { icon: 'theme-brush', title: 'Tema da plataforma', text: 'Adaptar a interface e a navegação dentro das limitações do tema existente da Tray.' },
          { icon: 'manual', title: 'Cadastro e manutenção', text: 'Documentar as regras para que novos produtos pudessem seguir o mesmo padrão.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Da operação' }], [{ text: 'à vitrine.', accent: true }]],
        lead: 'O projeto manteve a Tray e estendeu o tema nativo com HTML, CSS e JavaScript.',
        detail: 'As regras de cadastro do Bling ERP orientam a apresentação dos produtos. A loja ganhou páginas institucionais, galerias e uma central para os canais oficiais da marca.',
        steps: [
          { icon: 'product-record', title: 'Definir regras', text: 'Estruturar códigos, categorias e variações no Bling ERP.' },
          { icon: 'theme-brush', title: 'Adaptar o tema', text: 'Ajustar a estrutura e a aparência da loja na Tray.' },
          { icon: 'storefront', title: 'Adicionar páginas', text: 'Criar galerias e uma central de links integrada à marca.' },
          { icon: 'manual', title: 'Documentar', text: 'Reunir em um manual os padrões do cadastro.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Plataforma' }], [{ text: 'estendida.', accent: true }]],
        lead: 'O Bling ERP organiza o catálogo e a Tray fornece a base da loja. As customizações são aplicadas sobre o tema existente.',
        summary: 'As regras de produto são definidas no Bling ERP. Na Tray, HTML e CSS montam a interface, JavaScript acrescenta interações, e o conjunto forma a vitrine da Fábrica de Véus.',
        pipeline: {
          label: 'Etapas da arquitetura da loja',
          file: 'loja.html',
          defaultId: 'tray',
          items: [
            { id: 'bling', icon: { context: 'product-record', technology: 'bling', companion: 'figma' }, tab: 'Bling', name: 'Bling ERP', role: 'Catálogo e regras de produto', text: 'O cadastro do ERP segue padrões para identificar produtos e organizar suas variações.', points: ['Códigos, categorias e variações', 'Padrões registrados no manual operacional'], tags: ['Bling ERP'], next: 'then' },
            { id: 'tray', icon: { context: 'theme-brush', technology: 'tray' }, tab: 'Tray', name: 'Tema da Tray', role: 'Plataforma de e-commerce', text: 'A Tray fornece a base da loja. O projeto trabalha sobre o tema existente para aplicar a identidade da Fábrica de Véus.', points: ['Vitrine e páginas de produto', 'Estrutura para páginas institucionais'], tags: ['Tray'], next: 'then' },
            { id: 'markup', icon: { context: 'catalog', technology: 'html', companion: 'css' }, tab: 'HTML', name: 'HTML e CSS', role: 'Estrutura e apresentação', text: 'A estrutura e os estilos do tema foram personalizados para a navegação e a apresentação do catálogo.', points: ['Identidade visual e organização de conteúdo', 'Apresentação adaptada para desktop e celular'], tags: ['HTML5', 'CSS3'], next: 'then' },
            { id: 'javascript', icon: { context: 'automation', technology: 'javascript' }, tab: 'JS', name: 'JavaScript', role: 'Interações do tema', text: 'O JavaScript acrescenta componentes interativos às páginas da loja.', points: ['Galerias institucionais', 'Central de links dos canais oficiais'], tags: ['JavaScript'], next: 'then' },
            { id: 'store', icon: { context: 'storefront', technology: 'storefront' }, tab: 'Loja', name: 'Fábrica de Véus', role: 'Vitrine entregue', text: 'A vitrine reúne as categorias, os produtos e os canais oficiais da marca.', points: ['Página inicial e páginas de produto', 'Navegação e central de links em desktop e celular'], tags: ['E-commerce'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Como foi' }], [{ text: 'implementado.', accent: true }]],
        lead: 'O trabalho reuniu padronização do ERP, customização da loja, organização do catálogo e documentação operacional.',
        timelineLabel: 'Frentes da implementação',
        sequenceLabel: 'Etapas',
        cards: [
          { icon: 'product-record', title: 'Cadastro no ERP', text: 'Defini regras para códigos, categorias e variações de produto no Bling.', sequence: ['Produto', 'Código e variações', 'Cadastro no Bling'] },
          { icon: 'theme-brush', title: 'Customização da Tray', text: 'Estendi o tema existente com HTML, CSS e JavaScript.', sequence: ['Tema da Tray', 'Estrutura e estilos', 'Interações'] },
          { icon: 'catalog', title: 'Conteúdo do catálogo', text: 'Organizei imagens, descrições e informações de SEO das páginas de produto.', sequence: ['Imagens', 'Descrições e SEO', 'Página de produto'] },
          { icon: 'manual', title: 'Manual no Figma', text: 'Documentei as regras de cadastro e o fluxo de manutenção em um manual operacional.', sequence: ['Regras de cadastro', 'Manual', 'Fluxo de manutenção'] },
        ],
      },
      results: {
        headline: [[{ text: 'Catálogo e loja' }], [{ text: 'prontos para uso.', accent: true }]],
        lead: 'A entrega reuniu uma vitrine adaptada à marca, regras de cadastro e material de referência para manter o catálogo.',
        checks: [
          { title: 'Tema personalizado', detail: 'Vitrine e páginas de produto no tema da Tray.' },
          { title: 'Cadastro padronizado', detail: 'Código dividido em quatro blocos no manual.' },
          { title: 'Navegação adaptada', detail: 'Vitrine, menu e canais oficiais demonstrados no celular.' },
          { title: 'Manutenção documentada', detail: 'Manual operacional com regras de cadastro.' },
        ],
        figures: [
          { value: '4', label: 'blocos no código de produto' },
          { value: '2', label: 'layouts em destaque: desktop e celular' },
          { value: '1', label: 'manual de cadastro' },
        ],
        terminal: { command: '# entregas do projeto', status: ['tema personalizado', 'códigos definidos', 'telas adaptadas', 'regras documentadas'] },
      },
      contact: {
        headline: [[{ text: 'Vamos criar' }], [{ text: 'uma loja própria?', accent: true }]],
        lead: 'Converse comigo sobre e-commerce personalizado e melhorias em plataformas SaaS.',
      },
    },
    en: {
      title: 'Fábrica de Véus — E-commerce · Emmanuel Lemos',
      description: 'Case study of the Fábrica de Véus Tray storefront, product catalog standards in Bling ERP, and operational documentation.',
      hero: {
        headline: brand,
        description: 'A custom Bling by Tray storefront for Fábrica de Véus, with a reorganized ERP catalog and a shopping experience adapted for desktop and mobile.',
        cta: { label: 'View project', href: '#resumo' },
        image: { src: storefrontMockup, alt: 'Mockup of the Fábrica de Véus storefront on a laptop, tablet, and phone.' },
        stack: { label: 'Project technologies', items: technologies },
        log: {
          title: 'deliverables.txt',
          lines: [
            { text: '# project deliverables', tone: 'cmd' },
            { text: 'custom storefront', tone: 'info' },
            { text: 'standard product codes', tone: 'info' },
            { text: 'mobile navigation', tone: 'info' },
            { text: 'catalog manual', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'One store,' }], [{ text: 'one catalog.', accent: true }]],
        lead: 'Fábrica de Véus sells religious goods at retail. The project aligned the storefront with the brand and organized product records for the online store and future marketplace expansion.',
        role: {
          label: 'My role',
          body: [{ text: 'I was the sole developer. I customized the Tray theme, standardized product records in Bling ERP, and documented the catalog workflow.' }],
        },
        panel: {
          eyebrow: 'Project information',
          name: 'Fábrica de Véus',
          facts: [
            { label: 'Client', value: 'Fábrica de Véus' },
            { label: 'Category', value: 'Retail e-commerce' },
            { label: 'Platform', value: 'Bling by Tray' },
            { label: 'Team', value: 'Solo development' },
          ],
          links: [
            { kind: 'live', label: 'Website', href: storefront },
            { kind: 'readme', label: 'Manual Demo', href: manual },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'The catalog' }], [{ text: 'challenge.', accent: true }]],
        intro: 'Product records in the ERP lacked a common standard. That made it difficult to expand the catalog to an online store and new sales channels.',
        points: [
          { icon: 'product-record', title: 'Product data', text: 'Define rules for product codes, categories, and variants before expanding the catalog.' },
          { icon: 'theme-brush', title: 'Platform theme', text: 'Adapt the interface and navigation within the constraints of the existing Tray theme.' },
          { icon: 'manual', title: 'Catalog maintenance', text: 'Document the rules so new products can follow the same standard.' },
        ],
      },
      solution: {
        headline: [[{ text: 'From catalog' }], [{ text: 'to storefront.', accent: true }]],
        lead: 'The project kept Tray and extended its native theme with HTML, CSS, and JavaScript.',
        detail: 'Bling ERP catalog rules guide how the store presents products. The storefront gained brand pages, galleries, and a hub for the official sales and contact channels.',
        steps: [
          { icon: 'product-record', title: 'Define standards', text: 'Structure codes, categories, and variants in Bling ERP.' },
          { icon: 'theme-brush', title: 'Adapt the theme', text: 'Customize the store’s structure and styling in Tray.' },
          { icon: 'storefront', title: 'Add pages', text: 'Build galleries and a link hub within the brand’s site.' },
          { icon: 'manual', title: 'Document the workflow', text: 'Collect the product registration standards in a manual.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Extending' }], [{ text: 'the platform.', accent: true }]],
        lead: 'Bling ERP organizes the catalog and Tray provides the storefront. The frontend customizations build on the existing theme.',
        summary: 'Product rules are defined in Bling ERP. In Tray, HTML and CSS build the interface and JavaScript adds interactions. Together they form the Fábrica de Véus storefront.',
        pipeline: {
          label: 'Store architecture stages',
          file: 'store.html',
          defaultId: 'tray',
          items: [
            { id: 'bling', icon: { context: 'product-record', technology: 'bling', companion: 'figma' }, tab: 'Bling', name: 'Bling ERP', role: 'Catalog and product rules', text: 'Product records in the ERP use standards for identification and for organizing variants.', points: ['Codes, categories, and variants', 'Standards recorded in the operations manual'], tags: ['Bling ERP'], next: 'then' },
            { id: 'tray', icon: { context: 'theme-brush', technology: 'tray' }, tab: 'Tray', name: 'Tray theme', role: 'E-commerce platform', text: 'Tray provides the storefront foundation. The project builds on its existing theme to apply the Fábrica de Véus brand.', points: ['Storefront and product pages', 'Structure for brand pages'], tags: ['Tray'], next: 'then' },
            { id: 'markup', icon: { context: 'catalog', technology: 'html', companion: 'css' }, tab: 'HTML', name: 'HTML and CSS', role: 'Structure and presentation', text: 'The theme’s structure and styles were customized for navigation and catalog presentation.', points: ['Visual identity and content organization', 'Layouts adapted for desktop and mobile'], tags: ['HTML5', 'CSS3'], next: 'then' },
            { id: 'javascript', icon: { context: 'automation', technology: 'javascript' }, tab: 'JS', name: 'JavaScript', role: 'Theme interactions', text: 'JavaScript adds interactive components to the store’s pages.', points: ['Brand-page galleries', 'Official channel link hub'], tags: ['JavaScript'], next: 'then' },
            { id: 'store', icon: { context: 'storefront', technology: 'storefront' }, tab: 'Store', name: 'Fábrica de Véus', role: 'Delivered storefront', text: 'The storefront brings together product categories, products, and the brand’s official channels.', points: ['Homepage and product pages', 'Navigation and link hub on desktop and mobile'], tags: ['E-commerce'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'How it' }], [{ text: 'was built.', accent: true }]],
        lead: 'The work covered ERP standards, storefront customization, catalog content, and operational documentation.',
        timelineLabel: 'Implementation areas',
        sequenceLabel: 'Steps',
        cards: [
          { icon: 'product-record', title: 'ERP product records', text: 'I defined rules for product codes, categories, and variants in Bling.', sequence: ['Product', 'Code and variants', 'Bling record'] },
          { icon: 'theme-brush', title: 'Tray customization', text: 'I extended the existing theme with HTML, CSS, and JavaScript.', sequence: ['Tray theme', 'Structure and styles', 'Interactions'] },
          { icon: 'catalog', title: 'Catalog content', text: 'I organized images, descriptions, and SEO information for product pages.', sequence: ['Images', 'Descriptions and SEO', 'Product page'] },
          { icon: 'manual', title: 'Figma manual', text: 'I documented the product registration rules and maintenance workflow in an operations manual.', sequence: ['Product rules', 'Manual', 'Maintenance workflow'] },
        ],
      },
      results: {
        headline: [[{ text: 'Catalog and store' }], [{ text: 'ready to use.', accent: true }]],
        lead: 'The work delivered a branded storefront, product registration rules, and reference material for maintaining the catalog.',
        checks: [
          { title: 'Customized theme', detail: 'Storefront and product pages built on the Tray theme.' },
          { title: 'Standardized records', detail: 'Four product code segments documented in the manual.' },
          { title: 'Adapted navigation', detail: 'Mobile views show the store, menu, and official channels.' },
          { title: 'Documented handoff', detail: 'Operations manual with product registration rules.' },
        ],
        figures: [
          { value: '4', label: 'product code segments' },
          { value: '2', label: 'featured layouts: desktop and mobile' },
          { value: '1', label: 'registration manual' },
        ],
        terminal: { command: '# project deliverables', status: ['theme customized', 'codes defined', 'layouts adapted', 'rules documented'] },
      },
      contact: {
        headline: [[{ text: 'Need a custom' }], [{ text: 'online store?', accent: true }]],
        lead: 'Get in touch about custom e-commerce and SaaS platform improvements.',
      },
    },
  },
};

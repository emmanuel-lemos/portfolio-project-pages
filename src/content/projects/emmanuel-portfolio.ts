import portfolioDevices from '../../assets/emmanuel-portfolio/portfolio-devices.webp';
import projectsCarousel from '../../assets/emmanuel-portfolio/projects-carousel.webp';
import skillsOrbit from '../../assets/emmanuel-portfolio/skills-orbit.webp';
import lightTheme from '../../assets/emmanuel-portfolio/light-theme.webp';
import darkThemeLaptop from '../../assets/emmanuel-portfolio/dark-theme-laptop.webp';
import projectsCrm from '../../assets/emmanuel-portfolio/projects-crm.webp';
import contactForm from '../../assets/emmanuel-portfolio/contact-form.webp';
import heroMobile from '../../assets/emmanuel-portfolio/hero-mobile.webp';
import menuMobile from '../../assets/emmanuel-portfolio/menu-mobile.webp';
import contactMobile from '../../assets/emmanuel-portfolio/contact-mobile.webp';
import type { CaseStudy, HeroContent } from '../types';

/*
 * Content and original WebPs from the bilingual legacy case at c424702
 * (src/data/projects/emmanuel-portfolio). Checked against the source repository
 * (github.com/emmanuel-lemos/emmanuel-lemos-portfolio): HTML, CSS, Tailwind CSS 4 with PostCSS,
 * vanilla JavaScript and Vite; dark/light theme and EN/PT-BR content (README); the mobile captures
 * show emmanuellemos.dev. The legacy "100%" and "∞" figures are not measurements; the figures
 * kept are plain counts of what the project has.
 */
const repository = 'https://github.com/emmanuel-lemos/emmanuel-lemos-portfolio';
const live = 'https://emmanuellemos.dev';
const technologies: HeroContent['stack']['items'] = ['html', 'css', 'javascript', 'tailwind', 'vite', 'vercel'];

export const emmanuelPortfolio: CaseStudy = {
  slug: 'emmanuel-portfolio',
  resource: { type: 'github', url: repository },
  screenshots: [
    {
      id: 'projects-carousel',
      image: projectsCarousel,
      title: { pt: 'Galeria de projetos', en: 'Project gallery' },
      context: { pt: 'Projetos · desktop', en: 'Projects · desktop' },
      description: {
        pt: 'Galeria em JavaScript que navega entre os projetos, cada um com resumo, tecnologias e link para a página do projeto.',
        en: 'A JavaScript gallery that moves between projects, each with a summary, technologies, and a link to its project page.',
      },
      alt: { pt: 'Carrossel de projetos com o cartão da API Backend de Pedidos em destaque.', en: 'Project carousel with the Order Backend API card in focus.' },
    },
    {
      id: 'skills-orbit',
      image: skillsOrbit,
      title: { pt: 'Seção de skills', en: 'Skills section' },
      context: { pt: 'JavaScript aplicado', en: 'Applied JavaScript' },
      description: {
        pt: 'A seção Skills & Stack dispõe os ícones das tecnologias em órbita, com interações personalizadas.',
        en: 'The Skills & Stack section arranges technology icons in an orbit, with custom interactions.',
      },
      alt: { pt: 'Seção Skills & Stack com ícones de tecnologias dispostos em círculo.', en: 'Skills & Stack section with technology icons arranged in a circle.' },
    },
    {
      id: 'light-theme',
      image: lightTheme,
      title: { pt: 'Tema claro', en: 'Light theme' },
      context: { pt: 'Tema light/dark', en: 'Light/dark theme' },
      description: {
        pt: 'O mesmo layout no tema claro: o sistema visual se adapta aos dois temas mantendo consistência e legibilidade.',
        en: 'The same layout in the light theme: the visual system adapts to both themes while keeping consistency and readability.',
      },
      alt: { pt: 'Página inicial no tema claro, com o título Desenvolvedor Full Stack e a foto de perfil.', en: 'Homepage in the light theme, with the Full Stack Developer heading and the profile photo.' },
    },
    {
      id: 'dark-theme-laptop',
      image: darkThemeLaptop,
      title: { pt: 'Tema escuro', en: 'Dark theme' },
      context: { pt: 'Página inicial · desktop', en: 'Homepage · desktop' },
      description: {
        pt: 'A página inicial no tema escuro, com apresentação, ícones de tecnologias e chamadas para contato e currículo.',
        en: 'The homepage in the dark theme, with the introduction, technology icons, and calls to contact and download the résumé.',
      },
      alt: { pt: 'Notebook com a página inicial do portfólio no tema escuro.', en: 'Laptop showing the portfolio homepage in the dark theme.' },
    },
    {
      id: 'projects-crm',
      image: projectsCrm,
      title: { pt: 'Projetos em destaque', en: 'Featured projects' },
      context: { pt: 'Projetos · desktop', en: 'Projects · desktop' },
      description: {
        pt: 'Outro passo da galeria, com o projeto de automação de CRM e gestão de pedidos em foco.',
        en: 'Another step of the gallery, with the CRM automation and order management project in focus.',
      },
      alt: { pt: 'Carrossel de projetos com o cartão de Automação de CRM & Gestão de Pedidos em destaque.', en: 'Project carousel with the CRM Automation & Order Management card in focus.' },
    },
    {
      id: 'contact-form',
      image: contactForm,
      title: { pt: 'Formulário de contato', en: 'Contact form' },
      context: { pt: 'Contato · desktop', en: 'Contact · desktop' },
      description: {
        pt: 'A seção de contato reúne e-mail, localização, tempo de resposta e um formulário de mensagem.',
        en: 'The contact section brings together email, location, response time, and a message form.',
      },
      alt: { pt: 'Janela “contact.app” com dados de contato à esquerda e formulário à direita.', en: 'A “contact.app” window with contact details on the left and a form on the right.' },
    },
    {
      id: 'hero-mobile',
      image: heroMobile,
      title: { pt: 'Início no celular', en: 'Mobile homepage' },
      context: { pt: 'Página inicial · mobile', en: 'Homepage · mobile' },
      description: {
        pt: 'No celular, a apresentação, os ícones e as chamadas para ação ficam em uma coluna.',
        en: 'On mobile, the introduction, icons, and calls to action stack in a single column.',
      },
      alt: { pt: 'Página inicial no celular com o título Full Stack Developer e os botões de contato e currículo.', en: 'Mobile homepage with the Full Stack Developer heading and the contact and résumé buttons.' },
    },
    {
      id: 'menu-mobile',
      image: menuMobile,
      title: { pt: 'Menu no celular', en: 'Mobile menu' },
      context: { pt: 'Navegação · mobile', en: 'Navigation · mobile' },
      description: {
        pt: 'O menu móvel lista as seções e mantém os botões de tema e de idioma ao alcance.',
        en: 'The mobile menu lists the sections and keeps the theme and language buttons within reach.',
      },
      alt: { pt: 'Menu aberto no celular com Home, Skills, Experience, Projects e Contact.', en: 'Open mobile menu with Home, Skills, Experience, Projects, and Contact.' },
    },
    {
      id: 'contact-mobile',
      image: contactMobile,
      title: { pt: 'Contato no celular', en: 'Mobile contact' },
      context: { pt: 'Contato · mobile', en: 'Contact · mobile' },
      description: {
        pt: 'A seção de contato reorganizada para a tela do celular, com os dados de contato antes do formulário.',
        en: 'The contact section rearranged for a phone screen, with the contact details before the form.',
      },
      alt: { pt: 'Seção Let’s talk no celular com e-mail, localização e tempo de resposta.', en: 'The Let’s talk section on a phone, with email, location, and response time.' },
    },
  ],
  content: {
    pt: {
      title: 'Meu primeiro portfólio profissional — Emmanuel Lemos',
      description: 'Estudo de caso do meu primeiro portfólio: um site pessoal com HTML, CSS, Tailwind CSS e JavaScript puro, com tema claro e escuro e conteúdo em português e inglês.',
      hero: {
        headline: [[{ text: 'Meu primeiro' }], [{ text: 'portfólio profissional.', accent: true }]],
        description: 'Uma experiência web construída do zero para apresentar minha trajetória, habilidades e primeiros projetos com fundamentos modernos de desenvolvimento frontend.',
        cta: { label: 'Ver projeto', href: '#resumo' },
        image: { src: portfolioDevices, alt: 'Dois notebooks exibindo o portfólio: a página inicial e uma página de projeto.' },
        stack: { label: 'Tecnologias do projeto', items: technologies },
        log: {
          title: 'build.log',
          lines: [
            { text: 'npm run build', tone: 'cmd' },
            { text: 'tema claro e escuro', tone: 'info' },
            { text: 'idiomas pt-br e en', tone: 'info' },
            { text: 'carrosséis em javascript', tone: 'info' },
            { text: 'publicado na vercel', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'Meu primeiro passo' }], [{ text: 'no frontend profissional.', accent: true }]],
        lead: 'Minha primeira experiência criando um portfólio profissional completo: aplicar os fundamentos do desenvolvimento web e criar uma presença digital própria.',
        role: {
          label: 'Meu papel',
          body: [{ text: 'Desenvolvimento individual. Aprofundei estrutura HTML, organização do CSS, responsividade e interação com JavaScript puro, a base dos meus projetos seguintes.' }],
        },
        panel: {
          eyebrow: 'Ficha do projeto',
          name: 'Portfólio Emmanuel Lemos',
          facts: [
            { label: 'Cliente', value: 'Projeto pessoal' },
            { label: 'Categoria', value: 'Website pessoal' },
            { label: 'Período', value: '2024' },
            { label: 'Equipe', value: 'Desenvolvimento individual' },
          ],
          links: [
            { kind: 'live', label: 'Ver site', href: live },
            { kind: 'repository', label: 'Ver repositório', href: repository },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'Uma presença digital' }], [{ text: 'em evolução.', accent: true }]],
        intro: 'O projeto marcou a transição entre estudar tecnologia e construir experiências reais para usuários.',
        points: [
          { icon: 'display', title: 'Primeiro projeto completo', text: 'Transformar os conhecimentos iniciais de desenvolvimento web em uma aplicação real publicada.' },
          { icon: 'manual', title: 'Aprender os fundamentos', text: 'Construir a interface à mão para entender HTML semântico, CSS, responsividade e manipulação do DOM.' },
          { icon: 'catalog', title: 'Apresentar projetos', text: 'Criar um espaço próprio para mostrar habilidades, experiências e minha evolução como desenvolvedor.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Uma experiência' }], [{ text: 'criada do zero.', accent: true }]],
        lead: 'O projeto usa as tecnologias fundamentais da web, sem frameworks frontend, para entender estrutura, estilos e comportamento das páginas.',
        detail: 'No desenvolvimento entraram responsividade, organização dos componentes visuais, animações, tema claro e escuro, conteúdo em dois idiomas e boas práticas de experiência do usuário.',
        steps: [
          { icon: 'browser', title: 'HTML semântico', text: 'Páginas estruturadas com elementos organizados e acessíveis.' },
          { icon: 'theme-brush', title: 'CSS personalizado', text: 'Identidade visual, layouts responsivos e animações.' },
          { icon: 'automation', title: 'JavaScript', text: 'Interações e comportamentos dinâmicos.' },
          { icon: 'platforms', title: 'Deploy', text: 'Publicação do projeto para acesso público.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Uma base construída' }], [{ text: 'com fundamentos web.', accent: true }]],
        lead: 'Arquivos estáticos, estilos organizados e scripts para as interações da página, com o Vite no build e a Vercel na publicação.',
        summary: 'HTML estrutura as páginas e CSS com Tailwind cuida da aparência. O JavaScript puro controla tema, idioma e carrosséis; o Vite gera o build e a Vercel publica o site.',
        pipeline: {
          label: 'Camadas do portfólio',
          file: 'index.html',
          defaultId: 'markup',
          items: [
            { id: 'markup', icon: { context: 'browser', technology: 'html', companion: 'css' }, tab: 'HTML', name: 'HTML e CSS', role: 'Estrutura e estilo', text: 'HTML semântico estrutura as seções; o CSS é organizado por componentes.', points: ['Seções de início, skills, experiência, projetos e contato', 'CSS separado por componente'], tags: ['HTML5', 'CSS3'], next: 'then' },
            { id: 'tailwind', icon: { context: 'theme-brush', technology: 'tailwind' }, tab: 'Tailwind', name: 'Tailwind CSS', role: 'Layout responsivo', text: 'O Tailwind CSS, processado pelo PostCSS, apoia os layouts responsivos e os temas.', points: ['Interfaces responsivas', 'Temas claro e escuro'], tags: ['Tailwind CSS', 'PostCSS'], next: 'then' },
            { id: 'javascript', icon: { context: 'automation', technology: 'javascript' }, tab: 'JS', name: 'JavaScript puro', role: 'Comportamento da interface', text: 'O JavaScript controla a troca de tema, os idiomas e os carrosséis; o conteúdo vem de arquivos de configuração.', points: ['Internacionalização PT-BR e EN', 'Carrosséis e animações'], tags: ['JavaScript'], next: 'then' },
            { id: 'vite', icon: { context: 'processing', technology: 'vite' }, tab: 'Vite', name: 'Vite', role: 'Desenvolvimento e build', text: 'O Vite serve o projeto em desenvolvimento e gera o build de produção.', points: ['Servidor de desenvolvimento', 'Build de produção'], tags: ['Vite'], next: 'then' },
            { id: 'vercel', icon: { context: 'platforms', technology: 'vercel' }, tab: 'Vercel', name: 'Vercel', role: 'Publicação', text: 'A Vercel publica o site para acesso público.', points: ['Deploy do build', 'Site acessível na web'], tags: ['Vercel'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Da ideia' }], [{ text: 'à publicação.', accent: true }]],
        lead: 'O site passou por planejamento, desenvolvimento, revisão e publicação.',
        timelineLabel: 'Etapas do projeto',
        sequenceLabel: 'Etapas',
        cards: [
          { icon: 'manual', title: 'Planejamento', text: 'Definição da identidade visual, das seções e da estrutura inicial do site.', sequence: ['Seções', 'Identidade visual', 'Estrutura'] },
          { icon: 'browser', title: 'Desenvolvimento', text: 'Construção das páginas com HTML, CSS e JavaScript puro.', sequence: ['HTML', 'CSS', 'JavaScript'] },
          { icon: 'display', title: 'Revisão', text: 'Ajustes de responsividade, detalhes visuais e experiência do usuário.', sequence: ['Responsividade', 'Detalhes visuais', 'Experiência'] },
          { icon: 'platforms', title: 'Deploy', text: 'Publicação online em uma plataforma moderna de hospedagem.', sequence: ['Build com Vite', 'Publicação'] },
        ],
      },
      results: {
        headline: [[{ text: 'Primeira experiência' }], [{ text: 'publicada na web.', accent: true }]],
        lead: 'O portfólio foi minha primeira apresentação profissional publicada e a base para os projetos seguintes.',
        checks: [
          { title: 'Frontend no navegador', detail: 'Projeto construído com tecnologias client-side.' },
          { title: 'Fundamentos aplicados', detail: 'HTML, CSS e JavaScript em uma aplicação real publicada.' },
          { title: 'Tema e idiomas', detail: 'Tema claro e escuro e conteúdo em português e inglês.' },
          { title: 'Base para evoluir', detail: 'Fundamentos que depois evoluíram para frameworks modernos.' },
        ],
        figures: [
          { value: '3', label: 'tecnologias base: HTML, CSS e JavaScript' },
          { value: '2', label: 'idiomas: português e inglês' },
          { value: '2', label: 'temas: claro e escuro' },
        ],
        terminal: { command: 'npm run build', status: ['html semântico', 'tailwind e postcss', 'javascript puro', 'publicado na vercel'] },
      },
      contact: {
        headline: [[{ text: 'Vamos construir' }], [{ text: 'sua próxima solução?', accent: true }]],
        lead: 'Aplicações web, APIs, automações de processos ou soluções digitais sob medida. Será um prazer conversar sobre o seu próximo projeto.',
      },
    },
    en: {
      title: 'My first professional portfolio — Emmanuel Lemos',
      description: 'Case study of my first portfolio: a personal website built with HTML, CSS, Tailwind CSS, and vanilla JavaScript, with light and dark themes and content in Portuguese and English.',
      hero: {
        headline: [[{ text: 'My first' }], [{ text: 'professional portfolio.', accent: true }]],
        description: 'A web experience built from scratch to showcase my journey, skills, and first projects using modern frontend development fundamentals.',
        cta: { label: 'View project', href: '#resumo' },
        image: { src: portfolioDevices, alt: 'Two laptops showing the portfolio: the homepage and a project page.' },
        stack: { label: 'Project technologies', items: technologies },
        log: {
          title: 'build.log',
          lines: [
            { text: 'npm run build', tone: 'cmd' },
            { text: 'light and dark themes', tone: 'info' },
            { text: 'pt-br and en content', tone: 'info' },
            { text: 'javascript carousels', tone: 'info' },
            { text: 'deployed on vercel', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'My first step' }], [{ text: 'into professional frontend.', accent: true }]],
        lead: 'My first experience building a complete professional portfolio: applying web development fundamentals and creating my own digital presence.',
        role: {
          label: 'My role',
          body: [{ text: 'Solo development. I deepened my understanding of HTML structure, CSS organization, responsive layouts, and vanilla JavaScript interaction, the foundation for my later projects.' }],
        },
        panel: {
          eyebrow: 'Project information',
          name: 'Emmanuel Lemos Portfolio',
          facts: [
            { label: 'Client', value: 'Personal project' },
            { label: 'Category', value: 'Personal website' },
            { label: 'Period', value: '2024' },
            { label: 'Team', value: 'Solo development' },
          ],
          links: [
            { kind: 'live', label: 'View website', href: live },
            { kind: 'repository', label: 'View repository', href: repository },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'A digital presence' }], [{ text: 'that grows with me.', accent: true }]],
        intro: 'The project marked the move from studying technology to building real experiences for users.',
        points: [
          { icon: 'display', title: 'First complete project', text: 'Turn my initial web development knowledge into a real published application.' },
          { icon: 'manual', title: 'Learn the fundamentals', text: 'Build the interface by hand to understand semantic HTML, CSS, responsive layouts, and DOM manipulation.' },
          { icon: 'catalog', title: 'Showcase my projects', text: 'Create my own space to present skills, experience, and my growth as a developer.' },
        ],
      },
      solution: {
        headline: [[{ text: 'An experience' }], [{ text: 'built from scratch.', accent: true }]],
        lead: 'The project uses the web’s core technologies, without frontend frameworks, to understand page structure, styling, and behavior.',
        detail: 'Development covered responsive layouts, organized visual components, animations, light and dark themes, content in two languages, and good user experience practices.',
        steps: [
          { icon: 'browser', title: 'Semantic HTML', text: 'Pages structured with organized and accessible elements.' },
          { icon: 'theme-brush', title: 'Custom CSS', text: 'Visual identity, responsive layouts, and animations.' },
          { icon: 'automation', title: 'JavaScript', text: 'Interactions and dynamic behavior.' },
          { icon: 'platforms', title: 'Deployment', text: 'Publishing the project for public access.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'A foundation built' }], [{ text: 'on web fundamentals.', accent: true }]],
        lead: 'Static files, organized styles, and scripts for the page interactions, with Vite for the build and Vercel for publishing.',
        summary: 'HTML structures the pages and CSS with Tailwind handles the styling. Vanilla JavaScript controls the theme, language, and carousels; Vite produces the build and Vercel publishes the site.',
        pipeline: {
          label: 'Portfolio layers',
          file: 'index.html',
          defaultId: 'markup',
          items: [
            { id: 'markup', icon: { context: 'browser', technology: 'html', companion: 'css' }, tab: 'HTML', name: 'HTML and CSS', role: 'Structure and style', text: 'Semantic HTML structures the sections; the CSS is organized by component.', points: ['Home, skills, experience, projects, and contact sections', 'CSS split by component'], tags: ['HTML5', 'CSS3'], next: 'then' },
            { id: 'tailwind', icon: { context: 'theme-brush', technology: 'tailwind' }, tab: 'Tailwind', name: 'Tailwind CSS', role: 'Responsive layout', text: 'Tailwind CSS, processed by PostCSS, supports the responsive layouts and the themes.', points: ['Responsive interfaces', 'Light and dark themes'], tags: ['Tailwind CSS', 'PostCSS'], next: 'then' },
            { id: 'javascript', icon: { context: 'automation', technology: 'javascript' }, tab: 'JS', name: 'Vanilla JavaScript', role: 'Interface behavior', text: 'JavaScript handles the theme switch, the languages, and the carousels; content comes from configuration files.', points: ['PT-BR and EN internationalization', 'Carousels and animations'], tags: ['JavaScript'], next: 'then' },
            { id: 'vite', icon: { context: 'processing', technology: 'vite' }, tab: 'Vite', name: 'Vite', role: 'Development and build', text: 'Vite serves the project during development and produces the production build.', points: ['Development server', 'Production build'], tags: ['Vite'], next: 'then' },
            { id: 'vercel', icon: { context: 'platforms', technology: 'vercel' }, tab: 'Vercel', name: 'Vercel', role: 'Publishing', text: 'Vercel publishes the site for public access.', points: ['Build deployment', 'Site available on the web'], tags: ['Vercel'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'From idea' }], [{ text: 'to deployment.', accent: true }]],
        lead: 'The site went through planning, development, review, and deployment.',
        timelineLabel: 'Project stages',
        sequenceLabel: 'Steps',
        cards: [
          { icon: 'manual', title: 'Planning', text: 'Defining the visual identity, the sections, and the site’s initial structure.', sequence: ['Sections', 'Visual identity', 'Structure'] },
          { icon: 'browser', title: 'Development', text: 'Building the pages with HTML, CSS, and vanilla JavaScript.', sequence: ['HTML', 'CSS', 'JavaScript'] },
          { icon: 'display', title: 'Review', text: 'Responsive improvements, visual refinements, and user experience.', sequence: ['Responsiveness', 'Visual details', 'Experience'] },
          { icon: 'platforms', title: 'Deployment', text: 'Publishing the project on a modern hosting platform.', sequence: ['Vite build', 'Publishing'] },
        ],
      },
      results: {
        headline: [[{ text: 'My first project' }], [{ text: 'published on the web.', accent: true }]],
        lead: 'The portfolio was my first published professional presence and the foundation for my later projects.',
        checks: [
          { title: 'Client-side frontend', detail: 'Built entirely with client-side technologies.' },
          { title: 'Fundamentals applied', detail: 'HTML, CSS, and JavaScript in a real published application.' },
          { title: 'Themes and languages', detail: 'Light and dark themes, with content in Portuguese and English.' },
          { title: 'Room to grow', detail: 'Fundamentals that later evolved into modern frameworks.' },
        ],
        figures: [
          { value: '3', label: 'core technologies: HTML, CSS, and JavaScript' },
          { value: '2', label: 'languages: Portuguese and English' },
          { value: '2', label: 'themes: light and dark' },
        ],
        terminal: { command: 'npm run build', status: ['semantic html', 'tailwind and postcss', 'vanilla javascript', 'deployed on vercel'] },
      },
      contact: {
        headline: [[{ text: 'Shall we build' }], [{ text: 'your next solution?', accent: true }]],
        lead: 'Web applications, APIs, process automation, or tailored digital products. I’m always open to discussing new ideas and projects.',
      },
    },
  },
};

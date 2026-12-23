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
 * Original WebPs from the bilingual legacy case at c424702 (src/data/projects/emmanuel-portfolio);
 * the copy was rewritten against the source repository
 * (github.com/emmanuel-lemos/emmanuel-lemos-portfolio): one index.html with five sections (home,
 * skills, experience, projects, contact), Tailwind CSS 4 through the Vite plugin plus per-component
 * CSS, colour tokens in tokens.css and the dark/light rules in themes.css (html.dark), vanilla
 * JavaScript in src/js/main.js (theme and language saved in localStorage, the first theme from the
 * system preference, data-i18n bindings, the résumé link per language, carousels with arrows, keys,
 * swipe and dots, IntersectionObserver reveals and active menu item, reduced motion), copy in
 * public/js/i18n.js (en, pt-BR) and public data in public/js/config.js, and the Vite build.
 *
 * Timeline: the repository runs from 2026-01-29 ("Initial commit: portfolio project (clean
 * version)") to 2026-08-11, so 2026 is the period it documents; earlier work cannot be ruled out,
 * and the legacy "first portfolio" and "2024" claims have no source, so they are not repeated.
 * Hosting: the repository names no host and emmanuellemos.dev sits behind Cloudflare, so the case
 * names the domain, not a provider. The second laptop in the hero image shows a Project Pages case
 * (API de Gestão de Pedidos), not a portfolio page. The legacy "100%" and "∞" figures are not
 * measurements; the figures kept are plain counts of what the site has.
 */
const repository = 'https://github.com/emmanuel-lemos/emmanuel-lemos-portfolio';
const live = 'https://emmanuellemos.dev';
const technologies: HeroContent['stack']['items'] = ['html', 'css', 'javascript', 'tailwind', 'vite'];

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
      title: 'Portfólio pessoal em JavaScript puro — Emmanuel Lemos',
      description: 'Estudo de caso do meu site pessoal: HTML, Tailwind CSS e JavaScript puro com Vite, tema claro e escuro e conteúdo em português e inglês, publicado em emmanuellemos.dev.',
      hero: {
        headline: [[{ text: 'Portfólio pessoal' }], [{ text: 'em JavaScript puro.', accent: true }]],
        description: 'Um site de uma página com apresentação, skills, experiência, projetos e contato, feito sem framework de interface: o JavaScript puro controla tema, idioma, menus e carrosséis, e o Vite gera o build com Tailwind CSS.',
        cta: { label: 'Ver projeto', href: '#resumo' },
        image: { src: portfolioDevices, alt: 'Dois notebooks: a página inicial do portfólio e a página da API de Gestão de Pedidos no Project Pages.' },
        stack: { label: 'Tecnologias do projeto', items: technologies },
        log: {
          title: 'build.log',
          lines: [
            { text: 'npm run build', tone: 'cmd' },
            { text: 'tema claro e escuro', tone: 'info' },
            { text: 'idiomas pt-br e en', tone: 'info' },
            { text: 'carrosséis em javascript', tone: 'info' },
            { text: 'emmanuellemos.dev', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'Uma página,' }], [{ text: 'cinco seções.', accent: true }]],
        lead: 'Meu site pessoal reúne apresentação, skills, experiência, projetos e contato, com links para os estudos de caso. Foi construído sem framework de interface, trabalhando direto com o DOM e o CSS.',
        role: {
          label: 'Meu papel',
          body: [{ text: 'Desenvolvimento individual. O repositório público começa em janeiro de 2026, com uma versão do site já organizada, e registra os ajustes feitos desde então.' }],
        },
        panel: {
          eyebrow: 'Ficha do projeto',
          name: 'Portfólio Emmanuel Lemos',
          facts: [
            { label: 'Cliente', value: 'Projeto pessoal' },
            { label: 'Categoria', value: 'Website pessoal' },
            { label: 'Período', value: '2026' },
            { label: 'Equipe', value: 'Desenvolvimento individual' },
          ],
          links: [
            { kind: 'live', label: 'Ver site', href: live },
            { kind: 'repository', label: 'Ver repositório', href: repository },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'Um site' }], [{ text: 'para me apresentar.', accent: true }]],
        intro: 'O portfólio precisava apresentar meu trabalho e minha trajetória em dois idiomas, com uma interface feita à mão.',
        points: [
          { icon: 'display', title: 'Apresentação própria', text: 'Reunir skills, experiência e projetos em um domínio próprio, com links para cada estudo de caso.' },
          { icon: 'catalog', title: 'Conteúdo bilíngue', text: 'Manter o mesmo conteúdo em português e inglês sem duplicar o HTML.' },
          { icon: 'manual', title: 'Interface sem framework', text: 'Construir tema, menus, carrosséis e animações direto no DOM, sem bibliotecas de interface.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Fundamentos web' }], [{ text: 'e um build simples.', accent: true }]],
        lead: 'HTML para a estrutura, Tailwind CSS e folhas de estilo por componente para a aparência, JavaScript puro para o comportamento e Vite para o build.',
        detail: 'Textos e dados públicos ficam fora do HTML, em arquivos de configuração; as cores ficam em variáveis de tema; e as animações respeitam a preferência por movimento reduzido.',
        steps: [
          { icon: 'browser', title: 'HTML', text: 'Cinco seções em uma única página.' },
          { icon: 'theme-brush', title: 'CSS', text: 'Tailwind, CSS por componente e tokens de tema.' },
          { icon: 'automation', title: 'JavaScript', text: 'Tema, idioma, navegação e carrosséis.' },
          { icon: 'processing', title: 'Vite', text: 'Servidor de desenvolvimento e build de produção.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Uma base construída' }], [{ text: 'com fundamentos web.', accent: true }]],
        lead: 'Arquivos estáticos, estilos por componente e scripts de interação, empacotados pelo Vite e publicados em emmanuellemos.dev.',
        summary: 'O HTML estrutura as cinco seções e o CSS, com Tailwind e tokens de tema, cuida da aparência. O JavaScript puro lê os arquivos de configuração e de idioma e controla tema, idioma, navegação e carrosséis; o Vite gera o build, publicado no domínio emmanuellemos.dev.',
        pipeline: {
          label: 'Camadas do portfólio',
          file: 'index.html',
          defaultId: 'markup',
          items: [
            { id: 'markup', icon: { context: 'browser', technology: 'html', companion: 'css' }, tab: 'HTML', name: 'HTML e CSS', role: 'Estrutura e estilo', text: 'Um único index.html estrutura as seções; o CSS é separado por componente.', points: ['Seções de início, skills, experiência, projetos e contato', 'CSS separado por componente'], tags: ['HTML5', 'CSS3'], next: 'then' },
            { id: 'tailwind', icon: { context: 'theme-brush', technology: 'tailwind' }, tab: 'Tailwind', name: 'Tailwind CSS', role: 'Layout e temas', text: 'O Tailwind CSS 4, integrado ao Vite, apoia o layout responsivo; os temas trocam variáveis de cor definidas em tokens.css e themes.css.', points: ['Interfaces responsivas', 'Temas claro e escuro por tokens'], tags: ['Tailwind CSS'], next: 'then' },
            { id: 'javascript', icon: { context: 'automation', technology: 'javascript' }, tab: 'JS', name: 'JavaScript puro', role: 'Comportamento da interface', text: 'O JavaScript lê config.js e i18n.js, troca tema e idioma (salvos no navegador) e controla menus e carrosséis.', points: ['Internacionalização PT-BR e EN', 'Carrosséis com setas, teclado e gesto'], tags: ['JavaScript'], next: 'then' },
            { id: 'vite', icon: { context: 'processing', technology: 'vite' }, tab: 'Vite', name: 'Vite', role: 'Desenvolvimento e build', text: 'O Vite serve o projeto em desenvolvimento e gera o build de produção.', points: ['Servidor de desenvolvimento', 'Build de produção'], tags: ['Vite'], next: 'then' },
            { id: 'site', icon: 'platforms', tab: 'Site', name: 'Site publicado', role: 'emmanuellemos.dev', text: 'O build estático é publicado no domínio próprio, de onde saem os links para os estudos de caso.', points: ['Build estático do Vite', 'Links para os estudos de caso'], tags: ['Site estático'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Conteúdo, tema' }], [{ text: 'e interação.', accent: true }]],
        lead: 'Quatro decisões organizam o código do site.',
        timelineLabel: 'Decisões da implementação',
        sequenceLabel: 'Etapas',
        cards: [
          { icon: 'manual', title: 'Conteúdo fora do HTML', text: 'Textos em i18n.js e dados públicos (e-mail, redes, currículo) em config.js; o HTML só marca onde cada texto entra.', sequence: ['config.js', 'i18n.js', 'data-i18n'] },
          { icon: 'catalog', title: 'Idioma salvo', text: 'A troca de idioma reescreve os textos marcados, ajusta o link do currículo e fica salva no navegador.', sequence: ['Botão', 'Textos', 'localStorage'] },
          { icon: 'theme-brush', title: 'Tema por tokens', text: 'Cores em variáveis no tokens.css; a classe dark troca o tema, que segue o sistema na primeira visita.', sequence: ['tokens.css', 'html.dark', 'localStorage'] },
          { icon: 'display', title: 'Interações no DOM', text: 'Carrosséis com setas, teclado e gesto; um IntersectionObserver revela as seções e marca o menu ativo.', sequence: ['Carrossel', 'Revelação', 'Menu ativo'] },
        ],
      },
      results: {
        headline: [[{ text: 'Um site no ar,' }], [{ text: 'em dois idiomas.', accent: true }]],
        lead: 'O portfólio está publicado em emmanuellemos.dev e serve de ponto de entrada para os estudos de caso.',
        checks: [
          { title: 'Sem framework de UI', detail: 'HTML, Tailwind CSS e JavaScript puro, com build do Vite.' },
          { title: 'Conteúdo separado', detail: 'Textos e dados públicos em arquivos de configuração.' },
          { title: 'Tema e idioma', detail: 'Tema claro e escuro e conteúdo em português e inglês, salvos no navegador.' },
          { title: 'Responsivo', detail: 'Menu lateral e seções reorganizadas no celular.' },
        ],
        figures: [
          { value: '5', label: 'seções em uma página' },
          { value: '2', label: 'idiomas: português e inglês' },
          { value: '2', label: 'temas: claro e escuro' },
        ],
        terminal: { command: 'npm run build', status: ['html semântico', 'tailwind css 4', 'javascript puro', 'build do vite'] },
      },
      contact: {
        headline: [[{ text: 'Vamos construir' }], [{ text: 'sua próxima solução?', accent: true }]],
        lead: 'Aplicações web, APIs, automações de processos ou soluções digitais sob medida. Será um prazer conversar sobre o seu próximo projeto.',
      },
    },
    en: {
      title: 'Personal portfolio in vanilla JavaScript — Emmanuel Lemos',
      description: 'Case study of my personal website: HTML, Tailwind CSS, and vanilla JavaScript with Vite, light and dark themes, and content in Portuguese and English, live at emmanuellemos.dev.',
      hero: {
        headline: [[{ text: 'Personal portfolio' }], [{ text: 'in vanilla JavaScript.', accent: true }]],
        description: 'A single-page site with an introduction, skills, experience, projects, and contact, built without a UI framework: vanilla JavaScript handles the theme, language, menus, and carousels, and Vite builds it with Tailwind CSS.',
        cta: { label: 'View project', href: '#resumo' },
        image: { src: portfolioDevices, alt: 'Two laptops: the portfolio homepage and the Order Management API case on Project Pages.' },
        stack: { label: 'Project technologies', items: technologies },
        log: {
          title: 'build.log',
          lines: [
            { text: 'npm run build', tone: 'cmd' },
            { text: 'light and dark themes', tone: 'info' },
            { text: 'pt-br and en content', tone: 'info' },
            { text: 'javascript carousels', tone: 'info' },
            { text: 'emmanuellemos.dev', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'One page,' }], [{ text: 'five sections.', accent: true }]],
        lead: 'My personal site brings together the introduction, skills, experience, projects, and contact, with links to the case studies. It was built without a UI framework, working directly with the DOM and CSS.',
        role: {
          label: 'My role',
          body: [{ text: 'Solo development. The public repository starts in January 2026 with an already organized version of the site and records the changes made since then.' }],
        },
        panel: {
          eyebrow: 'Project information',
          name: 'Emmanuel Lemos Portfolio',
          facts: [
            { label: 'Client', value: 'Personal project' },
            { label: 'Category', value: 'Personal website' },
            { label: 'Period', value: '2026' },
            { label: 'Team', value: 'Solo development' },
          ],
          links: [
            { kind: 'live', label: 'View website', href: live },
            { kind: 'repository', label: 'View repository', href: repository },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'A site' }], [{ text: 'to introduce myself.', accent: true }]],
        intro: 'The portfolio had to present my work and background in two languages, with a hand-built interface.',
        points: [
          { icon: 'display', title: 'A place of my own', text: 'Bring skills, experience, and projects together on my own domain, linked to each case study.' },
          { icon: 'catalog', title: 'Bilingual content', text: 'Keep the same content in Portuguese and English without duplicating the HTML.' },
          { icon: 'manual', title: 'No UI framework', text: 'Build the theme, menus, carousels, and animations directly on the DOM, with no UI libraries.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Web fundamentals' }], [{ text: 'and a simple build.', accent: true }]],
        lead: 'HTML for structure, Tailwind CSS and per-component stylesheets for the look, vanilla JavaScript for behavior, and Vite for the build.',
        detail: 'Copy and public data live outside the HTML in configuration files; colors live in theme variables; and the animations respect the reduced-motion preference.',
        steps: [
          { icon: 'browser', title: 'HTML', text: 'Five sections on a single page.' },
          { icon: 'theme-brush', title: 'CSS', text: 'Tailwind, per-component CSS, and theme tokens.' },
          { icon: 'automation', title: 'JavaScript', text: 'Theme, language, navigation, and carousels.' },
          { icon: 'processing', title: 'Vite', text: 'Development server and production build.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'A foundation built' }], [{ text: 'on web fundamentals.', accent: true }]],
        lead: 'Static files, per-component styles, and interaction scripts, bundled by Vite and published at emmanuellemos.dev.',
        summary: 'HTML structures the five sections, and CSS with Tailwind and theme tokens handles the look. Vanilla JavaScript reads the configuration and language files and controls the theme, language, navigation, and carousels; Vite produces the build, published on the emmanuellemos.dev domain.',
        pipeline: {
          label: 'Portfolio layers',
          file: 'index.html',
          defaultId: 'markup',
          items: [
            { id: 'markup', icon: { context: 'browser', technology: 'html', companion: 'css' }, tab: 'HTML', name: 'HTML and CSS', role: 'Structure and style', text: 'A single index.html structures the sections; the CSS is split by component.', points: ['Home, skills, experience, projects, and contact sections', 'CSS split by component'], tags: ['HTML5', 'CSS3'], next: 'then' },
            { id: 'tailwind', icon: { context: 'theme-brush', technology: 'tailwind' }, tab: 'Tailwind', name: 'Tailwind CSS', role: 'Layout and themes', text: 'Tailwind CSS 4, wired into Vite, supports the responsive layout; the themes swap color variables defined in tokens.css and themes.css.', points: ['Responsive interfaces', 'Token-based light and dark themes'], tags: ['Tailwind CSS'], next: 'then' },
            { id: 'javascript', icon: { context: 'automation', technology: 'javascript' }, tab: 'JS', name: 'Vanilla JavaScript', role: 'Interface behavior', text: 'JavaScript reads config.js and i18n.js, switches the theme and language (saved in the browser), and controls menus and carousels.', points: ['PT-BR and EN internationalization', 'Carousels with arrows, keys, and swipe'], tags: ['JavaScript'], next: 'then' },
            { id: 'vite', icon: { context: 'processing', technology: 'vite' }, tab: 'Vite', name: 'Vite', role: 'Development and build', text: 'Vite serves the project during development and produces the production build.', points: ['Development server', 'Production build'], tags: ['Vite'], next: 'then' },
            { id: 'site', icon: 'platforms', tab: 'Site', name: 'Published site', role: 'emmanuellemos.dev', text: 'The static build is published on the personal domain, which links out to the case studies.', points: ['Static Vite build', 'Links to the case studies'], tags: ['Static site'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Content, theme,' }], [{ text: 'and interaction.', accent: true }]],
        lead: 'Four decisions organize the site’s code.',
        timelineLabel: 'Implementation decisions',
        sequenceLabel: 'Steps',
        cards: [
          { icon: 'manual', title: 'Content outside the HTML', text: 'Copy in i18n.js and public data (email, social links, résumé) in config.js; the HTML only marks where each text goes.', sequence: ['config.js', 'i18n.js', 'data-i18n'] },
          { icon: 'catalog', title: 'Saved language', text: 'Switching languages rewrites the marked text, updates the résumé link, and is saved in the browser.', sequence: ['Button', 'Text', 'localStorage'] },
          { icon: 'theme-brush', title: 'Token-based theme', text: 'Colors as variables in tokens.css; a dark class switches the theme, which follows the system on the first visit.', sequence: ['tokens.css', 'html.dark', 'localStorage'] },
          { icon: 'display', title: 'DOM interactions', text: 'Carousels with arrows, keys, and swipe; an IntersectionObserver reveals sections and marks the active menu item.', sequence: ['Carousel', 'Reveal', 'Active menu'] },
        ],
      },
      results: {
        headline: [[{ text: 'A live site,' }], [{ text: 'in two languages.', accent: true }]],
        lead: 'The portfolio is live at emmanuellemos.dev and serves as the entry point to the case studies.',
        checks: [
          { title: 'No UI framework', detail: 'HTML, Tailwind CSS, and vanilla JavaScript, built with Vite.' },
          { title: 'Separated content', detail: 'Copy and public data in configuration files.' },
          { title: 'Theme and language', detail: 'Light and dark themes and Portuguese and English content, saved in the browser.' },
          { title: 'Responsive', detail: 'A side menu and rearranged sections on phones.' },
        ],
        figures: [
          { value: '5', label: 'sections on one page' },
          { value: '2', label: 'languages: Portuguese and English' },
          { value: '2', label: 'themes: light and dark' },
        ],
        terminal: { command: 'npm run build', status: ['semantic html', 'tailwind css 4', 'vanilla javascript', 'vite build'] },
      },
      contact: {
        headline: [[{ text: 'Shall we build' }], [{ text: 'your next solution?', accent: true }]],
        lead: 'Web applications, APIs, process automation, or tailored digital products. I’m always open to discussing new ideas and projects.',
      },
    },
  },
};

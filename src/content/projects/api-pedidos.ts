import swaggerLaptop from '../../assets/api-pedidos/swagger-laptop.webp';
import apiDocs from '../../assets/api-pedidos/api-docs.webp';
import apiFlow from '../../assets/api-pedidos/api-flow.webp';
import oauth2Schemas from '../../assets/api-pedidos/oauth2-schemas.webp';
import layeredArchitecture from '../../assets/api-pedidos/layered-architecture.webp';
import type { CaseStudy, HeroContent } from '../types';

/*
 * Content and original WebPs from the bilingual legacy case at c424702 (src/data/projects/api-pedidos).
 * Facts checked against the source repository: FastAPI, SQLAlchemy, Alembic, python-jose (JWT),
 * refresh tokens with the OAuth2 password form, SQLite, the response envelope, Dockerfile and
 * docker-compose. The legacy "100% typed contracts" figure is not a measurement and is left out:
 * the Results are qualitative.
 */
const repository = 'https://github.com/emmanuel-lemos/fastapi-order-management-api';
const technologies: HeroContent['stack']['items'] = ['python', 'fastapi', 'sqlalchemy', 'jwt', 'sqlite', 'docker'];

export const apiPedidos: CaseStudy = {
  slug: 'api-pedidos',
  resource: { type: 'github', url: repository },
  screenshots: [
    {
      id: 'api-docs',
      image: apiDocs,
      title: { pt: 'Documentação da API', en: 'API documentation' },
      context: { pt: 'Swagger · OpenAPI', en: 'Swagger · OpenAPI' },
      description: {
        pt: 'Documentação interativa do FastAPI com os endpoints de autenticação e de pedidos, modelos de requisição e contratos da API.',
        en: 'Interactive FastAPI documentation listing the authentication and order endpoints, request models, and API contracts.',
      },
      alt: { pt: 'Swagger da API em um tablet, com as rotas de auth e de pedidos.', en: 'The API’s Swagger page on a tablet, with the auth and order routes.' },
    },
    {
      id: 'api-flow',
      image: apiFlow,
      title: { pt: 'Fluxo completo da API', en: 'Complete API flow' },
      context: { pt: 'Autenticação · Pedidos', en: 'Authentication · Orders' },
      description: {
        pt: 'Criação de usuário, autenticação JWT, adição de item e consulta de pedido, cada etapa com sua resposta real.',
        en: 'User creation, JWT authentication, adding an item, and reading an order, each step with its real response.',
      },
      alt: { pt: 'Quatro chamadas no Swagger: criar usuário, login, adicionar item e ler pedido, com as respostas.', en: 'Four Swagger calls: create user, log in, add item, and read order, with their responses.' },
    },
    {
      id: 'oauth2-schemas',
      image: oauth2Schemas,
      title: { pt: 'Segurança OAuth2', en: 'OAuth2 security' },
      context: { pt: 'JWT · Schemas', en: 'JWT · Schemas' },
      description: {
        pt: 'O fluxo OAuth2 do FastAPI com bearer token e os schemas documentados de requisição e resposta.',
        en: 'The FastAPI OAuth2 flow with a bearer token, and the documented request and response schemas.',
      },
      alt: { pt: 'Janela de autorização OAuth2 ao lado da lista de schemas de requisição e resposta.', en: 'The OAuth2 authorization dialog beside the list of request and response schemas.' },
    },
    {
      id: 'layered-architecture',
      image: layeredArchitecture,
      title: { pt: 'Camadas da aplicação', en: 'Application layers' },
      context: { pt: 'Diagrama de arquitetura', en: 'Architecture diagram' },
      description: {
        pt: 'Cliente, FastAPI com JWT, serviços e domínio, schemas Pydantic e, por fim, SQLAlchemy sobre SQLite.',
        en: 'Client, FastAPI with JWT, services and domain, Pydantic schemas, and finally SQLAlchemy over SQLite.',
      },
      alt: { pt: 'Diagrama em cinco etapas: cliente, FastAPI e JWT, serviços e domínio, esquemas e banco de dados.', en: 'Five-step diagram: client, FastAPI and JWT, services and domain, schemas, and database.' },
    },
  ],
  content: {
    pt: {
      title: 'API de Gestão de Pedidos — Emmanuel Lemos',
      description: 'Estudo de caso de uma API REST em FastAPI para gestão de pedidos, com autenticação JWT, SQLAlchemy, migrations com Alembic e arquitetura em camadas.',
      hero: {
        headline: [[{ text: 'API de Gestão' }], [{ text: 'de Pedidos', accent: true }]],
        description: 'Uma API REST desenvolvida com FastAPI para simular um sistema real de gerenciamento de pedidos, com Clean Architecture, autenticação JWT, SQLAlchemy e migrations com Alembic.',
        cta: { label: 'Ver projeto', href: '#resumo' },
        image: { src: swaggerLaptop, alt: 'Notebook exibindo a documentação Swagger da API de pedidos.' },
        stack: { label: 'Tecnologias do projeto', items: technologies },
        log: {
          title: 'api.log',
          lines: [
            { text: '# fluxo da API', tone: 'cmd' },
            { text: 'POST /auth/criar_conta', tone: 'info' },
            { text: 'POST /auth/login', tone: 'info' },
            { text: 'POST /pedidos/pedido', tone: 'info' },
            { text: 'GET /pedidos/listar', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'Visão geral' }], [{ text: 'do projeto.', accent: true }]],
        lead: 'Minha primeira aplicação backend completa em Python: conceitos de APIs REST, autenticação, persistência de dados e arquitetura em camadas aplicados a um cenário realista de gerenciamento de pedidos.',
        role: {
          label: 'Meu papel',
          body: [{ text: 'Desenvolvimento solo. Implementei usuários, pedidos e itens com injeção de dependências, respostas padronizadas e regras de negócio, como base para a evolução para um e-commerce.' }],
        },
        panel: {
          eyebrow: 'Ficha do projeto',
          name: 'API de Gestão de Pedidos',
          facts: [
            { label: 'Cliente', value: 'Estudo pessoal' },
            { label: 'Categoria', value: 'API backend · Gestão de pedidos' },
            { label: 'Período', value: '2025' },
            { label: 'Equipe', value: 'Desenvolvimento solo' },
          ],
          links: [
            { kind: 'repository', label: 'Ver repositório', href: repository },
            { kind: 'readme', label: 'Ler README', href: `${repository}/blob/main/README.pt-BR.md` },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'Uma base' }], [{ text: 'sólida para o backend.', accent: true }]],
        intro: 'O projeto aplica conceitos modernos de APIs em um cenário realista de gerenciamento de pedidos.',
        points: [
          { icon: 'manual', title: 'Contexto', text: 'Minha primeira aplicação backend completa, aplicando conceitos modernos de APIs a um cenário realista de pedidos.' },
          { icon: 'access-key', title: 'Desafios', text: 'Autenticação, regras de negócio, arquitetura em camadas, injeção de dependências e persistência, com o código organizado.' },
          { icon: 'targets', title: 'Objetivo', text: 'Uma API REST escalável em Clean Architecture, base para a futura evolução de um backend de e-commerce.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Uma solução' }], [{ text: 'backend.', accent: true }]],
        lead: 'A API separa rotas, serviços, repositórios, modelos de domínio, schemas e mappers para manter as responsabilidades isoladas.',
        detail: 'Autenticação JWT, injeção de dependências, SQLAlchemy, migrations com Alembic, respostas padronizadas e regras de negócio centralizadas formam a base para a evolução do projeto.',
        steps: [
          { icon: 'access-key', title: 'Autenticação', text: 'Acesso controlado com OAuth2 Password Flow, JWT e refresh tokens.' },
          { icon: 'processing', title: 'Camada de negócio', text: 'Regras de negócio em serviços dedicados, organizados por domínio.' },
          { icon: 'database', title: 'Persistência', text: 'Usuários, pedidos e itens com SQLAlchemy e migrations do Alembic.' },
          { icon: 'integration', title: 'API REST', text: 'Endpoints consistentes, com schemas tipados e respostas padronizadas.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Estrutura' }], [{ text: 'bem definida.', accent: true }]],
        lead: 'Uma estrutura em camadas inspirada em Clean Architecture separa rotas, serviços, modelos de domínio, repositórios e schemas.',
        summary: 'O cliente chama as rotas do FastAPI, que autenticam com JWT. Os serviços aplicam as regras de domínio, os schemas Pydantic validam os dados e o SQLAlchemy persiste tudo no SQLite.',
        pipeline: {
          label: 'Camadas da API de pedidos',
          file: 'main.py',
          defaultId: 'fastapi',
          items: [
            { id: 'client', icon: 'browser', tab: 'Cliente', name: 'Cliente', role: 'Consumidor da API', text: 'Os clientes chamam a API pelos endpoints documentados no Swagger.', points: ['Documentação OpenAPI interativa', 'Requisições com bearer token'], tags: ['OpenAPI'], next: 'then' },
            { id: 'fastapi', icon: { context: 'access-key', technology: 'fastapi', companion: 'jwt' }, tab: 'FastAPI', name: 'FastAPI e JWT', role: 'Rotas e autenticação', text: 'As rotas recebem as requisições; o OAuth2 Password Flow emite access e refresh tokens JWT.', points: ['Rotas de autenticação e de pedidos', 'Dependências injetadas por rota'], tags: ['FastAPI', 'JWT'], next: 'then' },
            { id: 'services', icon: { context: 'processing', technology: 'python' }, tab: 'Serviços', name: 'Serviços e domínio', role: 'Regras de negócio', text: 'Serviços dedicados aplicam as regras de usuários, pedidos e itens sobre os modelos de domínio.', points: ['Serviços por domínio', 'Exceções e mensagens centralizadas'], tags: ['Python'], next: 'then' },
            { id: 'schemas', icon: 'manual', tab: 'Schemas', name: 'Schemas Pydantic', role: 'Contratos e validação', text: 'Schemas tipados validam as entradas e padronizam as respostas em um envelope comum.', points: ['Validação das entradas', 'Response Envelope padronizado'], tags: ['Pydantic'], next: 'then' },
            { id: 'database', icon: { context: 'database', technology: 'sqlalchemy', companion: 'sqlite' }, tab: 'Banco', name: 'SQLAlchemy e SQLite', role: 'Persistência', text: 'Repositórios usam o SQLAlchemy sobre o SQLite, com migrations versionadas pelo Alembic.', points: ['Repositórios por entidade', 'Migrations com Alembic'], tags: ['SQLAlchemy', 'SQLite', 'Alembic'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Da autenticação' }], [{ text: 'às regras de negócio.', accent: true }]],
        lead: 'Quatro frentes formam a API: acesso, regras de negócio, persistência e contratos REST.',
        timelineLabel: 'Frentes da implementação',
        sequenceLabel: 'Etapas',
        cards: [
          { icon: 'access-key', title: 'Autenticação', text: 'Cadastro, login seguro, JWT e refresh tokens.', sequence: ['OAuth2', 'JWT', 'Acesso'] },
          { icon: 'processing', title: 'Camada de negócio', text: 'Validações e regras de negócio centralizadas em serviços dedicados.', sequence: ['Rota', 'Serviço', 'Domínio'] },
          { icon: 'database', title: 'Persistência', text: 'Usuários, pedidos e itens com SQLAlchemy e Alembic.', sequence: ['API', 'ORM', 'SQLite'] },
          { icon: 'integration', title: 'API REST', text: 'Endpoints padronizados com schemas tipados e Response Envelope.', sequence: ['Requisição', 'Schema', 'Resposta'] },
        ],
      },
      results: {
        headline: [[{ text: 'Fundamentos' }], [{ text: 'de engenharia.', accent: true }]],
        lead: 'O projeto entrega uma base backend organizada, segura e documentada para evoluir.',
        checks: [
          { title: 'Autenticação segura', detail: 'OAuth2 com access tokens, refresh tokens e rotas protegidas.' },
          { title: 'Contratos tipados', detail: 'Respostas padronizadas com schemas Pydantic.' },
          { title: 'Estrutura de domínio', detail: 'Modelos, serviços, repositórios e regras de negócio separados.' },
          { title: 'Padrões REST', detail: 'Endpoints com fluxos consistentes de requisição e resposta.' },
        ],
        terminal: { command: '# fundamentos de engenharia', status: ['oauth2 + jwt', 'schemas pydantic', 'migrations alembic', 'docker compose'] },
      },
      contact: {
        headline: [[{ text: 'Precisa de uma' }], [{ text: 'solução backend?', accent: true }]],
        lead: 'APIs REST, autenticação segura, modelagem de banco de dados e arquiteturas backend escaláveis. Vamos conversar sobre o seu próximo projeto.',
      },
    },
    en: {
      title: 'Order Management REST API — Emmanuel Lemos',
      description: 'Case study of a FastAPI REST API for order management, with JWT authentication, SQLAlchemy, Alembic migrations, and a layered architecture.',
      hero: {
        headline: [[{ text: 'Order Management' }], [{ text: 'REST API', accent: true }]],
        description: 'A RESTful API built with FastAPI to simulate a real-world order management system, focused on Clean Architecture, JWT authentication, SQLAlchemy, and Alembic migrations.',
        cta: { label: 'View project', href: '#resumo' },
        image: { src: swaggerLaptop, alt: 'Laptop showing the order API’s Swagger documentation.' },
        stack: { label: 'Project technologies', items: technologies },
        log: {
          title: 'api.log',
          lines: [
            { text: '# API flow', tone: 'cmd' },
            { text: 'POST /auth/criar_conta', tone: 'info' },
            { text: 'POST /auth/login', tone: 'info' },
            { text: 'POST /pedidos/pedido', tone: 'info' },
            { text: 'GET /pedidos/listar', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'Project' }], [{ text: 'overview.', accent: true }]],
        lead: 'My first complete backend application in Python: REST API concepts, authentication, data persistence, and a layered architecture applied to a realistic order management scenario.',
        role: {
          label: 'My role',
          body: [{ text: 'Solo developer. I implemented users, orders, and items with dependency injection, standardized responses, and business rules, as a foundation for a future e-commerce backend.' }],
        },
        panel: {
          eyebrow: 'Project information',
          name: 'Order Management API',
          facts: [
            { label: 'Client', value: 'Personal study' },
            { label: 'Category', value: 'Backend API · Order management' },
            { label: 'Period', value: '2025' },
            { label: 'Team', value: 'Solo developer' },
          ],
          links: [
            { kind: 'repository', label: 'View repository', href: repository },
            { kind: 'readme', label: 'Read README', href: `${repository}/blob/main/README.md` },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'A solid' }], [{ text: 'backend foundation.', accent: true }]],
        intro: 'The project applies modern API development concepts to a realistic order management scenario.',
        points: [
          { icon: 'manual', title: 'Context', text: 'My first complete backend application, applying modern API concepts to a realistic order scenario.' },
          { icon: 'access-key', title: 'Challenges', text: 'Authentication, business rules, a layered architecture, dependency injection, and persistence, with organized code.' },
          { icon: 'targets', title: 'Goal', text: 'A scalable REST API following Clean Architecture, the foundation for a future e-commerce backend.' },
        ],
      },
      solution: {
        headline: [[{ text: 'A backend' }], [{ text: 'solution.', accent: true }]],
        lead: 'The API separates routes, services, repositories, domain models, schemas, and mappers to keep responsibilities isolated.',
        detail: 'JWT authentication, dependency injection, SQLAlchemy, Alembic migrations, standardized responses, and centralized business rules form the foundation for the project’s evolution.',
        steps: [
          { icon: 'access-key', title: 'Authentication', text: 'Secure access with the OAuth2 password flow, JWT, and refresh tokens.' },
          { icon: 'processing', title: 'Business layer', text: 'Business rules in dedicated services, organized by domain.' },
          { icon: 'database', title: 'Data layer', text: 'Users, orders, and items with SQLAlchemy and Alembic migrations.' },
          { icon: 'integration', title: 'REST API', text: 'Consistent endpoints with typed schemas and standardized responses.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Structure' }], [{ text: 'well defined.', accent: true }]],
        lead: 'A layered structure inspired by Clean Architecture separates routes, services, domain models, repositories, and schemas.',
        summary: 'The client calls the FastAPI routes, which authenticate with JWT. Services apply the domain rules, Pydantic schemas validate the data, and SQLAlchemy persists everything in SQLite.',
        pipeline: {
          label: 'Order API layers',
          file: 'main.py',
          defaultId: 'fastapi',
          items: [
            { id: 'client', icon: 'browser', tab: 'Client', name: 'Client', role: 'API consumer', text: 'Clients call the API through the endpoints documented in Swagger.', points: ['Interactive OpenAPI documentation', 'Requests with a bearer token'], tags: ['OpenAPI'], next: 'then' },
            { id: 'fastapi', icon: { context: 'access-key', technology: 'fastapi', companion: 'jwt' }, tab: 'FastAPI', name: 'FastAPI and JWT', role: 'Routes and authentication', text: 'Routes receive the requests; the OAuth2 password flow issues JWT access and refresh tokens.', points: ['Authentication and order routes', 'Dependencies injected per route'], tags: ['FastAPI', 'JWT'], next: 'then' },
            { id: 'services', icon: { context: 'processing', technology: 'python' }, tab: 'Services', name: 'Services and domain', role: 'Business rules', text: 'Dedicated services apply the user, order, and item rules on top of the domain models.', points: ['Services per domain', 'Centralized exceptions and messages'], tags: ['Python'], next: 'then' },
            { id: 'schemas', icon: 'manual', tab: 'Schemas', name: 'Pydantic schemas', role: 'Contracts and validation', text: 'Typed schemas validate inputs and wrap every response in a common envelope.', points: ['Input validation', 'Standard response envelope'], tags: ['Pydantic'], next: 'then' },
            { id: 'database', icon: { context: 'database', technology: 'sqlalchemy', companion: 'sqlite' }, tab: 'Database', name: 'SQLAlchemy and SQLite', role: 'Persistence', text: 'Repositories use SQLAlchemy over SQLite, with migrations versioned by Alembic.', points: ['Repositories per entity', 'Alembic migrations'], tags: ['SQLAlchemy', 'SQLite', 'Alembic'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'From authentication' }], [{ text: 'to business rules.', accent: true }]],
        lead: 'Four areas make up the API: access, business rules, persistence, and REST contracts.',
        timelineLabel: 'Implementation areas',
        sequenceLabel: 'Steps',
        cards: [
          { icon: 'access-key', title: 'Authentication', text: 'Account creation, secure login, JWT, and refresh tokens.', sequence: ['OAuth2', 'JWT', 'Access'] },
          { icon: 'processing', title: 'Business layer', text: 'Validation and business rules centralized in dedicated services.', sequence: ['Route', 'Service', 'Domain'] },
          { icon: 'database', title: 'Persistence', text: 'Users, orders, and items with SQLAlchemy and Alembic.', sequence: ['API', 'ORM', 'SQLite'] },
          { icon: 'integration', title: 'REST API', text: 'Standardized endpoints with typed schemas and response envelopes.', sequence: ['Request', 'Schema', 'Response'] },
        ],
      },
      results: {
        headline: [[{ text: 'Engineering' }], [{ text: 'foundations.', accent: true }]],
        lead: 'The project delivers an organized, secure, and documented backend foundation to build on.',
        checks: [
          { title: 'Secure authentication', detail: 'OAuth2 with access tokens, refresh tokens, and protected routes.' },
          { title: 'Typed contracts', detail: 'Standardized responses with Pydantic schemas.' },
          { title: 'Domain structure', detail: 'Models, services, repositories, and business rules kept apart.' },
          { title: 'REST standards', detail: 'Endpoints with consistent request and response flows.' },
        ],
        terminal: { command: '# engineering foundations', status: ['oauth2 + jwt', 'pydantic schemas', 'alembic migrations', 'docker compose'] },
      },
      contact: {
        headline: [[{ text: 'Looking for a' }], [{ text: 'backend solution?', accent: true }]],
        lead: 'REST APIs, secure authentication, database modeling, and scalable backend architectures. Let’s talk about your next project.',
      },
    },
  },
};

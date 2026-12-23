import swaggerLaptop from '../../assets/api-pedidos/swagger-laptop.webp';
import apiDocs from '../../assets/api-pedidos/api-docs.webp';
import apiFlow from '../../assets/api-pedidos/api-flow.webp';
import oauth2Schemas from '../../assets/api-pedidos/oauth2-schemas.webp';
import layeredArchitecture from '../../assets/api-pedidos/layered-architecture.webp';
import type { CaseStudy, HeroContent } from '../types';

/*
 * Content and original WebPs from the bilingual legacy case at c424702 (src/data/projects/api-pedidos),
 * rewritten against the source repository (github.com/emmanuel-lemos/fastapi-order-management-api,
 * commits 2025-11-17 to 2026-01-14). Verified there: 14 routes (auth: GET /, criar_conta, login,
 * login-form, GET refresh; pedidos: GET /, pedido, cancelar, listar, adicionar-item, remover-item,
 * finalizar, pedido/{id}, listar/pedidos-usuario), every order route behind verificar_token; the
 * PedidoStatus enum (PENDENTE, FINALIZADO, CANCELADO) with the transitions in domain/models/pedido.py:
 * a pending order is either finalized (needs at least one item) or cancelled, both final, and items
 * change only while pending (409 otherwise); PedidoService allows the owner or an admin and keeps
 * the full list for admins (it raises AcessoNegadoError; a 403 handler for it exists in
 * order_handlers.py but main.py does not register it, so the case claims no 403 response); the
 * registered handlers answer 400, 404, 409 and 422 in the envelope; a 7-day refresh token at login and GET /auth/refresh
 * issuing a new access token; Pydantic schemas, a generic ResponseEnvelope (errors included) and
 * mappers; SQLAlchemy over SQLite; three Alembic revisions, of which the second is empty, so the case
 * counts tables (usuarios, pedidos, itens_pedido) rather than migrations; Dockerfile and a
 * docker-compose with --reload (a development setup). No tests; the README roadmap lists tests,
 * PostgreSQL, cloud deployment and CI/CD, shown as roadmap only. The legacy "100% typed contracts"
 * figure is not a measurement and stays out.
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
      description: 'Estudo de caso de uma API REST em FastAPI, feita como projeto de estudo, para gestão de pedidos: JWT, acesso por dono do pedido, SQLAlchemy sobre SQLite e migrations com Alembic.',
      hero: {
        headline: [[{ text: 'API de Gestão' }], [{ text: 'de Pedidos', accent: true }]],
        description: 'Uma API REST de estudo em FastAPI para gerenciar pedidos, com autenticação JWT e renovação de token, pedidos acessíveis só ao dono ou a administradores, estados controlados no domínio e persistência com SQLAlchemy, SQLite e Alembic.',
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
        headline: [[{ text: 'Pedidos, usuários' }], [{ text: 'e permissões.', accent: true }]],
        lead: 'Um projeto de estudo para praticar backend em Python com um domínio pequeno e completo: usuários se cadastram e se autenticam, criam pedidos, adicionam e removem itens e finalizam ou cancelam cada pedido, com as regras aplicadas no próprio modelo.',
        role: {
          label: 'Meu papel',
          body: [{ text: 'Desenvolvimento solo: modelagem, rotas, autenticação, serviços, repositórios, migrations e o ambiente em Docker.' }],
        },
        panel: {
          eyebrow: 'Ficha do projeto',
          name: 'API de Gestão de Pedidos',
          facts: [
            { label: 'Cliente', value: 'Estudo pessoal' },
            { label: 'Categoria', value: 'API backend · Gestão de pedidos' },
            { label: 'Período', value: '2025–2026' },
            { label: 'Equipe', value: 'Desenvolvimento solo' },
          ],
          links: [
            { kind: 'repository', label: 'Ver repositório', href: repository },
            { kind: 'readme', label: 'Ler README', href: `${repository}/blob/main/README.pt-BR.md` },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'Regras que a API' }], [{ text: 'precisa garantir.', accent: true }]],
        intro: 'Um pedido pertence a um usuário, muda de estado e ganha ou perde itens. Cada regra precisava valer em qualquer rota que tocasse o pedido.',
        points: [
          { icon: 'access-key', title: 'Acesso por usuário', text: 'Só o dono de um pedido ou um administrador pode vê-lo ou alterá-lo; a lista completa é exclusiva de administradores.' },
          { icon: 'product-record', title: 'Estados do pedido', text: 'Um pedido pendente pode ser finalizado ou cancelado; depois disso, não aceita mais itens nem mudanças de estado.' },
          { icon: 'database', title: 'Esquema em evolução', text: 'O modelo mudou durante o projeto, e o banco precisava acompanhar sem ser recriado à mão.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Camadas' }], [{ text: 'com uma função cada.', accent: true }]],
        lead: 'A API separa rotas, serviços, repositórios, modelos de domínio, schemas e mappers para manter as responsabilidades isoladas.',
        detail: 'As rotas recebem e validam a requisição, os serviços verificam as permissões, o modelo de domínio aplica as regras de estado e os repositórios falam com o banco. As respostas seguem um envelope comum.',
        steps: [
          { icon: 'access-key', title: 'Autenticação', text: 'Login com JWT e uma rota para renovar o token de acesso.' },
          { icon: 'integration', title: 'Validação', text: 'Schemas Pydantic validam a entrada antes do serviço.' },
          { icon: 'processing', title: 'Regras', text: 'Serviços conferem o dono do pedido; o modelo controla os estados.' },
          { icon: 'database', title: 'Persistência', text: 'Repositórios gravam com SQLAlchemy; o Alembic versiona o esquema.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'O caminho' }], [{ text: 'de uma requisição.', accent: true }]],
        lead: 'Uma única aplicação FastAPI organizada em camadas. As etapas seguem uma requisição pelo código; não são serviços separados.',
        summary: 'O cliente chama uma rota do FastAPI, que verifica o token JWT e valida o corpo com schemas Pydantic. O serviço confere se o usuário é o dono do pedido ou administrador, o modelo de domínio aplica as regras de estado e os repositórios gravam com SQLAlchemy no SQLite. Na volta, mappers convertem o resultado para o envelope de resposta.',
        pipeline: {
          label: 'Camadas da API de pedidos',
          file: 'main.py',
          defaultId: 'fastapi',
          items: [
            { id: 'client', icon: 'browser', tab: 'Cliente', name: 'Cliente', role: 'Consumidor da API', text: 'Os clientes chamam a API pelos endpoints documentados no Swagger.', points: ['Documentação OpenAPI interativa', 'Requisições com bearer token'], tags: ['OpenAPI'], next: 'then' },
            { id: 'fastapi', icon: { context: 'access-key', technology: 'fastapi', companion: 'jwt' }, tab: 'FastAPI', name: 'FastAPI e JWT', role: 'Rotas e autenticação', text: 'As rotas de autenticação e de pedidos recebem a requisição; dependências abrem a sessão do banco e verificam o token JWT em todas as rotas de pedidos.', points: ['5 rotas de autenticação e 9 de pedidos', 'Token verificado por dependência'], tags: ['FastAPI', 'JWT'], next: 'then' },
            { id: 'schemas', icon: 'manual', tab: 'Schemas', name: 'Schemas Pydantic', role: 'Contratos e validação', text: 'Schemas tipados validam o corpo da requisição antes do serviço e definem as respostas, entregues em um envelope comum.', points: ['Validação na entrada', 'ResponseEnvelope genérico'], tags: ['Pydantic'], next: 'then' },
            { id: 'services', icon: { context: 'processing', technology: 'python' }, tab: 'Serviços', name: 'Serviços e domínio', role: 'Permissões e regras', text: 'Os serviços conferem se o usuário é o dono do pedido ou administrador; o modelo de domínio recusa mudanças em pedidos que não estão pendentes.', points: ['Acesso só do dono ou de um admin', '409 para pedido encerrado'], tags: ['Python'], next: 'then' },
            { id: 'database', icon: { context: 'database', technology: 'sqlalchemy', companion: 'sqlite' }, tab: 'Banco', name: 'SQLAlchemy e SQLite', role: 'Persistência', text: 'Repositórios usam o SQLAlchemy sobre o SQLite, com o esquema versionado pelo Alembic.', points: ['Repositórios por entidade', 'Migrations com Alembic'], tags: ['SQLAlchemy', 'SQLite', 'Alembic'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Regras no domínio,' }], [{ text: 'não nas rotas.', accent: true }]],
        lead: 'Quatro decisões mantêm cada regra em um só lugar.',
        timelineLabel: 'Decisões da implementação',
        sequenceLabel: 'Etapas',
        cards: [
          { icon: 'access-key', title: 'Dois tokens', text: 'O login devolve um access token e um refresh token de 7 dias; /auth/refresh emite um novo access token.', sequence: ['Login', 'Tokens JWT', '/auth/refresh'] },
          { icon: 'product-record', title: 'Estados no modelo', text: 'Só pedidos pendentes aceitam itens, finalização ou cancelamento; finalizar exige ao menos um item.', sequence: ['Pendente', 'Finalizado ou cancelado'] },
          { icon: 'processing', title: 'Dono do pedido', text: 'Antes de agir, o serviço confere se o usuário é o dono do pedido ou um administrador; sem permissão, nada é gravado.', sequence: ['Pedido', 'Dono ou admin', 'Operação'] },
          { icon: 'integration', title: 'Respostas padronizadas', text: 'Mappers convertem o domínio em schemas; handlers devolvem erros 400, 404, 409 e 422 no mesmo envelope.', sequence: ['Domínio', 'Mapper', 'Envelope'] },
        ],
      },
      results: {
        headline: [[{ text: 'Fundamentos' }], [{ text: 'de engenharia.', accent: true }]],
        lead: 'Uma API de estudo funcional e documentada no Swagger. Testes automatizados, PostgreSQL, deploy em nuvem e CI/CD estão no roadmap do README e ainda não fazem parte do projeto.',
        checks: [
          { title: 'Acesso controlado', detail: 'JWT com renovação, rotas de pedidos protegidas e permissão por dono.' },
          { title: 'Ciclo do pedido', detail: 'Pendente até ser finalizado ou cancelado, com itens e preço controlados.' },
          { title: 'Esquema versionado', detail: 'Migrations do Alembic para o esquema inicial e a renomeação das chaves.' },
          { title: 'Ambiente em contêiner', detail: 'Dockerfile e Docker Compose para rodar a API localmente.' },
        ],
        figures: [
          { value: '14', label: 'rotas documentadas no Swagger' },
          { value: '3', label: 'estados de pedido' },
          { value: '3', label: 'tabelas: usuários, pedidos e itens' },
        ],
        terminal: { command: '# fundamentos de engenharia', status: ['oauth2 + jwt', 'schemas pydantic', 'migrations alembic', 'docker compose'] },
      },
      contact: {
        headline: [[{ text: 'Precisa de uma' }], [{ text: 'solução backend?', accent: true }]],
        lead: 'APIs REST, autenticação, modelagem de dados e organização de código backend. Vamos conversar sobre o seu próximo projeto.',
      },
    },
    en: {
      title: 'Order Management REST API — Emmanuel Lemos',
      description: 'Case study of a FastAPI REST API, built as a study project, for order management: JWT, owner-based access, SQLAlchemy over SQLite, and Alembic migrations.',
      hero: {
        headline: [[{ text: 'Order Management' }], [{ text: 'REST API', accent: true }]],
        description: 'A study REST API in FastAPI for managing orders, with JWT authentication and token renewal, orders only their owner or an admin can reach, states enforced in the domain, and persistence with SQLAlchemy, SQLite, and Alembic.',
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
        headline: [[{ text: 'Orders, users,' }], [{ text: 'and permissions.', accent: true }]],
        lead: 'A study project to practice Python backend work on a small, complete domain: users sign up and log in, create orders, add and remove items, and finalize or cancel each order, with the rules enforced in the model itself.',
        role: {
          label: 'My role',
          body: [{ text: 'Solo developer: modeling, routes, authentication, services, repositories, migrations, and the Docker environment.' }],
        },
        panel: {
          eyebrow: 'Project information',
          name: 'Order Management API',
          facts: [
            { label: 'Client', value: 'Personal study' },
            { label: 'Category', value: 'Backend API · Order management' },
            { label: 'Period', value: '2025–2026' },
            { label: 'Team', value: 'Solo developer' },
          ],
          links: [
            { kind: 'repository', label: 'View repository', href: repository },
            { kind: 'readme', label: 'Read README', href: `${repository}/blob/main/README.md` },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'Rules the API' }], [{ text: 'has to enforce.', accent: true }]],
        intro: 'An order belongs to a user, changes state, and gains or loses items. Each rule had to hold on every route that touches the order.',
        points: [
          { icon: 'access-key', title: 'Per-user access', text: 'Only an order’s owner or an admin can view or change it; the full order list is admin-only.' },
          { icon: 'product-record', title: 'Order states', text: 'A pending order can be finalized or cancelled; after that it accepts no more items or state changes.' },
          { icon: 'database', title: 'An evolving schema', text: 'The model changed during the project, and the database had to follow without being rebuilt by hand.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Layers' }], [{ text: 'with one job each.', accent: true }]],
        lead: 'The API separates routes, services, repositories, domain models, schemas, and mappers to keep responsibilities isolated.',
        detail: 'Routes receive and validate the request, services check permissions, the domain model applies the state rules, and repositories talk to the database. Responses follow a common envelope.',
        steps: [
          { icon: 'access-key', title: 'Authentication', text: 'JWT login and a route to renew the access token.' },
          { icon: 'integration', title: 'Validation', text: 'Pydantic schemas validate input before the service runs.' },
          { icon: 'processing', title: 'Rules', text: 'Services check the order’s owner; the model controls its states.' },
          { icon: 'database', title: 'Persistence', text: 'Repositories write through SQLAlchemy; Alembic versions the schema.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'The path' }], [{ text: 'of a request.', accent: true }]],
        lead: 'A single FastAPI application organized in layers. The stages follow a request through the code; they are not separate services.',
        summary: 'The client calls a FastAPI route, which verifies the JWT and validates the body with Pydantic schemas. The service checks whether the user owns the order or is an admin, the domain model applies the state rules, and repositories write through SQLAlchemy to SQLite. On the way back, mappers turn the result into the response envelope.',
        pipeline: {
          label: 'Order API layers',
          file: 'main.py',
          defaultId: 'fastapi',
          items: [
            { id: 'client', icon: 'browser', tab: 'Client', name: 'Client', role: 'API consumer', text: 'Clients call the API through the endpoints documented in Swagger.', points: ['Interactive OpenAPI documentation', 'Requests with a bearer token'], tags: ['OpenAPI'], next: 'then' },
            { id: 'fastapi', icon: { context: 'access-key', technology: 'fastapi', companion: 'jwt' }, tab: 'FastAPI', name: 'FastAPI and JWT', role: 'Routes and authentication', text: 'The authentication and order routes receive the request; dependencies open the database session and verify the JWT on every order route.', points: ['5 authentication and 9 order routes', 'Token verified by a dependency'], tags: ['FastAPI', 'JWT'], next: 'then' },
            { id: 'schemas', icon: 'manual', tab: 'Schemas', name: 'Pydantic schemas', role: 'Contracts and validation', text: 'Typed schemas validate the request body before the service runs and define the responses, delivered in a common envelope.', points: ['Validation on input', 'Generic ResponseEnvelope'], tags: ['Pydantic'], next: 'then' },
            { id: 'services', icon: { context: 'processing', technology: 'python' }, tab: 'Services', name: 'Services and domain', role: 'Permissions and rules', text: 'Services check whether the user owns the order or is an admin; the domain model refuses changes to orders that are no longer pending.', points: ['Access for the owner or an admin only', '409 for a closed order'], tags: ['Python'], next: 'then' },
            { id: 'database', icon: { context: 'database', technology: 'sqlalchemy', companion: 'sqlite' }, tab: 'Database', name: 'SQLAlchemy and SQLite', role: 'Persistence', text: 'Repositories use SQLAlchemy over SQLite, with the schema versioned by Alembic.', points: ['Repositories per entity', 'Alembic migrations'], tags: ['SQLAlchemy', 'SQLite', 'Alembic'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Rules in the domain,' }], [{ text: 'not in the routes.', accent: true }]],
        lead: 'Four decisions keep each rule in one place.',
        timelineLabel: 'Implementation decisions',
        sequenceLabel: 'Steps',
        cards: [
          { icon: 'access-key', title: 'Two tokens', text: 'Login returns an access token and a 7-day refresh token; /auth/refresh issues a new access token.', sequence: ['Login', 'JWT tokens', '/auth/refresh'] },
          { icon: 'product-record', title: 'States in the model', text: 'Only pending orders accept items, finalizing, or cancelling; finalizing needs at least one item.', sequence: ['Pending', 'Finalized or cancelled'] },
          { icon: 'processing', title: 'Order ownership', text: 'Before acting, the service checks that the user owns the order or is an admin; without permission, nothing is written.', sequence: ['Order', 'Owner or admin', 'Operation'] },
          { icon: 'integration', title: 'Standard responses', text: 'Mappers turn the domain into schemas; handlers return 400, 404, 409, and 422 errors in the same envelope.', sequence: ['Domain', 'Mapper', 'Envelope'] },
        ],
      },
      results: {
        headline: [[{ text: 'Engineering' }], [{ text: 'foundations.', accent: true }]],
        lead: 'A working study API, documented in Swagger. Automated tests, PostgreSQL, cloud deployment, and CI/CD are on the README roadmap and are not part of the project yet.',
        checks: [
          { title: 'Controlled access', detail: 'JWT with renewal, protected order routes, and owner-based permissions.' },
          { title: 'Order lifecycle', detail: 'Pending until finalized or cancelled, with items and price kept in check.' },
          { title: 'Versioned schema', detail: 'Alembic migrations for the initial schema and the renamed keys.' },
          { title: 'Containerized setup', detail: 'A Dockerfile and Docker Compose to run the API locally.' },
        ],
        figures: [
          { value: '14', label: 'routes documented in Swagger' },
          { value: '3', label: 'order states' },
          { value: '3', label: 'tables: users, orders, and items' },
        ],
        terminal: { command: '# engineering foundations', status: ['oauth2 + jwt', 'pydantic schemas', 'alembic migrations', 'docker compose'] },
      },
      contact: {
        headline: [[{ text: 'Looking for a' }], [{ text: 'backend solution?', accent: true }]],
        lead: 'REST APIs, authentication, data modeling, and backend code organization. Let’s talk about your next project.',
      },
    },
  },
};

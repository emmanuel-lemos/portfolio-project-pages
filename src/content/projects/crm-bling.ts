import crmLaptop from '../../assets/crm-bling/crm-laptop.webp';
import dailyQueue from '../../assets/crm-bling/daily-queue.webp';
import phoneValidation from '../../assets/crm-bling/phone-validation.webp';
import appsScript from '../../assets/crm-bling/apps-script.webp';
import type { CaseStudy, HeroContent } from '../types';

/*
 * Content and original WebPs from the bilingual legacy case at c424702 (src/data/projects/crm-bling).
 * Checked against the source repository (github.com/emmanuel-lemos/api-crm-bling): the pipeline is
 * Python (Bling OAuth2, incremental and historical sync, JSON cache, gspread); there is no FastAPI
 * server in the code or its requirements, so the legacy "FastAPI middleware" is not repeated. The
 * daily queue and the VIP / follow-up rules run in Google Apps Script inside the spreadsheet (the
 * capture shows gerarFilaCRM with LIMITE_DIARIO = 20). The 120+ and 10k+ figures are the legacy
 * case's own outcome statements about the client's data; the repository cannot show them.
 */
const repository = 'https://github.com/emmanuel-lemos/api-crm-bling';
const technologies: HeroContent['stack']['items'] = ['bling', 'python', 'json', 'sheets', 'apps-script'];

export const crmBling: CaseStudy = {
  slug: 'crm-bling',
  resource: { type: 'github', url: repository },
  screenshots: [
    {
      id: 'daily-queue',
      image: dailyQueue,
      title: { pt: 'Fila diária do CRM', en: 'Daily CRM queue' },
      context: { pt: 'Google Sheets · visão geral', en: 'Google Sheets · overview' },
      description: {
        pt: 'Lista diária de clientes com prioridade, follow-ups, status VIP, campos de atendimento e informações comerciais usadas pela equipe.',
        en: 'The daily customer list with priorities, follow-ups, VIP status, contact fields, and the sales information the team uses.',
      },
      alt: { pt: 'Planilha da fila diária com colunas de cliente, status, interesse, contatos e grupo VIP.', en: 'Daily queue spreadsheet with customer, status, interest, contact, and VIP group columns.' },
    },
    {
      id: 'phone-validation',
      image: phoneValidation,
      title: { pt: 'Validação de dados', en: 'Data validation' },
      context: { pt: 'Regras de negócio', en: 'Business rules' },
      description: {
        pt: 'A formatação condicional destaca telefones incompletos e ajuda a manter a base de clientes consistente.',
        en: 'Conditional formatting highlights incomplete phone numbers and keeps the customer base consistent.',
      },
      alt: { pt: 'Linhas da base de clientes com telefones válidos em verde e incompletos em vermelho.', en: 'Customer rows with valid phone numbers in green and incomplete ones in red.' },
    },
    {
      id: 'apps-script',
      image: appsScript,
      title: { pt: 'Scripts de automação', en: 'Automation scripts' },
      context: { pt: 'Google Apps Script', en: 'Google Apps Script' },
      description: {
        pt: 'Os scripts gerarFilaCRM e finalizarAtendimentoCRM montam a fila diária e encerram o atendimento atualizando histórico, retornos e controles.',
        en: 'The gerarFilaCRM and finalizarAtendimentoCRM scripts build the daily queue and close each day by updating history, follow-ups, and controls.',
      },
      alt: { pt: 'Editor do Apps Script com as funções gerarFilaCRM e finalizarAtendimentoCRM.', en: 'Apps Script editor showing the gerarFilaCRM and finalizarAtendimentoCRM functions.' },
    },
  ],
  content: {
    pt: {
      title: 'CRM Inteligente de Clientes — Emmanuel Lemos',
      description: 'Estudo de caso de um CRM que transforma as vendas do ERP Bling em uma fila diária priorizada, com Python, Google Sheets e Google Apps Script.',
      hero: {
        headline: [[{ text: 'CRM Inteligente' }], [{ text: 'de Clientes', accent: true }]],
        description: 'Uma plataforma de relacionamento que transforma dados de vendas do ERP em um fluxo automatizado de CRM, com sincronização incremental, reconstrução histórica, cache inteligente e priorização automática de clientes.',
        cta: { label: 'Ver projeto', href: '#resumo' },
        image: { src: crmLaptop, alt: 'Notebook exibindo a planilha da fila diária do CRM.' },
        stack: { label: 'Tecnologias do projeto', items: technologies },
        log: {
          title: 'crm.log',
          lines: [
            { text: '# fluxo diário do CRM', tone: 'cmd' },
            { text: 'sincronização incremental', tone: 'info' },
            { text: 'clientes consolidados', tone: 'info' },
            { text: 'gerarFilaCRM()', tone: 'info' },
            { text: 'finalizarAtendimentoCRM()', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'Visão geral' }], [{ text: 'do projeto.', accent: true }]],
        lead: 'O projeto centraliza os clientes do ERP Bling em um CRM estruturado: uma base única com histórico de compras, perfil, ticket médio, valor gasto e informações para relacionamento, no lugar de dados dispersos.',
        role: {
          label: 'Meu papel',
          body: [{ text: 'Desenvolvimento solo: importação histórica, sincronização incremental, ranqueamento de clientes, follow-ups, segmentação VIP e regras que geram a fila diária de atendimento.' }],
        },
        panel: {
          eyebrow: 'Ficha do projeto',
          name: 'CRM Inteligente de Clientes',
          facts: [
            { label: 'Cliente', value: 'Empresa do varejo' },
            { label: 'Categoria', value: 'CRM · Automação de dados' },
            { label: 'Período', value: '2026' },
            { label: 'Equipe', value: 'Desenvolvimento solo' },
          ],
          links: [
            { kind: 'repository', label: 'Ver repositório', href: repository },
            { kind: 'readme', label: 'Ler README', href: `${repository}/blob/main/readme_ptBR.md` },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'O desafio' }], [{ text: 'do relacionamento.', accent: true }]],
        intro: 'Sem uma base única, a equipe comercial não sabia com clareza quem atender primeiro.',
        points: [
          { icon: 'platforms', title: 'Contexto', text: 'As informações dos clientes estavam distribuídas no ERP, dificultando acompanhamento, segmentação e relacionamento.' },
          { icon: 'pipeline', title: 'Desafios', text: 'Sincronização incremental, importação histórica, remoção de duplicidades, cache e priorização por regras de negócio.' },
          { icon: 'targets', title: 'Objetivo', text: 'Um CRM que gere todos os dias uma fila priorizada, preservando histórico, follow-ups e indicadores comerciais.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Uma solução' }], [{ text: 'para o fluxo comercial.', accent: true }]],
        lead: 'Um pipeline em Python, o Google Sheets e o Google Apps Script automatizam a extração, a consolidação e a priorização dos clientes.',
        detail: 'Sincronização incremental, reconstrução histórica, cache, validação de dados e regras de negócio mantêm o CRM atualizado com o ERP, evitam requisições desnecessárias e geram a fila diária da equipe comercial.',
        steps: [
          { icon: 'extract', title: 'Extração', text: 'Obtém as vendas do ERP em modo incremental ou histórico.' },
          { icon: 'processing', title: 'Processamento', text: 'Consolida clientes, valida dados e calcula métricas comerciais.' },
          { icon: 'metrics', title: 'Priorização', text: 'Classifica clientes por follow-up, histórico e regras de negócio.' },
          { icon: 'messages', title: 'Fluxo do CRM', text: 'Gera a fila diária, mantém o histórico e controla os clientes VIP.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Automação e' }], [{ text: 'integridade dos dados.', accent: true }]],
        lead: 'Um pipeline em Python leva as vendas do ERP Bling ao Google Sheets; no Apps Script, regras de negócio e priorização geram o fluxo diário do CRM.',
        summary: 'O pipeline Python autentica no Bling por OAuth2, sincroniza os pedidos com um cache JSON e grava as bases no Google Sheets. Scripts do Apps Script aplicam as regras e montam a fila diária do CRM.',
        pipeline: {
          label: 'Etapas do fluxo do CRM',
          file: 'pipeline.py',
          defaultId: 'sync',
          items: [
            { id: 'bling', icon: { context: 'erp', technology: 'bling' }, tab: 'Bling', name: 'ERP Bling', role: 'Fonte das vendas', text: 'A API do Bling, acessada por OAuth2, fornece os pedidos e o detalhe de cada venda.', points: ['Autenticação OAuth2', 'Paginação oficial da API'], tags: ['Bling API'], next: 'then' },
            { id: 'sync', icon: { context: 'pipeline', technology: 'python', companion: 'json' }, tab: 'Python', name: 'Pipeline Python', role: 'Sincronização e cache', text: 'O pipeline enriquece e normaliza cada pedido; um cache JSON guarda os IDs já sincronizados e o progresso do modo histórico.', points: ['Modo incremental e histórico', 'Retomada a partir do último checkpoint'], tags: ['Python', 'JSON'], next: 'then' },
            { id: 'sheets', icon: { context: 'sheet', technology: 'sheets' }, tab: 'Sheets', name: 'Google Sheets', role: 'Bases de pedidos e clientes', text: 'Os pedidos chegam a uma base bruta; consultas e a reconstrução da base geram a base consolidada de clientes.', points: ['Base bruta de pedidos', 'Base consolidada de clientes'], tags: ['Google Sheets'], next: 'then' },
            { id: 'apps-script', icon: { context: 'automation', technology: 'apps-script' }, tab: 'Script', name: 'Google Apps Script', role: 'Regras e automação', text: 'Os scripts montam a fila do dia e, no fim do atendimento, atualizam histórico, retornos e controles.', points: ['Limite diário da fila', 'Histórico e grupo VIP'], tags: ['Apps Script'], next: 'then' },
            { id: 'crm', icon: 'targets', tab: 'CRM', name: 'Fila do CRM', role: 'Atendimento priorizado', text: 'A equipe comercial trabalha a fila priorizada, com status, interesse e próximos contatos.', points: ['Prioridades e follow-ups', 'Próximo contato registrado'], tags: ['CRM'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Da extração' }], [{ text: 'ao relacionamento.', accent: true }]],
        lead: 'Quatro frentes levam a venda do ERP até o próximo contato com o cliente.',
        timelineLabel: 'Frentes da implementação',
        sequenceLabel: 'Etapas',
        cards: [
          { icon: 'pipeline', title: 'Sincronização', text: 'Importação de vendas em modo incremental ou histórico.', sequence: ['ERP', 'Cache', 'Base bruta'] },
          { icon: 'sheet', title: 'Processamento', text: 'Consolidação de clientes e cálculo das métricas comerciais.', sequence: ['Base bruta', 'Fórmulas', 'CRM'] },
          { icon: 'targets', title: 'Priorização', text: 'Fila diária baseada em regras de negócio e follow-ups.', sequence: ['Ranking', 'Fila'] },
          { icon: 'automation', title: 'Fluxo do CRM', text: 'Atualização do histórico, do grupo VIP e dos próximos contatos.', sequence: ['CRM', 'Histórico', 'Retorno'] },
        ],
      },
      results: {
        headline: [[{ text: 'Resultados' }], [{ text: 'no relacionamento.', accent: true }]],
        lead: 'O CRM reuniu a base de clientes e passou a indicar todos os dias quem atender primeiro.',
        checks: [
          { title: 'Novos cadastros', detail: 'O CRM evidenciou falhas no cadastro e contribuiu para mais de 120 novos registros válidos.' },
          { title: 'Vendas consolidadas', detail: 'As vendas foram reunidas em uma base única, com histórico e indicadores comerciais.' },
          { title: 'Prioridades diárias', detail: 'As regras de negócio geram uma fila priorizada de clientes a cada dia.' },
          { title: 'CRM centralizado', detail: 'Histórico, follow-ups, grupo VIP e próximos contatos em um único fluxo.' },
        ],
        figures: [
          { value: '120+', label: 'novos cadastros válidos' },
          { value: '10k+', label: 'vendas consolidadas' },
          { value: '20', label: 'clientes na fila diária' },
        ],
        terminal: { command: '# fluxo diário do CRM', status: ['vendas sincronizadas', 'clientes consolidados', 'fila diária gerada', 'histórico atualizado'] },
      },
      contact: {
        headline: [[{ text: 'Quer organizar' }], [{ text: 'seus clientes?', accent: true }]],
        lead: 'Automação de CRM, integrações com ERP e fluxos comerciais inteligentes. Vamos transformar seus processos em soluções escaláveis.',
      },
    },
    en: {
      title: 'Smart Customer CRM — Emmanuel Lemos',
      description: 'Case study of a CRM that turns Bling ERP sales into a prioritized daily queue, built with Python, Google Sheets, and Google Apps Script.',
      hero: {
        headline: [[{ text: 'Smart Customer' }], [{ text: 'CRM Automation', accent: true }]],
        description: 'A customer relationship platform that turns ERP sales data into an automated CRM workflow, with incremental synchronization, historical rebuilds, intelligent caching, and customer prioritization.',
        cta: { label: 'View project', href: '#resumo' },
        image: { src: crmLaptop, alt: 'Laptop showing the daily CRM queue spreadsheet.' },
        stack: { label: 'Project technologies', items: technologies },
        log: {
          title: 'crm.log',
          lines: [
            { text: '# daily CRM flow', tone: 'cmd' },
            { text: 'incremental sync', tone: 'info' },
            { text: 'customers consolidated', tone: 'info' },
            { text: 'gerarFilaCRM()', tone: 'info' },
            { text: 'finalizarAtendimentoCRM()', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'Project' }], [{ text: 'overview.', accent: true }]],
        lead: 'The project brings Bling ERP customers into a structured CRM: one base with purchase history, profile, average ticket, total spent, and relationship notes, replacing scattered data.',
        role: {
          label: 'My role',
          body: [{ text: 'Solo developer: historical import, incremental synchronization, customer ranking, follow-ups, VIP segmentation, and the rules that build the daily contact queue.' }],
        },
        panel: {
          eyebrow: 'Project information',
          name: 'Smart Customer CRM',
          facts: [
            { label: 'Client', value: 'Retail company' },
            { label: 'Category', value: 'CRM · Data automation' },
            { label: 'Period', value: '2026' },
            { label: 'Team', value: 'Solo developer' },
          ],
          links: [
            { kind: 'repository', label: 'View repository', href: repository },
            { kind: 'readme', label: 'Read README', href: `${repository}/blob/main/readme.md` },
          ],
        },
      },
      problem: {
        headline: [[{ text: 'The relationship' }], [{ text: 'challenge.', accent: true }]],
        intro: 'Without a single customer base, the sales team had no clear view of whom to contact first.',
        points: [
          { icon: 'platforms', title: 'Context', text: 'Customer information was scattered across ERP records, slowing follow-ups, segmentation, and relationship management.' },
          { icon: 'pipeline', title: 'Challenges', text: 'Incremental updates, historical imports, deduplication, caching, and customer prioritization driven by business rules.' },
          { icon: 'targets', title: 'Goal', text: 'A CRM that builds a prioritized daily contact list while keeping history, follow-ups, and sales insights together.' },
        ],
      },
      solution: {
        headline: [[{ text: 'A solution built' }], [{ text: 'around sales workflows.', accent: true }]],
        lead: 'A Python pipeline, Google Sheets, and Google Apps Script automate customer extraction, consolidation, and prioritization.',
        detail: 'Incremental synchronization, historical rebuilds, caching, data validation, and business rules keep the CRM in sync with the ERP, avoid unnecessary requests, and build the sales team’s daily queue.',
        steps: [
          { icon: 'extract', title: 'Extraction', text: 'Retrieve ERP sales with incremental or historical synchronization.' },
          { icon: 'processing', title: 'Processing', text: 'Aggregate customers, validate data, and calculate sales metrics.' },
          { icon: 'metrics', title: 'Prioritization', text: 'Rank customers by follow-ups, purchase history, and business rules.' },
          { icon: 'messages', title: 'CRM workflow', text: 'Build the daily queue, keep history, and manage VIP follow-ups.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Automation and' }], [{ text: 'data integrity.', accent: true }]],
        lead: 'A Python pipeline carries Bling ERP sales into Google Sheets; in Apps Script, business rules and prioritization build the daily CRM workflow.',
        summary: 'The Python pipeline authenticates with Bling over OAuth2, syncs orders with a JSON cache, and writes the bases to Google Sheets. Apps Script functions apply the rules and build the daily CRM queue.',
        pipeline: {
          label: 'CRM workflow stages',
          file: 'pipeline.py',
          defaultId: 'sync',
          items: [
            { id: 'bling', icon: { context: 'erp', technology: 'bling' }, tab: 'Bling', name: 'Bling ERP', role: 'Sales source', text: 'The Bling API, reached over OAuth2, provides the orders and each sale’s details.', points: ['OAuth2 authentication', 'Official API pagination'], tags: ['Bling API'], next: 'then' },
            { id: 'sync', icon: { context: 'pipeline', technology: 'python', companion: 'json' }, tab: 'Python', name: 'Python pipeline', role: 'Synchronization and cache', text: 'The pipeline enriches and normalizes every order; a JSON cache keeps the synced IDs and the historical mode’s progress.', points: ['Incremental and historical modes', 'Resumes from the last checkpoint'], tags: ['Python', 'JSON'], next: 'then' },
            { id: 'sheets', icon: { context: 'sheet', technology: 'sheets' }, tab: 'Sheets', name: 'Google Sheets', role: 'Order and customer bases', text: 'Orders land in a raw base; queries and the base rebuild produce the consolidated customer base.', points: ['Raw order base', 'Consolidated customer base'], tags: ['Google Sheets'], next: 'then' },
            { id: 'apps-script', icon: { context: 'automation', technology: 'apps-script' }, tab: 'Script', name: 'Google Apps Script', role: 'Rules and automation', text: 'The scripts build the day’s queue and, at the end of the day, update history, follow-ups, and controls.', points: ['Daily queue limit', 'History and VIP group'], tags: ['Apps Script'], next: 'then' },
            { id: 'crm', icon: 'targets', tab: 'CRM', name: 'CRM queue', role: 'Prioritized follow-up', text: 'The sales team works through the prioritized queue, with status, interest, and next contacts.', points: ['Priorities and follow-ups', 'Next contact recorded'], tags: ['CRM'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'From extraction' }], [{ text: 'to follow-up.', accent: true }]],
        lead: 'Four areas carry a sale from the ERP to the next customer contact.',
        timelineLabel: 'Implementation areas',
        sequenceLabel: 'Steps',
        cards: [
          { icon: 'pipeline', title: 'Synchronization', text: 'Import sales in incremental or historical mode.', sequence: ['ERP', 'Cache', 'Raw base'] },
          { icon: 'sheet', title: 'Processing', text: 'Aggregate customers and calculate sales metrics.', sequence: ['Raw base', 'Formulas', 'CRM'] },
          { icon: 'targets', title: 'Prioritization', text: 'Build the daily queue from business rules and follow-ups.', sequence: ['Ranking', 'Queue'] },
          { icon: 'automation', title: 'CRM workflow', text: 'Update history, VIP groups, and next contact dates.', sequence: ['CRM', 'History', 'Next contact'] },
        ],
      },
      results: {
        headline: [[{ text: 'Results in' }], [{ text: 'customer management.', accent: true }]],
        lead: 'The CRM brought the customer base together and now shows every day whom to contact first.',
        checks: [
          { title: 'New registrations', detail: 'The CRM exposed missing customer data and contributed to more than 120 new valid registrations.' },
          { title: 'Sales consolidated', detail: 'Sales records were combined into one customer base with history and sales metrics.' },
          { title: 'Daily priorities', detail: 'Business rules build a prioritized customer queue every day.' },
          { title: 'Unified CRM', detail: 'History, follow-ups, VIP management, and next contacts in one workflow.' },
        ],
        figures: [
          { value: '120+', label: 'new valid registrations' },
          { value: '10k+', label: 'sales consolidated' },
          { value: '20', label: 'customers in the daily queue' },
        ],
        terminal: { command: '# daily CRM flow', status: ['sales synced', 'customers consolidated', 'daily queue built', 'history updated'] },
      },
      contact: {
        headline: [[{ text: 'Ready to organize' }], [{ text: 'your customers?', accent: true }]],
        lead: 'CRM automation, ERP integrations, and smart sales workflows. Let’s turn your processes into scalable solutions.',
      },
    },
  },
};

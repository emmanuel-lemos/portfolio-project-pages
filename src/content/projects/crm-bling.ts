import crmLaptop from '../../assets/crm-bling/crm-laptop.webp';
import dailyQueue from '../../assets/crm-bling/daily-queue.webp';
import phoneValidation from '../../assets/crm-bling/phone-validation.webp';
import appsScript from '../../assets/crm-bling/apps-script.webp';
import type { CaseStudy, HeroContent } from '../types';

/*
 * Content and original WebPs from the bilingual legacy case at c424702 (src/data/projects/crm-bling),
 * rewritten against the source repository (github.com/emmanuel-lemos/api-crm-bling, one commit,
 * 2026-08). The repository starts from the Dashboard Bling codebase (api_bling_bot_social_media: same
 * layout, OAuth2, Sheets writer, tray app and bots) and extends it: bling_api.py, sync.py, sheets.py
 * and main.py were rewritten and grown (paged requests with retries, the historical mode, contact
 * lookup with a JSON cache, phone cleaning), and historico.py, reconciliar_cache.py, rebuild_crm.py
 * and cache.py were added. Customer aggregation runs in the spreadsheet (a QUERY builds
 * CLIENTES_BASE_RAW; rebuild_crm.py copies it to CLIENTES_BASE as values, main.py says so too);
 * clientes.py holds a Python aggregation that no entry point calls, so the case does not present it.
 * There is no FastAPI in the code or its requirements. The Apps Script is not in the repository: the
 * queue is described only as far as the capture shows (gerarFilaCRM, finalizarAtendimentoCRM, the
 * CRM_HOJE / CRM_CONTROLE / CRM_HISTORICO sheets, LIMITE_DIARIO = 20, a configured limit).
 *
 * Unverified outcome statements, kept here for provenance and not shown as figures: the legacy case
 * (c424702) claimed "120+" new valid registrations and "10k+" consolidated sales, and the live legacy
 * page also showed "650+" valid customers. The repository has no data that backs or refutes them; its
 * only log is one incremental run that collected 338 orders. They can return once the owner provides a
 * source.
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
        pt: 'gerarFilaCRM lê a CLIENTES_BASE e monta a fila em CRM_HOJE, com LIMITE_DIARIO = 20; finalizarAtendimentoCRM fecha o dia sobre CRM_HOJE, CRM_CONTROLE e CRM_HISTORICO.',
        en: 'gerarFilaCRM reads CLIENTES_BASE and builds the queue in CRM_HOJE, with LIMITE_DIARIO = 20; finalizarAtendimentoCRM closes the day over CRM_HOJE, CRM_CONTROLE, and CRM_HISTORICO.',
      },
      alt: { pt: 'Editor do Apps Script com as funções gerarFilaCRM e finalizarAtendimentoCRM.', en: 'Apps Script editor showing the gerarFilaCRM and finalizarAtendimentoCRM functions.' },
    },
  ],
  content: {
    pt: {
      title: 'CRM de Clientes sobre o ERP Bling — Emmanuel Lemos',
      description: 'Estudo de caso de um CRM que estende o pipeline do Dashboard Bling: os pedidos do ERP viram uma base de clientes no Google Sheets e uma fila diária de atendimento no Google Apps Script.',
      hero: {
        headline: [[{ text: 'CRM de clientes' }], [{ text: 'sobre o ERP Bling', accent: true }]],
        description: 'Uma extensão do pipeline do Dashboard Bling que importa o histórico de pedidos do ERP, padroniza os contatos e alimenta uma base de clientes no Google Sheets. No Apps Script, uma fila diária, configurada para até 20 clientes, organiza o atendimento.',
        cta: { label: 'Ver projeto', href: '#resumo' },
        image: { src: crmLaptop, alt: 'Notebook exibindo a planilha da fila diária do CRM.' },
        stack: { label: 'Tecnologias do projeto', items: technologies },
        log: {
          title: 'crm.log',
          lines: [
            { text: '# fluxo do CRM', tone: 'cmd' },
            { text: 'pedidos → PEDIDOS_RAW', tone: 'info' },
            { text: 'rebuild CLIENTES_BASE', tone: 'info' },
            { text: 'gerarFilaCRM()', tone: 'info' },
            { text: 'finalizarAtendimentoCRM()', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'Dos pedidos' }], [{ text: 'à base de clientes.', accent: true }]],
        lead: 'O CRM parte do código do Dashboard Bling (autenticação OAuth2 no Bling, sincronização de pedidos e gravação no Google Sheets) e o amplia para outro objetivo: reunir os clientes que aparecem nos pedidos e organizar quem a equipe deve contatar a cada dia.',
        role: {
          label: 'Meu papel',
          body: [{ text: 'Desenvolvimento solo. Ampliei o pipeline com a importação histórica retomável, a busca e a padronização dos contatos, a reconciliação do cache e a reconstrução da base de clientes, e escrevi os scripts do Apps Script que montam a fila diária.' }],
        },
        panel: {
          eyebrow: 'Ficha do projeto',
          name: 'CRM de Clientes · Bling',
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
        headline: [[{ text: 'Clientes espalhados' }], [{ text: 'pelos pedidos.', accent: true }]],
        intro: 'O Dashboard Bling já levava os pedidos ao Google Sheets, mas cada linha era uma venda, não um cliente. Organizar o atendimento exigia partir desses pedidos.',
        points: [
          { icon: 'platforms', title: 'Histórico fora da base', text: 'A sincronização recorrente cobre uma janela recente de dias; os pedidos mais antigos não chegavam à base.' },
          { icon: 'sheet', title: 'Contatos inconsistentes', text: 'Telefones com DDI, pontuação ou dígitos faltando dificultavam reconhecer o mesmo cliente e entrar em contato.' },
          { icon: 'targets', title: 'Sem ordem de atendimento', text: 'Sem uma fila definida, a equipe não tinha como saber quem contatar primeiro nem registrar o retorno.' },
        ],
      },
      solution: {
        headline: [[{ text: 'Um CRM sobre' }], [{ text: 'o pipeline existente.', accent: true }]],
        lead: 'Em vez de um sistema novo, o CRM reaproveita o pipeline Python do Dashboard e acrescenta duas camadas: a base de clientes no Google Sheets e a fila de atendimento no Google Apps Script.',
        detail: 'O Python cuida do que depende da API do Bling: importar o histórico, buscar os contatos e padronizar os pedidos. A consolidação por cliente fica em consultas da planilha, e as regras de atendimento ficam no Apps Script, junto de quem usa a fila.',
        steps: [
          { icon: 'extract', title: 'Importar', text: 'Trazer os pedidos aprovados do ERP, inclusive os antigos.' },
          { icon: 'processing', title: 'Padronizar', text: 'Limpar os telefones e completar os dados de contato de cada pedido.' },
          { icon: 'sheet', title: 'Consolidar', text: 'Agrupar os pedidos por cliente em uma base de valores.' },
          { icon: 'targets', title: 'Priorizar', text: 'Montar a fila do dia e registrar cada atendimento.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Python, planilha' }], [{ text: 'e Apps Script.', accent: true }]],
        lead: 'O pipeline Python, herdado do Dashboard Bling e ampliado, grava os pedidos no Google Sheets; consultas da planilha consolidam os clientes e o Apps Script monta a fila diária.',
        summary: 'O pipeline Python autentica no Bling por OAuth2, busca pedidos e contatos, padroniza os dados e grava a base bruta de pedidos no Google Sheets, com caches JSON locais. Uma consulta da planilha agrupa os pedidos por cliente e um script copia o resultado para uma base de valores, que o Apps Script usa para montar a fila diária.',
        pipeline: {
          label: 'Etapas do fluxo do CRM',
          file: 'pipeline.py',
          defaultId: 'sync',
          items: [
            { id: 'bling', icon: { context: 'erp', technology: 'bling' }, tab: 'Bling', name: 'ERP Bling', role: 'Fonte das vendas', text: 'A API do Bling, acessada por OAuth2, fornece os pedidos, o detalhe de cada venda e os dados de contato dos clientes.', points: ['Autenticação OAuth2', 'Pedidos, detalhes e contatos'], tags: ['Bling API'], next: 'then' },
            { id: 'sync', icon: { context: 'pipeline', technology: 'python', companion: 'json' }, tab: 'Python', name: 'Pipeline Python', role: 'Importação e padronização', text: 'O código do Dashboard, ampliado: modos incremental e histórico, busca de contatos e limpeza de telefones. Caches JSON guardam os IDs já gravados, os contatos e o progresso da importação.', points: ['Modos incremental e histórico', 'Checkpoint por página'], tags: ['Python', 'JSON'], next: 'then' },
            { id: 'sheets', icon: { context: 'sheet', technology: 'sheets' }, tab: 'Sheets', name: 'Google Sheets', role: 'Pedidos e clientes', text: 'Os pedidos chegam à aba PEDIDOS_RAW; uma consulta agrupa os pedidos por cliente e um script reconstrói a CLIENTES_BASE como valores, pronta para filtros e ordenação.', points: ['PEDIDOS_RAW: um pedido por linha', 'CLIENTES_BASE: um cliente por linha'], tags: ['Google Sheets'], next: 'then' },
            { id: 'apps-script', icon: { context: 'automation', technology: 'apps-script' }, tab: 'Script', name: 'Google Apps Script', role: 'Fila e fechamento do dia', text: 'gerarFilaCRM lê a CLIENTES_BASE e monta a fila do dia em CRM_HOJE; finalizarAtendimentoCRM fecha o dia sobre CRM_HOJE, CRM_CONTROLE e CRM_HISTORICO.', points: ['Limite diário configurado: 20', 'Abas de fila, controle e histórico'], tags: ['Apps Script'], next: 'then' },
            { id: 'crm', icon: 'targets', tab: 'CRM', name: 'Fila do CRM', role: 'Atendimento', text: 'A equipe trabalha a fila na planilha e registra status, interesse, último e próximo contato, responsável e resultado.', points: ['Status e resultado de cada contato', 'Próximo contato agendado'], tags: ['CRM'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'Do histórico' }], [{ text: 'à base de clientes.', accent: true }]],
        lead: 'Quatro mecanismos adaptam o pipeline do Dashboard ao CRM.',
        timelineLabel: 'Mecanismos da implementação',
        sequenceLabel: 'Etapas',
        cards: [
          { icon: 'pipeline', title: 'Importação retomável', text: 'O modo histórico salva um checkpoint a cada página; ao retomar, pula as páginas concluídas e os IDs já gravados.', sequence: ['Página', 'Pedidos novos', 'Checkpoint'] },
          { icon: 'product-record', title: 'Contatos padronizados', text: 'Contatos vêm da API com cache local; o telefone perde pontuação e o prefixo 55, e números com menos de 10 dígitos são descartados.', sequence: ['Contato', 'Telefone', 'Pedido'] },
          { icon: 'sheet', title: 'Base em valores', text: 'Uma consulta agrupa os pedidos por cliente; um script copia o resultado para a CLIENTES_BASE como valores.', sequence: ['PEDIDOS_RAW', 'Consulta', 'CLIENTES_BASE'] },
          { icon: 'processing', title: 'Cache reconciliado', text: 'Se o cache local se perde, os IDs gravados na PEDIDOS_RAW o reconstroem, sem reimportar tudo da API.', sequence: ['PEDIDOS_RAW', 'IDs', 'Cache'] },
        ],
      },
      results: {
        headline: [[{ text: 'Uma base de clientes' }], [{ text: 'e uma fila diária.', accent: true }]],
        lead: 'O CRM transforma os pedidos do ERP em uma base de clientes e em uma fila de atendimento com limite diário configurado.',
        checks: [
          { title: 'Importação histórica', detail: 'Por páginas, com checkpoint e retomada após interrupções.' },
          { title: 'Base de clientes', detail: 'Pedidos agrupados por cliente em uma base de valores, pronta para filtros.' },
          { title: 'Telefones padronizados', detail: 'Números limpos no pipeline e incompletos destacados na planilha.' },
          { title: 'Fila diária', detail: 'O Apps Script monta a fila do dia, com limite configurado de 20 clientes.' },
        ],
        figures: [
          { value: '20', label: 'limite configurado da fila diária' },
          { value: '2', label: 'modos de importação: incremental e histórico' },
        ],
        terminal: { command: '# fluxo diário do CRM', status: ['pedidos sincronizados', 'base de clientes reconstruída', 'fila diária gerada', 'dia finalizado'] },
      },
      contact: {
        headline: [[{ text: 'Quer organizar' }], [{ text: 'seus clientes?', accent: true }]],
        lead: 'Automação de CRM, integrações com ERP e planilhas que organizam o atendimento. Vamos conversar sobre o seu processo.',
      },
    },
    en: {
      title: 'Customer CRM on Bling ERP — Emmanuel Lemos',
      description: 'Case study of a CRM that extends the Dashboard Bling pipeline: ERP orders become a customer base in Google Sheets and a daily contact queue in Google Apps Script.',
      hero: {
        headline: [[{ text: 'Customer CRM' }], [{ text: 'on Bling ERP', accent: true }]],
        description: 'An extension of the Dashboard Bling pipeline that imports the ERP’s order history, standardizes contact data, and feeds a customer base in Google Sheets. In Apps Script, a daily queue configured for up to 20 customers organizes follow-ups.',
        cta: { label: 'View project', href: '#resumo' },
        image: { src: crmLaptop, alt: 'Laptop showing the daily CRM queue spreadsheet.' },
        stack: { label: 'Project technologies', items: technologies },
        log: {
          title: 'crm.log',
          lines: [
            { text: '# CRM flow', tone: 'cmd' },
            { text: 'orders → PEDIDOS_RAW', tone: 'info' },
            { text: 'rebuild CLIENTES_BASE', tone: 'info' },
            { text: 'gerarFilaCRM()', tone: 'info' },
            { text: 'finalizarAtendimentoCRM()', tone: 'dim' },
          ],
        },
      },
      summary: {
        headline: [[{ text: 'From orders' }], [{ text: 'to a customer base.', accent: true }]],
        lead: 'The CRM starts from the Dashboard Bling codebase (Bling OAuth2 authentication, order sync, and writing to Google Sheets) and extends it toward a different goal: gathering the customers behind the orders and organizing whom the team should contact each day.',
        role: {
          label: 'My role',
          body: [{ text: 'Solo developer. I extended the pipeline with the resumable historical import, contact lookup and cleanup, cache reconciliation, and the customer base rebuild, and wrote the Apps Script functions that build the daily queue.' }],
        },
        panel: {
          eyebrow: 'Project information',
          name: 'Customer CRM · Bling',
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
        headline: [[{ text: 'Customers scattered' }], [{ text: 'across orders.', accent: true }]],
        intro: 'Dashboard Bling already carried orders into Google Sheets, but each row was a sale, not a customer. Organizing follow-ups meant starting from those orders.',
        points: [
          { icon: 'platforms', title: 'History left out', text: 'The recurring sync covers a recent window of days; older orders never reached the base.' },
          { icon: 'sheet', title: 'Inconsistent contacts', text: 'Phone numbers with country codes, punctuation, or missing digits made it hard to match a customer and reach them.' },
          { icon: 'targets', title: 'No contact order', text: 'Without a defined queue, the team could not tell whom to contact first or record the follow-up.' },
        ],
      },
      solution: {
        headline: [[{ text: 'A CRM on top of' }], [{ text: 'the existing pipeline.', accent: true }]],
        lead: 'Rather than a new system, the CRM reuses the Dashboard’s Python pipeline and adds two layers: the customer base in Google Sheets and the contact queue in Google Apps Script.',
        detail: 'Python handles everything that depends on the Bling API: importing the history, fetching contacts, and standardizing orders. Per-customer consolidation lives in spreadsheet queries, and the contact rules live in Apps Script, next to the people who use the queue.',
        steps: [
          { icon: 'extract', title: 'Import', text: 'Bring in the ERP’s approved orders, older ones included.' },
          { icon: 'processing', title: 'Standardize', text: 'Clean the phone numbers and complete each order’s contact data.' },
          { icon: 'sheet', title: 'Consolidate', text: 'Group orders by customer into a values-only base.' },
          { icon: 'targets', title: 'Prioritize', text: 'Build the day’s queue and record each contact.' },
        ],
      },
      architecture: {
        headline: [[{ text: 'Python, spreadsheet,' }], [{ text: 'and Apps Script.', accent: true }]],
        lead: 'The Python pipeline, inherited from Dashboard Bling and extended, writes orders to Google Sheets; spreadsheet queries consolidate the customers and Apps Script builds the daily queue.',
        summary: 'The Python pipeline authenticates with Bling over OAuth2, fetches orders and contacts, standardizes the data, and writes the raw order base to Google Sheets, with local JSON caches. A spreadsheet query groups the orders by customer and a script copies the result into a values-only base, which Apps Script uses to build the daily queue.',
        pipeline: {
          label: 'CRM workflow stages',
          file: 'pipeline.py',
          defaultId: 'sync',
          items: [
            { id: 'bling', icon: { context: 'erp', technology: 'bling' }, tab: 'Bling', name: 'Bling ERP', role: 'Sales source', text: 'The Bling API, reached over OAuth2, provides the orders, each sale’s details, and the customers’ contact data.', points: ['OAuth2 authentication', 'Orders, details, and contacts'], tags: ['Bling API'], next: 'then' },
            { id: 'sync', icon: { context: 'pipeline', technology: 'python', companion: 'json' }, tab: 'Python', name: 'Python pipeline', role: 'Import and cleanup', text: 'The Dashboard code, extended: incremental and historical modes, contact lookup, and phone cleanup. JSON caches keep the IDs already written, the contacts, and the import’s progress.', points: ['Incremental and historical modes', 'Checkpoint per page'], tags: ['Python', 'JSON'], next: 'then' },
            { id: 'sheets', icon: { context: 'sheet', technology: 'sheets' }, tab: 'Sheets', name: 'Google Sheets', role: 'Orders and customers', text: 'Orders land in the PEDIDOS_RAW sheet; a query groups them by customer and a script rebuilds CLIENTES_BASE as values, ready for filtering and sorting.', points: ['PEDIDOS_RAW: one order per row', 'CLIENTES_BASE: one customer per row'], tags: ['Google Sheets'], next: 'then' },
            { id: 'apps-script', icon: { context: 'automation', technology: 'apps-script' }, tab: 'Script', name: 'Google Apps Script', role: 'Queue and end of day', text: 'gerarFilaCRM reads CLIENTES_BASE and builds the day’s queue in CRM_HOJE; finalizarAtendimentoCRM closes the day over CRM_HOJE, CRM_CONTROLE, and CRM_HISTORICO.', points: ['Configured daily limit: 20', 'Queue, control, and history sheets'], tags: ['Apps Script'], next: 'then' },
            { id: 'crm', icon: 'targets', tab: 'CRM', name: 'CRM queue', role: 'Follow-up', text: 'The team works through the queue in the spreadsheet and records status, interest, last and next contact, owner, and outcome.', points: ['Status and outcome of each contact', 'Next contact scheduled'], tags: ['CRM'] },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'From history' }], [{ text: 'to a customer base.', accent: true }]],
        lead: 'Four mechanisms adapt the Dashboard pipeline to the CRM.',
        timelineLabel: 'Implementation mechanisms',
        sequenceLabel: 'Steps',
        cards: [
          { icon: 'pipeline', title: 'Resumable import', text: 'Historical mode saves a checkpoint after each page; on resume it skips finished pages and IDs already written.', sequence: ['Page', 'New orders', 'Checkpoint'] },
          { icon: 'product-record', title: 'Clean contacts', text: 'Contacts come from the API with a local cache; phones lose punctuation and the 55 prefix, and numbers under 10 digits are dropped.', sequence: ['Contact', 'Phone', 'Order'] },
          { icon: 'sheet', title: 'Values-only base', text: 'A query groups orders by customer; a script copies the result into CLIENTES_BASE as values.', sequence: ['PEDIDOS_RAW', 'Query', 'CLIENTES_BASE'] },
          { icon: 'processing', title: 'Reconciled cache', text: 'If the local cache is lost, the IDs in PEDIDOS_RAW rebuild it without re-importing everything from the API.', sequence: ['PEDIDOS_RAW', 'IDs', 'Cache'] },
        ],
      },
      results: {
        headline: [[{ text: 'One customer base,' }], [{ text: 'one daily queue.', accent: true }]],
        lead: 'The CRM turns ERP orders into a customer base and a contact queue with a configured daily limit.',
        checks: [
          { title: 'Historical import', detail: 'Page by page, with checkpoints and resume after interruptions.' },
          { title: 'Customer base', detail: 'Orders grouped per customer in a values-only base, ready for filters.' },
          { title: 'Standardized phones', detail: 'Numbers cleaned in the pipeline and incomplete ones highlighted in the sheet.' },
          { title: 'Daily queue', detail: 'Apps Script builds the day’s queue, with a configured limit of 20 customers.' },
        ],
        figures: [
          { value: '20', label: 'configured daily queue limit' },
          { value: '2', label: 'import modes: incremental and historical' },
        ],
        terminal: { command: '# daily CRM flow', status: ['orders synced', 'customer base rebuilt', 'daily queue built', 'day closed'] },
      },
      contact: {
        headline: [[{ text: 'Ready to organize' }], [{ text: 'your customers?', accent: true }]],
        lead: 'CRM automation, ERP integrations, and spreadsheets that organize follow-ups. Let’s talk about your process.',
      },
    },
  },
};

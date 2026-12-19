/**
 * Dashboard Bling: the first case study. Source of truth for the facts:
 * https://github.com/emmanuel-lemos/api_bling_bot_social_media (deprecated, but authoritative).
 */
import blackCat from '../../assets/dashboard-bling/black-cat-4k.jpg';
import dashboardBlingScreen from '../../assets/dashboard-bling/dashboard-screen.webp';
import shotPendingMessages from '../../assets/dashboard-bling/screenshot-pending-messages.webp';
import shotSalesDashboard from '../../assets/dashboard-bling/screenshot-sales-dashboard.webp';
import shotSalesRanking from '../../assets/dashboard-bling/screenshot-sales-ranking.webp';
import type { CaseStudy } from '../types';

const repository = 'https://github.com/emmanuel-lemos/api_bling_bot_social_media';
const readme = `${repository}/blob/main/readme.md`;
/** The project's development period (confirmed by the owner), shared by both languages. */
const period = '2026';

export const dashboardBling: CaseStudy = {
  slug: 'dashboard-bling',
  resource: { type: 'github', url: repository },
  sections: ['visao-geral', 'resumo', 'problema', 'solucao', 'capturas', 'arquitetura', 'implementacao', 'resultados', 'contato'],
  screenshots: [
    {
      id: 'sales-dashboard',
      image: shotSalesDashboard,
      title: { pt: 'Dashboard de Vendas', en: 'Sales Dashboard' },
      context: { pt: 'Painel completo', en: 'Full dashboard' },
      description: {
        pt: 'O painel inteiro em uma tela: total do dia contra a meta, desempenho de cada canal, ranking de vendedores e mensagens não lidas.',
        en: 'The whole dashboard on one screen: the day’s total against its target, each channel’s performance, the seller ranking, and unread messages.',
      },
      alt: {
        pt: 'Dashboard de vendas exibido em uma tela, com total do dia, vendas e metas por canal, ranking de vendedores e mensagens não lidas.',
        en: 'Sales dashboard on a display, showing the daily total, sales and targets per channel, a sales ranking, and unread messages.',
      },
    },
    {
      id: 'sales-ranking',
      image: shotSalesRanking,
      title: { pt: 'Ranking de Vendedores', en: 'Sales Ranking' },
      context: { pt: 'Detalhe do painel · ranking', en: 'Dashboard detail · ranking' },
      description: {
        pt: 'O ranking diário de vendedores, com medalhas e cores para os três primeiros colocados.',
        en: 'The daily seller ranking, with medals and colors for the top three.',
      },
      alt: {
        pt: 'Tabela "Ranking Diário" com vendedores e vendas do dia; os três primeiros aparecem com medalhas e linhas em dourado, prata e bronze.',
        en: '"Ranking Diário" table listing sellers and today\'s sales; the top three have medals and gold, silver, and bronze rows.',
      },
    },
    {
      id: 'pending-messages',
      image: shotPendingMessages,
      title: { pt: 'Mensagens Pendentes', en: 'Pending Messages' },
      context: { pt: 'Detalhe do painel · canais', en: 'Dashboard detail · channels' },
      description: {
        pt: 'Os contadores de mensagens não lidas do WhatsApp, Instagram e TikTok Shop, gravados a cada ciclo do pipeline.',
        en: 'Unread-message counters for WhatsApp, Instagram, and TikTok Shop, recorded on every pipeline cycle.',
      },
      alt: {
        pt: 'Painel "Mensagens não lidas" com contadores para WhatsApp, Instagram e TikTok.',
        en: '"Mensagens não lidas" panel with counters for WhatsApp, Instagram, and TikTok.',
      },
    },
  ],
  content: {
    pt: {
      title: 'Analytics de Vendas com a API do Bling — Emmanuel Lemos',
      description:
        'Pipeline em Python que reúne as vendas do ERP Bling e as mensagens de atendimento no Google Sheets, base de um dashboard no Looker Studio, com a planilha sincronizada a cada 5 minutos.',
      hero: {
        headline: [[{ text: 'Analytics' }], [{ text: 'de Vendas' }], [{ text: 'com a ' }, { text: 'API do Bling', accent: true }]],
        description:
          'Um pipeline em Python que reúne as vendas do ERP Bling e as mensagens pendentes de atendimento no Google Sheets, para a equipe acompanhar vendas, metas e clientes esperando resposta em um só painel do Looker Studio.',
        cta: { label: 'Ver projeto', href: '#resumo' },
        // The log lines describe what the real pipeline does on each run (sales sync, then the channel
        // inboxes, then a row in the sheet's run log, then a 5-minute pause); they claim nothing else.
        log: {
          title: 'pipeline.log',
          lines: [
            { text: '$ python pipeline.py', tone: 'cmd' },
            { text: 'vendas do Bling ....... ok', tone: 'ok' },
            { text: 'mensagens dos canais .. ok', tone: 'ok' },
            { text: 'log na planilha ....... ok', tone: 'ok' },
            { text: 'próxima execução em 5 min', tone: 'dim' },
          ],
        },
        stack: {
          label: 'Tecnologias e canais do projeto',
          items: [
            { logo: 'bling', name: 'ERP Bling' },
            { logo: 'python', name: 'Python' },
            { logo: 'playwright', name: 'Playwright' },
            { logo: 'chromium', name: 'Chromium' },
            { logo: 'whatsapp', name: 'WhatsApp' },
            { logo: 'instagram', name: 'Instagram' },
            { logo: 'tiktok', name: 'TikTok Shop' },
            { logo: 'sheets', name: 'Google Sheets' },
            { logo: 'looker', name: 'Looker Studio' },
            { logo: 'gmail', name: 'Gmail SMTP' },
          ],
        },
        image: {
          src: dashboardBlingScreen,
          alt: 'Dashboard de vendas no Looker Studio com total do dia, metas por canal, ranking de vendedores e mensagens não lidas.',
        },
      },
      summary: {
        headline: [[{ text: 'Três canais de venda,' }], [{ text: 'um só painel.', accent: true }]],
        lead: 'Uma empresa do varejo vende pela loja física, pelo atendimento online e por marketplaces, com os pedidos registrados no ERP Bling, e atende clientes pelo WhatsApp, Instagram e TikTok Shop.',
        role: {
          label: 'Minha atuação',
          body: [
            { text: 'Projetei e desenvolvi toda a solução: um ' },
            { text: 'pipeline em Python', strong: true },
            {
              text: ', executado por um app na bandeja do Windows, que leva os pedidos do Bling e as mensagens pendentes ao Google Sheets e alimenta o dashboard no Looker Studio.',
            },
          ],
        },
        panel: {
          eyebrow: 'Estudo de caso',
          name: 'Dashboard Bling',
          facts: [
            { label: 'Cliente', value: 'Empresa privada do varejo' },
            { label: 'Categoria', value: 'Data Pipeline & Business Intelligence' },
            { label: 'Período', value: period },
            { label: 'Equipe', value: 'Desenvolvimento solo' },
          ],
          links: [
            { kind: 'repository', label: 'Ver repositório', href: repository },
            { kind: 'readme', label: 'Ler README', href: readme },
          ],
        },
      },
      problem: {
        poster: blackCat,
        headline: [[{ text: 'Os números existiam,' }], [{ text: 'mas não estavam juntos.', accent: true }]],
        intro:
          'Para decidir ao longo do dia, a operação precisava ver vendas, metas e atendimento juntos e atualizados.',
        points: [
          {
            icon: 'platforms',
            title: 'Vendas sem visão por canal',
            text: 'Os pedidos ficavam no ERP, mas acompanhar o dia por canal e vendedor dependia de relatórios montados à mão.',
          },
          {
            icon: 'targets',
            title: 'Metas difíceis de acompanhar',
            text: 'Gestores e vendedores não tinham onde ver, durante o expediente, quanto faltava para a meta de cada canal e quem liderava as vendas.',
          },
          {
            icon: 'messages',
            title: 'Atendimento fora da visão de vendas',
            text: 'Clientes esperando resposta no WhatsApp, Instagram e TikTok Shop só apareciam dentro de cada aplicativo, longe dos indicadores de venda.',
          },
        ],
      },
      solution: {
        headline: [[{ text: 'Do ERP ao painel,' }], [{ text: 'sem relatórios manuais.', accent: true }]],
        lead: 'Um pipeline automatizado leva as vendas do Bling e as mensagens pendentes para uma planilha, e dela para o painel que a equipe acompanha ao longo do dia.',
        detail: 'Ninguém exporta nem copia dados: cada ciclo acrescenta só os pedidos novos à planilha que alimenta o painel.',
        steps: [
          {
            icon: 'extract',
            title: 'Coleta',
            text: 'As vendas são lidas da API do ERP Bling, e as mensagens não lidas, das caixas de entrada de cada canal.',
          },
          {
            icon: 'process',
            title: 'Processamento',
            text: 'Cada pedido atendido ganha canal e vendedor e entra na planilha uma única vez.',
          },
          {
            icon: 'metrics',
            title: 'Métricas de negócio',
            text: 'No Google Sheets, fórmulas transformam os pedidos em KPIs, metas por canal e ranking de vendedores.',
          },
          {
            icon: 'display',
            title: 'Visualização',
            text: 'O Looker Studio lê a planilha e mostra vendas, metas e mensagens pendentes em um só painel.',
          },
        ],
      },
      architecture: {
        headline: [
          [{ text: 'Duas fontes, um pipeline,' }],
          [{ text: 'uma planilha.', accent: true }],
        ],
        lead: 'Vendas e mensagens chegam por caminhos independentes, o pipeline Python grava tudo no Google Sheets e o Looker Studio lê a planilha.',
        summary:
          'Fluxo de dados: o ERP Bling e os canais de atendimento são duas entradas independentes do pipeline Python, que grava os dados no Google Sheets; o Looker Studio lê a planilha. Selecione um componente para ver o que ele faz.',
        pipeline: {
          file: 'pipeline.py',
          label: 'Componentes do pipeline',
          defaultId: 'python',
          items: [
            {
              id: 'bling',
              icon: 'erp',
              tab: 'Bling',
              name: 'ERP Bling',
              role: 'Fonte dos dados de venda',
              text: 'Onde ficam os pedidos de todos os canais de venda. O pipeline lê apenas os pedidos de venda, pela API REST v3.',
              points: [
                'Acesso autorizado por OAuth2',
                'Uma janela recente de pedidos, página a página',
                'Canal identificado pela loja de cada pedido',
                'Detalhe do pedido só quando o vendedor não é conhecido',
              ],
              tags: ['OAuth2', 'Requests'],
              next: 'and',
            },
            {
              id: 'canais',
              icon: 'messages',
              tab: 'Canais',
              name: 'Canais de atendimento',
              role: 'Fonte das mensagens pendentes',
              text: 'As caixas de entrada do WhatsApp Web, do Instagram Direct e do TikTok Shop: a segunda entrada do pipeline, independente do Bling.',
              points: [
                'Lidas por automação de navegador (Playwright e Chromium)',
                'Conversas não lidas contadas por canal',
                'Uma linha com data e hora por canal a cada ciclo',
              ],
              tags: ['Playwright'],
              next: 'then',
            },
            {
              id: 'python',
              icon: 'pipeline',
              tab: 'Python',
              name: 'Pipeline Python',
              role: 'Extração e processamento',
              text: 'Um app na bandeja do Windows roda o pipeline em ciclos, com 5 minutos de pausa entre eles: primeiro as vendas, depois as mensagens e, por fim, o registro da execução.',
              points: [
                'Mantém os pedidos atendidos e grava só IDs novos',
                'Reaproveita vendedores já gravados para poupar chamadas à API',
                'Registra cada ciclo e avisa por e-mail em falhas, pausas e encerramentos',
              ],
              tags: ['Python', 'pystray', 'SMTP'],
              next: 'then',
            },
            {
              id: 'sheets',
              icon: 'sheet',
              tab: 'Sheets',
              name: 'Google Sheets',
              role: 'Organização dos dados',
              text: 'Recebe as linhas do pipeline por uma conta de serviço e é a base de dados do painel.',
              points: [
                'Uma aba de pedidos, uma de mensagens por canal e o log de execução',
                'Horário da última atualização a cada ciclo',
                'Fórmulas para KPIs, metas e ranking',
              ],
              tags: ['gspread'],
              next: 'then',
            },
            {
              id: 'looker',
              icon: 'dashboard',
              tab: 'Looker',
              name: 'Looker Studio',
              role: 'Dashboard e análise',
              text: 'Lê a planilha e apresenta o painel que a equipe acompanha ao longo do dia.',
              points: ['Vendas do dia e metas por canal', 'Ranking de vendedores', 'Mensagens não lidas por canal'],
              tags: ['Looker Studio'],
            },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'O que mantém o pipeline' }], [{ text: 'rodando sozinho.', accent: true }]],
        lead: 'Os quatro cuidados que deixam o processo rodar sem supervisão: acesso, dados, mensagens e falhas.',
        timelineLabel: 'Decisões de implementação',
        sequenceLabel: 'Etapas',
        cards: [
          {
            icon: 'integration',
            title: 'Token e limites',
            text: 'Autorizado uma vez por OAuth2, o token é renovado 60 s antes de expirar; consultas barradas pelo limite (429) são repetidas.',
            sequence: ['Autorização única', 'Renovação antecipada', 'Nova tentativa no 429'],
          },
          {
            icon: 'processing',
            title: 'Só o que é novo',
            text: 'Cada ciclo relê uma janela recente e compara os IDs com a planilha: só os pedidos atendidos que faltam entram.',
            sequence: ['Janela recente', 'Comparação por ID', 'Envio em lote'],
          },
          {
            icon: 'automation',
            title: 'Caixas de entrada',
            text: 'Uma sessão salva do Chromium mantém o login entre os ciclos, e o Playwright conta as não lidas de cada canal.',
            sequence: ['Sessão salva', 'Filtro de não lidas', 'Contagem por canal'],
          },
          {
            icon: 'dashboard',
            title: 'Monitoramento',
            text: 'Vendas e mensagens rodam em processos separados: se um falha, o outro segue, o log registra a etapa e um e-mail avisa.',
            sequence: ['Bandeja do Windows', 'Etapas isoladas', 'Log e e-mail'],
          },
        ],
      },
      results: {
        // Status lights name only the steps the pipeline really runs each cycle (verified against the repository).
        terminal: {
          command: './resultados --resumo',
          status: ['vendas sincronizadas', 'mensagens contadas', 'planilha atualizada', 'execução registrada'],
        },
        headline: [[{ text: 'Mais visibilidade para' }], [{ text: 'acompanhar a operação.', accent: true }]],
        lead: 'Vendas, metas e clientes esperando resposta agora aparecem juntos, em um painel alimentado sem trabalho manual enquanto a automação está ligada.',
        checks: [
          { title: 'visão consolidada', detail: 'os três canais de venda lado a lado' },
          { title: 'metas e ranking à vista', detail: 'quanto falta em cada canal e quem lidera o dia' },
          { title: 'atendimento no mesmo painel', detail: 'clientes esperando resposta, contados por canal' },
          { title: 'planilha sempre em dia', detail: 'sincronizada sozinha a cada 5 min' },
        ],
        figures: [
          { value: '1', label: 'painel único' },
          { value: '3', label: 'canais de venda' },
          { value: '3', label: 'caixas de mensagens' },
        ],
      },
      contact: {
        headline: [[{ text: 'Precisa dos seus números' }], [{ text: 'em um só lugar?', accent: true }]],
        lead: 'APIs, automações e dashboards que juntam tudo sem relatórios manuais. Vamos conversar sobre o seu caso.',
        primaryLabel: 'Enviar mensagem',
        secondaryLabel: 'Ver portfólio',
      },
    },
    en: {
      title: 'Sales Analytics with the Bling API — Emmanuel Lemos',
      description:
        'A Python pipeline that brings Bling ERP sales and customer messages into Google Sheets, the base of a Looker Studio dashboard, with the sheet synced every 5 minutes.',
      hero: {
        headline: [[{ text: 'Sales' }], [{ text: 'Analytics' }], [{ text: 'with the ' }, { text: 'Bling API', accent: true }]],
        description:
          'A Python pipeline that brings Bling ERP sales and pending customer messages into Google Sheets, so the team can follow sales, targets, and customers waiting for a reply on one Looker Studio dashboard.',
        cta: { label: 'View project', href: '#resumo' },
        log: {
          title: 'pipeline.log',
          lines: [
            { text: '$ python pipeline.py', tone: 'cmd' },
            { text: 'Bling sales ........... ok', tone: 'ok' },
            { text: 'channel inboxes ....... ok', tone: 'ok' },
            { text: 'sheet run log ......... ok', tone: 'ok' },
            { text: 'next run in 5 min', tone: 'dim' },
          ],
        },
        stack: {
          label: 'Project technologies and channels',
          items: [
            { logo: 'bling', name: 'Bling ERP' },
            { logo: 'python', name: 'Python' },
            { logo: 'playwright', name: 'Playwright' },
            { logo: 'chromium', name: 'Chromium' },
            { logo: 'whatsapp', name: 'WhatsApp' },
            { logo: 'instagram', name: 'Instagram' },
            { logo: 'tiktok', name: 'TikTok Shop' },
            { logo: 'sheets', name: 'Google Sheets' },
            { logo: 'looker', name: 'Looker Studio' },
            { logo: 'gmail', name: 'Gmail SMTP' },
          ],
        },
        image: {
          src: dashboardBlingScreen,
          alt: 'Looker Studio sales dashboard showing the daily total, goals per channel, a sales ranking, and unread messages.',
        },
      },
      summary: {
        headline: [[{ text: 'Three sales channels,' }], [{ text: 'one dashboard.', accent: true }]],
        lead: 'A retail business sells in its physical store, through online sales, and on marketplaces, with every order recorded in Bling ERP, and talks to customers on WhatsApp, Instagram, and TikTok Shop.',
        role: {
          label: 'My role',
          body: [
            { text: 'I designed and built the entire solution: a ' },
            { text: 'Python pipeline', strong: true },
            {
              text: ', run by a Windows tray app, that brings Bling orders and pending messages into Google Sheets and powers the Looker Studio dashboard.',
            },
          ],
        },
        panel: {
          eyebrow: 'Case study',
          name: 'Dashboard Bling',
          facts: [
            { label: 'Client', value: 'Private retail business' },
            { label: 'Category', value: 'Data Pipeline & Business Intelligence' },
            { label: 'Period', value: period },
            { label: 'Team', value: 'Solo development' },
          ],
          links: [
            { kind: 'repository', label: 'View repository', href: repository },
            { kind: 'readme', label: 'Read README', href: readme },
          ],
        },
      },
      problem: {
        poster: blackCat,
        headline: [[{ text: 'The numbers existed,' }], [{ text: 'just not in one place.', accent: true }]],
        intro:
          'To make decisions during the day, the team needed sales, targets, and customer messages together and up to date.',
        points: [
          {
            icon: 'platforms',
            title: 'No view of sales by channel',
            text: 'Orders lived in the ERP, but following the day by channel and seller depended on hand-built reports.',
          },
          {
            icon: 'targets',
            title: 'Targets hard to track',
            text: 'Managers and sellers had nowhere to see, during the day, how far each channel was from its target or who was leading sales.',
          },
          {
            icon: 'messages',
            title: 'Customer messages outside the sales view',
            text: 'Customers waiting for a reply on WhatsApp, Instagram, and TikTok Shop only showed up inside each app, away from the sales indicators.',
          },
        ],
      },
      solution: {
        headline: [[{ text: 'From ERP to dashboard,' }], [{ text: 'no manual reports.', accent: true }]],
        lead: 'An automated pipeline moves Bling sales and pending messages into one spreadsheet, and from there into the dashboard the team follows during the day.',
        detail: 'No one exports or copies data: each cycle appends only new orders to the sheet behind the dashboard.',
        steps: [
          {
            icon: 'extract',
            title: 'Collection',
            text: 'Sales are read from the Bling ERP API, and unread messages from each channel’s inbox.',
          },
          {
            icon: 'process',
            title: 'Processing',
            text: 'Each completed order is tagged with its channel and seller and enters the sheet exactly once.',
          },
          {
            icon: 'metrics',
            title: 'Business metrics',
            text: 'In Google Sheets, formulas turn orders into KPIs, targets per channel, and the seller ranking.',
          },
          {
            icon: 'display',
            title: 'Visualization',
            text: 'Looker Studio reads the sheet and shows sales, targets, and pending messages on one dashboard.',
          },
        ],
      },
      architecture: {
        headline: [
          [{ text: 'Two sources, one pipeline,' }],
          [{ text: 'one spreadsheet.', accent: true }],
        ],
        lead: 'Sales and messages arrive by independent paths, the Python pipeline writes everything to Google Sheets, and Looker Studio reads the sheet.',
        summary:
          'Data flow: Bling ERP and the support channels are two independent inputs to the Python pipeline, which writes the data to Google Sheets; Looker Studio reads the sheet. Select a component to see what it does.',
        pipeline: {
          file: 'pipeline.py',
          label: 'Pipeline components',
          defaultId: 'python',
          items: [
            {
              id: 'bling',
              icon: 'erp',
              tab: 'Bling',
              name: 'Bling ERP',
              role: 'Sales data source',
              text: 'Where the orders from every sales channel are recorded. The pipeline reads sales orders only, through the v3 REST API.',
              points: [
                'Access authorized with OAuth2',
                'A recent window of orders, page by page',
                'Channel identified by each order’s store',
                'Order details fetched only when the seller is unknown',
              ],
              tags: ['OAuth2', 'Requests'],
              next: 'and',
            },
            {
              id: 'canais',
              icon: 'messages',
              tab: 'Inbox',
              name: 'Support channels',
              role: 'Pending-messages source',
              text: 'The WhatsApp Web, Instagram Direct, and TikTok Shop inboxes: the pipeline’s second input, independent of Bling.',
              points: [
                'Read through browser automation (Playwright and Chromium)',
                'Unread conversations counted per channel',
                'One timestamped row per channel every cycle',
              ],
              tags: ['Playwright'],
              next: 'then',
            },
            {
              id: 'python',
              icon: 'pipeline',
              tab: 'Python',
              name: 'Python pipeline',
              role: 'Extraction and processing',
              text: 'A Windows system tray app runs the pipeline in cycles, with a 5-minute pause between them: sales first, then messages, and finally the run record.',
              points: [
                'Keeps completed orders and writes new IDs only',
                'Reuses sellers already saved to spare API calls',
                'Logs every cycle and emails on failures, pauses, and shutdowns',
              ],
              tags: ['Python', 'pystray', 'SMTP'],
              next: 'then',
            },
            {
              id: 'sheets',
              icon: 'sheet',
              tab: 'Sheets',
              name: 'Google Sheets',
              role: 'Data organization',
              text: 'Receives the pipeline’s rows through a service account and is the dashboard’s data source.',
              points: [
                'One tab for orders, one for each channel’s messages, and the run log',
                'Last-update time recorded every cycle',
                'Formulas for KPIs, targets, and rankings',
              ],
              tags: ['gspread'],
              next: 'then',
            },
            {
              id: 'looker',
              icon: 'dashboard',
              tab: 'Looker',
              name: 'Looker Studio',
              role: 'Dashboard and analytics',
              text: 'Reads the spreadsheet and presents the dashboard the team follows throughout the day.',
              points: ['Today’s sales and targets per channel', 'Seller ranking', 'Unread messages per channel'],
              tags: ['Looker Studio'],
            },
          ],
        },
      },
      implementation: {
        headline: [[{ text: 'What keeps the pipeline' }], [{ text: 'running on its own.', accent: true }]],
        lead: 'The four safeguards that let the process run unattended: access, data, messages, and failures.',
        timelineLabel: 'Implementation decisions',
        sequenceLabel: 'Steps',
        cards: [
          {
            icon: 'integration',
            title: 'Tokens and limits',
            text: 'Authorized once with OAuth2, the token is refreshed 60 s before it expires; lookups rejected by the rate limit (429) are retried.',
            sequence: ['One-time consent', 'Early refresh', 'Retry on 429'],
          },
          {
            icon: 'processing',
            title: 'Only what’s new',
            text: 'Every cycle re-reads a recent window and checks IDs against the sheet: only missing completed orders go in.',
            sequence: ['Recent window', 'ID matching', 'Batch append'],
          },
          {
            icon: 'automation',
            title: 'Browser inboxes',
            text: 'A saved Chromium session stays signed in between cycles, and Playwright counts each channel’s unread chats.',
            sequence: ['Saved session', 'Unread filter', 'Count per channel'],
          },
          {
            icon: 'dashboard',
            title: 'Monitoring',
            text: 'Sales and messages run as separate processes: if one fails, the other still runs, the log records the step, and an email goes out.',
            sequence: ['Windows tray', 'Isolated steps', 'Log and email'],
          },
        ],
      },
      results: {
        terminal: {
          command: './results --summary',
          status: ['sales synced', 'messages counted', 'sheet updated', 'run logged'],
        },
        headline: [[{ text: 'More visibility' }], [{ text: 'into daily operations.', accent: true }]],
        lead: 'Sales, targets, and customers waiting for a reply now appear together, on a dashboard fed with no manual work while the automation is on.',
        checks: [
          { title: 'consolidated view', detail: 'all three sales channels side by side' },
          { title: 'targets and ranking in sight', detail: 'each channel’s gap to target and the day’s leader' },
          { title: 'support on the same dashboard', detail: 'customers waiting for a reply, counted per channel' },
          { title: 'sheet kept current', detail: 'synced on its own every 5 min' },
        ],
        figures: [
          { value: '1', label: 'single dashboard' },
          { value: '3', label: 'sales channels' },
          { value: '3', label: 'message inboxes' },
        ],
      },
      contact: {
        headline: [[{ text: 'Need all your numbers' }], [{ text: 'in one place?', accent: true }]],
        lead: 'APIs, automations, and dashboards that bring it all together without manual reports. Let’s talk about your case.',
        primaryLabel: 'Send message',
        secondaryLabel: 'View portfolio',
      },
    },
  },
};

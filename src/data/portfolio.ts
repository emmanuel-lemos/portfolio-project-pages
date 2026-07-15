export const NAV_LINKS = [
  { label: 'Visão Geral', id: 'visao-geral' },
  { label: 'Problema', id: 'problema' },
  { label: 'Solução', id: 'solucao' },
  { label: 'Arquitetura', id: 'arquitetura' },
  { label: 'Resultados', id: 'resultados' },
  { label: 'Contato', id: 'contato' },
]

export const METRICS = [
  { value: '+38%', label: 'Taxa de conversão' },
  { value: '3.2×', label: 'Velocidade operacional' },
  { value: '99.9%', label: 'Uptime da plataforma' },
  { value: '6 sem.', label: 'Tempo de entrega' },
]

export const STACK = [
  { name: 'Python', role: 'Backend & ETL', color: '#3b82f6' },
  { name: 'TypeScript', role: 'Frontend', color: '#a855f7' },
  { name: 'React', role: 'Interface', color: '#38bdf8' },
  { name: 'PostgreSQL', role: 'Banco de dados', color: '#4ade80' },
  { name: 'Docker', role: 'Containerização', color: '#f59e0b' },
  { name: 'FastAPI', role: 'API REST', color: '#ec4899' },
]

export const IMPLEMENTACAO_CARDS = [
  {
    num: '01',
    title: 'Ingestão de dados',
    desc: 'Pipeline automatizado que coleta dados de múltiplas fontes em tempo real, normaliza e armazena com histórico completo.',
    code: `async def ingest(source: str):\n  data = await fetch(source)\n  return normalize(data)`,
  },
  {
    num: '02',
    title: 'Processamento & regras',
    desc: 'Motor de regras de negócio configurável que aplica validações e enriquece os dados antes da persistência.',
    code: `rules.apply(record)\n  .validate()\n  .enrich()\n  .persist()`,
  },
  {
    num: '03',
    title: 'API & contratos',
    desc: 'Endpoints tipados com OpenAPI, autenticação JWT e rate limiting por tenant — zero configuração manual.',
    code: `@router.get("/metrics")\nasync def metrics(user: User):\n  return await db.query(user)`,
  },
  {
    num: '04',
    title: 'Dashboard em tempo real',
    desc: 'Interface React com websockets que atualiza KPIs, gráficos e alertas sem necessidade de refresh.',
    code: `useEffect(() => {\n  ws.on("update", setData)\n  return () => ws.close()\n}, [])`,
  },
]

export const RESULTADOS = [
  {
    value: '+38%',
    label: 'Taxa de conversão',
    desc: 'Identificação precisa de gargalos no funil aumentou conversões significativamente.',
  },
  {
    value: '3.2×',
    label: 'Velocidade operacional',
    desc: 'Automação de processos manuais reduziu o tempo de execução em mais de 3x.',
  },
  {
    value: '99.9%',
    label: 'Uptime garantido',
    desc: 'Arquitetura resiliente com failover automático e zero downtime em deploys.',
  },
  {
    value: '6 sem.',
    label: 'Entrega completa',
    desc: 'Da concepção ao ambiente de produção em seis semanas, dentro do prazo acordado.',
  },
]

export const APRENDIZADOS = [
  {
    icon: '⬡',
    title: 'FastAPI em escala',
    desc: 'Descoberta das capacidades de async/await nativos do FastAPI para lidar com alta concorrência sem overhead de threads.',
  },
  {
    icon: '⬡',
    title: 'Design system incremental',
    desc: 'Construir um design system desde o início — mesmo pequeno — eliminou inconsistências visuais e acelerou o desenvolvimento de novas telas.',
  },
  {
    icon: '⬡',
    title: 'Observabilidade como feature',
    desc: 'Tratar logs estruturados e métricas como requisito de produto (não infraestrutura) mudou a qualidade das decisões em produção.',
  },
  {
    icon: '⬡',
    title: 'Iteração com stakeholders',
    desc: 'Revisões semanais com o cliente técnico reduziram retrabalho e alinharam expectativas antes de cada ciclo de desenvolvimento.',
  },
]
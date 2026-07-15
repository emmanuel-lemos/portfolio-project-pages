import { ProjectData } from '@/types/project'

const analytics: ProjectData = {
  slug: 'analytics',

  hero: {
    tag: 'Dashboard • BI',
    title: 'Central de',
    highlight: 'Business Intelligence.',
    description:
      'Sistema para análise de dados em tempo real com dashboards interativos e indicadores estratégicos.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400',
  },

  navLinks: [
    { label: 'Visão Geral', id: 'visao-geral' },
    { label: 'Problema', id: 'problema' },
    { label: 'Solução', id: 'solucao' },
    { label: 'Arquitetura', id: 'arquitetura' },
    { label: 'Resultados', id: 'resultados' },
    { label: 'Contato', id: 'contato' },
  ],

  metrics: [
    { value: '18M', label: 'Registros' },
    { value: '12', label: 'Dashboards' },
    { value: '1.4s', label: 'Consultas' },
    { value: '15', label: 'Fontes' },
  ],

  stack: [
    { name: 'Python', role: 'ETL', color: '#3776AB' },
    { name: 'Airflow', role: 'Orquestração', color: '#0ea5e9' },
    { name: 'ClickHouse', role: 'Analytics', color: '#facc15' },
    { name: 'React', role: 'Frontend', color: '#38bdf8' },
    { name: 'D3.js', role: 'Gráficos', color: '#ec4899' },
    { name: 'Docker', role: 'Deploy', color: '#f59e0b' },
  ],

  implementacao: [
    {
      num: '01',
      title: 'ETL',
      desc: 'Processamento diário.',
      code: 'airflow dags trigger',
    },
    {
      num: '02',
      title: 'Warehouse',
      desc: 'Centralização dos dados.',
      code: 'clickhouse insert',
    },
    {
      num: '03',
      title: 'API',
      desc: 'Serviço de consultas.',
      code: 'GET /analytics',
    },
    {
      num: '04',
      title: 'Dashboard',
      desc: 'Visualização em tempo real.',
      code: 'renderCharts()',
    },
  ],

  resultados: [
    {
      value: '90%',
      label: 'Tempo economizado',
      desc: 'Automação dos relatórios.',
    },
    {
      value: '15',
      label: 'Integrações',
      desc: 'Fontes unificadas.',
    },
    {
      value: '1.4s',
      label: 'Consulta',
      desc: 'Alta performance.',
    },
    {
      value: '100%',
      label: 'Automação',
      desc: 'Fim dos relatórios manuais.',
    },
  ],

  aprendizados: [
    {
      icon: '📊',
      title: 'Data Warehouse',
      desc: 'Modelagem eficiente.',
    },
    {
      icon: '🚀',
      title: 'Performance',
      desc: 'ClickHouse impressiona.',
    },
    {
      icon: '📈',
      title: 'Visualização',
      desc: 'Gráficos contam histórias.',
    },
    {
      icon: '⚙️',
      title: 'ETL',
      desc: 'Automação economiza tempo.',
    },
  ],
}

export default analytics
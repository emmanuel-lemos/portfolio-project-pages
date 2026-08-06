import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {
  title: 'Arquitetura voltada para',
  highlight: 'automação e integridade dos dados.',

  stack: [
    {
      name: 'Python',
      role: 'Backend',
      color: '#3776ab',
    },

    {
      name: 'FastAPI',
      role: 'API',
      color: '#009688',
    },

    {
      name: 'Google Sheets',
      role: 'Banco de Dados',
      color: '#34a853',
    },

    {
      name: 'Apps Script',
      role: 'Automação',
      color: '#fbbc04',
    },

    {
      name: 'JSON Cache',
      role: 'Performance',
      color: '#8b5cf6',
    },

    {
      name: 'Bling API',
      role: 'ERP',
      color: '#2563eb',
    },
  ],

  diagram: {
    image: '/projects/crm/architecture.webp',

    caption:
      'A arquitetura conecta o ERP Bling ao Google Sheets por meio de um middleware em FastAPI, onde regras de negócio, priorização de clientes e automações geram o fluxo diário do CRM.',
  },

  code: {
    snippets: [
      {
        tech: 'Python',
        lang: 'py',
        code: `cliente = {
  "nome": nome,
  "telefone": telefone
}`,
      },

      {
        tech: 'FastAPI',
        lang: 'py',
        code: `@app.get("/crm")
def sync():
    return {"ok": True}`,
      },

      {
        tech: 'Google Sheets',
        lang: 'python',
        code: `sheet.append_row([
  nome,
  telefone,
  total
])`,
      },

      {
        tech: 'Apps Script',
        lang: 'javascript',
        code: `function gerarFilaCRM() {
  ordenarClientes();
}`,
      },

      {
        tech: 'JSON Cache',
        lang: 'json',
        code: `{
  "ultima_sync":
  "2026-08-01"
}`,
      },

      {
        tech: 'Bling API',
        lang: 'python',
        code: `response =
  requests.get(url)

dados = response.json()`,
      },
    ],
  },
}

export default arquitetura
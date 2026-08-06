import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {
  title: 'Arquitetura construída para',

  highlight: 'automação e confiabilidade.',

  stack: [
    {
      name: 'FastAPI',
      role: 'Backend',
      color: '#009688',
    },

    {
      name: 'Python',
      role: 'Core',
      color: '#3776ab',
    },

    {
      name: 'OAuth2',
      role: 'Autenticação',
      color: '#f59e0b',
    },

    {
      name: 'Google Sheets',
      role: 'Camada de Dados',
      color: '#34a853',
    },

    {
      name: 'Playwright',
      role: 'Automação',
      color: '#45ba63',
    },

    {
      name: 'Git',
      role: 'Versionamento',
      color: '#f05032',
    },
  ],

  diagram: {

    caption:
      'Arquitetura do pipeline automatizado integrando a API do ERP Bling, Google Sheets, automação de navegador e Looker Studio.',
  },

  code: {
    snippets: [
      {
        tech: 'FastAPI',
        lang: 'py',
        code: `from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {"status": "ok"}`,
      },

      {
        tech: 'Python',
        lang: 'py',
        code: `sales = get_orders()

for order in sales:
    process(order)`,
      },

      {
        tech: 'OAuth2',
        lang: 'py',
        code: `headers = {
    "Authorization":
    f"Bearer {token}"
}`,
      },

      {
        tech: 'Google Sheets',
        lang: 'py',
        code: `worksheet.append_rows(
    rows
)`,
      },

      {
        tech: 'Playwright',
        lang: 'py',
        code: `page.goto(url)

messages = page.locator(
    ".message"
)`,
      },

      {
        tech: 'Git',
        lang: 'bash',
        code: `git add .
git commit -m "feat"
git push`,
      },
    ],
  },
}

export default arquitetura
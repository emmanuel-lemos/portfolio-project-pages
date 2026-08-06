import type { ArchitectureData } from '@/types/project'

const arquitetura: ArchitectureData = {
  title: 'Architecture built for',
  highlight: 'automation and reliability.',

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
      role: 'Authentication',
      color: '#f59e0b',
    },

    {
      name: 'Google Sheets',
      role: 'Data Layer',
      color: '#34a853',
    },

    {
      name: 'Playwright',
      role: 'Automation',
      color: '#45ba63',
    },

    {
      name: 'Git',
      role: 'Version Control',
      color: '#f05032',
    },
  ],

  diagram: {

    caption:
      'Architecture illustrating the automated data pipeline connecting the Bling ERP API, Google Sheets, browser automation, and Looker Studio.',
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
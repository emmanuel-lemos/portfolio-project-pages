# Contributing

Project Pages é uma aplicação Astro: cada estudo de caso é conteúdo (um módulo TypeScript e suas
imagens), não código novo. Um case novo não precisa alterar os componentes da interface.

## Adicionando um estudo de caso

O guia completo, fiel ao código, está em [docs/ADDING_PROJECT.md](docs/ADDING_PROJECT.md). Em resumo:

1. Imagens em `src/assets/<slug>/`.
2. Conteúdo em `src/content/projects/<slug>.ts` (um `CaseStudy`, PT e EN; tipos em
   `src/content/types.ts`).
3. Registro em `published` no `src/content/cases.ts`.
4. Validação: `pnpm check`, `pnpm build`, `pnpm build:fixtures` e a suíte E2E
   (ver [tests/README.md](tests/README.md)).

O slug define as rotas: `/projects/<slug>` (PT) e `/en/projects/<slug>` (EN).

## Fluxo de branches

`main` é a base estável; `develop` integra o trabalho aprovado; cada unidade de trabalho vai num
`feature/<tema>` (por exemplo `feature/project-<slug>`) criado a partir de `develop`. Detalhes,
correções, releases e hotfixes: seção "Git workflow" do [README](README.md).

## Autoria

O dono do repositório é o único autor e committer de commits, branches, tags, releases e pull
requests. Não use atribuição a ferramentas ou assistentes em mensagens, trailers, descrições,
documentação ou comentários de código. Regras completas: seção "Git and authorship" do README.

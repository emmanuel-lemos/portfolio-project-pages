# Project Template

Este diretório contém um exemplo completo da estrutura utilizada para criar novos projetos do portfólio.

Cada projeto é totalmente desacoplado da interface da aplicação.

Toda a página é construída a partir de dados, permitindo adicionar novos cases sem modificar componentes React.

---

# Filosofia

Cada projeto é composto por quatro responsabilidades distintas:

* **Conteúdo** (locales)
* **Assets**
* **Transformação dos dados**
* **Registro do projeto**

Essa separação facilita manutenção, internacionalização e reutilização da interface.

---

# Estrutura

```
project-name/

│
├── assets.ts
├── transform.ts
├── index.ts
│
└── locales/
    ├── pt/
    │   ├── index.ts
    │   ├── meta.ts
    │   ├── navigation.ts
    │   ├── metrics.ts
    │   ├── hero.ts
    │   ├── resumo.ts
    │   ├── problema.ts
    │   ├── solucao.ts
    │   ├── arquitetura.ts
    │   ├── prints.ts
    │   ├── implementacao.ts
    │   ├── resultados.ts
    │   ├── aprendizados.ts
    │   ├── contato.ts
    │   ├── responsividade.ts
    │   └── sectionLabels.ts
    │
    └── en/
        └── mesma estrutura
```

---

# Responsabilidade de cada arquivo

## index.ts

É o ponto de entrada do projeto.

Responsável por reunir:

* assets
* idiomas
* slug
* site
* transformador

Exemplo:

```ts
const project: ProjectData = {
  slug: 'dashboard',
  siteUrl: 'https://...',
  assets,
  locales: {
    pt,
    en,
  },
}
```

---

## assets.ts

Contém exclusivamente os caminhos das imagens.

Nunca possui textos.

Exemplo:

```ts
hero.image

prints

responsive

architecture

cover
```

Todos os caminhos devem apontar para:

```
public/projects/<slug>/
```

---

## locales/

Todo o conteúdo textual do projeto.

Cada idioma possui sua própria pasta.

Exemplo:

```
pt/
en/
```

Cada arquivo representa uma seção da aplicação.

Nenhuma string deve existir dentro dos componentes React.

---

## transform.ts

Responsável por unir:

* locale
* assets

gerando um único objeto consumido pela interface.

Ele injeta imagens nas estruturas que precisam delas.

Os componentes nunca acessam assets diretamente.

---

# Fluxo dos dados

```
Project

↓

Locale

+

Assets

↓

transformProject()

↓

ProjectData

↓

Componentes React
```

---

# Criando um novo projeto

## 1.

Duplique a pasta

```
example/
```

---

## 2.

Renomeie

```
example

↓

crm
```

ou

```
erp
```

ou qualquer outro nome.

---

## 3.

Altere o slug

No arquivo:

```
index.ts
```

```ts
slug: "crm"
```

---

## 4.

Crie a pasta das imagens

```
public/projects/crm/
```

---

## 5.

Adicione os assets

Recomendado:

```
cover.webp

hero.webp

architecture.webp

prints/

responsive/
```

---

## 6.

Atualize

```
assets.ts
```

com os novos caminhos.

---

## 7.

Preencha todos os textos

Dentro de

```
locales/pt
```

e

```
locales/en
```

Cada seção possui seu próprio arquivo.

---

## 8.

Caso necessário

Atualize

```
transform.ts
```

apenas quando uma nova seção exigir injeção de imagens.

Na maioria dos casos este arquivo pode permanecer exatamente igual ao template.

---

## 9.

Registre o projeto

```
src/data/projects/index.ts
```

Exemplo:

```ts
import crm from "./crm"

export const projects = {
    crm,
    portfolio,
    dashboard,
}
```

---

## 10.

Pronto.

A aplicação utilizará automaticamente todos os componentes existentes.

Nenhum componente React precisa ser alterado.

---

# Assets recomendados

## cover.webp

Utilizado em:

* cards
* SEO
* Open Graph
* futura Home

Recomendação:

```
1200 × 630
```

---

## hero.webp

Imagem principal.

```
1600 × 900
```

---

## architecture.webp

Diagrama ou arquitetura.

```
1200 × 700
```

---

## prints/

Capturas das telas do projeto.

Preferencialmente em WebP.

---

## responsive/

Imagens utilizadas na seção Responsividade.

## /desktop:

```
1600 × 900
```

* hero - responsive1_desktop.webp
* items

## /mobile:

```
648 × 1392
```

* hero - responsive1_mobile.webp
* left - responsive2_mobile.webp
* right - responsive_3_mobile.webp
* items 

---

# Boas práticas

Sempre utilize:

* WebP
* caminhos relativos
* textos reais
* descrições completas
* tipagem existente em `types/project.ts`

Evite:

* lorem ipsum
* imagens temporárias
* componentes específicos para um único projeto
* textos fixos em componentes React

---

# Checklist

Antes de finalizar um novo projeto:

* slug atualizado
* assets configurados
* locale PT completo
* locale EN completo
* navigation traduzida
* sectionLabels traduzidas
* responsividade traduzida
* transform funcionando
* projeto registrado
* rota funcionando
* imagens carregando
* GitHub atualizado
* Deploy realizado

---

# Objetivo

A criação de um novo case deve exigir apenas:

* duplicar uma pasta
* trocar imagens
* preencher os textos
* registrar o projeto

Sem modificar nenhum componente da aplicação.

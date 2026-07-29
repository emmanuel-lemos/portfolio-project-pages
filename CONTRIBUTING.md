# Contributing


Este projeto foi desenvolvido para que qualquer novo case possa ser adicionado apenas criando um novo arquivo de configuração, sem necessidade de alterar os componentes da interface.

---

# Estrutura

Todos os projetos ficam em:

src/data/projects/

Exemplo:

```
projects/
├── project.template.ts
├── dashboard.ts
├── ecommerce.ts
└── crm.ts
```

Cada arquivo representa um case completo.

---

# Criando um novo projeto

1.

Duplique

```
project.template.ts
```

2.

Renomeie

```
crm.ts
```

3.

Altere

```
slug
```

Esse valor será utilizado na rota.

Exemplo

```
/projects/crm
```

---

# Imagens

Coloque todas as imagens em

```
public/projects/crm/
```

Exemplo

```
hero.png

architecture.png

dashboard.webp

mobile.webp
```

Depois utilize

```ts
image: "/projects/crm/hero.png"
```

---

# Registrar o projeto

Abra

```
src/data/projects/index.ts
```

importe

```ts
import crm from "./crm"
```

e registre

```ts
export const projects = {
    crm,
    dashboard,
    ecommerce
}
```

ou

```ts
export default {
    crm,
    dashboard,
    ecommerce
}
```

(dependendo da estrutura utilizada.)

---

# Boas práticas

Utilize dados reais sempre que possível.

Evite textos genéricos.

Explique:

- problema

- solução

- decisões

- tecnologias

- resultados

Recrutadores valorizam mais contexto do que quantidade de código.

---

# Código

Os snippets devem ser pequenos.

Exemplo

```ts
const user = await api.login()
```

e não arquivos completos.

O objetivo é mostrar decisões arquiteturais.

---

# Métricas

Sempre utilize métricas verificáveis.

Exemplo

✅

```
redução de 45%
```

```
4x mais rápido
```

```
99.9% uptime
```

Evite

```
melhorou bastante
```

---

# Screenshots

Prefira screenshots reais.

Caso o projeto seja privado, utilize versões anonimizadas.

---

# Links

Sempre que possível informe

- GitHub

- Demo

- Documentação

---

# Privacidade

Nunca publique

- tokens

- senhas

- urls internas

- clientes identificáveis

- dados pessoais

Caso necessário, substitua por exemplos.

---

# Objetivo

O foco deste repositório é servir como portfólio técnico demonstrando:

- arquitetura

- organização

- componentização

- qualidade visual

- documentação

- boas práticas

e não disponibilizar código de produção.
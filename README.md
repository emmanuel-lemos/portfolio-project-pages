# Project Portfolio Template

Um template para apresentação de estudos de caso técnicos, desenvolvido em React + TypeScript.

O objetivo deste projeto é apresentar projetos reais utilizando uma estrutura padronizada, focada em arquitetura, decisões técnicas e impacto de negócio.

---

# Preview

Cada projeto possui uma página própria contendo:

- Hero
- Resumo executivo
- Problema
- Solução
- Arquitetura
- Implementação
- Resultados
- Aprendizados
- Contato

Todo o conteúdo é alimentado apenas por arquivos de configuração.

---

# Tecnologias

- React
- TypeScript
- Vite
- CSS
- Component Architecture

---

# Estrutura

```
src/

components/
pages/
hooks/
types/

data/
projects/

project.template.ts
lattice.ts
ecommerce.ts
```

---

# Como criar um novo case

Duplique

```
project.template.ts
```

Renomeie

```
crm.ts
```

Preencha todas as informações.

Registre em

```
projects/index.ts
```

Pronto.

Nenhum componente precisa ser alterado.

---

# Assets

Todas as imagens ficam em

```
public/projects/
```

Exemplo

```
public/projects/crm/

hero.png

architecture.png

dashboard.webp
```

---

# Scripts

Instalar dependências

```bash
npm install
```

Executar

```bash
npm run dev
```

Build

```bash
npm run build
```

Preview

```bash
npm run preview
```

---

# Objetivo

Este projeto foi desenvolvido para servir como um template reutilizável para apresentação de cases técnicos.

A ideia é separar completamente conteúdo e interface.

Cada novo projeto consiste apenas em um novo arquivo de configuração.

---

# Destaques

- Arquitetura baseada em dados

- Componentes reutilizáveis

- Navegação automática

- Estrutura escalável

- Fácil manutenção

- Responsivo

- Tipagem completa

- Documentação integrada

---

# Roadmap

- [x] Sistema baseado em configuração

- [x] Template reutilizável

- [x] Navegação dinâmica

- [x] Hero configurável

- [x] SEO por projeto

- [ ] Dark / Light Theme

- [ ] Internacionalização

- [ ] Busca por projetos

- [ ] Categorias

- [ ] Filtros

- [ ] CMS opcional

---

# Contribuição

Consulte

```
CONTRIBUTING.md
```

---

# Licença

MIT
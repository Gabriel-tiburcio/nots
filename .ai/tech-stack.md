# Tech Stack — Tecnologias Recomendadas

Este documento lista as tecnologias recomendadas, versões sugeridas e motivações para o projeto "Portal de Notícias GNews".

## Tecnologias principais

- Frontend: React (biblioteca de UI)
- Bundler/Dev: Vite
- Linguagem: TypeScript
- Backend: Node.js + Express
- HTTP client: Axios
- Roteamento: React Router
- Linting: ESLint
- Formatação: Prettier

## Versões recomendadas (recomenda-se validar LTS mais recentes)

- React: 18.x
- Vite: 4.x (ou versão estável mais recente)
- TypeScript: 5.x
- Node.js: 18.x ou 20.x (LTS recomendado)
- Express: 4.18.x
- Axios: 1.x
- React Router: 6.x
- ESLint: 8.x
- Prettier: 2.x/3.x (usar a versão compatível com ESLint)

Observação: essas são faixas recomendadas; antes de fixar versões, rodar `npm audit` e validar compatibilidade com ferramentas de CI.

## Ferramentas adicionais e utilitários

- Testes: Jest + React Testing Library (frontend) e Supertest (backend).
- Cache: Redis (quando necessário) ou in-memory LRU para simplicidade.
- Monitoramento: Sentry ou similar para captura de erros.
- CI/CD: GitHub Actions (workflow para lint, build, test e deploy).

## Configurações e presets sugeridos

- `tsconfig.json`: `strict: true`, `noImplicitAny: true`, `esModuleInterop: true`.
- ESLint: estender `eslint:recommended`, `plugin:@typescript-eslint/recommended`, `plugin:react/recommended`.
- Prettier: usar integração com ESLint (`eslint-config-prettier`).

## Padrão de pastas e Bootstrap

- Usar Vite para scaffold do frontend: `npm create vite@latest` + template React + TypeScript.
- Backend: projeto Node simples com `express` e `ts-node-dev` para desenvolvimento.

## Motivação das escolhas

- React + Vite + TypeScript: produtividade, bundling rápido e tipagem segura.
- Node.js + Express: ecossistema maduro, fácil criação de proxies e middlewares (cache, rate-limit).
- Axios: cliente HTTP com interceptors, útil para centralizar tratamento de erros e headers.

---

Incluir este documento na revisão técnica antes de fixar dependências no `package.json`.

# Portal de Notícias GNews — MVP

Este repositório contém um MVP do Portal de Notícias GNews com frontend (Vite + React + TypeScript) e backend (Node.js + Express + TypeScript).

Estrutura:

- `backend/` — API que funciona como proxy para a GNews API.
- `frontend/` — aplicação React que consome a API local.

Pré-requisitos:

- Node.js (18.x ou 20.x recommended)

Passos para rodar localmente:

1. Backend

```powershell
cd backend
npm install
cp .env.example .env
REM - editar .env e inserir GNEWS_API_KEY
npm run dev
```

2. Frontend (em outra aba/terminal)

```powershell
cd frontend
npm install
npm run dev
```

A aplicação frontend está configurada para proxiar chamadas `/api` para `http://localhost:4000`.

Observações:

- As rotas do backend estão em `/api/news/*`:
  - `GET /api/news/top-headlines` — notícias gerais
  - `GET /api/news/search?q=termo` — busca
  - `GET /api/news/category/:category` — categoria
- Para desenvolvimento rápido, o backend usa `ts-node-dev`.

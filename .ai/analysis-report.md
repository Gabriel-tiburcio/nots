# Análise Técnica — Portal de Notícias GNews

Data: 2026-06-20

Resumo executivo
-----------------

Este relatório reúne a análise estática e arquitetural do MVP implementado no workspace, comparando o código com as diretrizes da pasta `.ai` (standards.md, architecture.md, tech-stack.md, business-rules.md). Foram encontrados pontos funcionais e várias oportunidades de melhoria para produção: limpeza de código, fortalecimento de tipos, desacoplamento, testes, observabilidade e cache persistente.

1. Achados principais
---------------------

- Código funcional para MVP, mas com riscos operacionais em produção (ausência de validação de startup para `GNEWS_API_KEY`, falta de caching persistente, retries limitados).
- Repetição de lógica de fetch/estado no frontend e tratamento de erros inconsistente.
- Tipagem incompleta em pontos críticos (uso de `any`, respostas axios sem generics), incompatibilidade de tipagem para `react-router-dom`.
- Acoplamento entre roteamento e implementação do serviço no backend; falta de injeção de dependência e interfaces.

2. Code smells
---------------

- Duplicated Loading/Error State: `Home`, `SearchResults` e `Category` repetem `loading`/`error`/`useEffect` patterns — extrair `useFetchNews`.
- Long/Multipurpose Functions: `gnews.service.ts` originalmente misturava I/O e transformação (request + normalize). Foi parcialmente refatorado, mas pode ser subdividido.
- Fragile Detail Lookup: `NewsDetail` faz buscas locais e múltiplas chamadas ao frontend para localizar um item por `id` — falha se o item não estiver no conjunto buscado.
- Console logging puro: uso de `console.error` sem logger estruturado dificulta correlação e monitoring.

3. Violações de SOLID
---------------------

- Single Responsibility: `GNewsService` continha request/normalization; agora melhor mas ainda acumula caching.
- Open/Closed: `newsRouter` cria `GNewsService` internamente, exigindo alteração do roteador para mudar a implementação.
- Dependency Inversion: Controllers dependem de implementação concreta em vez de interface abstrata para `NewsService`.

4. Acoplamento excessivo
-----------------------

- Frontend espera formato `{ items: NewsItem[] }` — sem adapter entre contrapartes, mudanças rompem o front.
- `newsRouter` acopla roteamento à implementação concreta do serviço.

5. Componentes grandes / responsabilidades misturadas
---------------------------------------------------

- `App.tsx` contém header/links e roteamento; deve mover header/nav para `components/layout/Header.tsx`.
- `NewsCard` mistura apresentação e ações (compartilhar/copiar) — separar `NewsActions`.

6. Duplicação de código
-----------------------

- Lógica de paginação/validação reaparece tanto no frontend quanto no backend; backend agora tem `parsePagination`.
- Estados de fetch duplicados nas páginas; extrair hook comum para reduzir repetição.

7. Problemas de tipagem TypeScript
----------------------------------

- Uso de `any` e `unknown` sem validação robusta antes da normalização (corrigido parcialmente).
- `frontend/package.json` originalmente incluiu `@types/react-router-dom@5` incompatível com `react-router-dom@6` (removido).
- `axios` responses não tipados (agora usamos `AxiosResponse<any>`; ideal: adicionar interfaces/DTOs e validação com Zod/io-ts).

8. Problemas arquiteturais
-------------------------

- Falta de validação de pré-condições na inicialização: servidor agora falha no boot quando `GNEWS_API_KEY` não existe.
- Cache temporário in-memory adicionada; porém para escala e resiliência recomenda-se Redis ou cache distribuído.
- Observability não implementada: recomenda-se `pino`/`winston` + Sentry e `correlationId` middleware.
- Ausência de endpoint confiável para detalhe da notícia; frontend faz busca por id localmente — criar `GET /api/news/item?url=` ou `GET /api/news/:id`.

9. Risco e impacto
------------------

- Alta latência e custo API sem cache efetivo.
- Vulnerabilidade a mudanças no esquema da GNews API devido a pouca validação e acoplamento.
- Dificuldade em testar e evoluir sem interfaces/DI e testes automatizados.

10. Recomendações priorizadas (curto -> médio prazo)
-------------------------------------------------

Curto prazo (rápido ganhos):

- Bloquear startup sem `GNEWS_API_KEY` (implementado).
- Remover dependência `@types/react-router-dom@5` (implementado).
- Extrair `useFetchNews` no frontend para centralizar loading/error/debounce.
- Adicionar fallback seguro para `navigator.clipboard` e separar ações de UI.

Médio prazo:

- Implementar cache Redis ou Redis-like para produção e manter TTL entre 60–300s conforme ADR.
- Introduzir um `INewsService` e injeção de dependência nos controllers; transformar `newsRouter` para receber a instância.
- Implementar validação de payloads externos com `zod` ou `io-ts` antes da normalização.
- Adicionar logger estruturado e Sentry.
- Criar endpoint de detalhe `GET /api/news/:id` que use `url` ou `id` para recuperar item normalized.

Longo prazo:

- Tests: unitários para `GNewsService` (mock axios), integração para endpoints e testes de componentes (React Testing Library).
- CI: ESLint + Prettier + GitHub Actions (lint, build, test).

11. Correções aplicadas neste commit
----------------------------------

- `backend/src/index.ts` — encerra o processo quando `GNEWS_API_KEY` não está presente.
- `backend/src/utils/cache.ts` — cache simples in-memory com TTL.
- `backend/src/services/gnews.service.ts` — validação mais forte, generics axios e cache por endpoint.
- `backend/src/utils/pagination.ts` — extraída lógica de paginação.
- `backend/src/controllers/news.controller.ts` — passou a usar `parsePagination()`.
- `frontend/package.json` — removida `@types/react-router-dom` incompatível.

12. Próximos passos sugeridos
---------------------------

1. Deseja que eu aplique as melhorias de médio prazo automaticamente (injeção de dependência, endpoint detalhe, validação com `zod`, Redis toggle)?
2. Posso também adicionar configuração básica de CI (GitHub Actions) e ESLint/Prettier.

---

Arquivo gerado: [.ai/analysis-report.md](.ai/analysis-report.md)

Se quiser, aplico as recomendações prioritárias agora; indique quais prefere que eu priorize.

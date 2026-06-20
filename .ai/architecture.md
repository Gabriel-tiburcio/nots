# Architecture — Visão e Decisões Arquiteturais

Este documento descreve a arquitetura proposta para o "Portal de Notícias GNews". Inclui camadas, responsabilidades, fluxo de dados, ADRs e estratégias de integração com a API GNews.

## Visão geral — arquitetura em camadas

- Apresentação (Frontend): aplicação React (Vite + TypeScript) responsiva que consome endpoints internos do backend.
- Aplicação (Backend): Node.js + Express atuando como camada de orquestração e proxy para a API GNews, realizando caching, agregação, controle de taxa e ocultação de chaves.
- Persistência (opcional): cache em memória (LRU) ou Redis para resultados frequentemente consultados e rate limiting.
- Infraestrutura: hospedagem serverless ou containerizada (VPS/PAAS) com HTTPS, variáveis de ambiente para chaves, monitoramento e logs.

## Separação Frontend / Backend

- Frontend: responsável por UI, navegação, roteamento, UX e chamadas para o backend do projeto.
- Backend: responsável por chamadas à API GNews, aplicação de regras de negócio, tradução de dados para o modelo do frontend, cache, retries e proteção de chave de API.

Recomendação: sempre usar o backend como proxy para a GNews API para não expor `API_KEY` no cliente.

## Fluxo de dados

1. Usuário interage com o frontend (ex.: busca, seleção de categoria).
2. Frontend chama endpoints do backend (`/api/news`, `/api/search`, `/api/categories`).
3. Backend verifica cache; se ausente, chama API GNews, normaliza o resultado e armazena em cache curto.
4. Backend retorna dados normalizados ao frontend.
5. Frontend apresenta os resultados, permitindo paginação e compartilhamento.

## Responsabilidade dos módulos

- `src/services/gnews.service.ts` (backend): compõe URLs, faz validação de parâmetros, implementa retries exponenciais limitados, transforma resposta bruta em `NewsItem`.
- `src/controllers/news.controller.ts` (backend): expõe endpoints REST (`GET /api/news`, `GET /api/search`).
- `src/hooks/useFetchNews.ts` (frontend): abstrai chamadas ao backend, implementa debounce e cache local curto (memoization).
- `components/NewsList` / `NewsCard` (frontend): apresentação e comportamento de cards (share, open link, show source/date).

## ADRs relevantes (sugestões)

- ADR-001: Expor a chave GNews apenas no backend (motivo: segurança, controle de uso).
- ADR-002: Cache de 60–300s para endpoints principais (`/api/news`, `/api/category`) (motivo: reduzir latência e consumo da API).
- ADR-003: Paginação por página com `pageSize` configurável e 1-based index (motivo: UX consistente e mapeamento simples para GNews).

## Estratégia de tratamento de erros

- Categorizar erros: cliente (4xx), servidor (5xx), integrador (erros externos / timeout).
- Backend:
  - Validar entradas e retornar 400 para parâmetros inválidos.
  - Em caso de falha temporária na GNews: retry com backoff exponencial (máx 2 retries) e fallback para cache.
  - Expor erros ao frontend com códigos e mensagens amigáveis (não vazar stack traces).
  - Logar detalhes de erros para observabilidade (correlationId/requestId).
- Frontend:
  - Exibir mensagens amigáveis (toast / banner) para erros de rede e instruções de retry.
  - Implementar retries leves na camada de fetch com limite para evitar loops.

## Estratégia de consumo da API GNews

- Autenticação: usar `GNEWS_API_KEY` no backend via variáveis de ambiente.
- Rate limiting: proteger endpoints críticos com rate limiter (ex.: `express-rate-limit`) para evitar abusos do front.
- Caching: usar Redis ou in-memory LRU (TTL entre 60s e 300s) para endpoints de notícias e buscas populares.
- Paginação: mapear parâmetros de paginação do frontend para os parâmetros aceitos pela GNews; padronizar `page` e `pageSize`.
- Normalização: transformar resposta da GNews para `NewsItem` local com campos consistentes (id, title, description, content, url, image, publishedAt, source).
- Internacionalização: garantir `lang=pt` e, quando aplicável, `country=br` nas chamadas.

## Segurança e privacidade

- Nunca armazenar chaves em repositório.
- Sanitizar URLs e conteúdo recebido antes de renderizar (evitar XSS).
- Implementar CORS restritivo para o frontend de produção.

---

Versão do documento: 1.0 — atualizar ADRs ao tomar decisões que impactem infra ou segurança.

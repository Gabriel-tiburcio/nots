# Standards — Convenções e Boas Práticas

Este documento centraliza as convenções, padrões e boas práticas para o projeto "Portal de Notícias GNews". Destina-se a desenvolvedores e agentes de IA que automatizam tarefas no repositório.

## Convenções de nomenclatura

- Arquivos e pastas: kebab-case (ex.: `news-list.tsx`, `news-service.ts`).
- Componentes React: PascalCase (ex.: `NewsCard`, `SearchBar`).
- Hooks customizados: prefixo `use` e camelCase (ex.: `useFetchNews`).
- Variáveis e funções: camelCase (ex.: `fetchLatestNews`).
- Constantes: UPPER_SNAKE_CASE (ex.: `GNEWS_API_URL`).
- Types e interfaces TypeScript: PascalCase com sufixo quando aplicável (ex.: `NewsItem`, `NewsApiResponse`).

## Estrutura de pastas (recomendação)

 - `src/`
   - `assets/` — imagens, fontes e ícones.
   - `components/` — componentes reutilizáveis (átomos, moléculas, organismos por convenção).
     - `layout/` — `Header`, `Footer`, `Navigation`.
     - `news/` — `NewsCard`, `NewsList`, `NewsDetail`.
   - `pages/` — páginas do roteamento (ex.: `Home`, `Category`, `Search`).
   - `hooks/` — hooks customizados.
   - `services/` — integração com APIs (ex.: `gnews.service.ts`).
   - `routes/` — configuração do `React Router` e definições de rota.
   - `store/` — estado global (se necessário) — Redux/Context.
   - `utils/` — utilitários e helpers genéricos.
   - `types/` — definições TypeScript compartilhadas.
   - `styles/` — tokens, variáveis CSS, utilitários de estilo.

## Boas práticas de TypeScript

- Sempre tipar inputs e outputs de funções públicas.
- Preferir `interface` para contratos de objetos e `type` para composições complexas.
- Evitar `any` — permitir somente com justificativa documentada (ADRs). 
- Usar `unknown` em vez de `any` quando precisar validar tipos dinamicamente.
- Habilitar `strict` no `tsconfig.json`.
- Usar utilitários TypeScript (`Partial`, `Pick`, `Omit`) para modelagem quando útil.

## Padrões de componentes React

- Componentes funcionais com hooks.
- Separar componentes em: Presentational (apenas UI) e Container (lógica/estado).
- Props: tipar explicitamente com interfaces.
- Evitar componentes com muitas responsabilidades — aplicar composição.
- CSS-in-JS ou CSS Modules: escolher um padrão e usá-lo de forma consistente.
- Testes: escrever testes unitários para componentes críticos (ex.: busca, paginação).

## Regras de organização de código

- Cada arquivo deve exportar um único conceito primário por padrão.
- Importações: organizar em blocos (externas -> internas -> estilos), usar caminhos relativos baseados em `tsconfig.paths` quando apropriado.
- Limitar o comprimento das funções; extrair helpers quando necessário.

## Clean Code

- Nomes expressivos (variáveis, funções, componentes).
- Funções com responsabilidade única.
- Evitar comentários que explicam o óbvio — prefira código claro.
- Documentar decisões arquiteturais importantes em ADRs (`docs/adr/`).

## SOLID (quando aplicável)

- Single Responsibility: cada módulo/component deve ter uma única razão para mudar.
- Open/Closed: preferir extensão por composição e injeção ao invés de modificação direta.
- Liskov Substitution: manter contratos de tipagem compatíveis ao estender interfaces.
- Interface Segregation: não obrigar implementadores a depender de métodos não usados.
- Dependency Inversion: dependências abstratas (interfaces) superiores a implementações concretas — útil para `services/` e testes.

## Linting e formatação

- ESLint + plugin TypeScript com regras compartilhadas do time.
- Prettier para formatação automática.
- Regras básicas a aplicar: evitar `console.log` em produção, preferir `logger` configurável.

## Commits e mensagens

- Mensagens no estilo Conventional Commits (`feat:`, `fix:`, `docs:`).

---

Versão deste documento: 1.0 — mantenha alterações via PR e registre ADRs para mudanças significativas.

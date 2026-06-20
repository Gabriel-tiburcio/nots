# Business Rules — Regras de Negócio e Exibição

Documento descrevendo regras de busca, categorização, compartilhamento, exibição e tratamento de ausência de resultados para o "Portal de Notícias GNews".

## Regras de busca

- Termo mínimo: exigir ao menos 3 caracteres para disparar busca real no backend.
- Debounce no frontend: 300–500ms para evitar chamadas excessivas.
- Normalização: remover espaços extras, aplicar `toLowerCase()` para comparação local de sugestões.
- Filtros: idioma `lang=pt`, país opcional `country=br` por padrão.
- Paginação: parâmetros `page` (1-based) e `pageSize` (ex.: 10 ou 20). Limite máximo `pageSize` = 50.

## Regras de categorização

- Categorias suportadas (mapeamento UX):
  - General -> `general`
  - World -> `world`
  - Business -> `business`
  - Technology -> `technology`
  - Entertainment -> `entertainment`
  - Sports -> `sports`
  - Science -> `science`
  - Health -> `health`
- Cada categoria mapeia para parâmetros de tópico na chamada à GNews (quando suportado) ou para queries específicas.

## Regras de compartilhamento

- Cada notícia deve expor URLs shareable:
  - Compartilhamento para Twitter, Facebook, WhatsApp e copy link.
  - Gerar URL canônica que aponte ao `url` original provido pela GNews (abrir em nova aba).
- Metadados Open Graph: o frontend deve setar tags `og:title`, `og:description`, `og:image` para páginas sociais e previews (em SSR ou via tags estáticas quando possível).

## Regras de exibição das notícias

- Ordenação: por `publishedAt` decrescente por padrão.
- Cards de notícia devem mostrar: imagem (se disponível), título, descrição/summary, fonte, data (formatada em pt-BR), botão de compartilhar e link externo "Abrir fonte".
- Conteúdo truncado: usar limite de caracteres para descrição em listagem (ex.: 160 chars) e mostrar `...` com ação "Ler mais" que abre o artigo original.
- Indicar origem: mostrar `source.name` quando disponível.

## Tratamento para ausência de resultados

- Exibir mensagem amigável: "Nenhuma notícia encontrada para sua busca." com sugestões:
  - Verificar ortografia
  - Tentar termos mais gerais
  - Filtrar por outra categoria
- Fornecer CTA para voltar à `Página Inicial` e exibir notícias gerais populares.

## Estrutura dos objetos retornados pela GNews (exemplo)

Exemplo de objeto normalizado que o backend deve devolver ao frontend:

```json
{
  "id": "string",            
  "title": "string",
  "description": "string",
  "content": "string",
  "url": "https://...",
  "image": "https://...",
  "publishedAt": "2024-01-01T12:34:56Z",
  "source": {
    "name": "Fonte Exemplo",
    "url": "https://..."
  },
  "category": "technology",
  "language": "pt"
}
```

Notas sobre campos:
- `id`: construir com `sha1(url)` ou usar `url` como identificador único.
- `title` e `description`: preferir valores fornecidos; se faltarem, extrair do `content` truncado.
- `image`: pode ser `null` — o frontend deve renderizar placeholder responsivo.
- `publishedAt`: deve estar em ISO 8601 UTC; frontend converte para `pt-BR`.

## Regras de negócios adicionais

- Exibir um “badge” se a notícia for muito recente (ex.: publicada nos últimos 60 minutos).
- Limitar número de share prompts por sessão para evitar spamming UX.

## Observabilidade e métricas de negócio

- Medir: número de buscas, termos mais buscados, taxa de clicks em headlines, fontes mais acessadas.
- Alertas: taxa de erro de backend superior a 5% por 5 minutos deve abrir investigação.

---

Versão do documento: 1.0 — ajustar campos e mapeamentos conforme evolução da API GNews.

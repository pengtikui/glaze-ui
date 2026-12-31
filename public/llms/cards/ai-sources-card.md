# AiSourcesCard

> Reference Sources (T15) — Matched documents · relevance scores · snippet links

- Install: `npx shadcn@latest add @glaze/ai-sources-card`
- Import: `import { AiSourcesCard } from '@/components/cards/ai-sources-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-sources-card.json

## Usage

```tsx
import { AiSourcesCard } from '@/components/cards/ai-sources-card'

export function Example() {
  return (
    <AiSourcesCard
      sources={[
        {
          id: 's1',
          title: 'PostgreSQL: Connections and authentication',
          url: 'https://www.postgresql.org/docs/current/runtime-config-connection.html',
          domain: 'postgresql.org',
          snippet: 'max_connections defaults to 100. Check memory before raising it.',
          score: 0.98,
          hue: 'periwinkle',
        },
        {
          id: 's2',
          title: 'PgBouncer configuration',
          url: 'https://www.pgbouncer.org/config.html',
          domain: 'pgbouncer.org',
          snippet: 'In transaction mode, a connection returns to the pool as soon as the transaction ends. Good for web apps with short transactions.',
          score: 0.94,
          hue: 'sky',
        },
        {
          id: 's3',
          title: 'HikariCP: About pool sizing',
          url: 'https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing',
          domain: 'github.com',
          snippet: 'connections ≈ cores × 2 + disks. A bigger pool is not always better.',
          score: 0.91,
          hue: 'mint',
        },
      ]}
    />
  )
}
```

## Props

### AiSourcesCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Sources'` | Heading of the card |
| `queryLabel?` | `string` | — | Line under the heading, e.g. the query that was searched; omit to hide it |
| `sources` | `AiSourceEntry[]` | — | Sources listed in the card; their count is shown in the header |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [ai-sources](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-sources.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

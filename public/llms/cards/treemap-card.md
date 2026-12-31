# TreemapCard

> Treemap (L27) — Proportional area blocks for storage, market cap, or cost share

- Install: `npx shadcn@latest add @glaze/treemap-card`
- Import: `import { TreemapCard } from '@/components/cards/treemap-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/treemap-card.json

## Usage

```tsx
import { TreemapCard } from '@/components/cards/treemap-card'

export function Example() {
  return (
    <TreemapCard
      tone="white"
      title="Monthly cloud spend"
      subtitle="Nov bill · By service"
      total="$48,600"
      valueFormatter={(v) => `$${Number(v).toLocaleString('en-US')}`}
      data={[
        { name: 'GPU inference', size: 18400, hue: 'periwinkle' },
        { name: 'Containers', size: 11200, hue: 'sky' },
        { name: 'Managed DB', size: 7800, hue: 'aqua' },
        { name: 'Object storage', size: 5100, hue: 'mint' },
        { name: 'CDN traffic', size: 3600, hue: 'peach' },
        { name: 'Log search', size: 2500, hue: 'lilac' },
      ]}
    />
  )
}
```

## Props

### TreemapCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Subtitle (scope or metric definition) |
| `total?` | `string` | — | Summary value in the top-right corner |
| `data` | `readonly TreemapNode[]` | — | Treemap node data |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Value formatter |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [treemap-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/treemap-chart.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

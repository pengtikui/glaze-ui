# SankeyFlowCard

> Sankey Flow (L26) — Multi-level nodes and proportional flow bands for funnels and cost allocation

- Install: `npx shadcn@latest add @glaze/sankey-flow-card`
- Import: `import { SankeyFlowCard } from '@/components/cards/sankey-flow-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sankey-flow-card.json

## Usage

```tsx
import { SankeyFlowCard } from '@/components/cards/sankey-flow-card'

export function Example() {
  return (
    <SankeyFlowCard
      tone="white"
      title="Acquisition flow"
      subtitle="Last 30 days · Visitors"
      totalLabel="42,800 visitors"
      valueFormatter={(v) => `${Number(v).toLocaleString('en-US')} visitors`}
      nodes={[
        { name: 'Organic search', hue: 'periwinkle' },
        { name: 'Community', hue: 'sky' },
        { name: 'Paid ads', hue: 'peach' },
        { name: 'Trial signup', hue: 'aqua' },
        { name: 'Bounced', hue: 'rose' },
        { name: 'Converted', hue: 'mint' },
        { name: 'Dormant trial', hue: 'lemon' },
      ]}
      links={[
        { source: 0, target: 3, value: 9400 },
        { source: 0, target: 4, value: 10200 },
        { source: 1, target: 3, value: 6800 },
        { source: 1, target: 4, value: 5400 },
        { source: 2, target: 3, value: 4200 },
        { source: 2, target: 4, value: 6800 },
        { source: 3, target: 5, value: 6400 },
        { source: 3, target: 6, value: 14000 },
      ]}
    />
  )
}
```

## Props

### SankeyFlowCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Subtitle (period or metric definition) |
| `totalLabel?` | `string` | — | Total summary tag in the top-right corner |
| `nodes` | `readonly SankeyNodeData[]` | — | Sankey nodes |
| `links` | `readonly SankeyLinkData[]` | — | Sankey links |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Value formatter for nodes and tooltips |

## Built from

- UI components: [sankey-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sankey-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

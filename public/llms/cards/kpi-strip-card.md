# KpiStripCard

> KPI Strip (F4) — 4-column full-width headline numbers and period deltas

- Install: `npx shadcn@latest add @glaze/kpi-strip-card`
- Import: `import { KpiStripCard } from '@/components/cards/kpi-strip-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/kpi-strip-card.json

## Usage

```tsx
import { KpiStripCard } from '@/components/cards/kpi-strip-card'

export function Example() {
  return (
    <KpiStripCard
      tone="white"
      metrics={[
        { label: 'Revenue', value: '$4.63M', delta: '+21%', status: 'normal', sub: 'Target $3.8M' },
        { label: 'Active customers', value: '1,284', delta: '+64', status: 'normal', sub: 'Retention 96.4%' },
        { label: 'Avg response', value: '14 ms', delta: '-18%', status: 'info', sub: 'P95 · Last 7 days' },
        { label: 'CSAT', value: '4.92', delta: '+0.1', status: 'normal', sub: '1,420 reviews' },
      ]}
    />
  )
}
```

## Props

### KpiStripCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `metrics` | `{ label: string; value: string; delta: string; status: Status; sub?: string }[]` | — | Metrics shown side by side; only the first 4 are shown |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

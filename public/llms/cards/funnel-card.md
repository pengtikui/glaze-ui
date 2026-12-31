# FunnelCard

> Conversion Funnel (T12) — 4 tapered stage bars · conversion percentages

- Install: `npx shadcn@latest add @glaze/funnel-card`
- Import: `import { FunnelCard } from '@/components/cards/funnel-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/funnel-card.json

## Usage

```tsx
import { FunnelCard } from '@/components/cards/funnel-card'

export function Example() {
  return (
    <FunnelCard
      tone="periwinkle"
      title="Signup funnel"
      steps={[
        { label: 'Landing visits', count: '32,000', pct: 100 },
        { label: 'Started trial', count: '14,800', pct: 68 },
        { label: 'Created project', count: '6,120', pct: 44 },
        { label: 'Upgraded', count: '1,480', pct: 22 },
      ]}
    />
  )
}
```

## Props

### FunnelCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `steps` | `{ label: string; count: string; pct: number }[]` | — | Stages from top to bottom, count is the shown text and pct the size from 0 to 100 |
| `tone?` | `TileTone` | `'periwinkle'` | Card background |

## Built from

- UI components: [funnel-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/funnel-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

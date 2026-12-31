# DonutChartCard

> Donut Chart (L2) — Multi-segment donut · center total · legend

- Install: `npx shadcn@latest add @glaze/donut-chart-card`
- Import: `import { DonutChartCard } from '@/components/cards/donut-chart-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/donut-chart-card.json

## Usage

```tsx
import { DonutChartCard } from '@/components/cards/donut-chart-card'

export function Example() {
  return (
    <DonutChartCard
      tone="white"
      title="Traffic sources"
      totalValue="100%"
      totalLabel="Visits"
      segments={[
        { name: 'Organic search', value: 44, display: '44%', color: 'var(--glaze-periwinkle-500)' },
        { name: 'Direct', value: 28, display: '28%', color: 'var(--glaze-aqua-500)' },
        { name: 'Referrals', value: 18, display: '18%', color: 'var(--glaze-peach-500)' },
        { name: 'Other', value: 10, display: '10%', color: 'var(--glaze-rose-500)' },
      ]}
    />
  )
}
```

## Props

### DonutChartCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `subtitle?` | `string` | — | Text opposite the heading; the number of segments is shown without it |
| `totalLabel?` | `string` | `'Total'` | Caption in the center of the donut |
| `totalValue?` | `string` | — | Text in the center of the donut; the sum of the segments is shown without it |
| `segments` | `DonutSegment[]` | — | Slices of the donut, also listed in the legend |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`DonutSegment`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `value` | `number` | Yes |
| `color` | `string` | Yes |
| `display` | `string` | No |

## Built from

- UI components: [pie-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/pie-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`

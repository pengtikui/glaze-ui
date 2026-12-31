# GroupedBarChartCard

> Grouped Bar Chart (L5) — Two-tone side-by-side grouped bars

- Install: `npx shadcn@latest add @glaze/grouped-bar-chart-card`
- Import: `import { GroupedBarChartCard } from '@/components/cards/grouped-bar-chart-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/grouped-bar-chart-card.json

## Usage

```tsx
import { GroupedBarChartCard } from '@/components/cards/grouped-bar-chart-card'

export function Example() {
  return (
    <GroupedBarChartCard
      tone="white"
      title="Quarterly revenue"
      legendA="This year"
      legendB="Last year"
      groups={[
        { label: 'Q1', a: 280, b: 210 },
        { label: 'Q2', a: 340, b: 255 },
        { label: 'Q3', a: 390, b: 295 },
        { label: 'Q4', a: 460, b: 340 },
      ]}
    />
  )
}
```

## Props

### GroupedBarChartCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `legendA` | `string` | — | Legend name of series A |
| `legendB` | `string` | — | Legend name of series B |
| `hueA?` | `Hue` | `'periwinkle'` | Hue of series A |
| `hueB?` | `Hue` | `'aqua'` | Hue of series B |
| `groups` | `{ label: string; a: number; b: number }[]` | — | Grouped data |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

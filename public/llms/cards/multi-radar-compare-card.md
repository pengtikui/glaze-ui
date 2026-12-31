# MultiRadarCompareCard

> Radar Compare (L15) — Single/dual series radar · polygon or circular grid toggle

- Install: `npx shadcn@latest add @glaze/multi-radar-compare-card`
- Import: `import { MultiRadarCompareCard } from '@/components/cards/multi-radar-compare-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/multi-radar-compare-card.json

## Usage

```tsx
import { MultiRadarCompareCard } from '@/components/cards/multi-radar-compare-card'

export function Example() {
  return (
    <MultiRadarCompareCard
      tone="white"
      title="Release comparison"
      angleKey="dim"
      data={[
        { dim: 'Performance', cur: 95, base: 76 },
        { dim: 'Stability', cur: 96, base: 70 },
        { dim: 'Security', cur: 92, base: 74 },
        { dim: 'Usability', cur: 94, base: 80 },
        { dim: 'Extensibility', cur: 90, base: 72 },
        { dim: 'Docs', cur: 88, base: 68 },
      ]}
      series={[
        { dataKey: 'cur', label: 'v2.0', hue: 'periwinkle', unit: 'pts' },
        { dataKey: 'base', label: 'Industry avg', hue: 'aqua', unit: 'pts', fillOpacity: 0.14 },
      ]}
    />
  )
}
```

## Props

### MultiRadarCompareCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `subtitle?` | `string` | — | Line under the heading; omit to hide it |
| `data` | `readonly object[]` | — | Chart rows, one per axis of the radar |
| `angleKey` | `string` | — | Field of `data` that names each axis |
| `series` | `RadarSeries[]` | — | Shapes drawn on the radar, one per compared item |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [radar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radar-chart.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

# ScatterBubbleCard

> Scatter & Bubble Chart (L14) — Multi-series X/Y points · Z-axis bubble sizing

- Install: `npx shadcn@latest add @glaze/scatter-bubble-card`
- Import: `import { ScatterBubbleCard } from '@/components/cards/scatter-bubble-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/scatter-bubble-card.json

## Usage

```tsx
import { ScatterBubbleCard } from '@/components/cards/scatter-bubble-card'

export function Example() {
  return (
    <ScatterBubbleCard
      tone="white"
      title="Node latency vs throughput"
      subtitle="Bubble size: concurrent connections"
      badge="6 nodes"
      xKey="latency"
      yKey="qps"
      zKey="size"
      xLabel="Latency"
      yLabel="Throughput"
      xUnit="ms"
      yUnit=" req/s"
      series={[
        {
          name: 'Main cluster',
          hue: 'periwinkle',
          data: [
            { latency: 12, qps: 1800, size: 200 },
            { latency: 17, qps: 2700, size: 280 },
            { latency: 23, qps: 3600, size: 350 },
          ],
        },
        {
          name: 'Canary',
          hue: 'aqua',
          data: [
            { latency: 10, qps: 2200, size: 220 },
            { latency: 15, qps: 3400, size: 310 },
            { latency: 19, qps: 4250, size: 380 },
          ],
        },
      ]}
    />
  )
}
```

## Props

### ScatterBubbleCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `subtitle?` | `string` | — | Line under the heading, omit to hide |
| `badge?` | `string` | — | Text of the tag in the top right corner, omit to hide |
| `badgeHue?` | `Hue` | `'aqua'` | Color of the tag |
| `series` | `ScatterSeries[]` | — | Groups of points, each drawn as its own series |
| `xKey` | `string` | — | Field of each point plotted on the x axis |
| `yKey` | `string` | — | Field of each point plotted on the y axis |
| `zKey?` | `string` | — | Field of each point that sets the bubble size, omit for equal dots |
| `xLabel?` | `string` | — | Name of the x axis |
| `yLabel?` | `string` | — | Name of the y axis |
| `xUnit?` | `string` | — | Unit of the x values |
| `yUnit?` | `string` | — | Unit of the y values |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [scatter-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scatter-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

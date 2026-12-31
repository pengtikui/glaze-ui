# LiveStreamCard

> Live Stream (W68) — Time on air · current viewers · viewer trend · likes and sales

- Install: `npx shadcn@latest add @glaze/live-stream-card`
- Import: `import { LiveStreamCard } from '@/components/cards/live-stream-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/live-stream-card.json

## Usage

```tsx
import { LiveStreamCard } from '@/components/cards/live-stream-card'

export function Example() {
  return (
    <LiveStreamCard
      title="Fall collection launch"
      duration="01:24:36"
      viewers={12846}
      trend={[1200, 3800, 5200, 7600, 7100, 9400, 11800, 10900, 13600, 14200, 12100, 12846]}
      stats={[
        { label: 'Peak', value: '14,208' },
        { label: 'Likes', value: '86K' },
        { label: 'Sales', value: '$362K' },
      ]}
    />
  )
}
```

## Props

### LiveStreamCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Stream title |
| `duration` | `string` | — | Time on air |
| `viewers` | `number` | — | People watching now |
| `trend` | `number[]` | — | Viewers over time, oldest first |
| `stats` | `{ label: string; value: string }[]` | — | Totals so far, such as peak viewers, likes and sales |

## Built from

- UI components: [rolling-number](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md), [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- npm: `cn`

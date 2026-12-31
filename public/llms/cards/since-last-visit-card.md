# SinceLastVisitCard

> Since Last Visit (W41) — Delta event pill · trend area chart with last-visit reference line

- Install: `npx shadcn@latest add @glaze/since-last-visit-card`
- Import: `import { SinceLastVisitCard } from '@/components/cards/since-last-visit-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/since-last-visit-card.json

## Usage

```tsx
import { SinceLastVisitCard } from '@/components/cards/since-last-visit-card'

export function Example() {
  return (
    <SinceLastVisitCard
      lastVisitTime="Yesterday 18:40"
      lastVisitPoint="Yest. 18:00"
      highlights={[
        { label: '+14 commits', hue: 'mint' },
        { label: '+2 alerts', hue: 'peach' },
      ]}
      data={[
        { label: 'Yest. 06:00', value: 180 },
        { label: 'Yest. 12:00', value: 240 },
        { label: 'Yest. 18:00', value: 210 },
        { label: 'Today 00:00', value: 165 },
        { label: 'Today 06:00', value: 295 },
        { label: 'Today 12:00', value: 368 },
      ]}
    />
  )
}
```

## Props

### SinceLastVisitCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Since last visit'` | Heading of the card |
| `lastVisitTime` | `string` | — | Last visit time text, e.g. "Yesterday 18:40" |
| `data` | `{ label: string; value: number }[]` | — | Trend series data |
| `lastVisitPoint` | `string` | — | Last-visit marker matching a `label` in data |
| `highlights?` | `{ label: string; hue?: Hue }[]` | `[]` | Summary tag of new events |
| `hue?` | `Hue` | `'accent'` | Color of the chart, the last-visit marker and tags without their own hue |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [area-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/area-chart.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

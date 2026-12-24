# ClockCard

> World Clock (S13) — City · live time · date

- Install: `npx shadcn@latest add @glaze/clock-card`
- Import: `import { ClockCard } from '@/components/cards/clock-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/clock-card.json

## Usage

```tsx
import { ClockCard } from '@/components/cards/clock-card'

export function Example() {
  return <ClockCard tone="ink" weekday="New York · Fri" live />
}
```

## Props

### ClockCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `weekday?` | `string` | — | Weekday text; omit to show today from the viewer's clock |
| `time?` | `string` | — | Time text; omit to show the viewer's local time as HH:mm |
| `dateText?` | `string` | — | Date text; omit to show today from the viewer's clock |
| `live?` | `boolean` | `false` | Refreshes the viewer's clock every second |
| `tone?` | `TileTone` | `'periwinkle'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`

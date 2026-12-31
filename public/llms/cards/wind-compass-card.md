# WindCompassCard

> Wind Compass (S50) — Compass · wind direction and speed · gusts

- Install: `npx shadcn@latest add @glaze/wind-compass-card`
- Import: `import { WindCompassCard } from '@/components/cards/wind-compass-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `t` 1 × 2, min height 416px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/wind-compass-card.json

## Usage

```tsx
import { WindCompassCard } from '@/components/cards/wind-compass-card'

export function Example() {
  return <WindCompassCard degrees={52} speed={18} gust={31} />
}
```

## Props

### WindCompassCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `degrees` | `number` | — | Where the wind comes from, in degrees clockwise from north |
| `speed` | `number` | — | Wind speed, shown in the middle of the dial |
| `unit?` | `string` | `'km/h'` | Unit of the speed and gust |
| `gust?` | `number` | — | Strongest gust in the same unit |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`

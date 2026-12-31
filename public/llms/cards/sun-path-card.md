# SunPathCard

> Sunrise and Sunset (W74) — Day length · path of the sun · sunrise and sunset times

- Install: `npx shadcn@latest add @glaze/sun-path-card`
- Import: `import { SunPathCard } from '@/components/cards/sun-path-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sun-path-card.json

## Usage

```tsx
import { SunPathCard } from '@/components/cards/sun-path-card'

export function Example() {
  return <SunPathCard sunrise="06:52" sunset="16:56" now="14:30" change="+1 min" />
}
```

## Props

### SunPathCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sunrise` | `string` | — | Sunrise as HH:mm |
| `sunset` | `string` | — | Sunset as HH:mm |
| `now` | `string` | — | Current time as HH:mm |
| `change?` | `string` | — | Difference in day length to yesterday |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

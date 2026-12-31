# BatteryCard

> Battery Level (S15) — Device · 5-cell charge bar · remaining runtime

- Install: `npx shadcn@latest add @glaze/battery-card`
- Import: `import { BatteryCard } from '@/components/cards/battery-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/battery-card.json

## Usage

```tsx
import { BatteryCard } from '@/components/cards/battery-card'

export function Example() {
  return <BatteryCard tone="mint" device="MacBook Pro" percent={86} charging remaining="Charging · Full in 18 min" />
}
```

## Props

### BatteryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `device` | `string` | — | Name of the device |
| `percent` | `number` | — | Charge level from 0 to 100 |
| `charging?` | `boolean` | `false` | Shows the charging icon |
| `remaining` | `string` | — | Text under the level bar, such as the time left |
| `tone?` | `TileTone` | `'mint'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

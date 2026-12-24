# WaterIntakeCard

> Water Intake (S22) — Cup count · interactive +1 increment

- Install: `npx shadcn@latest add @glaze/water-intake-card`
- Import: `import { WaterIntakeCard } from '@/components/cards/water-intake-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/water-intake-card.json

## Usage

```tsx
import { WaterIntakeCard } from '@/components/cards/water-intake-card'

export function Example() {
  return <WaterIntakeCard tone="sky" defaultValue={5} goal={8} />
}
```

## Props

### WaterIntakeCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | Cups (controlled) |
| `defaultValue?` | `number` | `0` | Default cups |
| `goal?` | `number` | `8` | Daily goal in cups |
| `onValueChange?` | `(cups: number) => void` | — | Called when the cup count changes |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

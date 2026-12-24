# TemperatureCard

> Thermostat (S16) — Room · interactive +/- temperature controls

- Install: `npx shadcn@latest add @glaze/temperature-card`
- Import: `import { TemperatureCard } from '@/components/cards/temperature-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/temperature-card.json

## Usage

```tsx
import { TemperatureCard } from '@/components/cards/temperature-card'

export function Example() {
  return <TemperatureCard tone="aqua" room="Living room AC" defaultValue={23} mode="Cool" />
}
```

## Props

### TemperatureCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `room` | `string` | — | Room or device name |
| `value?` | `number` | — | Target temperature (controlled) |
| `defaultValue?` | `number` | `23` | Default target temperature |
| `min?` | `number` | `16` | Minimum temperature |
| `max?` | `number` | `30` | Maximum temperature |
| `onValueChange?` | `(temp: number) => void` | — | Called when the temperature changes |
| `mode?` | `string` | — | Mode text, e.g. cooling, heating; omit to hide it |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

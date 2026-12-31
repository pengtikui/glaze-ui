# PowerFlowCard

> Energy Flow (W40) — Solar, battery, grid, and load nodes with animated power flow dots

- Install: `npx shadcn@latest add @glaze/power-flow-card`
- Import: `import { PowerFlowCard } from '@/components/cards/power-flow-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/power-flow-card.json

## Usage

```tsx
import { PowerFlowCard } from '@/components/cards/power-flow-card'

export function Example() {
  return (
    <PowerFlowCard
      solarKw={4.8}
      batteryKw={1.6}
      batteryPct={82}
      gridKw={-0.7}
      homeKw={2.5}
    />
  )
}
```

## Props

### PowerFlowCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Energy flow'` | Heading of the card |
| `solarKw` | `number` | — | Solar output (kW) |
| `batteryKw` | `number` | — | Battery power (kW): positive is charging, negative is discharging |
| `batteryPct?` | `number` | — | Battery charge percentage; omit to hide it |
| `gridKw` | `number` | — | Grid power (kW): positive is drawing, negative is exporting |
| `homeKw` | `number` | — | Home load (kW) |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`

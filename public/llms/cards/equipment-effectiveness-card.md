# EquipmentEffectivenessCard

> Equipment Effectiveness (W81) — OEE · losses in availability, performance and quality · target

- Install: `npx shadcn@latest add @glaze/equipment-effectiveness-card`
- Import: `import { EquipmentEffectivenessCard } from '@/components/cards/equipment-effectiveness-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: industry
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/equipment-effectiveness-card.json

## Usage

```tsx
import { EquipmentEffectivenessCard } from '@/components/cards/equipment-effectiveness-card'

export function Example() {
  return <EquipmentEffectivenessCard machine="Molding press 3" period="Morning shift" plannedMinutes={480} availability={88} performance={82} quality={97} target={80} />
}
```

## Props

### EquipmentEffectivenessCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `machine` | `string` | — | Machine or line name |
| `period?` | `string` | — | Shift or day measured |
| `plannedMinutes` | `number` | — | Minutes the machine was meant to run |
| `availability` | `number` | — | Share of the planned time it ran, 0 to 100 |
| `performance` | `number` | — | Speed compared to the rated speed while it ran, 0 to 100 |
| `quality` | `number` | — | Share of good parts, 0 to 100 |
| `target?` | `number` | — | OEE to reach, 0 to 100 |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

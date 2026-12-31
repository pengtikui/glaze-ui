# BloodPressureCard

> Blood Pressure (S43) — Systolic and diastolic · normal range scale · pulse and time

- Install: `npx shadcn@latest add @glaze/blood-pressure-card`
- Import: `import { BloodPressureCard } from '@/components/cards/blood-pressure-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/blood-pressure-card.json

## Usage

```tsx
import { BloodPressureCard } from '@/components/cards/blood-pressure-card'

export function Example() {
  return <BloodPressureCard systolic={118} diastolic={76} pulse={68} measuredAt="Today 07:40" />
}
```

## Props

### BloodPressureCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `systolic` | `number` | — | Upper value in mmHg |
| `diastolic` | `number` | — | Lower value in mmHg |
| `pulse?` | `number` | — | Heart rate at the same time |
| `measuredAt?` | `string` | — | Time of the reading |

## Built from

- UI components: [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`

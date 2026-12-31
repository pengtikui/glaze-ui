# AirQualityCard

> Air Quality (S41) — Location · AQI and level · six-level scale · pollutant readings

- Install: `npx shadcn@latest add @glaze/air-quality-card`
- Import: `import { AirQualityCard } from '@/components/cards/air-quality-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/air-quality-card.json

## Usage

```tsx
import { AirQualityCard } from '@/components/cards/air-quality-card'

export function Example() {
  return (
    <AirQualityCard
      location="Shanghai · Jing’an"
      aqi={68}
      pollutants={[
        { label: 'PM2.5', value: 42 },
        { label: 'PM10', value: 71 },
        { label: 'Ozone', value: 88 },
      ]}
    />
  )
}
```

## Props

### AirQualityCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `location` | `string` | — | Place of the reading |
| `aqi` | `number` | — | Air quality index, 0–500 |
| `pollutants?` | `{ label: string; value: number \| string }[]` | `[]` | Readings under the scale, such as PM2.5 and ozone |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`

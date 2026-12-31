# WeatherForecastCard

> 5-Day Forecast (W15) — 5-day high/low temperatures and precipitation chance

- Install: `npx shadcn@latest add @glaze/weather-forecast-card`
- Import: `import { WeatherForecastCard } from '@/components/cards/weather-forecast-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/weather-forecast-card.json

## Usage

```tsx
import { WeatherForecastCard } from '@/components/cards/weather-forecast-card'

export function Example() {
  return (
    <WeatherForecastCard
      tone="sky"
      location="New York"
      days={[
        { day: 'Today', high: 22, low: 14, rain: '10%' },
        { day: 'Sat', high: 24, low: 15, rain: '5%' },
        { day: 'Sun', high: 20, low: 13, rain: '40%' },
        { day: 'Mon', high: 19, low: 11, rain: '15%' },
        { day: 'Tue', high: 23, low: 14, rain: '0%' },
      ]}
    />
  )
}
```

## Props

### WeatherForecastCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `location` | `string` | — | Place name shown in the header |
| `days` | `{ day: string; low: number; high: number; rain: string }[]` | — | Daily forecasts, only the first five are shown |
| `tone?` | `TileTone` | `'sky'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

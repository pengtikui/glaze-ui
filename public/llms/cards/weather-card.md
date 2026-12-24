# WeatherCard

> Weather (S14) — City · temperature · feels-like and humidity

- Install: `npx shadcn@latest add @glaze/weather-card`
- Import: `import { WeatherCard } from '@/components/cards/weather-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/weather-card.json

## Usage

```tsx
import { WeatherCard } from '@/components/cards/weather-card'

export function Example() {
  return <WeatherCard tone="sky" city="New York" temp={21} condition="Sunny" feelsLike="Humidity 52%" />
}
```

## Props

### WeatherCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `city` | `string` | — | Name of the city |
| `temp` | `number` | — | Current temperature in degrees |
| `condition` | `string` | — | Weather condition text |
| `feelsLike` | `string` | — | Text beside the condition, such as the apparent temperature |
| `tone?` | `TileTone` | `'sky'` | Card background |

## Built from

- UI components: [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`, `kubai-icons-react`

# WeatherPage

> Page 44 · Weather — A sky that changes through the day, with an hourly curve and a seven-day forecast.

- Drag the hour and the sky and readings follow
- Temperature range for the next seven days
- Daylight, moon phase, wind, and air quality

- Install: `npx shadcn@latest add @glaze/page-weather`
- Import: `import { WeatherPage } from '@/components/pages/weather-page'`
- Category: life
- Color mode and palette: expressive / `pastel-bento` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/weather?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-weather.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { WeatherPage } from '@/components/pages/weather-page'

export default function Page() {
  return <WeatherPage />
}
```

## Built from

- Cards: [air-quality-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/air-quality-card.md), [moon-phase-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/moon-phase-card.md), [sun-path-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/sun-path-card.md), [wind-compass-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/wind-compass-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/theme`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`

# SmartHomeDemoPage

> Page 12 · Smart Home Console — Room sensors, climate and lighting controls, solar power flow, and home scenes.

- Home, Cinema, Sleep, and Away scenes sync devices and power draw live
- Animated solar, battery, and grid power flow card
- Hold-to-confirm away power-off guard and multi-track media player

- Install: `npx shadcn@latest add @glaze/page-smart-home`
- Import: `import { SmartHomeDemoPage } from '@/components/pages/smart-home-demo'`
- Category: dashboard
- Color mode and palette: expressive / `botanical` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/smart-home?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-smart-home.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { SmartHomeDemoPage } from '@/components/pages/smart-home-demo'

export default function Page() {
  return <SmartHomeDemoPage />
}
```

## Built from

- Cards: [area-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/area-trend-card.md), [battery-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/battery-card.md), [command-palette-bar-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/command-palette-bar-card.md), [device-control-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/device-control-strip-card.md), [floor-plan-sensor-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/floor-plan-sensor-card.md), [hold-action-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/hold-action-card.md), [media-player-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/media-player-card.md), [metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-card.md), [power-flow-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/power-flow-card.md), [quick-action-grid-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quick-action-grid-card.md), [quick-settings-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quick-settings-card.md), [schedule-agenda-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/schedule-agenda-card.md), [slider-control-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/slider-control-card.md), [switch-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/switch-card.md), [temperature-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/temperature-card.md), [weather-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/weather-card.md), [weather-forecast-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/weather-forecast-card.md)
- UI components: [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `kubai-icons-react`

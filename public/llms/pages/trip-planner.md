# TripPlannerPage

> Page 29 · Trip Planner — Day-by-day plan with hotel, flight, and budget.

- One column per day, sorted by time
- Add and remove stops
- Copy the plan as text

- Install: `npx shadcn@latest add @glaze/page-trip-planner`
- Import: `import { TripPlannerPage } from '@/components/pages/trip-planner-page'`
- Category: life
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/trip-planner?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-trip-planner.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { TripPlannerPage } from '@/components/pages/trip-planner-page'

export default function Page() {
  return <TripPlannerPage />
}
```

## Built from

- Cards: [budget-meter-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/budget-meter-card.md), [checklist-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/checklist-card.md), [flight-route-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/flight-route-card.md), [hotel-stay-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/hotel-stay-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [time-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/time-field.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`

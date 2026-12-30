# HotelDashboardPage

> Page 60 · Hotel Dashboard — A board of rooms by date.

- Drag a booking to another room
- Arrivals and departures today
- Housekeeping progress

- Install: `npx shadcn@latest add @glaze/page-hotel-dashboard`
- Import: `import { HotelDashboardPage } from '@/components/pages/hotel-dashboard-page'`
- Category: dashboard
- Color mode and palette: harmonious / `mineral-cool` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/hotel-dashboard?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-hotel-dashboard.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { HotelDashboardPage } from '@/components/pages/hotel-dashboard-page'

export default function Page() {
  return <HotelDashboardPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [key-value-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md), [meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@base-ui/react`, `@phosphor-icons/react`, `cn`

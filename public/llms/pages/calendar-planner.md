# CalendarPlannerPage

> Page 02 · Schedule & Booking Planner — Weekly calendar, public booking page, shift roster, and project schedule.

- Four views: Week Calendar, Booking, Shift Roster, and Roadmap
- Confirmed bookings write directly into the team weekly schedule
- Right-side Drawer form for creating team events

- Install: `npx shadcn@latest add @glaze/page-calendar-planner`
- Import: `import { CalendarPlannerPage } from '@/components/pages/calendar-planner-page'`
- Category: workspace
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/calendar-planner?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-calendar-planner.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { CalendarPlannerPage } from '@/components/pages/calendar-planner-page'

export default function Page() {
  return <CalendarPlannerPage />
}
```

## Built from

- Blocks: [calendar-booking-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/calendar-booking-block.md), [gantt-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/gantt-block.md), [schedule-assign-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/schedule-assign-block.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [calendar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/calendar.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `date-fns`

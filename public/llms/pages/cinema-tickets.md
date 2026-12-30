# CinemaTicketsPage

> Page 45 · Cinema Tickets — From showtime and seats to the ticket code.

- Seat map split into price zones
- Pick seats together in one press
- A ticket with its pickup code after payment

- Install: `npx shadcn@latest add @glaze/page-cinema-tickets`
- Import: `import { CinemaTicketsPage } from '@/components/pages/cinema-tickets-page'`
- Category: commerce
- Color mode and palette: expressive / `warm-editorial` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/cinema-tickets?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-cinema-tickets.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { CinemaTicketsPage } from '@/components/pages/cinema-tickets-page'

export default function Page() {
  return <CinemaTicketsPage />
}
```

## Built from

- Cards: [event-ticket-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/event-ticket-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [rolling-number](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toggle-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`

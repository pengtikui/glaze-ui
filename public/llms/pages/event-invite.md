# EventInvitePage

> Page 36 · Event Invitation — Cover, countdown, schedule, dress colors, and RSVP.

- Countdown updates every second
- Tap a color for outfit ideas
- Confetti when you say yes

- Install: `npx shadcn@latest add @glaze/page-event-invite`
- Import: `import { EventInvitePage } from '@/components/pages/event-invite-page'`
- Category: life
- Color mode and palette: expressive / `warm-editorial` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/event-invite?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-event-invite.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { EventInvitePage } from '@/components/pages/event-invite-page'

export default function Page() {
  return <EventInvitePage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [carousel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/carousel.md), [color-swatch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/color-swatch.md), [confetti](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/confetti.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`

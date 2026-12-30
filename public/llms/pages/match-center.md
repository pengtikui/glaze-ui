# MatchCenterPage

> Page 50 · Match Center — Knockout bracket, scores, and match stats.

- Pick a team to trace its way through the bracket
- Match timeline and head-to-head stats
- Predictions carry into the next round

- Install: `npx shadcn@latest add @glaze/page-match-center`
- Import: `import { MatchCenterPage } from '@/components/pages/match-center-page'`
- Category: life
- Color mode and palette: expressive / `botanical` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/match-center?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-match-center.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { MatchCenterPage } from '@/components/pages/match-center-page'

export default function Page() {
  return <MatchCenterPage />
}
```

## Built from

- Cards: [poll-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/poll-card.md), [scoreboard-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/scoreboard-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [timeline](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/timeline.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`, `motion`

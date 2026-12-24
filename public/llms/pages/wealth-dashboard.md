# WealthDashboardPage

> Page 19 · Personal Wealth Dashboard — Multi-account net worth, savings goals, PnL calendar, and cross-border FX transfers.

- Three views: Portfolio Overview, PnL Calendar, and Transfer & FX
- Goal progress cards, holdings breakdown, and recurring contribution plans
- Live multi-currency FX estimate and transfer receipt generation

- Install: `npx shadcn@latest add @glaze/page-wealth-dashboard`
- Import: `import { WealthDashboardPage } from '@/components/pages/wealth-dashboard-page'`
- Category: finance
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/wealth-dashboard?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-wealth-dashboard.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { WealthDashboardPage } from '@/components/pages/wealth-dashboard-page'

export default function Page() {
  return <WealthDashboardPage />
}
```

## Built from

- Blocks: [finance-pnl-journal-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/finance-pnl-journal-block.md), [finance-transfer-fx-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/finance-transfer-fx-block.md), [portfolio-overview-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/portfolio-overview-block.md)
- Cards: [holdings-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/holdings-card.md), [market-sentiment-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/market-sentiment-card.md), [savings-goal-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/savings-goal-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`

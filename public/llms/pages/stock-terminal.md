# StockTerminalPage

> Page 18 · Stock Trading Terminal — Linked trading desk, market overview, stock screener, and PnL journal.

- Four views: Trading, Market Overview, Screener, and PnL Journal
- Clicking any symbol jumps directly to the order ticket
- Journal view combines PnL calendar, holdings, and trade notes

- Install: `npx shadcn@latest add @glaze/page-stock-terminal`
- Import: `import { StockTerminalPage } from '@/components/pages/stock-terminal-page'`
- Category: finance
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/stock-terminal?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-stock-terminal.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { StockTerminalPage } from '@/components/pages/stock-terminal-page'

export default function Page() {
  return <StockTerminalPage />
}
```

## Built from

- Blocks: [finance-pnl-journal-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/finance-pnl-journal-block.md), [market-overview-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/market-overview-block.md), [stock-trading-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/stock-trading-block.md)
- Cards: [stock-screener-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/stock-screener-card.md), [ticker-tape-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ticker-tape-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`

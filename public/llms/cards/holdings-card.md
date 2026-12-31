# HoldingsCard

> Holdings (L32) — Share quantity · cost vs market price · unrealized PnL · weight bars

- Install: `npx shadcn@latest add @glaze/holdings-card`
- Import: `import { HoldingsCard } from '@/components/cards/holdings-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/holdings-card.json

## Usage

```tsx
import { HoldingsCard } from '@/components/cards/holdings-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <HoldingsCard
      tone="white"
      title="Positions"
      totalValue="1,024,300.00"
      totalPnl="+84,620.00"
      totalPnlPct={9.01}
      positions={[
        { symbol: 'COST', name: 'Costco', qty: 200, avgCost: 1542.0, lastPrice: 1688.5, marketValue: '337,700', pnl: '+29,300', pnlPct: 9.5, weight: 33 },
        { symbol: 'FSLR', name: 'First Solar', qty: 1000, avgCost: 238.4, lastPrice: 268.5, marketValue: '268,500', pnl: '+30,100', pnlPct: 12.63, weight: 26 },
        { symbol: 'BAC', name: 'Bank of America', qty: 6000, avgCost: 39.2, lastPrice: 38.62, marketValue: '231,720', pnl: '-3,480', pnlPct: -1.48, weight: 23 },
        { symbol: 'RIVN', name: 'Rivian', qty: 600, avgCost: 262.8, lastPrice: 310.63, marketValue: '186,380', pnl: '+28,700', pnlPct: 18.2, weight: 18 },
      ]}
      onSelect={(sym) => toast({ title: `View ${sym}`, status: 'info' })}
    />
  )
}
```

## Props

### HoldingsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `totalValue` | `string` | — | Total holdings value text |
| `totalPnl` | `string` | — | Total P&L text |
| `totalPnlPct` | `number` | — | Total P&L return (percent number, e.g. `8.42`) |
| `positions` | `HoldingPosition[]` | — | Holdings |
| `currency?` | `string` | `'$'` | Currency symbol (default `¥`) |
| `onSelect?` | `(symbol: string) => void` | — | Called when a holding row is clicked |

### Types

**`HoldingPosition`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | Yes | Ticker |
| `name` | `string` | Yes | Security name |
| `qty` | `number` | Yes | Position size |
| `avgCost` | `number` | Yes | Average cost |
| `lastPrice` | `number` | Yes | Last price |
| `marketValue` | `string` | Yes | Position value text |
| `pnl` | `string` | Yes | Unrealized P&L text |
| `pnlPct` | `number` | Yes | Unrealized P&L return (percent number) |
| `weight` | `number` | Yes | Position weight (0–100) |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`

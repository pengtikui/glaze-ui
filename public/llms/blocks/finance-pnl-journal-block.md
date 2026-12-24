# FinancePnlJournalBlock

> Trading Review & PnL Journal — Monthly profit/loss calendar, holdings breakdown, savings goal, and win-rate summary.

- Month switcher updates PnL heatmap and win-rate metrics
- Follows trend color conventions for daily profit and loss
- Combines position weights with savings goal progress

- Install: `npx shadcn@latest add @glaze/finance-pnl-journal-block`
- Import: `import { FinancePnlJournalBlock } from '@/components/blocks/finance-pnl-journal-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/finance-pnl-journal-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/finance-pnl-journal-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { FinancePnlJournalBlock } from '@/components/blocks/finance-pnl-journal-block'

export function Example() {
  return <FinancePnlJournalBlock />
}
```

## Props

### FinancePnlJournalBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Trading journal'` | Block title |
| `subtitle?` | `string` | — | Block subtitle (generated from the current month's trades when omitted) |
| `months?` | `PnlJournalMonth[]` | `DEFAULT_MONTHS` | Review data organized by month |
| `defaultMonthId?` | `string` | — | Month ID selected initially |
| `onSelectDay?` | `(day: PnlCalendarDay, monthId: string) => void` | — | Called when a day in the calendar is clicked |
| `onSelectSymbol?` | `(symbol: string) => void` | — | Called when a holding is clicked |
| `onSaveNote?` | `(note: string, day: PnlCalendarDay, monthId: string) => void` | — | Called with the trimmed note, its day and the month ID when the review note is saved |

### Types

**`PnlJournalMonth`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique month ID |
| `label` | `string` | Yes | Full month label |
| `shortLabel` | `string` | Yes | Short label for the segmented control |
| `totalPnl` | `string` | Yes | Month-to-date P&L text |
| `totalTrend` | `MarketTrend` | Yes | Direction of this month's P&L |
| `winRate` | `string` | Yes | Win rate text |
| `winDays` | `number` | Yes | Profitable days |
| `lossDays` | `number` | Yes | Losing days |
| `maxDrawdown` | `string` | Yes | Max drawdown text |
| `maxDrawdownNote` | `string` | Yes | Date of the max drawdown |
| `sharpeRatio` | `string` | Yes | Sharpe ratio |
| `profitFactor` | `string` | Yes | Profit/loss ratio |
| `tradeCount` | `number` | Yes | Number of trades this month |
| `days` | `PnlCalendarDay[]` | Yes | Daily P&L records |
| `notes` | `Record<number, { summary: string; tags: { label: string; hue: Hue }[] }>` | Yes | Review notes indexed by day number |
| `holdingsTotalValue` | `string` | Yes | Total market value of holdings |
| `holdingsTotalPnl` | `string` | Yes | Cumulative P&L text for holdings |
| `holdingsTotalPnlPct` | `number` | Yes | Cumulative return on holdings |
| `positions` | `HoldingPosition[]` | Yes | Holdings breakdown |
| `goal` | `{ /** Goal name */ title: string /** Return earned so far */ saved: number /** Return to reach by the end of the year */ target: number /** Text for the return needed per month */ monthlyPlan: string /** Text for the time left */ eta: string }` | Yes | Progress toward the annual return goal |

## Built from

- Cards: [holdings-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/holdings-card.md), [pnl-calendar-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/pnl-calendar-card.md), [savings-goal-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/savings-goal-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

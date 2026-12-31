# PnlCalendarCard

> PnL Calendar (L31) — Monthly daily profit/loss heatmap · win rate and net monthly return

- Install: `npx shadcn@latest add @glaze/pnl-calendar-card`
- Import: `import { PnlCalendarCard } from '@/components/cards/pnl-calendar-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pnl-calendar-card.json

## Usage

```tsx
import { PnlCalendarCard } from '@/components/cards/pnl-calendar-card'

export function Example() {
  return (
    <PnlCalendarCard
      tone="white"
      title="P&L calendar"
      monthLabel="Nov 2026"
      month="2026-11"
      totalPnl="+$18,420"
      totalTrend="up"
      winRate="68%"
      days={[
        { day: 2, pnl: 2180 },
        { day: 3, pnl: -960 },
        { day: 4, pnl: 3420 },
        { day: 5, pnl: 1250 },
        { day: 6, pnl: -1840 },
        { day: 9, pnl: 4120 },
        { day: 10, pnl: 860 },
        { day: 11, pnl: -620 },
        { day: 12, pnl: 2740 },
        { day: 13, pnl: 1580 },
        { day: 16, pnl: -2310 },
        { day: 17, pnl: 1940 },
        { day: 18, pnl: 3260 },
        { day: 19, pnl: -480 },
        { day: 20, pnl: 2890 },
        { day: 23, pnl: -1120 },
        { day: 24, pnl: 1640 },
        { day: 25, pnl: -890 },
        { day: 26, pnl: 940 },
        { day: 27, pnl: -1180 },
      ]}
    />
  )
}
```

## Props

### PnlCalendarCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `monthLabel` | `string` | — | Month label (e.g. `November 2026`) |
| `month?` | `string` | — | Month as `YYYY-MM`; lines days up with their weekday and drops the weekend columns when no day falls on one |
| `totalPnl` | `string` | — | Month-to-date P&L text (e.g. `+$18,420`) |
| `totalTrend` | `MarketTrend` | — | Direction of the month-to-date P&L |
| `winRate` | `string` | — | Win rate text (e.g. `68%`) |
| `days` | `PnlCalendarDay[]` | — | Daily P&L data |
| `maxAbsPnl?` | `number` | — | Max absolute P&L used to normalize color depth; defaults to the data maximum |
| `onSelectDay?` | `(day: PnlCalendarDay) => void` | — | Called when a day is clicked |

### Types

**`PnlCalendarDay`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `day` | `number` | Yes | Day of month (1–31) |
| `pnl` | `number` | Yes | Daily P&L value (positive is profit, negative is loss, 0 is flat) |
| `label` | `string` | No | Optional daily P&L note or formatted text |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`

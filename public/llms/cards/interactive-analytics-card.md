# InteractiveAnalyticsCard

> Multi-View Analytics (F12) — Instant area/line/bar switcher · 3-KPI summary strip

- Install: `npx shadcn@latest add @glaze/interactive-analytics-card`
- Import: `import { InteractiveAnalyticsCard } from '@/components/cards/interactive-analytics-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/interactive-analytics-card.json

## Usage

```tsx
import { InteractiveAnalyticsCard } from '@/components/cards/interactive-analytics-card'

export function Example() {
  return (
    <InteractiveAnalyticsCard
      tone="white"
      title="Growth"
      summaries={[
        { label: 'Total active users', value: '128.4k', delta: '+18.6%', status: 'normal' },
        { label: 'Retention', value: '68.4%', delta: '+2.4%', status: 'info' },
        { label: 'Conversion', value: '12.8%', delta: '+1.5%', status: 'normal' },
      ]}
      xKey="m"
      referenceLine={{ y: 500, label: 'Target' }}
      data={[
        { m: 'Jan', active: 360, paid: 180 },
        { m: 'Feb', active: 420, paid: 215 },
        { m: 'Mar', active: 465, paid: 248 },
        { m: 'Apr', active: 530, paid: 290 },
        { m: 'May', active: 610, paid: 342 },
        { m: 'Jun', active: 685, paid: 396 },
      ]}
      series={[
        { dataKey: 'active', label: 'Active teams', hue: 'periwinkle', unit: 'teams' },
        { dataKey: 'paid', label: 'Paid teams', hue: 'aqua', unit: 'teams' },
      ]}
    />
  )
}
```

## Props

### InteractiveAnalyticsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `subtitle?` | `string` | — | Line under the title; omit to hide it |
| `summaries` | `AnalyticsSummaryItem[]` | — | Summary figures above the chart; only the first three are shown |
| `data` | `readonly object[]` | — | Chart rows, one object per point on the x axis |
| `xKey` | `string` | — | Field of each data row used for the x axis |
| `series` | `{ dataKey: string; label: string; hue?: Hue; color?: string; unit?: string }[]` | — | Data fields to plot, with their legend labels and colors |
| `referenceLine?` | `{ y: number; label?: string }` | — | Horizontal line drawn at value y; omit to hide it |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`AnalyticsSummaryItem`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `value` | `string` | Yes |
| `delta` | `string` | Yes |
| `status` | `Status` | No |

## Built from

- UI components: [area-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/area-chart.md), [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [line-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

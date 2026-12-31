# TimesheetCard

> Timesheet (L49) — Hours per project and day · daily totals and overtime · submit

- Install: `npx shadcn@latest add @glaze/timesheet-card`
- Import: `import { TimesheetCard } from '@/components/cards/timesheet-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/timesheet-card.json

## Usage

```tsx
import { TimesheetCard } from '@/components/cards/timesheet-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <TimesheetCard
      title="Oct 12 – 16"
      days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
      rows={[
        { id: 'spruce', project: 'Spruce website', hue: 'periwinkle', hours: [4, 5, 6, 3, 2] },
        { id: 'pos', project: 'Store POS', hue: 'peach', hours: [3, 2, 4, 4, 4] },
        { id: 'hiring', project: 'Interviews', hue: 'mint', hours: [1, 0, 1, 0, 2] },
      ]}
      onSubmit={() => toast({ title: 'Timesheet submitted', status: 'normal' })}
    />
  )
}
```

## Props

### TimesheetCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading, such as the week |
| `days` | `string[]` | — | Column heads |
| `rows` | `TimesheetRow[]` | — | One row per project |
| `dayHours?` | `number` | `8` | Hours a normal day has; anything above counts as overtime |
| `onRowsChange?` | `(rows: TimesheetRow[]) => void` | — | Called with the new rows when an hour changes |
| `onSubmit?` | `(rows: TimesheetRow[]) => void` | — | Called with the rows when the timesheet is submitted |

### Types

**`TimesheetRow`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `project` | `string` | Yes | — |
| `hue` | `Hue` | Yes | — |
| `hours` | `number[]` | Yes | Hours per day, in the order of `days` |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

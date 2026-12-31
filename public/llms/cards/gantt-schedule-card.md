# GanttScheduleCard

> Gantt Schedule (F7) — Multi-lane timeline bars · assignees

- Install: `npx shadcn@latest add @glaze/gantt-schedule-card`
- Import: `import { GanttScheduleCard } from '@/components/cards/gantt-schedule-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/gantt-schedule-card.json

## Usage

```tsx
import { GanttScheduleCard } from '@/components/cards/gantt-schedule-card'

export function Example() {
  return (
    <GanttScheduleCard
      tone="white"
      title="Sprint plan"
      weeks={['W1', 'W2', 'W3', 'W4']}
      lanes={[
        { name: 'Login page redesign', owner: 'Zoe Miller', startPct: 0, widthPct: 40, hue: 'lilac' },
        { name: 'Orders API refactor', owner: 'Liam Brooks', startPct: 25, widthPct: 50, hue: 'sky' },
        { name: 'Integration & QA', owner: 'Everyone', startPct: 60, widthPct: 40, hue: 'mint' },
      ]}
    />
  )
}
```

## Props

### GanttScheduleCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the schedule |
| `weeks` | `string[]` | — | Column labels of the timeline, in order |
| `lanes` | `{ name: string; owner: string; startPct: number; widthPct: number; hue: Hue }[]` | — | One bar per task; startPct and widthPct are percentages (0-100) of the timeline |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

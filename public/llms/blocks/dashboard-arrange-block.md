# DashboardArrangeBlock

> Arrangeable Dashboard Grid — Editable dashboard grid supporting card drag-reordering and width resizing.

- Freely reorder mixed-width cards inside the grid
- Edit mode for toggling card width and visibility
- One-click card restoration from the widget tray

- Install: `npx shadcn@latest add @glaze/dashboard-arrange-block`
- Import: `import { DashboardArrangeBlock } from '@/components/blocks/dashboard-arrange-block'`
- Category: dashboard
- Preview route on the docs site: `/view/blocks/dashboard-arrange-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/dashboard-arrange-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { DashboardArrangeBlock } from '@/components/blocks/dashboard-arrange-block'

export function Example() {
  return <DashboardArrangeBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { DashboardArrangeBlock, type DashboardWidget } from '@/components/blocks/dashboard-arrange-block'

type Props = React.ComponentProps<typeof DashboardArrangeBlock>

export function Example({ initialWidgets, initialHidden }: { initialWidgets: DashboardWidget[]; initialHidden: NonNullable<Props['hidden']> }) {
  const [widgets, setWidgets] = React.useState(initialWidgets)
  const [hidden, setHidden] = React.useState(initialHidden)
  return (
    <DashboardArrangeBlock
      widgets={widgets}
      onWidgetsChange={setWidgets}
      hidden={hidden}
      onHiddenChange={setHidden}
    />
  )
}
```

## Props

### DashboardArrangeBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange' \| 'hidden'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Business overview'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `widgets?` | `DashboardWidget[]` | — | Dashboard cards in order; pass it together with onWidgetsChange to control the list |
| `defaultWidgets?` | `DashboardWidget[]` | `DEFAULT_WIDGETS` | Dashboard cards the block starts with when it manages the list itself |
| `onWidgetsChange?` | `(widgets: DashboardWidget[], eventDetails: DashboardArrangeBlockChangeEventDetails) => void` | — | Called with the next list when a card is dragged to a new place or resized |
| `hidden?` | `string[]` | — | IDs of cards in the hidden tray; pass it together with onHiddenChange to control them |
| `defaultHidden?` | `string[]` | `['churn']` | IDs of cards moved to the hidden tray on first render |
| `onHiddenChange?` | `(hidden: string[], eventDetails: DashboardArrangeBlockChangeEventDetails) => void` | — | Called with the next IDs when a card is hidden or put back |
| `onLayoutChange?` | `(layout: { id: string; size: 's' \| 'w' }[]) => void` | — | Called when edit mode exits, with the order and width of the visible cards |

### Types

**`DashboardWidget`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique card ID |
| `title` | `string` | Yes | Card title |
| `kind` | `DashboardWidgetKind` | Yes | Display variant |
| `size` | `'s' \| 'w'` | Yes | Card width: `s` spans 1 column, `w` spans 2 |
| `tone` | `TileTone` | No | Card tone |
| `value` | `string` | Yes | Key metric value |
| `caption` | `string` | No | Secondary text or period-over-period change |
| `points` | `number[]` | No | Trend data points for the `spark` variant |
| `percent` | `number` | No | Progress percentage for the `progress` variant (0–100) |
| `bars` | `{ label: string; percent: number; hue: Hue }[]` | No | Share bar data for the `bars` variant |

- `DashboardArrangeBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'drag'>`
- `DashboardWidgetKind` = `'metric' \| 'spark' \| 'progress' \| 'bars'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@dnd-kit/helpers`, `@dnd-kit/react`, `@phosphor-icons/react`, `cn`

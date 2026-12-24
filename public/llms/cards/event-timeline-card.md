# EventTimelineCard

> Event Timeline (T2) — Timestamps · status dots · event descriptions

- Install: `npx shadcn@latest add @glaze/event-timeline-card`
- Import: `import { EventTimelineCard } from '@/components/cards/event-timeline-card'`
- Size: `t` — 1 × 2 in the 4-column `<Grid>`, min height 416px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/event-timeline-card.json

## Usage

```tsx
import { EventTimelineCard } from '@/components/cards/event-timeline-card'

export function Example() {
  return (
    <EventTimelineCard
      tone="white"
      title="System events"
      subtitle="Today"
      events={[
        { time: '14:20', text: 'Snapshot backup done', status: 'normal' },
        { time: '12:05', text: 'Released v2.0 RC', status: 'info' },
        { time: '09:40', text: 'Node 04 briefly ran hot', status: 'warning' },
        { time: 'Yesterday', text: 'SSL cert auto-renewed', status: 'normal' },
      ]}
    />
  )
}
```

## Props

### EventTimelineCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `subtitle?` | `string` | — | Short note to the right of the heading, e.g. the day shown; omit to hide it |
| `events` | `TimelineEvent[]` | — | Events of the timeline, in display order |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`TimelineEvent`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | No |
| `text` | `string` | Yes |
| `time` | `string` | Yes |
| `status` | `Status` | No |
| `color` | `string` | No |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [timeline](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/timeline.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`

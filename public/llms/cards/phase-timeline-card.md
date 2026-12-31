# PhaseTimelineCard

> Phase Timeline (F3) — Horizontal milestone nodes with connecting track

- Install: `npx shadcn@latest add @glaze/phase-timeline-card`
- Import: `import { PhaseTimelineCard } from '@/components/cards/phase-timeline-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px; `f` full width, min height auto (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/phase-timeline-card.json

## Usage

```tsx
import { PhaseTimelineCard } from '@/components/cards/phase-timeline-card'

export function Example() {
  return (
    <PhaseTimelineCard
      tone="white"
      title="Release plan"
      subtitle="2 of 4 phases done"
      phases={[
        { name: 'Scope freeze', date: '11/01', state: 'done' },
        { name: 'Design final', date: '11/12', state: 'done' },
        { name: 'Eng sign-off', date: '11/27', state: 'cur' },
        { name: 'Full rollout', date: '12/05', state: 'todo' },
      ]}
    />
  )
}
```

## Props

### PhaseTimelineCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the timeline |
| `subtitle?` | `string` | — | Short text at the right of the heading |
| `phases` | `PhaseItem[]` | — | Stages in order; the one with state 'cur' is highlighted |
| `tone?` | `TileTone` | `'mint'` | Card background |

### Types

**`PhaseItem`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `date` | `string` | Yes |
| `state` | `'done' \| 'cur' \| 'todo'` | Yes |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

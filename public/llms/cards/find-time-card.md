# FindTimeCard

> Find a Time (L50) — Everyone’s free time overlaid · pick a slot · who is busy

- Install: `npx shadcn@latest add @glaze/find-time-card`
- Import: `import { FindTimeCard } from '@/components/cards/find-time-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/find-time-card.json

## Usage

```tsx
import { FindTimeCard } from '@/components/cards/find-time-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <FindTimeCard
      title="Store opening kickoff"
      days={[
        { label: 'Mon', date: '19' },
        { label: 'Tue', date: '20' },
        { label: 'Wed', date: '21' },
        { label: 'Thu', date: '22' },
        { label: 'Fri', date: '23' },
      ]}
      people={[
        { name: 'Fay Fang', initials: 'F', hue: 'peach', busy: [[[9, 12], [14, 16]], [[9, 11], [16, 18]], [[13, 15]], [[9, 10]], [[9, 13]]] },
        { name: 'Joe Hartley', initials: 'J', hue: 'sky', busy: [[[10, 11], [15, 18]], [[9, 12]], [[9, 11], [15, 17]], [[14, 18]], [[11, 12], [15, 16]]] },
        { name: 'Ning Song', initials: 'N', hue: 'mint', busy: [[[13, 17]], [[14, 15], [17, 18]], [[9, 12]], [[9, 12], [15, 16]], [[9, 11]]] },
        { name: 'Leo Rossi', initials: 'L', hue: 'lilac', busy: [[[9, 13]], [[10, 13], [15, 17]], [[11, 14]], [[10, 11], [16, 18]], [[13, 18]]] },
      ]}
      onBook={({ free }) => toast({ title: `${free.length} people invited`, status: 'normal' })}
    />
  )
}
```

## Props

### FindTimeCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | What the meeting is about |
| `days` | `{ label: string; date: string }[]` | — | Column heads, one per day |
| `hours?` | `[start: number, end: number]` | `[9, 18]` | Working hours shown, such as `[9, 18]` |
| `people` | `FindTimePerson[]` | — | People to bring together |
| `onBook?` | `(slot: { day: number; hour: number; free: string[] }) => void` | — | Called with the day index, the start hour and who is free when the slot is booked |

### Types

**`FindTimePerson`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `initials` | `string` | Yes | — |
| `hue` | `Hue` | No | — |
| `busy` | `readonly (readonly (readonly [start: number, end: number])[])[]` | Yes | Busy hours per day, each as `[start, end]` |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`

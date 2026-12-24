# ShiftRosterCard

> Shift Roster (F22) — Staff · shifts of the week · color and hours per shift

- Install: `npx shadcn@latest add @glaze/shift-roster-card`
- Import: `import { ShiftRosterCard } from '@/components/cards/shift-roster-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/shift-roster-card.json

## Usage

```tsx
import { ShiftRosterCard } from '@/components/cards/shift-roster-card'

export function Example() {
  return (
    <ShiftRosterCard
      title="Jing’an store · Week 42"
      today={3}
      days={[
        { label: 'Mon', date: '10/12' },
        { label: 'Tue', date: '10/13' },
        { label: 'Wed', date: '10/14' },
        { label: 'Thu', date: '10/15' },
        { label: 'Fri', date: '10/16' },
        { label: 'Sat', date: '10/17' },
        { label: 'Sun', date: '10/18' },
      ]}
      shifts={{
        am: { label: 'Early', hours: '8–16', hue: 'lemon' },
        pm: { label: 'Mid', hours: '12–20', hue: 'sky' },
        night: { label: 'Late', hours: '16–24', hue: 'lilac' },
      }}
      staff={[
        { name: 'Fay Fang', initials: 'F', hue: 'peach', shifts: ['am', 'am', null, 'am', 'am', 'pm', null] },
        { name: 'Joe Hartley', initials: 'J', hue: 'sky', shifts: ['pm', 'pm', 'pm', null, null, 'am', 'am'] },
        { name: 'Ning Song', initials: 'N', hue: 'mint', shifts: ['night', null, 'night', 'night', 'night', null, 'pm'] },
        { name: 'Leo Rossi', initials: 'R', hue: 'lilac', shifts: [null, 'night', 'am', 'pm', 'pm', 'night', 'night'] },
      ]}
    />
  )
}
```

## Props

### ShiftRosterCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `days` | `{ label: string; date: string }[]` | — | Column heads of the week |
| `today?` | `number` | — | Index of today in `days` |
| `shifts` | `Record<string, ShiftKind>` | — | Kinds of shift, keyed by the code used in the rows |
| `staff` | `ShiftRosterRow[]` | — | One row per person; a missing code is a day off |

### Types

**`ShiftKind`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `hours` | `string` | Yes | Working hours, such as `9–17` |
| `hue` | `Hue` | Yes | — |

**`ShiftRosterRow`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `initials` | `string` | Yes | — |
| `hue` | `Hue` | No | — |
| `shifts` | `(string \| null)[]` | Yes | Shift code per day |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

# SupportQueueCard

> Support Queue (W78) — People waiting · longest wait · status and time per agent

- Install: `npx shadcn@latest add @glaze/support-queue-card`
- Import: `import { SupportQueueCard } from '@/components/cards/support-queue-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: sales
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/support-queue-card.json

## Usage

```tsx
import { SupportQueueCard } from '@/components/cards/support-queue-card'

export function Example() {
  return (
    <SupportQueueCard
      waiting={5}
      longestWait={164}
      targetWait={120}
      agents={[
        { name: 'Fay Fang', initials: 'F', status: 'busy', since: '4:12' },
        { name: 'Ning Song', initials: 'N', status: 'busy', since: '11:38' },
        { name: 'Leo Rossi', initials: 'L', status: 'busy', since: '2:05' },
        { name: 'Anna Xu', initials: 'A', status: 'free', since: '0:20' },
        { name: 'Suri Lin', initials: 'S', status: 'busy', since: '6:47' },
        { name: 'Evan Zhou', initials: 'E', status: 'away', since: '8:30' },
        { name: 'Owen Chen', initials: 'O', status: 'busy', since: '0:52' },
        { name: 'Hugo He', initials: 'H', status: 'away', since: '3:16' },
      ]}
    />
  )
}
```

## Props

### SupportQueueCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `waiting` | `number` | — | Customers waiting right now |
| `longestWait` | `number` | — | Seconds the first one in line has waited |
| `targetWait?` | `number` | — | Seconds a customer should wait at most; the wait turns red above it |
| `agents` | `SupportAgent[]` | — | Agents on shift |

### Types

**`SupportAgent`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `initials` | `string` | Yes | — |
| `status` | `SupportAgentStatus` | Yes | `busy` is talking to a customer, `away` is on a break |
| `since` | `string` | Yes | Time in that status, such as `4:12` |

- `SupportAgentStatus` = `'busy' \| 'free' \| 'away'`

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

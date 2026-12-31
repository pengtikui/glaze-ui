# AiMemoryCard

> AI Memory (T33) — Remembered facts with dates · main switch · delete each one

- Install: `npx shadcn@latest add @glaze/ai-memory-card`
- Import: `import { AiMemoryCard } from '@/components/cards/ai-memory-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-memory-card.json

## Usage

```tsx
import { AiMemoryCard } from '@/components/cards/ai-memory-card'

export function Example() {
  return (
    <AiMemoryCard
      memories={[
        { id: '1', text: 'Lives in Chengdu, UTC+8', time: 'Sep 12' },
        { id: '2', text: 'Weekly reports: numbers first, then conclusions', time: 'Sep 28' },
        { id: '3', text: 'Allergic to peanuts; avoid them in recipes', time: 'Oct 3' },
        { id: '4', text: 'Training for a half marathon in November', time: 'Oct 9' },
        { id: '5', text: 'Prefers code examples in TypeScript', time: 'Yesterday' },
      ]}
    />
  )
}
```

## Props

### AiMemoryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Memory'` | Heading of the card, also the accessible name of the switch |
| `memories` | `AiMemoryItem[]` | — | Facts the assistant keeps between chats |
| `defaultEnabled?` | `boolean` | `true` | Whether memory is switched on at first |
| `onEnabledChange?` | `(enabled: boolean) => void` | — | Called with the new state when the memory switch is toggled |
| `onForget?` | `(memory: AiMemoryItem) => void` | — | Called with the memory that was deleted |

### Types

**`AiMemoryItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `text` | `string` | Yes | — |
| `time` | `string` | Yes | When it was learned |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- npm: `@phosphor-icons/react`, `cn`

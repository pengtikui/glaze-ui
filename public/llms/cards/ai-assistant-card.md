# AiAssistantCard

> AI Assistant (L16) — Collapsible streaming reasoning · message stream · live composer

- Install: `npx shadcn@latest add @glaze/ai-assistant-card`
- Import: `import { AiAssistantCard } from '@/components/cards/ai-assistant-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-assistant-card.json

## Usage

```tsx
import { AiAssistantCard, type AiAssistantTurn } from '@/components/cards/ai-assistant-card'

const TURNS: AiAssistantTurn[] = [
  {
    id: 'm1',
    role: 'user',
    text: 'Why did cluster P99 latency spike today?',
  },
  {
    id: 'm2',
    role: 'assistant',
    reasoning:
      '1. Checked gateway and database metrics for the past 4 hours.\n2. Cache hit rate on ap-east-1 nodes fell from 94% to 61% after 10:15.\n3. Matched against releases: the new batch indexing job is queuing up the connection pool.',
    duration: 2.4,
    text: 'P99 latency rose because the batch reindex job shipped at 10:15 cut the Redis cache hit rate (94% → 61%). Throttle reindexing to 200 req/s and route reads to replicas.',
  },
]

export function Example() {
  return (
    <AiAssistantCard
      title="Ops assistant"
      modelLabel="Gemini 3 Pro"
      defaultTurns={TURNS}
      onSend={(text) =>
        new Promise<AiAssistantTurn>((resolve) => {
          window.setTimeout(() => {
            resolve({
              id: `a-${Date.now()}`,
              role: 'assistant',
              reasoning: `Checking cluster metrics and recent changes related to “${text}”.`,
              duration: 1.3,
              text: `Here are suggested fixes and risks for “${text}”.`,
            })
          }, 850)
        })
      }
    />
  )
}
```

## Props

### AiAssistantCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Assistant name shown in the header |
| `modelLabel?` | `string` | — | Model name shown in the header pill; omit to hide it |
| `defaultTurns?` | `AiAssistantTurn[]` | `[]` | Conversation shown at first |
| `onSend?` | `(text: string) => AiAssistantTurn \| void \| Promise<AiAssistantTurn \| void>` | — | Called when a message is sent; return or resolve with the reply to append it |

### Types

**`AiAssistantTurn`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique key of the turn |
| `role` | `'user' \| 'assistant'` | Yes | Who wrote the message |
| `text` | `string` | Yes | Message text |
| `reasoning` | `string` | No | Reasoning shown in a collapsed block above an assistant message |
| `duration` | `number` | No | Seconds the reasoning took |

## Built from

- UI components: [ai-conversation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-conversation.md), [ai-prompt-input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-prompt-input.md), [ai-reasoning](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-reasoning.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`

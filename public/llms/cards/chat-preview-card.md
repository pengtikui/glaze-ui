# ChatPreviewCard

> Chat Preview (L10) — Team message thread · quick reply input

- Install: `npx shadcn@latest add @glaze/chat-preview-card`
- Import: `import { ChatPreviewCard } from '@/components/cards/chat-preview-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/chat-preview-card.json

## Usage

```tsx
import { ChatPreviewCard } from '@/components/cards/chat-preview-card'

export function Example() {
  return (
    <ChatPreviewCard
      tone="white"
      channel="Product team"
      onlineLabel="3 online"
      messages={[
        { sender: 'Zoe Miller', text: 'When does the new login page ship?', time: '10:02' },
        { sender: 'Liam Brooks', text: 'Canary tonight, full rollout tomorrow', mine: true, time: '10:05' },
      ]}
    />
  )
}
```

## Props

### ChatPreviewCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `channel` | `string` | — | Channel or conversation name |
| `messages` | `ChatPreviewMessage[]` | — | Messages |
| `onlineLabel?` | `string` | — | Online count text in the top-right corner; omit to hide it |
| `onSend?` | `(text: string) => void` | — | Called when a reply is sent |

### Types

**`ChatPreviewMessage`**

| Field | Type | Required |
| --- | --- | --- |
| `sender` | `string` | Yes |
| `text` | `string` | Yes |
| `mine` | `boolean` | No |
| `time` | `string` | Yes |

## Built from

- UI components: [ai-conversation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-conversation.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`

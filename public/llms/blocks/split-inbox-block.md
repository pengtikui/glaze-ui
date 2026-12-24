# SplitInboxBlock

> Resizable Split Inbox Block — Resizable split inbox with thread list on the left and message viewer/reply on the right.

- Draggable divider between message list and reading pane
- Instant unread clearing and starred filtering
- Embeds directly into collaboration or support pages

- Install: `npx shadcn@latest add @glaze/split-inbox-block`
- Import: `import { SplitInboxBlock } from '@/components/blocks/split-inbox-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/split-inbox-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/split-inbox-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SplitInboxBlock } from '@/components/blocks/split-inbox-block'

export function Example() {
  return <SplitInboxBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { SplitInboxBlock, type InboxThread } from '@/components/blocks/split-inbox-block'

export function Example({ initialThreads }: { initialThreads: InboxThread[] }) {
  const [threads, setThreads] = React.useState(initialThreads)
  return (
    <SplitInboxBlock
      threads={threads}
      onThreadsChange={setThreads}
    />
  )
}
```

## Props

### SplitInboxBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Inbox'` | Inbox title |
| `subtitle?` | `string` | — | Subtitle (unread count or mailbox account) |
| `threads?` | `InboxThread[]` | — | Conversations in the list; pass it together with onThreadsChange to control the list |
| `defaultThreads?` | `InboxThread[]` | `DEFAULT_THREADS` | Initial conversations |
| `onThreadsChange?` | `(threads: InboxThread[], eventDetails: SplitInboxBlockChangeEventDetails) => void` | — | Called with the next list when a conversation is read, starred or archived |
| `defaultActiveId?` | `string` | — | Initially selected conversation ID |
| `onSelectThread?` | `(thread: InboxThread) => void` | — | Called when a conversation is selected |
| `onToggleStar?` | `(threadId: string, starred: boolean) => void` | — | Called when a conversation's star is toggled |
| `onArchive?` | `(thread: InboxThread) => void` | — | Called when Archive is clicked |
| `onReply?` | `(payload: { thread: InboxThread; content: string }) => void` | — | Called when a reply is sent |

### Types

**`InboxThread`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique conversation ID |
| `sender` | `string` | Yes | Sender name |
| `initials` | `string` | Yes | Sender avatar initials |
| `hue` | `Hue` | Yes | Avatar hue |
| `subject` | `string` | Yes | Email subject |
| `preview` | `string` | Yes | Preview snippet in the list |
| `body` | `string` | Yes | Full body text |
| `time` | `string` | Yes | Received time |
| `tag` | `string` | Yes | Category tag text |
| `tagHue` | `Hue` | Yes | Category tag hue |
| `unread` | `boolean` | Yes | Whether unread |
| `starred` | `boolean` | Yes | Whether starred |

- `SplitInboxBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [resizable](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/resizable.md), [scroll-area](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scroll-area.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

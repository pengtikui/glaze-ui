# AiConversation

> Chat message list, bubbles, citations, and queued follow-up prompts.

- Install: `npx shadcn@latest add @glaze/ai-conversation`
- Import from: `@/components/ui/ai-conversation`
- Exports: `useAiConversation`, `AiConversation`, `AiConversationContent`, `AiConversationDivider`, `AiConversationScrollButton`, `AiMessage`, `AiMessageAvatar`, `AiMessageContent`, `AiMessageQuote`, `AiMessageActions`, `AiMessageAction`, `AiMessageQuickToolbar`, `AiMessageBranch`, `AiMessageBranchPrevious`, `AiMessageBranchLabel`, `AiMessageBranchNext`, `AiQueuedMessages`, `AiQueuedMessage`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/copy-button`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-conversation.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-conversation-demo.json

## Usage

```tsx
import {
  AiConversation,
  AiConversationContent,
  AiMessage,
  AiMessageAvatar,
  AiMessageContent,
  AiMessageQuickToolbar,
} from '@/components/ui/ai-conversation'

export function Example() {
  return (
    <AiConversation className="h-[320px] rounded-tile bg-glaze-n0">
      <AiConversationContent>
        <AiMessage from="user">
          <AiMessageAvatar label="PT" />
          <AiMessageContent>Summarize last week’s alerts for the orders service.</AiMessageContent>
        </AiMessage>
        <AiMessage from="assistant">
          <AiMessageAvatar />
          <AiMessageContent>
            <p className="m-0">There were 12 alerts last week. 9 were high latency after Wednesday’s release and cleared after the rollback.</p>
            <AiMessageQuickToolbar textToCopy="There were 12 alerts last week. 9 were high latency after Wednesday’s release and cleared after the rollback." />
          </AiMessageContent>
        </AiMessage>
      </AiConversationContent>
    </AiConversation>
  )
}
```

## Examples

### Response branches

Use AiMessageBranch to switch between response versions and AiMessageQuickToolbar for copy and regenerate actions.

```tsx
import * as React from 'react'
import {
  AiMessage,
  AiMessageAvatar,
  AiMessageBranch,
  AiMessageContent,
  AiMessageQuickToolbar,
} from '@/components/ui/ai-conversation'

const VARIANTS = [
  'Put the high-traffic read endpoints behind an edge cache and set a 60s SWR policy at the gateway.',
  'You could also fix it in the database: add a composite covering index on tenant_id and created_at.',
]

export function Example() {
  const [branch, setBranch] = React.useState(1)
  return (
    <AiMessage from="assistant">
      <AiMessageAvatar />
      <AiMessageContent>
        <p className="m-0">{VARIANTS[branch - 1]}</p>
        <div className="flex items-center gap-2">
          <AiMessageBranch value={branch} count={VARIANTS.length} onValueChange={setBranch} />
          <AiMessageQuickToolbar
            textToCopy={VARIANTS[branch - 1]}
            onRegenerate={() => setBranch((b) => (b === 1 ? 2 : 1))}
          />
        </div>
      </AiMessageContent>
    </AiMessage>
  )
}
```

### Empty state

```tsx
import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import { AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <EmptyState size="lg">
      <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
      <EmptyStateTitle>What can I help with?</EmptyStateTitle>
      <EmptyStateActions>
        <AiSuggestions>
          <AiSuggestion suggestion="Summarize today’s alerts" variant="tinted" />
          <AiSuggestion suggestion="Debug slow orders API" variant="tinted" />
        </AiSuggestions>
      </EmptyStateActions>
    </EmptyState>
  )
}
```

### Context compaction, quotes, and queued messages

AiConversationDivider marks context compaction, AiMessageQuote attaches quoted text, and AiQueuedMessages displays pending messages.

```tsx
import {
  AiConversationDivider,
  AiMessage,
  AiMessageAvatar,
  AiMessageContent,
  AiMessageQuote,
  AiQueuedMessage,
  AiQueuedMessages,
} from '@/components/ui/ai-conversation'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiConversationDivider>Compacted first 18 turns · saved 42k tokens</AiConversationDivider>
      <AiMessage from="user">
        <AiMessageAvatar label="PT" />
        <AiMessageContent>
          <AiMessageQuote>The new filter on the orders table doesn’t hit an index.</AiMessageQuote>
          <span>Will building it concurrently affect writes?</span>
        </AiMessageContent>
      </AiMessage>
      <AiQueuedMessages>
        <AiQueuedMessage onRemove={() => {}}>Queued: Apply the fix SQL to staging</AiQueuedMessage>
      </AiQueuedMessages>
    </div>
  )
}
```

### System messages, tinted bubbles, and custom actions

Use from="system" for system notices; AiMessageContent supports variant="tinted" and hue, while AiMessageAction adds custom buttons alongside onFeedback.

```tsx
import * as React from 'react'
import { BookmarkSimpleIcon, DatabaseIcon } from '@phosphor-icons/react'
import {
  AiMessage,
  AiMessageAction,
  AiMessageAvatar,
  AiMessageContent,
  AiMessageQuickToolbar,
  AiMessageQuote,
} from '@/components/ui/ai-conversation'

export function Example() {
  const [pinned, setPinned] = React.useState(false)
  return (
    <div className="flex flex-col gap-3">
      <AiMessage from="system">
        <AiMessageContent>This chat is now in read-only audit mode. All tool calls need manual approval.</AiMessageContent>
      </AiMessage>
      <AiMessage from="assistant">
        <AiMessageAvatar icon={<DatabaseIcon size={16} weight="duotone" />} />
        <AiMessageContent variant="tinted">
          <AiMessageQuote>SELECT * FROM orders WHERE tenant_id = $1</AiMessageQuote>
          <p className="m-0">Add a composite index on (tenant_id, created_at DESC).</p>
          <AiMessageQuickToolbar textToCopy="CREATE INDEX ..." onFeedback={(v) => console.log(v)}>
            <AiMessageAction label="Save response" active={pinned} onClick={() => setPinned((p) => !p)}>
              <BookmarkSimpleIcon size={14} weight={pinned ? 'fill' : 'bold'} />
            </AiMessageAction>
          </AiMessageQuickToolbar>
        </AiMessageContent>
      </AiMessage>
    </div>
  )
}
```

## When to Use & Alternatives

- Primary message stream for AI chat or agent workspaces with auto-stick scrolling, scroll-to-bottom button, and branch switching

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiTraceWaterfall](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-trace-waterfall.md) | Inspecting millisecond latency across multi-agent and tool-call spans |

## API Reference

### useAiConversation

Hook; see the examples above.

### AiConversation

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoScroll?` | `boolean` | `true` | Scrolls to the bottom when content updates while the user is near the bottom |

### AiConversationContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiConversationDivider

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiConversationScrollButton

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceVisible?` | `boolean` | `false` | Shown regardless of scroll position |

### AiMessage

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `AiMessageRole` | — | Sender; AiMessageAvatar and AiMessageContent pick their default styles from it |

### AiMessageAvatar

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | — | Avatar color; user avatars are dark sky and others use the accent when omitted |
| `label?` | `string` | — | Shows the first two characters; also used as the accessible name |
| `icon?` | `React.ReactNode` | — | Replaces the initials and the default icon |

### AiMessageContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'flat' \| 'bubble' \| 'tinted'` | — | bubble for user messages by default, flat for the rest |
| `hue?` | `Hue` | `'accent'` | Background color of the `tinted` variant |

### AiMessageQuote

Also takes the props of [`<blockquote>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote).

### AiMessageActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `alwaysVisible?` | `boolean` | `true` | When off, shown only while hovering the message |

### AiMessageAction

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Tooltip and accessible name |
| `active?` | `boolean` | `false` | Highlights the button, e.g. for feedback already given |

### AiMessageQuickToolbar

Also takes the props of `AiMessageActions` (this page).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `textToCopy?` | `string` | — | Copy button is shown only when passed |
| `onRegenerate?` | `() => void` | — | Called when retry is clicked; omit to hide the button |
| `onFeedback?` | `(value: 'up' \| 'down' \| null) => void` | — | Called with `up`, `down` or `null` when a thumb is toggled; omit to hide both thumbs |

### AiMessageBranch

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | Current version, starting from 1 (controlled) |
| `defaultValue?` | `number` | `1` | Initial version (uncontrolled) |
| `onValueChange?` | `(value: number, eventDetails: AiMessageBranchChangeEventDetails) => void` | — | Called when another version is shown |
| `count` | `number` | — | Number of versions; nothing is shown for a single one |

### AiMessageBranchPrevious

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### AiMessageBranchLabel

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiMessageBranchNext

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### AiQueuedMessages

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiQueuedMessage

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onRemove?` | `() => void` | — | Called when the remove button is clicked; omit to hide the button |

### Types

**`AiConversationContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `scrollRef` | `React.RefObject<HTMLDivElement \| null>` | Yes |
| `isAtBottom` | `boolean` | Yes |
| `scrollToBottom` | `(behavior?: ScrollBehavior) => void` | Yes |

**`AiMessageBranchContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `count` | `number` | Yes |
| `go` | `(value: number, event: React.SyntheticEvent) => void` | Yes |

- `AiMessageRole` = `'user' \| 'assistant' \| 'system'`
- `AiMessageBranchChangeEventDetails` = `ChangeEventDetails<'trigger-press'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-at-bottom` | Present when the conversation scroll view is at the bottom |
| `data-role` | Message sender role (user | assistant | system) |
| `data-variant` | Message surface style (flat | bubble | tinted) |
| `data-active` | Present when a quick message action button is active |

### CSS Variables

- `--radius-inner`

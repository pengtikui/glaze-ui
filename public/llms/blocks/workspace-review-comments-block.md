# WorkspaceReviewCommentsBlock

> Document Review & Comments — Threaded document review comments with open/resolved filter, likes, and inline replies.

- Toggle between Open and Resolved comment threads
- Supports nested replies, @mention tags, and likes
- Top composer for posting new review comments

- Install: `npx shadcn@latest add @glaze/workspace-review-comments-block`
- Import: `import { WorkspaceReviewCommentsBlock } from '@/components/blocks/workspace-review-comments-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-review-comments-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-review-comments-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceReviewCommentsBlock } from '@/components/blocks/workspace-review-comments-block'

export function Example() {
  return <WorkspaceReviewCommentsBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { WorkspaceReviewCommentsBlock, type ReviewCommentThread } from '@/components/blocks/workspace-review-comments-block'

export function Example({ initialThreads }: { initialThreads: ReviewCommentThread[] }) {
  const [threads, setThreads] = React.useState(initialThreads)
  return (
    <WorkspaceReviewCommentsBlock
      threads={threads}
      onThreadsChange={setThreads}
    />
  )
}
```

## Props

### WorkspaceReviewCommentsBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Doc review'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (data or status) |
| `threads?` | `ReviewCommentThread[]` | — | Review discussion threads; pass it together with onThreadsChange to control the list |
| `defaultThreads?` | `ReviewCommentThread[]` | `DEFAULT_THREADS` | Threads the block starts with when it manages the list itself |
| `onThreadsChange?` | `( threads: ReviewCommentThread[], eventDetails: WorkspaceReviewCommentsBlockChangeEventDetails, ) => void` | — | Called with the next list when a thread is added, replied to, liked, resolved or reopened |
| `defaultFilter?` | `'open' \| 'resolved'` | `'open'` | Initial filter status |
| `currentUser?` | `ReviewCommentAuthor` | `DEFAULT_CURRENT_USER` | Current replier info |
| `onReply?` | `(threadId: string, content: string) => void` | — | Called when a thread reply is submitted |
| `onResolveChange?` | `(threadId: string, resolved: boolean) => void` | — | Called when a thread is resolved or reopened |
| `onCreateThread?` | `(thread: ReviewCommentThread) => void` | — | Called with the new thread when one is published |

### Types

**`ReviewCommentAuthor`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Member name |
| `initials` | `string` | Yes | Avatar initials |
| `role` | `string` | No | Role or department tag |
| `hue` | `Hue` | Yes | Avatar hue |

**`ReviewMention`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Mentioned person's name |
| `hue` | `Hue` | Yes | Tag hue |

**`ReviewCommentReply`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique reply ID |
| `author` | `ReviewCommentAuthor` | Yes | Replier info |
| `createdAt` | `string` | Yes | Reply time |
| `mentions` | `ReviewMention[]` | No | Mentioned members |
| `content` | `string` | Yes | Reply body |
| `likes` | `number` | Yes | Like count |
| `liked` | `boolean` | No | Whether the current user has liked it |

**`ReviewCommentThread`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique thread ID |
| `section` | `string` | Yes | Related document section or location |
| `sectionHue` | `Hue` | No | Section tag hue |
| `author` | `ReviewCommentAuthor` | Yes | Author info |
| `createdAt` | `string` | Yes | Created at |
| `mentions` | `ReviewMention[]` | No | Mentioned members |
| `content` | `string` | Yes | Comment body |
| `likes` | `number` | Yes | Like count |
| `liked` | `boolean` | No | Whether the current user has liked it |
| `resolved` | `boolean` | Yes | Whether resolved |
| `replies` | `ReviewCommentReply[]` | Yes | Nested replies |

- `WorkspaceReviewCommentsBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

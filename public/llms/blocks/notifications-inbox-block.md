# NotificationsInboxBlock

> Notifications Inbox — All, mentions, and unread inbox filter with inline approvals and do-not-disturb toggle.

- Segmented filter for All, Mentions, and Unread
- Approve or reject workflow items directly inline
- Do-not-disturb switch and mark-all-read action

- Install: `npx shadcn@latest add @glaze/notifications-inbox-block`
- Import: `import { NotificationsInboxBlock } from '@/components/blocks/notifications-inbox-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/notifications-inbox-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/notifications-inbox-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { NotificationsInboxBlock } from '@/components/blocks/notifications-inbox-block'

export function Example() {
  return <NotificationsInboxBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { NotificationsInboxBlock, type NoticeItem } from '@/components/blocks/notifications-inbox-block'

export function Example({ initialNotices }: { initialNotices: NoticeItem[] }) {
  const [notices, setNotices] = React.useState(initialNotices)
  return (
    <NotificationsInboxBlock
      notices={notices}
      onNoticesChange={setNotices}
    />
  )
}
```

## Props

### NotificationsInboxBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Notifications'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `notices?` | `NoticeItem[]` | — | Notifications in the inbox; pass it together with onNoticesChange to control the list |
| `defaultNotices?` | `NoticeItem[]` | `DEFAULT_NOTICES` | Notifications the inbox starts with when it manages the list itself |
| `onNoticesChange?` | `(notices: NoticeItem[], eventDetails: NotificationsInboxBlockChangeEventDetails) => void` | — | Called with the next list when an approval is handled or everything is marked as read |
| `defaultTab?` | `'all' \| 'mention' \| 'unread'` | `'all'` | Initially selected filter tab |
| `muted?` | `boolean` | — | Do Not Disturb state; pass it together with onMutedChange to control the switch |
| `defaultMuted?` | `boolean` | `false` | Initial Do Not Disturb state |
| `onMutedChange?` | `(muted: boolean, eventDetails: NotificationsInboxBlockChangeEventDetails) => void` | — | Called when Do Not Disturb is toggled |
| `onApprove?` | `(id: string, decision: 'approved' \| 'rejected') => void` | — | Called when an inline approval is handled (approve or reject) |
| `onReadAll?` | `() => void` | — | Called when Mark all as read is clicked |

### Types

**`NoticeItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique notification ID |
| `actor` | `string` | Yes | Sender or system name |
| `initials` | `string` | Yes | Avatar initials |
| `hue` | `Hue` | Yes | Avatar hue |
| `title` | `string` | Yes | Notification body |
| `time` | `string` | Yes | Relative time |
| `unread` | `boolean` | Yes | Whether it is unread |
| `mention` | `boolean` | No | Whether it mentions the current user |
| `approval` | `'pending' \| 'approved' \| 'rejected'` | No | Approval status (when set, shows inline actions or the result) |

- `NotificationsInboxBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`

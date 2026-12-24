# AiMeetingNotesBlock

> AI Meeting Notes — Key points, action items, and a transcript.

- Key points jump to their moment in the recording
- Timeline colored by speaker
- Searchable transcript that follows playback

- Install: `npx shadcn@latest add @glaze/ai-meeting-notes-block`
- Import: `import { AiMeetingNotesBlock } from '@/components/blocks/ai-meeting-notes-block'`
- Category: ai
- Preview route on the docs site: `/view/blocks/ai-meeting-notes-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-meeting-notes-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AiMeetingNotesBlock } from '@/components/blocks/ai-meeting-notes-block'

export function Example() {
  return <AiMeetingNotesBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { AiMeetingNotesBlock, type MeetingAction } from '@/components/blocks/ai-meeting-notes-block'

export function Example({ initialActions }: { initialActions: MeetingAction[] }) {
  const [actions, setActions] = React.useState(initialActions)
  return (
    <AiMeetingNotesBlock
      actions={actions}
      onActionsChange={setActions}
    />
  )
}
```

## Props

### AiMeetingNotesBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Membership redesign review'` | Meeting name shown as the heading |
| `subtitle?` | `string` | `'Oct 16, 3:00 PM'` | Formatted date and time |
| `duration?` | `number` | `780` | Length in seconds |
| `speakers?` | `MeetingSpeaker[]` | `DEFAULT_SPEAKERS` | People in the meeting; actions and transcript lines refer to them by ID |
| `summary?` | `MeetingSummaryPoint[]` | `DEFAULT_SUMMARY` | Key points, each linked to a second in the recording |
| `actions?` | `MeetingAction[]` | — | Action items; pass it together with onActionsChange to control the list |
| `defaultActions?` | `MeetingAction[]` | `DEFAULT_ACTIONS` | Action items the block starts with when it manages the list itself |
| `onActionsChange?` | `(actions: MeetingAction[], eventDetails: AiMeetingNotesBlockChangeEventDetails) => void` | — | Called with the next list when an action item is checked or unchecked |
| `transcript?` | `MeetingUtterance[]` | `DEFAULT_TRANSCRIPT` | Transcript lines in the order they were spoken |
| `onActionToggle?` | `(id: string, done: boolean) => void` | — | Called when an action item is checked or unchecked |

### Types

**`MeetingSpeaker`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | ID that actions and transcript lines point to |
| `name` | `string` | Yes | Display name; its first character is the avatar text |
| `hue` | `Hue` | Yes | Color of the avatar and of the speaker's bars on the timeline |

**`MeetingSummaryPoint`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `text` | `string` | Yes | The point as one sentence |
| `at` | `number` | Yes | Second in the recording this point comes from |

**`MeetingAction`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique ID of the action item |
| `text` | `string` | Yes | What has to be done |
| `owner` | `string` | Yes | Speaker ID of the person in charge |
| `due` | `string` | Yes | Formatted due date |
| `done` | `boolean` | No | Whether the item is checked off |

**`MeetingUtterance`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `at` | `number` | Yes | Second in the recording |
| `speaker` | `string` | Yes | Speaker ID |
| `text` | `string` | Yes | What was said |

- `AiMeetingNotesBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [scroll-area](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scroll-area.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

# AiPromptInput

> AI prompt composer with attachments, connector bar, send, and stop controls.

- Install: `npx shadcn@latest add @glaze/ai-prompt-input`
- Import from: `@/components/ui/ai-prompt-input`
- Exports: `AiPromptInput`, `AiPromptInputAttachments`, `AiPromptInputAttachment`, `AiPromptInputTextarea`, `AiPromptInputToolbar`, `AiPromptInputTools`, `AiPromptInputAction`, `AiPromptInputSubmit`, `AiPromptInputFooter`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-prompt-input.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-prompt-input-demo.json

## Usage

```tsx
import {
  AiPromptInput,
  AiPromptInputAttachments,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
  AiPromptInputAction,
  AiPromptInputSubmit,
} from '@/components/ui/ai-prompt-input'

export function Example() {
  return (
    <AiPromptInput onSubmit={() => {}}>
      <AiPromptInputTextarea placeholder="Message the assistant…" />
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          <AiPromptInputAction active>Deep think</AiPromptInputAction>
        </AiPromptInputTools>
        <AiPromptInputSubmit status="ready" />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}
```

## Examples

### Submit states

```tsx
import { AiPromptInputSubmit } from '@/components/ui/ai-prompt-input'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <AiPromptInputSubmit status="ready" />
      <AiPromptInputSubmit status="submitted" />
      <AiPromptInputSubmit status="streaming" onStop={() => {}} />
      <AiPromptInputSubmit status="error" />
    </div>
  )
}
```

### Footer connector bar

Place AiPromptInputFooter below the toolbar to show connected MCP servers or data sources.

```tsx
import {
  AiPromptInput,
  AiPromptInputFooter,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <AiPromptInput onSubmit={() => {}}>
      <AiPromptInputTextarea placeholder="Enter a service or slow query SQL…" />
      <AiPromptInputToolbar>
        <AiPromptInputTools />
        <AiPromptInputSubmit status="ready" />
      </AiPromptInputToolbar>
      <AiPromptInputFooter>
        <div className="flex items-center gap-1.5">
          <span>Connected</span>
          <HueTag size="xs">Postgres read-only</HueTag>
          <HueTag size="xs">Ops runbooks</HueTag>
        </div>
        <span>Enter to submit</span>
      </AiPromptInputFooter>
    </AiPromptInput>
  )
}
```

### Soft surface, read-only attachments, and Enter for newline

Use surface="soft" inside white tiles; set submitOnEnter={false} for button-only submission, and omit onRemove for read-only attachments.

```tsx
import {
  AiPromptInput,
  AiPromptInputAction,
  AiPromptInputAttachment,
  AiPromptInputAttachments,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'

export function Example() {
  return (
    <AiPromptInput surface="soft" onSubmit={() => {}}>
      <AiPromptInputAttachments>
        <AiPromptInputAttachment name="schema.sql" size="8 KB" kind="code" />
      </AiPromptInputAttachments>
      <AiPromptInputTextarea submitOnEnter={false} maxRows={4} placeholder="Enter for new line, button to send…" />
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          <AiPromptInputAction aria-label="Add attachment" />
        </AiPromptInputTools>
        <AiPromptInputSubmit status="ready" />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}
```

## When to Use & Alternatives

- Composite chat composer combining multi-line input, attachments, mode switches, and send/stop controls

| Alternative | When to Choose It Instead |
| --- | --- |
| [Textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md) | Plain multi-line text field inside a regular form |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter` | Submit the form by default, except during IME composition. When submitOnEnter is false, insert a line break |
| `Shift + Enter` | Insert a line break |

## API Reference

### AiPromptInput

Also takes the props of [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'white' \| 'soft'` | `'white'` | white for the page background, soft inside a white card |

### AiPromptInputAttachments

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiPromptInputAttachment

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | File name, also used in the label of the remove button |
| `size?` | `string` | — | File size text, e.g. `14 KB` |
| `kind?` | `AiPromptAttachmentItem['kind']` | `'file'` | Picks the file or image icon |
| `hue?` | `Hue` | — | Chip color; lilac for images and sky for files when omitted |
| `onRemove?` | `() => void` | — | Remove button is shown only when passed |

### AiPromptInputTextarea

Also takes the props of [`<textarea>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `submitOnEnter?` | `boolean` | `true` | Enter submits the enclosing form unless composing text. Set to false to insert a line break instead. Shift+Enter always inserts a line break |
| `maxRows?` | `number` | `6` | Max rows for auto-grow |

### AiPromptInputToolbar

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiPromptInputTools

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiPromptInputAction

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | Highlights the button as switched on |
| `hue?` | `Hue` | `'accent'` | Color of the highlight when active |
| `icon?` | `React.ReactNode` | — | Icon before the label; a paperclip when both icon and children are omitted |

### AiPromptInputSubmit

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `AiPromptInputStatus` | `'ready'` | `submitted` and `streaming` turn it into a stop button, `error` shows a warning |
| `onStop?` | `() => void` | — | Called when the button is clicked while generating |

### AiPromptInputFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

**`AiPromptAttachmentItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `size` | `string` | No |
| `kind` | `'file' \| 'image' \| 'code'` | No |
| `hue` | `Hue` | No |

- `AiPromptInputStatus` = `'ready' \| 'submitted' \| 'streaming' \| 'error'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-surface` | Composer background (white | soft) |
| `data-active` | Present when a toolbar capability toggle is active |
| `data-status` | Submit button state (ready | submitted | streaming | error) |

### CSS Variables

- `--radius-tile`

# Textarea

> Multi-line text input field.

- Install: `npx shadcn@latest add @glaze/textarea`
- Import from: `@/components/ui/textarea`
- Exports: `Textarea`
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/textarea.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/textarea-demo.json

## Usage

```tsx
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea aria-label="Notes" rows={4} placeholder="Add a note" />
}
```

## Examples

### White surface

Use surface="white" on the page background or pastel tiles.

```tsx
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea aria-label="Notes" surface="white" rows={3} placeholder="Add a note" />
}
```

### Auto-grow

Grows with its content up to 320px, then scrolls; set the limit with max-h-* and the starting height with rows.

```tsx
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea aria-label="Notes" className="max-h-40" placeholder="Add meeting notes" />
}
```

### Character counter

```tsx
import * as React from 'react'
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  const [text, setText] = React.useState('')
  return (
    <div className="flex flex-col gap-2">
      <Textarea aria-label="Notes" rows={3} maxLength={140} value={text} onChange={(e) => setText(e.target.value)} />
      <span className="text-end text-xs text-glaze-n600">{text.length} / 140</span>
    </div>
  )
}
```

### Disabled and read-only

```tsx
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Textarea aria-label="Notes" rows={3} disabled defaultValue="This record is archived." />
      <Textarea aria-label="Notes" rows={3} readOnly defaultValue="cn-sh-edge-01 / 4C8G / TLS 1.3" />
    </div>
  )
}
```

## When to Use & Alternatives

- Multi-line descriptions, comments, reasons, or long-form text fields

| Alternative | When to Choose It Instead |
| --- | --- |
| [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md) | Single-line text entry |
| [AiPromptInput](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-prompt-input.md) | Composite AI chat composer with attachments, mode switches, and send button |
| [TriggerMenu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/trigger-menu.md) | Suggestions should open when @, #, or / is typed |

## API Reference

### Textarea

Also takes the props of [`<textarea>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |

### CSS Variables

- `--radius-inner`

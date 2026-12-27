# InlineEdit

> Click or press Enter to edit text in place without layout shift.

- Install: `npx shadcn@latest add @glaze/inline-edit`
- Import from: `@/components/ui/inline-edit`
- Exports: `InlineEdit`, `InlineEditPreview`, `InlineEditInput`, `InlineEditControls`, `InlineEditSubmit`, `InlineEditCancel`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/inline-edit.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/inline-edit-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  const [title, setTitle] = React.useState('Primary cluster · Edge gateway')
  return (
    <InlineEdit value={title} onValueCommitted={setTitle} className="font-glaze-display text-xl font-semibold">
      <InlineEditPreview />
      <InlineEditInput />
      <InlineEditControls />
    </InlineEdit>
  )
}
```

## Examples

### Revert on blur and placeholder

With submitOnBlur={false}, blurring reverts changes unless confirmed via Enter or save; showIcon={false} hides the hover edit icon.

```tsx
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <InlineEdit defaultValue="Production config" submitOnBlur={false}>
        <InlineEditPreview />
        <InlineEditInput />
        <InlineEditControls />
      </InlineEdit>
      <InlineEdit placeholder="Add project notes…">
        <InlineEditPreview showIcon={false} />
        <InlineEditInput />
      </InlineEdit>
    </div>
  )
}
```

### Controlled editing and disabled

Trigger editing externally with editing and onEditingChange; disabled prevents editing.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  const [name, setName] = React.useState('Core payments gateway')
  const [editing, setEditing] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <InlineEdit
        value={name}
        onValueCommitted={setName}
        editing={editing}
        onEditingChange={setEditing}
      >
        <InlineEditPreview />
        <InlineEditInput />
        <InlineEditControls />
      </InlineEdit>
      {!editing && (
        <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
          Rename
        </Button>
      )}
    </div>
  )
}
```

## When to Use & Alternatives

- Titles, labels, or notes that are primarily read and edited in place occasionally

| Alternative | When to Choose It Instead |
| --- | --- |
| [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md) | Always-editable form fields where an input box should stay visible |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter` | Start editing or commit changes |
| `Esc` | Discard changes and restore the previous value |

## API Reference

### InlineEdit

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Current text value (controlled) |
| `defaultValue?` | `string` | `''` | Initial text value (uncontrolled) |
| `onValueCommitted?` | `(value: string, eventDetails: InlineEditCommitEventDetails) => void` | — | Called with the new text when it is saved |
| `editing?` | `boolean` | — | Whether it is in edit mode (controlled) |
| `defaultEditing?` | `boolean` | `false` | Whether it starts in edit mode (uncontrolled) |
| `onEditingChange?` | `(editing: boolean, eventDetails: InlineEditEditingChangeEventDetails) => void` | — | Called when editing starts or ends |
| `placeholder?` | `string` | `'Click to edit…'` | Placeholder text when empty |
| `submitOnBlur?` | `boolean` | `true` | Saves on blur; otherwise reverts |
| `disabled?` | `boolean` | `false` | Stops the text from being edited |

### InlineEditPreview

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showIcon?` | `boolean` | `true` | Shows an edit icon on hover |

### InlineEditInput

Also takes the props of [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input). Narrowed as `Omit<React.ComponentProps<'input'>, 'value'>`.

### InlineEditControls

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### InlineEditSubmit

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### InlineEditCancel

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Types

**`InlineEditContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `string` | Yes |
| `draft` | `string` | Yes |
| `setDraft` | `(next: string) => void` | Yes |
| `editing` | `boolean` | Yes |
| `disabled` | `boolean` | Yes |
| `placeholder` | `string` | Yes |
| `startEditing` | `(event: React.SyntheticEvent) => void` | Yes |
| `commit` | `(reason: CommitReason, event: React.SyntheticEvent) => void` | Yes |
| `cancel` | `(reason: 'escape-key' \| 'input-blur' \| 'close-press', event: React.SyntheticEvent) => void` | Yes |
| `submitOnBlur` | `boolean` | Yes |

- `InlineEditCommitEventDetails` = `CommitEventDetails<CommitReason>`
- `InlineEditEditingChangeEventDetails` = `ChangeEventDetails<CommitReason \| 'close-press' \| 'escape-key'>` — `trigger-press` from the preview and the save button, `close-press` from the cancel button

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-editing` | Present while in edit mode |
| `data-disabled` | Present when disabled |

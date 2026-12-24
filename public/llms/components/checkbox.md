# Checkbox

> Checkbox control with indeterminate state support.

- Install: `npx shadcn@latest add @glaze/checkbox`
- Import from: `@/components/ui/checkbox`
- Exports: `Checkbox`, `CheckboxIndicator`
- Built on: `@base-ui/react/checkbox` ([Base UI docs](https://base-ui.com/react/components/checkbox.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/checkbox.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/checkbox-demo.json

## Usage

```tsx
import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-start gap-2.5">
        <Checkbox defaultChecked />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">Automatic snapshots</span>
          <span className="text-xs text-glaze-n600">Daily at 03:00</span>
        </span>
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox indeterminate />
        All nodes
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled />
        Off-site backup
      </label>
    </div>
  )
}
```

## Examples

### Controlled

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  const [agreed, setAgreed] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox checked={agreed} onCheckedChange={setAgreed} />
        I agree to the Terms of Service
      </label>
      <Button size="sm" disabled={!agreed}>Deploy</Button>
    </div>
  )
}
```

### Disabled states

```tsx
import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled />
        SMS
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled defaultChecked />
        Email
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled indeterminate />
        All channels
      </label>
    </div>
  )
}
```

### Custom indicator and read-only

Pass CheckboxIndicator to customize the check icon; readOnly prevents edits while remaining readable.

```tsx
import { LockIcon } from '@phosphor-icons/react'
import { Checkbox, CheckboxIndicator } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox defaultChecked className="data-checked:bg-glaze-accent-500">
          <CheckboxIndicator>
            <LockIcon size={12} weight="bold" />
          </CheckboxIndicator>
        </Checkbox>
        Locked setting
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox defaultChecked readOnly />
        Read-only, checked
      </label>
    </div>
  )
}
```

## When to Use & Alternatives

- Single form opt-ins (accept terms) or multi-row selection in tables and lists
- Parent-child hierarchies requiring an indeterminate state

| Alternative | When to Choose It Instead |
| --- | --- |
| [Switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md) | System settings that take effect immediately |
| [CheckboxGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox-group.md) | Related multi-select options with shared state and select-all syncing |
| [RadioGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md) | Choosing exactly one option from a set |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space` | Toggle checked / unchecked state |

## API Reference

### Checkbox

Also takes the props of [Base UI Checkbox.Root](https://base-ui.com/react/components/checkbox.md).

### CheckboxIndicator

Also takes the props of [Base UI Checkbox.Indicator](https://base-ui.com/react/components/checkbox.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when checked |
| `data-unchecked` | Present when unchecked |
| `data-indeterminate` | Present when indeterminate |
| `data-disabled` | Present when disabled |

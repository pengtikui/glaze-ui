# Switch

> Toggle switch with customizable accent hues.

- Install: `npx shadcn@latest add @glaze/switch`
- Import from: `@/components/ui/switch`
- Exports: `Switch`, `SwitchThumb`
- Built on: `@base-ui/react/switch` ([Base UI docs](https://base-ui.com/react/components/switch.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/switch.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/switch-demo.json

## Usage

```tsx
import * as React from 'react'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [enabled, setEnabled] = React.useState(true)
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
      <Switch checked={enabled} onCheckedChange={setEnabled} hue="mint" />
      <span>Ad blocking</span>
    </label>
  )
}
```

## Examples

### Sizes and hues

```tsx
import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Switch defaultChecked size="sm" hue="accent" />
      <Switch defaultChecked size="md" hue="mint" />
      <Switch defaultChecked size="md" hue="ink" />
    </div>
  )
}
```

### Custom thumb and disabled states

Pass SwitchThumb to render an icon inside the thumb; supports both checked and unchecked disabled states.

```tsx
import { LockIcon } from '@phosphor-icons/react'
import { Switch, SwitchThumb } from '@/components/ui/switch'

export function Example() {
  return (
    <div className="flex items-center gap-5">
      <Switch defaultChecked hue="accent" aria-label="Lock">
        <SwitchThumb className="flex items-center justify-center text-glaze-accent-700">
          <LockIcon size={11} weight="bold" />
        </SwitchThumb>
      </Switch>
      <Switch disabled />
      <Switch disabled defaultChecked hue="mint" />
    </div>
  )
}
```

### Settings list

Wrap the entire row in a label so clicking anywhere toggles the switch.

```tsx
import * as React from 'react'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [backup, setBackup] = React.useState(true)
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-inner bg-glaze-n25 px-4 py-3">
      <div>
        <div className="text-sm font-semibold">Daily snapshots</div>
        <div className="text-xs text-glaze-n600">Archived daily at 03:00</div>
      </div>
      <Switch checked={backup} onCheckedChange={setBackup} hue="mint" />
    </label>
  )
}
```

## When to Use & Alternatives

- Immediate binary settings (notifications, dark mode, feature toggles)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md) | Changes that require clicking Save/Submit, or multi-selecting list rows |
| [Toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle.md) | Toolbar icon or label toggle buttons (bold, pin) |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | Toggle switch state |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Switch

Also takes the props of [Base UI Switch.Root](https://base-ui.com/react/components/switch.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'ink'` | `'accent'` | Background when on |
| `size?` | `'sm' \| 'md'` | `'md'` | Track size: sm 40×24px, md 48×28px |

### SwitchThumb

Also takes the props of [Base UI Switch.Thumb](https://base-ui.com/react/components/switch.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when turned on |
| `data-unchecked` | Present when turned off |
| `data-disabled` | Present when disabled |

### CSS Variables

- `--switch-active-bg`
- `--switch-thumb-on`

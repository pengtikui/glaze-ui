# Button

> Pill-shaped button in 7 variants with ButtonGroup composition.

- Install: `npx shadcn@latest add @glaze/button`
- Import from: `@/components/ui/button`
- Exports: `Button`, `ButtonGroup`
- Built on: `@base-ui/react/button` ([Base UI docs](https://base-ui.com/react/components/button.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/button.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/button-demo.json

## Usage

```tsx
import { PlusIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button variant="primary">Save</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="soft">Preview</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="primary" size="icon" aria-label="Add"><PlusIcon size={18} weight="bold" /></Button>
    </div>
  )
}
```

## Examples

### Sizes

```tsx
import { PlusIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add"><PlusIcon size={18} /></Button>
    </div>
  )
}
```

### Hues

```tsx
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="soft" hue="accent">accent</Button>
      <Button variant="soft" hue="sky">sky</Button>
      <Button variant="soft" hue="mint">mint</Button>
      <Button variant="soft" hue="peach">peach</Button>
    </div>
  )
}
```

### Dark backgrounds

Use variant="dark-surface" on dark tiles and variant="dark-on-coral" on coral tiles.

```tsx
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex gap-3">
      <Button variant="dark-surface">View details</Button>
      <Button variant="dark-on-coral">Resolve</Button>
    </div>
  )
}
```

### Loading and links

While loading, the button keeps its width and focus and ignores presses; render={<a />} renders the button as a link.

```tsx
import * as React from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  const [loading, setLoading] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button loading={loading} onClick={() => setLoading(true)}>
        Deploy
      </Button>
      <Button variant="soft" render={<a href="#examples" />} nativeButton={false}>
        <span>View docs</span>
        <ArrowRightIcon className="rtl:-scale-x-100" size={15} />
      </Button>
    </div>
  )
}
```

### Button group and split menu

Combine adjacent buttons with ButtonGroup and pair with MenuTrigger for a split dropdown button.

```tsx
import { CaretDownIcon } from '@phosphor-icons/react'
import { Button, ButtonGroup } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button>Publish now</Button>
        <Menu>
          <MenuTrigger
            render={
              <Button size="icon" aria-label="More publish options">
                <CaretDownIcon size={15} weight="bold" />
              </Button>
            }
          />
          <MenuContent align="end">
            <MenuItem>Publish now</MenuItem>
            <MenuItem>Canary 10%</MenuItem>
            <MenuItem>Schedule 02:00</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="secondary" size="sm">Day</Button>
        <Button variant="secondary" size="sm">Week</Button>
        <Button variant="secondary" size="sm">Month</Button>
      </ButtonGroup>
    </div>
  )
}
```

### Vertical group and disabled press scale

Set orientation="vertical" on ButtonGroup to stack buttons vertically; pass pressScale={false} to disable press scaling.

```tsx
import { Button, ButtonGroup } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ButtonGroup orientation="vertical">
        <Button variant="secondary" size="sm">Zoom in</Button>
        <Button variant="secondary" size="sm">Reset</Button>
        <Button variant="secondary" size="sm">Zoom out</Button>
      </ButtonGroup>
      <Button variant="soft" pressScale={false}>
        No press scale
      </Button>
    </div>
  )
}
```

## When to Use & Alternatives

- Trigger page actions, submit forms, or open overlays
- Join adjacent related actions with ButtonGroup

| Alternative | When to Choose It Instead |
| --- | --- |
| [HoldButton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hold-button.md) | High-risk irreversible actions (drop prod DB, reset keys) requiring hold-to-confirm |
| [CopyButton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md) | One-click text copy with built-in copied feedback |
| [Toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle.md) | Buttons that persist pressed/unpressed state |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Activate the button |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Button

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md). Narrowed as `Omit<React.ComponentProps<typeof BaseButton>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `ButtonVariant` | `'primary'` | Visual style of the button |
| `size?` | `ButtonSize` | `'md'` | Height: sm 32px, md 40px, lg 44px; icon is a 40px square |
| `hue?` | `Hue` | `'accent'` | Color of the `soft` variant |
| `pressScale?` | `boolean` | `true` | Scales to 0.97 when pressed; turned off automatically when used as a popup trigger |
| `loading?` | `boolean` | `false` | Shows a spinner in place of the content; keeps the width and focus, and ignores presses |
| `className?` | `string` | — | Class names added to the root element |

### ButtonGroup

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation?` | `ButtonGroupOrientation` | `'horizontal'` | Orientation: horizontal joins buttons side by side (e.g. split dropdown buttons), vertical stacks them |

### Types

- `ButtonVariant` = `\| 'primary' \| 'secondary' \| 'ghost' \| 'soft' \| 'danger' \| 'dark-surface' \| 'dark-on-coral'`
- `ButtonSize` = `'sm' \| 'md' \| 'lg' \| 'icon'`
- `ButtonGroupOrientation` = `'horizontal' \| 'vertical'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-variant` | Current button variant |
| `data-size` | Current button size (sm | md | lg | icon) |
| `data-disabled` | Present when the button is disabled |
| `data-loading` | Present while the button is loading |
| `data-popup-open` | Present when the button triggers an open popup |

### CSS Variables

- `--glaze-dur-fast`

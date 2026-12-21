# ToggleGroup

> Group of toggle buttons supporting single or multiple selection.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/toggle-group
```

- **Registry JSON**: `/r/toggle-group.json`
- **Import Path**: `@/components/ui/toggle-group`
- **Exports**: `ToggleGroup`, `ToggleGroupItem`
- **Base UI Primitive**: `@base-ui/react/toggle-group` ([Base UI Docs](https://base-ui.com/react/components/toggle-group))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/toggle`

## When to Use & Alternatives

- Closely grouped toolbar icon or short-label toggles (left/center/right align, bold/italic/underline)

| Alternative | When to Choose It Instead |
| --- | --- |
| [SegmentedControl](/llms/components/segmented-control.md) | Single-select view switcher with a sliding pill indicator |
| [CheckboxGroup](/llms/components/checkbox-group.md) | Multi-select text list inside a form |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move focus between buttons in a horizontal group |
| `↑ / ↓` | Move focus between buttons in a vertical group |
| `Space / Enter` | Toggle the focused item |

## API Reference

### ToggleGroup

Extends: `React.ComponentProps<typeof BaseToggleGroup>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | — | Default size of buttons in the group |

### ToggleGroupItem

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-multiple` | Present when multiple items can be pressed simultaneously |

## Source Code

```tsx
import * as React from 'react'
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { cn } from 'cn'
import { Toggle, type ToggleProps } from '@/components/ui/toggle'

export interface ToggleGroupProps extends React.ComponentProps<typeof BaseToggleGroup> {
  /** Default size of buttons in the group */
  size?: 'sm' | 'md'
}

const ToggleGroupSizeContext = React.createContext<'sm' | 'md' | undefined>(undefined)

export function ToggleGroup({ size, className, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupSizeContext.Provider value={size}>
      <BaseToggleGroup
        data-slot="toggle-group"
        data-size={size}
        className={cn('inline-flex items-center gap-1 rounded-full bg-glaze-n50 p-1', className)}
        {...props}
      />
    </ToggleGroupSizeContext.Provider>
  )
}

/** A button in the group; `size` defaults to the ToggleGroup setting. */
export function ToggleGroupItem({ size, ...props }: ToggleProps) {
  const groupSize = React.useContext(ToggleGroupSizeContext)
  return <Toggle data-slot="toggle-group-item" size={size ?? groupSize} {...props} />
}
```

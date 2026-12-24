# ToggleGroup

> Group of toggle buttons supporting single or multiple selection.

- Install: `npx shadcn@latest add @glaze/toggle-group`
- Import from: `@/components/ui/toggle-group`
- Exports: `ToggleGroup`, `ToggleGroupItem`
- Built on: `@base-ui/react/toggle-group` ([Base UI docs](https://base-ui.com/react/components/toggle-group.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/toggle`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/toggle-group.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/toggle-group-demo.json

## Usage

```tsx
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <ToggleGroup defaultValue={['left']}>
      <ToggleGroupItem value="left" aria-label="Align left"><TextAlignLeftIcon size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center"><TextAlignCenterIcon size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right"><TextAlignRightIcon size={16} /></ToggleGroupItem>
    </ToggleGroup>
  )
}
```

## Examples

### Multiple selection

```tsx
import * as React from 'react'
import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  const [styles, setStyles] = React.useState(['bold', 'underline'])
  return (
    <ToggleGroup multiple value={styles} onValueChange={setStyles}>
      <ToggleGroupItem value="bold" aria-label="Bold"><TextBIcon size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic"><TextItalicIcon size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline"><TextUnderlineIcon size={16} /></ToggleGroupItem>
    </ToggleGroup>
  )
}
```

### Text and disabled items

```tsx
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <ToggleGroup size="sm" defaultValue={['7d']}>
      <ToggleGroupItem value="24h">24 hours</ToggleGroupItem>
      <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
      <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
      <ToggleGroupItem value="all" disabled>All</ToggleGroupItem>
    </ToggleGroup>
  )
}
```

### Disabled group and vertical layout

```tsx
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ToggleGroup disabled defaultValue={['7d']}>
        <ToggleGroupItem value="24h">24 hours</ToggleGroupItem>
        <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup orientation="vertical" size="sm" defaultValue={['left']} className="flex-col rounded-inner">
        <ToggleGroupItem value="left" aria-label="Align left"><TextAlignLeftIcon size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Align center"><TextAlignCenterIcon size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Align right"><TextAlignRightIcon size={15} /></ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
```

## When to Use & Alternatives

- Closely grouped toolbar icon or short-label toggles (left/center/right align, bold/italic/underline)

| Alternative | When to Choose It Instead |
| --- | --- |
| [SegmentedControl](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md) | Single-select view switcher with a sliding pill indicator |
| [CheckboxGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox-group.md) | Multi-select text list inside a form |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move focus between buttons in a horizontal group |
| `↑ / ↓` | Move focus between buttons in a vertical group |
| `Space / Enter` | Toggle the focused item |

## API Reference

### ToggleGroup

Also takes the props of [Base UI ToggleGroup](https://base-ui.com/react/components/toggle-group.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | — | Default size of buttons in the group |

### ToggleGroupItem

No props.

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-multiple` | Present when multiple items can be pressed simultaneously |

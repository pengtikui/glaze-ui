# Popover

> Floating panel triggered on click for forms and quick actions.

- Install: `npx shadcn@latest add @glaze/popover`
- Import from: `@/components/ui/popover`
- Exports: `Popover`, `PopoverTrigger`, `PopoverClose`, `PopoverContent`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`
- Built on: `@base-ui/react/popover` ([Base UI docs](https://base-ui.com/react/components/popover.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/popover.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/popover-demo.json

## Usage

```tsx
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary">Filters</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Filter by region</PopoverTitle>
        </PopoverHeader>
        <div className="flex flex-col gap-2 pt-2">
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox defaultChecked />
            US East cluster
          </label>
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox defaultChecked />
            APAC edge
          </label>
        </div>
      </PopoverContent>
    </Popover>
  )
}
```

## Examples

### Quick controls

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [rate, setRate] = React.useState(60)
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="soft">Sample rate {rate}%</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Trace sampling</PopoverTitle>
          <PopoverDescription>Changes apply immediately</PopoverDescription>
        </PopoverHeader>
        <div className="w-60 pt-2">
          <Slider value={rate} onValueChange={(v) => setRate(Number(v))}>
            <div className="flex items-center justify-between">
              <SliderLabel>Sample ratio</SliderLabel>
              <SliderValue>{([value]) => `${value}%`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      </PopoverContent>
    </Popover>
  )
}
```

### Placements

```tsx
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <div className="flex gap-2">
      <Popover>
        <PopoverTrigger render={<Button size="sm">Top</Button>} />
        <PopoverContent side="top">
          <PopoverHeader>
            <PopoverTitle>Top</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">Right</Button>} />
        <PopoverContent side="right">
          <PopoverHeader>
            <PopoverTitle>Right</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">Bottom</Button>} />
        <PopoverContent side="bottom">
          <PopoverHeader>
            <PopoverTitle>Bottom</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">Left</Button>} />
        <PopoverContent side="left">
          <PopoverHeader>
            <PopoverTitle>Left</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </div>
  )
}
```

### Close button and alignment

Compose PopoverClose with a button to dismiss; align and sideOffset control alignment and spacing.

```tsx
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary">Edit tags</Button>} />
      <PopoverContent align="start" sideOffset={12} className="w-72">
        <PopoverHeader>
          <PopoverTitle>Add cluster tag</PopoverTitle>
          <PopoverDescription>Used for billing and alert routing</PopoverDescription>
        </PopoverHeader>
        <Input placeholder="team=payments" />
        <div className="flex justify-end gap-2">
          <PopoverClose render={<Button size="sm" variant="secondary">Cancel</Button>} />
          <PopoverClose render={<Button size="sm" variant="primary">Save</Button>} />
        </div>
      </PopoverContent>
    </Popover>
  )
}
```

## When to Use & Alternatives

- Click-triggered floating card anchored near its trigger for forms, filters, quick settings, or interactive content

| Alternative | When to Choose It Instead |
| --- | --- |
| [Tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md) | Short read-only text hints with no interactive controls |
| [PreviewCard](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/preview-card.md) | Hover previews over links or usernames |
| [Menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md) | Vertical list of command items only |
| [FloatingPanel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/floating-panel.md) | Staying open and moving to another spot on the page |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Open or close the popover from its trigger button |
| `Tab / Shift + Tab` | Move through controls. By default the popover closes when focus leaves |
| `Esc` | Close and return focus to the trigger |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Popover

Also takes the props of [Base UI Popover.Root](https://base-ui.com/react/components/popover.md).

### PopoverTrigger

Also takes the props of [Base UI Popover.Trigger](https://base-ui.com/react/components/popover.md).

### PopoverClose

Also takes the props of [Base UI Popover.Close](https://base-ui.com/react/components/popover.md).

### PopoverContent

Also takes the props of [Base UI Popover.Popup](https://base-ui.com/react/components/popover.md), `PopoverPositioner` (this page). Narrowed as `React.ComponentProps<typeof BasePopover.Popup>, Pick< PopoverPositionerProps, \| 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'anchor' \| 'collisionPadding' \| 'collisionAvoidance' \| 'sticky' \| 'positionMethod' >`.

### PopoverHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### PopoverTitle

Also takes the props of [Base UI Popover.Title](https://base-ui.com/react/components/popover.md).

### PopoverDescription

Also takes the props of [Base UI Popover.Description](https://base-ui.com/react/components/popover.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the popover is open |
| `data-side` | Resolved placement side (top | bottom | left | right) |
| `data-starting-style` | Initial state of the enter animation |
| `data-ending-style` | Final state of the exit animation |

### CSS Variables

- `--transform-origin`

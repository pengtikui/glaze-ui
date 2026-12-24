# Tooltip

> Brief label displayed on hover or focus.

- Install: `npx shadcn@latest add @glaze/tooltip`
- Import from: `@/components/ui/tooltip`
- Exports: `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`
- Built on: `@base-ui/react/tooltip` ([Base UI docs](https://base-ui.com/react/components/tooltip.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tooltip.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tooltip-demo.json

## Usage

```tsx
import { CopyIcon, GearIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="Copy"><CopyIcon size={16} /></Button>} />
        <TooltipContent>Copy</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="Settings"><GearIcon size={16} /></Button>} />
        <TooltipContent side="bottom">Settings</TooltipContent>
      </Tooltip>
    </div>
  )
}
```

## Examples

### Sides and delay

```tsx
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <div className="flex gap-2">
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">Top</Button>} />
        <TooltipContent side="top">Top tooltip</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">Right</Button>} />
        <TooltipContent side="right">Right tooltip</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">Bottom</Button>} />
        <TooltipContent side="bottom">Bottom tooltip</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">Left</Button>} />
        <TooltipContent side="left">Left tooltip</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">No delay</Button>} delay={0} />
        <TooltipContent>Data refreshes every 5 min</TooltipContent>
      </Tooltip>
    </div>
  )
}
```

### Keyboard shortcuts

The tooltip only displays the keys. Bind the shortcut in your app.

```tsx
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button>Search</Button>} />
      <TooltipContent>
        <span className="inline-flex items-center gap-2">
          <span>Command palette</span>
          <kbd className="rounded bg-glaze-on-inverse/20 px-1.5 py-0.5 text-2xs">⌘K</kbd>
        </span>
      </TooltipContent>
    </Tooltip>
  )
}
```

### TooltipProvider group delay

Set a shared delay on TooltipProvider; moving between adjacent triggers after the first opens switches immediately.

```tsx
import { CopyIcon, GearIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <TooltipProvider delay={300}>
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><CopyIcon size={16} /></Button>} />
          <TooltipContent align="start" sideOffset={10}>Copy link</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><GearIcon size={16} /></Button>} />
          <TooltipContent sideOffset={10}>Preferences</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><TrashIcon size={16} /></Button>} />
          <TooltipContent align="end" sideOffset={10}>Delete record</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
```

## When to Use & Alternatives

- One-line label or shortcut hint for icon-only buttons or truncated text
- Strictly read-only; never place links or buttons inside

| Alternative | When to Choose It Instead |
| --- | --- |
| [Popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md) | Interactive content with buttons, links, or form controls |
| [PreviewCard](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/preview-card.md) | Rich hover preview cards |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | Show tooltip when the trigger receives focus |
| `Esc` | Hide tooltip immediately |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### TooltipProvider

Also takes the props of [Base UI Tooltip.Provider](https://base-ui.com/react/components/tooltip.md).

### Tooltip

Also takes the props of [Base UI Tooltip.Root](https://base-ui.com/react/components/tooltip.md).

### TooltipTrigger

Also takes the props of [Base UI Tooltip.Trigger](https://base-ui.com/react/components/tooltip.md).

### TooltipContent

Also takes the props of [Base UI Tooltip.Popup](https://base-ui.com/react/components/tooltip.md), `TooltipPositioner` (this page). Narrowed as `React.ComponentProps<typeof BaseTooltip.Popup>, Pick< TooltipPositionerProps, 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'anchor' \| 'collisionPadding' \| 'sticky' >`.

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the tooltip is visible |
| `data-instant` | Skips open delay when moving continuously between tooltips |

### CSS Variables

- `--transform-origin`

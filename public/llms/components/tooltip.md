# Tooltip

> Brief label displayed on hover or focus.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/tooltip
```

- **Registry JSON**: `/r/tooltip.json`
- **Import Path**: `@/components/ui/tooltip`
- **Exports**: `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`
- **Base UI Primitive**: `@base-ui/react/tooltip` ([Base UI Docs](https://base-ui.com/react/components/tooltip))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- One-line label or shortcut hint for icon-only buttons or truncated text
- Strictly read-only; never place links or buttons inside

| Alternative | When to Choose It Instead |
| --- | --- |
| [Popover](/llms/components/popover.md) | Interactive content with buttons, links, or form controls |
| [PreviewCard](/llms/components/preview-card.md) | Rich hover preview cards |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | Show tooltip when the trigger receives focus |
| `Esc` | Hide tooltip immediately |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### TooltipProvider

Extends: `React.ComponentProps<typeof BaseTooltip.Provider>`

Inherits standard Base UI / HTML element props.

### Tooltip

Extends: `React.ComponentProps<typeof BaseTooltip.Root>`

Inherits standard Base UI / HTML element props.

### TooltipTrigger

Extends: `React.ComponentProps<typeof BaseTooltip.Trigger>`

Inherits standard Base UI / HTML element props.

### TooltipContent

Extends: `React.ComponentProps<typeof BaseTooltip.Popup>, Pick<
      TooltipPositionerProps,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor' | 'collisionPadding' | 'sticky'
    >`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the tooltip is visible |
| `data-instant` | Skips open delay when moving continuously between tooltips |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import { cn } from 'cn'
import { POPUP_TRANSITION_CLASS, PopupTriggerScope } from '@/lib/motion'

type TooltipPositionerProps = React.ComponentProps<typeof BaseTooltip.Positioner>

export interface TooltipContentProps
  extends React.ComponentProps<typeof BaseTooltip.Popup>,
    Pick<
      TooltipPositionerProps,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor' | 'collisionPadding' | 'sticky'
    > {}

/** Place at the app root to share a hover delay (180ms by default). */
export function TooltipProvider({
  delay = 180,
  ...props
}: React.ComponentProps<typeof BaseTooltip.Provider>) {
  return <BaseTooltip.Provider delay={delay} {...props} />
}

export function Tooltip(props: React.ComponentProps<typeof BaseTooltip.Root>) {
  return <BaseTooltip.Root {...props} />
}

export function TooltipTrigger(props: React.ComponentProps<typeof BaseTooltip.Trigger>) {
  return (
    <PopupTriggerScope>
      <BaseTooltip.Trigger data-slot="tooltip-trigger" {...props} />
    </PopupTriggerScope>
  )
}

/** Tooltip popup; positioning props (`side`, `align`, `sideOffset`, ...) go here directly. */
export function TooltipContent({
  className,
  side = 'top',
  sideOffset = 8,
  align,
  alignOffset,
  anchor,
  collisionPadding,
  sticky,
  ...props
}: TooltipContentProps) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        sticky={sticky}
        className="z-50"
      >
        <BaseTooltip.Popup
          data-slot="tooltip-content"
          className={cn(
            POPUP_TRANSITION_CLASS,
            'rounded-item bg-glaze-inverse px-3 py-1.5 text-[12px] font-medium text-glaze-on-inverse shadow-glaze-overlay',
            className,
          )}
          {...props}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  )
}
```

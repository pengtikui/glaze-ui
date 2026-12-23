# Popover

> Floating panel triggered on click for forms and quick actions.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/popover
```

- **Registry JSON**: `/r/popover.json`
- **Import Path**: `@/components/ui/popover`
- **Exports**: `Popover`, `PopoverTrigger`, `PopoverClose`, `PopoverContent`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`
- **Base UI Primitive**: `@base-ui/react/popover` ([Base UI Docs](https://base-ui.com/react/components/popover))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Click-triggered floating card anchored near its trigger for forms, filters, quick settings, or interactive content

| Alternative | When to Choose It Instead |
| --- | --- |
| [Tooltip](/llms/components/tooltip.md) | Short read-only text hints with no interactive controls |
| [PreviewCard](/llms/components/preview-card.md) | Hover previews over links or usernames |
| [Menu](/llms/components/menu.md) | Vertical list of command items only |
| [FloatingPanel](/llms/components/floating-panel.md) | Staying open and moving to another spot on the page |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Open or close the popover from its trigger button |
| `Tab / Shift + Tab` | Move through controls. By default the popover closes when focus leaves |
| `Esc` | Close and return focus to the trigger |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Popover

Extends: `React.ComponentProps<typeof BasePopover.Root>`

Inherits standard Base UI / HTML element props.

### PopoverTrigger

Extends: `React.ComponentProps<typeof BasePopover.Trigger>`

Inherits standard Base UI / HTML element props.

### PopoverClose

Extends: `React.ComponentProps<typeof BasePopover.Close>`

Inherits standard Base UI / HTML element props.

### PopoverContent

Extends: `React.ComponentProps<typeof BasePopover.Popup>, Pick<
      PopoverPositionerProps,
      | 'side'
      | 'sideOffset'
      | 'align'
      | 'alignOffset'
      | 'anchor'
      | 'collisionPadding'
      | 'collisionAvoidance'
      | 'sticky'
      | 'positionMethod'
    >`

Inherits standard Base UI / HTML element props.

### PopoverHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### PopoverTitle

Extends: `React.ComponentProps<typeof BasePopover.Title>`

Inherits standard Base UI / HTML element props.

### PopoverDescription

Extends: `React.ComponentProps<typeof BasePopover.Description>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the popover is open |
| `data-side` | Resolved placement side (top | bottom | left | right) |
| `data-starting-style` | Initial state of the enter animation |
| `data-ending-style` | Final state of the exit animation |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { Popover as BasePopover } from '@base-ui/react/popover'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS, PopupTriggerScope } from '@/lib/motion'

type PopoverPositionerProps = React.ComponentProps<typeof BasePopover.Positioner>

export interface PopoverContentProps
  extends React.ComponentProps<typeof BasePopover.Popup>,
    Pick<
      PopoverPositionerProps,
      | 'side'
      | 'sideOffset'
      | 'align'
      | 'alignOffset'
      | 'anchor'
      | 'collisionPadding'
      | 'collisionAvoidance'
      | 'sticky'
      | 'positionMethod'
    > {}

export function Popover(props: React.ComponentProps<typeof BasePopover.Root>) {
  return <BasePopover.Root {...props} />
}

export function PopoverTrigger(props: React.ComponentProps<typeof BasePopover.Trigger>) {
  return (
    <PopupTriggerScope>
      <BasePopover.Trigger data-slot="popover-trigger" {...props} />
    </PopupTriggerScope>
  )
}

export function PopoverClose(props: React.ComponentProps<typeof BasePopover.Close>) {
  return <BasePopover.Close data-slot="popover-close" {...props} />
}

/** Popup panel; positioning props (`side`, `align`, `sideOffset`, ...) go here directly. */
export function PopoverContent({
  className,
  side = 'bottom',
  sideOffset = 8,
  align = 'center',
  alignOffset,
  anchor,
  collisionPadding,
  collisionAvoidance,
  sticky,
  positionMethod,
  ...props
}: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        sticky={sticky}
        positionMethod={positionMethod}
        className="z-50"
      >
        <BasePopover.Popup
          data-slot="popover-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'flex w-75 flex-col gap-3.5 p-5', className)}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

export function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="popover-header"
      className={cn('flex flex-col gap-1', className)}
      {...props}
    />
  )
}

export function PopoverTitle({
  className,
  ...props
}: React.ComponentProps<typeof BasePopover.Title>) {
  return (
    <BasePopover.Title
      data-slot="popover-title"
      className={cn('font-glaze-display text-base font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<typeof BasePopover.Description>) {
  return (
    <BasePopover.Description
      data-slot="popover-description"
      className={cn('text-sm leading-relaxed text-glaze-n600', className)}
      {...props}
    />
  )
}
```

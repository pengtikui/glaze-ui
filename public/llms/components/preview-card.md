# PreviewCard

> Hover-triggered preview card for links.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/preview-card
```

- **Registry JSON**: `/r/preview-card.json`
- **Import Path**: `@/components/ui/preview-card`
- **Exports**: `PreviewCard`, `PreviewCardTrigger`, `PreviewCardContent`
- **Base UI Primitive**: `@base-ui/react/preview-card` ([Base UI Docs](https://base-ui.com/react/components/preview-card))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`

## When to Use & Alternatives

- Read-only summary card shown when hovering or focusing links, usernames, or ticket IDs

| Alternative | When to Choose It Instead |
| --- | --- |
| [Popover](/llms/components/popover.md) | Click-opened floating panels containing buttons or forms |
| [Tooltip](/llms/components/tooltip.md) | Single-line plain text explanation |
| [Lightbox](/llms/components/lightbox.md) | Viewing the full image on click |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Esc` | Dismiss the hover preview card |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### PreviewCard

Extends: `React.ComponentProps<typeof BasePreviewCard.Root>`

Inherits standard Base UI / HTML element props.

### PreviewCardTrigger

Extends: `React.ComponentProps<typeof BasePreviewCard.Trigger>`

Inherits standard Base UI / HTML element props.

### PreviewCardContent

Extends: `React.ComponentProps<typeof BasePreviewCard.Popup>, Pick<
      PreviewCardPositionerProps,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor' | 'collisionPadding' | 'sticky'
    >`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the preview card is open |
| `data-starting-style` | Initial state of the enter animation |
| `data-ending-style` | Final state of the exit animation |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS, PopupTriggerScope } from '@/lib/motion'

type PreviewCardPositionerProps = React.ComponentProps<typeof BasePreviewCard.Positioner>

export interface PreviewCardContentProps
  extends React.ComponentProps<typeof BasePreviewCard.Popup>,
    Pick<
      PreviewCardPositionerProps,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor' | 'collisionPadding' | 'sticky'
    > {}

export function PreviewCard(props: React.ComponentProps<typeof BasePreviewCard.Root>) {
  return <BasePreviewCard.Root {...props} />
}

export function PreviewCardTrigger({
  delay = 240,
  closeDelay = 120,
  ...props
}: React.ComponentProps<typeof BasePreviewCard.Trigger>) {
  return (
    <PopupTriggerScope>
      <BasePreviewCard.Trigger
        data-slot="preview-card-trigger"
        delay={delay}
        closeDelay={closeDelay}
        {...props}
      />
    </PopupTriggerScope>
  )
}

/** Preview panel; positioning props (`side`, `align`, `sideOffset`, ...) go here directly. */
export function PreviewCardContent({
  className,
  side = 'top',
  sideOffset = 8,
  align,
  alignOffset,
  anchor,
  collisionPadding,
  sticky,
  ...props
}: PreviewCardContentProps) {
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        sticky={sticky}
        className="z-50"
      >
        <BasePreviewCard.Popup
          data-slot="preview-card-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'w-75 p-5', className)}
          {...props}
        />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  )
}
```

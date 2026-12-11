# PreviewCard (悬停预览)

> 鼠标悬停在链接上时显示的预览卡片。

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
| `data-open` | 预览卡处于展开态 |
| `data-starting-style` | 进场起点 |
| `data-ending-style` | 退场终点 |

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

/** 预览面板，定位参数（`side`、`align`、`sideOffset`……）直接写在这里。 */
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

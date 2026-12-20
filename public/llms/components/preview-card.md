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

## When to Use & Alternatives

- 悬停或聚焦链接、用户名、工单号时展示只读摘要卡片

| Alternative | When to Choose It Instead |
| --- | --- |
| [Popover (气泡卡片)](/llms/components/popover.md) | 需要点击打开并在内部操作按钮或表单 |
| [Tooltip (文字提示)](/llms/components/tooltip.md) | 只需一行简短文字说明 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Esc` | 收起悬停预览卡片 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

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

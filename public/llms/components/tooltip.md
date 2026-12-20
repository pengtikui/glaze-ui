# Tooltip (文字提示)

> 鼠标悬停时显示的简短提示。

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

- 为纯图标按钮、截断文本或快捷键补充一行简短说明
- 内容只读，绝不在内部放链接或按钮

| Alternative | When to Choose It Instead |
| --- | --- |
| [Popover (气泡卡片)](/llms/components/popover.md) | 需要包含按钮、链接或表单控件 |
| [PreviewCard (悬停预览)](/llms/components/preview-card.md) | 悬停展示富媒体预览卡片 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | 聚焦触发器时自动显示提示 |
| `Esc` | 立即隐藏提示 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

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
| `data-open` | 提示可见 |
| `data-instant` | 连续悬停切换时跳过延迟 |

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

/** 放在应用根部，统一悬停延迟（默认 180ms）。 */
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

/** 提示气泡，定位参数（`side`、`align`、`sideOffset`……）直接写在这里。 */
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

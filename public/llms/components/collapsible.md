# Collapsible (折叠区)

> 单个可以展开收起的区域。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/collapsible
```

- **Registry JSON**: `/r/collapsible.json`
- **Import Path**: `@/components/ui/collapsible`
- **Exports**: `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`
- **Base UI Primitive**: `@base-ui/react/collapsible` ([Base UI Docs](https://base-ui.com/react/components/collapsible))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- 单个「高级设置」「更多筛选」「展开详情」的局部显隐控制

| Alternative | When to Choose It Instead |
| --- | --- |
| [Accordion (折叠面板)](/llms/components/accordion.md) | 多组平级折叠项需要统一编排或手风琴互斥 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | 切换展开 / 收起状态 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Collapsible

Extends: `React.ComponentProps<typeof BaseCollapsible.Root>`

Inherits standard Base UI / HTML element props.

### CollapsibleTrigger

Extends: `React.ComponentProps<typeof BaseCollapsible.Trigger>`

Inherits standard Base UI / HTML element props.

### CollapsibleContent

Extends: `React.ComponentProps<typeof BaseCollapsible.Panel>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | 处于展开态 |
| `data-panel-open` | 触发器关联面板已展开 |

### CSS Variables

- `--collapsible-panel-height`

## Source Code

```tsx
import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'

export function Collapsible({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Root>) {
  return (
    <BaseCollapsible.Root
      data-slot="collapsible"
      className={cn('rounded-inner bg-glaze-n25 p-4', className)}
      {...props}
    />
  )
}

/** 标题行，右侧带展开箭头。 */
export function CollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Trigger>) {
  return (
    <BaseCollapsible.Trigger
      data-slot="collapsible-trigger"
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-2 text-left text-[14px] font-bold text-glaze-n900 outline-none',
        className,
      )}
      {...props}
    >
      {children}
      <CaretDown
        size={16}
        weight="bold"
        className="shrink-0 text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
      />
    </BaseCollapsible.Trigger>
  )
}

/** 展开的内容。`className` 加在内层内容上，改间距直接写 `pt-*`。 */
export function CollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="collapsible-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0"
      {...props}
    >
      <div className={cn('pt-3 text-[14px] leading-relaxed text-glaze-n700', className)}>
        {children}
      </div>
    </BaseCollapsible.Panel>
  )
}
```

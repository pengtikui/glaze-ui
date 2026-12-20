# Accordion (折叠面板)

> 一组可以展开收起的面板。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/accordion
```

- **Registry JSON**: `/r/accordion.json`
- **Import Path**: `@/components/ui/accordion`
- **Exports**: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`
- **Base UI Primitive**: `@base-ui/react/accordion` ([Base UI Docs](https://base-ui.com/react/components/accordion))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- 一组结构相同的 FAQ、配置分类或详情分段，支持单项或多项同时展开

| Alternative | When to Choose It Instead |
| --- | --- |
| [Collapsible (折叠区)](/llms/components/collapsible.md) | 只有一个独立的展开/收起区域 |
| [Tabs (标签页)](/llms/components/tabs.md) | 各区块地位平等且每次只看其中一个 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | 展开或收起当前面板 |
| `↑ / ↓` | 在折叠标题间移动焦点 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Accordion

Extends: `React.ComponentProps<typeof BaseAccordion.Root>`

Inherits standard Base UI / HTML element props.

### AccordionItem

Extends: `React.ComponentProps<typeof BaseAccordion.Item>`

Inherits standard Base UI / HTML element props.

### AccordionTrigger

Extends: `React.ComponentProps<typeof BaseAccordion.Trigger>`

Inherits standard Base UI / HTML element props.

### AccordionContent

Extends: `React.ComponentProps<typeof BaseAccordion.Panel>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | 面板处于展开态 |
| `data-panel-open` | 触发器对应面板已展开 |
| `data-disabled` | 面板项被禁用 |

### CSS Variables

- `--accordion-panel-height`

## Source Code

```tsx
import * as React from 'react'
import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'

export function Accordion({ className, ...props }: React.ComponentProps<typeof BaseAccordion.Root>) {
  return (
    <BaseAccordion.Root
      data-slot="accordion"
      className={cn('flex w-full flex-col gap-2', className)}
      {...props}
    />
  )
}

export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof BaseAccordion.Item>) {
  return (
    <BaseAccordion.Item
      data-slot="accordion-item"
      className={cn(
        'overflow-hidden rounded-inner bg-glaze-n25 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-open:bg-glaze-n150',
        className,
      )}
      {...props}
    />
  )
}

/** 标题行，右侧带展开箭头。 */
export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseAccordion.Trigger>) {
  return (
    <BaseAccordion.Header data-slot="accordion-header" className="flex">
      <BaseAccordion.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group flex flex-1 cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-[14px] font-bold text-glaze-n900 outline-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-inset',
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
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  )
}

/** 展开的内容。`className` 加在内层内容上，改内边距直接写 `px-*`、`pb-*`。 */
export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseAccordion.Panel>) {
  return (
    <BaseAccordion.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden text-[14px] leading-relaxed text-glaze-n700 transition-[height,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0"
      {...props}
    >
      <div className={cn('px-4 pb-4', className)}>{children}</div>
    </BaseAccordion.Panel>
  )
}
```

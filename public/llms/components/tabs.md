# Tabs (标签页)

> 在几块内容之间切换的标签页。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/tabs
```

- **Registry JSON**: `/r/tabs.json`
- **Import Path**: `@/components/ui/tabs`
- **Exports**: `Tabs`, `TabsList`, `TabsIndicator`, `TabsTrigger`, `TabsContent`
- **Base UI Primitive**: `@base-ui/react/tabs` ([Base UI Docs](https://base-ui.com/react/components/tabs))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- 同一页面内切换多块互斥的内容面板（TabPanel）

| Alternative | When to Choose It Instead |
| --- | --- |
| [SegmentedControl (分段选择)](/llms/components/segmented-control.md) | 只需切换筛选条件或图表周期，没有独立 TabPanel |
| [Accordion (折叠面板)](/llms/components/accordion.md) | 内容块需要垂直依次展开对比，不互斥隐藏 |
| [Sidebar (侧边栏)](/llms/components/sidebar.md) | 应用级多页面路由导航 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 水平标签页间移动焦点 |
| `Home / End` | 跳到首尾标签页 |
| `Enter / Space` | 激活标签页（手动激活模式下） |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Tabs

Extends: `React.ComponentProps<typeof BaseTabs.Root>`

Inherits standard Base UI / HTML element props.

### TabsList

Extends: `React.ComponentProps<typeof BaseTabs.List>`

Inherits standard Base UI / HTML element props.

### TabsIndicator

Extends: `React.ComponentProps<typeof BaseTabs.Indicator>`

Inherits standard Base UI / HTML element props.

### TabsTrigger

Extends: `React.ComponentProps<typeof BaseTabs.Tab>`

Inherits standard Base UI / HTML element props.

### TabsContent

Extends: `React.ComponentProps<typeof BaseTabs.Panel>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-active` | 当前激活的标签触发器 |
| `data-orientation` | 排列方向（horizontal | vertical） |

### CSS Variables

- `--active-tab-left`
- `--active-tab-width`
- `--glaze-dur-base`

## Source Code

```tsx
import * as React from 'react'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { cn } from 'cn'

export function Tabs({ className, ...props }: React.ComponentProps<typeof BaseTabs.Root>) {
  return (
    <BaseTabs.Root data-slot="tabs" className={cn('flex flex-col gap-4', className)} {...props} />
  )
}

/** 胶囊形标签栏，选中项下方的浮起底块随选中项滑动。 */
export function TabsList({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseTabs.List>) {
  return (
    <BaseTabs.List
      data-slot="tabs-list"
      className={cn(
        'relative isolate inline-flex w-fit items-center gap-1 rounded-full bg-glaze-n50 p-1',
        className,
      )}
      {...props}
    >
      {children}
      <TabsIndicator />
    </BaseTabs.List>
  )
}

export function TabsIndicator({
  className,
  ...props
}: React.ComponentProps<typeof BaseTabs.Indicator>) {
  return (
    <BaseTabs.Indicator
      data-slot="tabs-indicator"
      className={cn(
        'pointer-events-none absolute top-0 left-0 z-0 rounded-full bg-glaze-raised shadow-glaze-subtle',
        'h-(--active-tab-height) w-(--active-tab-width)',
        '[transform:translate3d(var(--active-tab-left),var(--active-tab-top),0)]',
        'will-change-[transform,width] transition-[transform,width,height] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        className,
      )}
      {...props}
    />
  )
}

export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof BaseTabs.Tab>) {
  return (
    <BaseTabs.Tab
      data-slot="tabs-trigger"
      className={cn(
        'relative z-10 inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-[14px] font-semibold whitespace-nowrap select-none outline-none',
        'transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'text-glaze-n700 hover:text-glaze-n900 data-active:text-glaze-n900',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        className,
      )}
      {...props}
    />
  )
}

export function TabsContent({ className, ...props }: React.ComponentProps<typeof BaseTabs.Panel>) {
  return (
    <BaseTabs.Panel
      data-slot="tabs-content"
      className={cn('outline-none', className)}
      {...props}
    />
  )
}
```

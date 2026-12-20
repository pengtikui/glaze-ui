# Resizable (可调分栏)

> 可以拖动调整大小的分栏布局。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/resizable
```

- **Registry JSON**: `/r/resizable.json`
- **Import Path**: `@/components/ui/resizable`
- **Exports**: `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`, `ResizableSeparatorOverlay`, `useDefaultLayout`, `useGroupRef`, `usePanelRef`, `useParentGroup`, `useParentPanel`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `react-resizable-panels`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 工作台、IDE、邮件双栏或日志查看器，需要用户拖动分隔手柄调节面板比例

| Alternative | When to Choose It Instead |
| --- | --- |
| [Grid (栅格)](/llms/components/grid.md) | 响应式 Bento 卡片网格，无需手动拖拽改宽 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / → / ↑ / ↓` | 键盘微调分隔手柄位置 |
| `Home / End` | 折叠或展开至边界尺寸 |

## API Reference

### ResizablePanelGroup

Extends: `GroupProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation?` | `ResizableOrientation` | `'horizontal'` | 面板排列方向：horizontal（左右分栏）或 vertical（上下分栏） |
| `className?` | `string` | — | 自定义外层容器类名 |

### ResizablePanel

Extends: `PanelProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | 面板内容区类名（react-resizable-panels v4 会将其应用到内部 Flex 子节点） |

### ResizableHandle

Extends: `SeparatorProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `withHandle?` | `boolean` | `false` | 是否在分隔条中央显示带抓手图标的胶囊把手 |
| `variant?` | `ResizableHandleVariant` | `'line'` | 分隔条视觉形态：line（细线）、pill（柔和胶囊轨道）、gap（透明间隙，适合分隔卡片） |
| `hue?` | `Hue` | `'periwinkle'` | 悬停、聚焦与拖拽时的强调色 |
| `className?` | `string` | — | 自定义分隔条容器类名 |

### ResizableSeparatorOverlay

Extends: `SeparatorOverlayProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'periwinkle'` | 预览线的强调色 |
| `className?` | `string` | — | 自定义预览线类名 |

### useDefaultLayout

Inherits standard Base UI / HTML element props.

### useGroupRef

Inherits standard Base UI / HTML element props.

### usePanelRef

Inherits standard Base UI / HTML element props.

### useParentGroup

Inherits standard Base UI / HTML element props.

### useParentPanel

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-orientation` | 面板分组排列方向（horizontal | vertical） |
| `data-variant` | 分隔把手外观变体（line | pill | gap） |
| `data-separator` | 分隔把手交互状态（inactive | hover | focus | active | disabled） |
| `data-separator-overlay` | 延迟预览线激活状态（active | inactive） |

### CSS Variables

- `--glaze-resize-soft`
- `--glaze-resize-hover`
- `--glaze-resize-active`
- `--glaze-resize-ink`

## Source Code

```tsx
import * as React from 'react'
import {
  Group,
  Panel,
  Separator,
  SeparatorOverlay,
  useDefaultLayout,
  useGroupRef,
  usePanelRef,
  useParentGroup,
  useParentPanel,
  type GroupImperativeHandle,
  type GroupProps,
  type Layout,
  type Orientation,
  type PanelImperativeHandle,
  type PanelProps,
  type PanelSize,
  type SeparatorOverlayProps,
  type SeparatorProps,
} from 'react-resizable-panels'
import { DotsSix, DotsSixVertical } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type ResizableOrientation = Orientation
export type ResizableHandleVariant = 'line' | 'pill' | 'gap'

export interface ResizablePanelGroupProps extends GroupProps {
  /** 面板排列方向：horizontal（左右分栏）或 vertical（上下分栏） */
  orientation?: ResizableOrientation
  /** 自定义外层容器类名 */
  className?: string
}

/** 一组可调分栏（react-resizable-panels v4 的 Group），可嵌套。 */
export function ResizablePanelGroup({
  orientation = 'horizontal',
  className,
  ...props
}: ResizablePanelGroupProps) {
  return (
    <Group
      data-slot="resizable-panel-group"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        'flex h-full w-full',
        orientation === 'vertical' ? 'flex-col' : 'flex-row',
        className,
      )}
      {...props}
    />
  )
}

export interface ResizablePanelProps extends PanelProps {
  /** 面板内容区类名（react-resizable-panels v4 会将其应用到内部 Flex 子节点） */
  className?: string
}

/** 单个分栏。尺寸数字按 px、带 "%" 的字符串按百分比解析（如 defaultSize="30%"）。 */
export function ResizablePanel({ className, ...props }: ResizablePanelProps) {
  return (
    <Panel
      data-slot="resizable-panel"
      className={cn('min-h-0 min-w-0', className)}
      {...props}
    />
  )
}

export interface ResizableHandleProps extends SeparatorProps {
  /** 是否在分隔条中央显示带抓手图标的胶囊把手 */
  withHandle?: boolean
  /** 分隔条视觉形态：line（细线）、pill（柔和胶囊轨道）、gap（透明间隙，适合分隔卡片） */
  variant?: ResizableHandleVariant
  /** 悬停、聚焦与拖拽时的强调色 */
  hue?: Hue
  /** 自定义分隔条容器类名 */
  className?: string
}

/** 分栏之间的拖动把手，方向跟随父级 ResizablePanelGroup。 */
export function ResizableHandle({
  withHandle = false,
  variant = 'line',
  hue = 'periwinkle',
  className,
  style,
  children,
  ...props
}: ResizableHandleProps) {
  const parentGroup = useParentGroup()
  const orientation = parentGroup?.orientation ?? 'horizontal'
  const isVerticalGroup = orientation === 'vertical'
  const palette = HUE_PALETTES[hue]

  const cssVars = {
    '--glaze-resize-soft': palette[100],
    '--glaze-resize-hover': palette[300],
    '--glaze-resize-active': palette[500],
    '--glaze-resize-ink': palette[700],
    ...style,
  } as React.CSSProperties

  return (
    <Separator
      data-slot="resizable-handle"
      data-orientation={orientation}
      data-variant={variant}
      style={cssVars}
      className={cn(
        'group relative flex shrink-0 items-center justify-center select-none outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'focus-visible:z-10',
        'data-[separator=disabled]:cursor-not-allowed data-[separator=disabled]:opacity-45',
        // Line variant: 1px hairline with expanded hit area
        variant === 'line' && [
          'bg-glaze-n100',
          'data-[separator=hover]:bg-[var(--glaze-resize-hover)]',
          'data-[separator=focus]:bg-[var(--glaze-resize-active)]',
          'data-[separator=active]:bg-[var(--glaze-resize-active)]',
          isVerticalGroup
            ? 'h-px w-full after:absolute after:inset-x-0 after:-top-1.5 after:-bottom-1.5 after:content-[""]'
            : 'h-full w-px after:absolute after:inset-y-0 after:-left-1.5 after:-right-1.5 after:content-[""]',
        ],
        // Pill variant: visible soft gutter with centered capsule bar
        variant === 'pill' && [
          'bg-transparent',
          isVerticalGroup ? 'h-3.5 w-full' : 'h-full w-3.5',
        ],
        // Gap variant: invisible gutter between Glaze Tiles on var(--glaze-canvas) canvas
        variant === 'gap' && [
          'bg-transparent',
          isVerticalGroup ? 'h-4 w-full' : 'h-full w-4',
        ],
        className,
      )}
      {...props}
    >
      {children ? (
        children
      ) : withHandle ? (
        <div
          data-slot="resizable-handle-grip"
          aria-hidden="true"
          className={cn(
            'z-10 flex items-center justify-center rounded-full border border-glaze-n100 bg-glaze-n0 text-glaze-n500 shadow-glaze-subtle transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
            'group-data-[separator=hover]:border-[var(--glaze-resize-hover)] group-data-[separator=hover]:text-[var(--glaze-resize-ink)]',
            'group-data-[separator=focus]:border-[var(--glaze-resize-active)] group-data-[separator=focus]:bg-[var(--glaze-resize-soft)] group-data-[separator=focus]:text-[var(--glaze-resize-ink)] group-data-[separator=focus]:ring-2 group-data-[separator=focus]:ring-[var(--glaze-resize-active)]/35',
            'group-data-[separator=active]:scale-105 group-data-[separator=active]:border-[var(--glaze-resize-active)] group-data-[separator=active]:bg-[var(--glaze-resize-active)] group-data-[separator=active]:text-glaze-on-accent',
            isVerticalGroup ? 'h-4 w-8' : 'h-8 w-4',
          )}
        >
          {isVerticalGroup ? (
            <DotsSix size={12} weight="bold" />
          ) : (
            <DotsSixVertical size={12} weight="bold" />
          )}
        </div>
      ) : variant === 'pill' || variant === 'gap' ? (
        <span
          data-slot="resizable-handle-bar"
          aria-hidden="true"
          className={cn(
            'rounded-full transition-[background-color,transform,opacity] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
            variant === 'pill'
              ? 'bg-glaze-n300 opacity-85'
              : 'bg-glaze-n300/70 opacity-0 group-data-[separator=hover]:opacity-100 group-data-[separator=focus]:opacity-100 group-data-[separator=active]:opacity-100',
            'group-data-[separator=hover]:bg-[var(--glaze-resize-hover)]',
            'group-data-[separator=focus]:bg-[var(--glaze-resize-active)] group-data-[separator=focus]:ring-2 group-data-[separator=focus]:ring-[var(--glaze-resize-active)]/35',
            'group-data-[separator=active]:bg-[var(--glaze-resize-active)]',
            isVerticalGroup
              ? 'h-1 w-9 group-data-[separator=active]:scale-x-125'
              : 'h-9 w-1 group-data-[separator=active]:scale-y-125',
          )}
        />
      ) : null}
    </Separator>
  )
}

export interface ResizableSeparatorOverlayProps extends SeparatorOverlayProps {
  /** 预览线的强调色 */
  hue?: Hue
  /** 自定义预览线类名 */
  className?: string
}

/** 配合 ResizablePanelGroup 的 resizePreviewMode="separator"：拖动时只画预览线，松手后才改布局。 */
export function ResizableSeparatorOverlay({
  hue = 'periwinkle',
  className,
  style,
  ...props
}: ResizableSeparatorOverlayProps) {
  const palette = HUE_PALETTES[hue]
  return (
    <SeparatorOverlay
      data-slot="resizable-separator-overlay"
      style={{ '--glaze-resize-active': palette[500], ...style } as React.CSSProperties}
      className={cn(
        'rounded-full bg-(--glaze-resize-active) opacity-90 data-[separator-overlay=inactive]:opacity-40',
        className,
      )}
      {...props}
    />
  )
}

export {
  useDefaultLayout,
  useGroupRef,
  usePanelRef,
  useParentGroup,
  useParentPanel,
  type GroupImperativeHandle,
  type Layout,
  type PanelImperativeHandle,
  type PanelSize,
}
```

# Select (下拉选择)

> 下拉选择框，支持分组。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/select
```

- **Registry JSON**: `/r/select.json`
- **Import Path**: `@/components/ui/select`
- **Exports**: `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`
- **Base UI Primitive**: `@base-ui/react/select` ([Base UI Docs](https://base-ui.com/react/components/select))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 从 5–15 个固定预定义选项中单选，不需要输入关键字过滤
- 表单提交字段（状态、国家、角色、排序方式）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Combobox (可搜索下拉)](/llms/components/combobox.md) | 选项超过 15 个需要输入筛选，或需要多选标签（ComboboxTagInput） |
| [Autocomplete (自动补全)](/llms/components/autocomplete.md) | 允许用户输入列表里不存在的自由值，仅提供联想 |
| [SegmentedControl (分段选择)](/llms/components/segmented-control.md) | 只有 2–4 个短选项，直接平铺点击更高效 |
| [Menu (下拉菜单)](/llms/components/menu.md) | 点击列表项执行的是动作/命令，而不是选中并保留一个表单值 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter / ↓` | 展开选项列表 |
| `↑ / ↓` | 高亮上下选项 |
| `Enter` | 确认选择并关闭 |
| `Esc` | 关闭列表不改动当前值 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Select

Inherits standard Base UI / HTML element props.

### SelectTrigger

Extends: `React.ComponentProps<typeof BaseSelect.Trigger>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | `'md'` | 高度：sm 36px，md 44px |
| `surface?` | `'soft' \| 'white'` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |

### SelectValue

Extends: `React.ComponentProps<typeof BaseSelect.Value>`

Inherits standard Base UI / HTML element props.

### SelectContent

Extends: `React.ComponentProps<typeof BaseSelect.Popup>, Pick<
      React.ComponentProps<typeof BaseSelect.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'alignItemWithTrigger'
    >`

Inherits standard Base UI / HTML element props.

### SelectItem

Extends: `React.ComponentProps<typeof BaseSelect.Item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `description?` | `React.ReactNode` | — | 选项文字下方的一行补充信息 |

### SelectGroup

Extends: `React.ComponentProps<typeof BaseSelect.Group>`

Inherits standard Base UI / HTML element props.

### SelectLabel

Extends: `React.ComponentProps<typeof BaseSelect.GroupLabel>`

Inherits standard Base UI / HTML element props.

### SelectSeparator

Extends: `React.ComponentProps<typeof BaseSelect.Separator>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | 下拉列表处于展开状态 |
| `data-highlighted` | 当前键盘/悬停高亮选项 |
| `data-selected` | 当前已选中选项 |
| `data-starting-style` | 浮层进场初始帧 |
| `data-ending-style` | 浮层退场结束帧 |

### CSS Variables

- `--transform-origin`
- `--anchor-width`

## Source Code

```tsx
import * as React from 'react'
import { Select as BaseSelect } from '@base-ui/react/select'
import { CaretUpDown, Check } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  CONTROL_SOFT,
  CONTROL_WHITE,
  PILL_CONTROL,
  POPUP_SURFACE,
  POPUP_TRANSITION_CLASS,
} from '@/lib/motion'

export interface SelectTriggerProps extends React.ComponentProps<typeof BaseSelect.Trigger> {
  /** 高度：sm 36px，md 44px */
  size?: 'sm' | 'md'
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: 'soft' | 'white'
}

/** 下拉选择的根部件，不渲染 DOM。传 `items` 后 SelectValue 会自动显示选中项的文字。 */
export const Select = BaseSelect.Root

export function SelectTrigger({
  size = 'md',
  surface = 'soft',
  className,
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        'inline-flex w-full cursor-pointer items-center justify-between gap-2 px-4 text-glaze-n900',
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        size === 'sm' ? 'h-9 text-[14px]' : 'h-11 text-[14px]',
        'data-disabled:cursor-not-allowed data-disabled:opacity-45',
        'data-invalid:ring-2 data-invalid:ring-inset data-invalid:ring-glaze-coral-500',
        className,
      )}
      {...props}
    >
      {children}
      <BaseSelect.Icon data-slot="select-icon" className="shrink-0 text-glaze-n500">
        <CaretUpDown size={15} weight="bold" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

export function SelectValue({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.Value>) {
  return (
    <BaseSelect.Value
      data-slot="select-value"
      className={cn('truncate font-medium data-placeholder:text-glaze-n500', className)}
      {...props}
    />
  )
}

export interface SelectContentProps
  extends React.ComponentProps<typeof BaseSelect.Popup>,
    Pick<
      React.ComponentProps<typeof BaseSelect.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'alignItemWithTrigger'
    > {}

/** 下拉面板。`className` 落在面板上；列表高度用 `[&_[data-slot=select-list]]:max-h-96` 之类覆盖。 */
export function SelectContent({
  side,
  sideOffset = 8,
  align,
  alignOffset,
  alignItemWithTrigger = false,
  className,
  children,
  ...props
}: SelectContentProps) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="z-50"
      >
        <BaseSelect.Popup
          data-slot="select-content"
          className={cn(
            POPUP_SURFACE,
            POPUP_TRANSITION_CLASS,
            'min-w-(--anchor-width) overflow-hidden p-1.5',
            className,
          )}
          {...props}
        >
          <BaseSelect.List data-slot="select-list" className="max-h-70 overflow-y-auto">
            {children}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )
}

export interface SelectItemProps extends React.ComponentProps<typeof BaseSelect.Item> {
  /** 选项文字下方的一行补充信息 */
  description?: React.ReactNode
}

export function SelectItem({ className, children, description, ...props }: SelectItemProps) {
  return (
    <BaseSelect.Item
      data-slot="select-item"
      className={cn(
        'flex cursor-pointer items-center justify-between gap-3 rounded-item px-3 py-2 text-[14px] text-glaze-n900 select-none outline-none',
        'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'data-highlighted:bg-glaze-n50',
        'data-selected:bg-glaze-periwinkle-100/70 data-selected:font-semibold data-selected:text-glaze-periwinkle-900',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-col">
        <BaseSelect.ItemText data-slot="select-item-text" className="truncate">
          {children}
        </BaseSelect.ItemText>
        {description != null && (
          <span
            data-slot="select-item-description"
            className="truncate text-[12px] font-normal text-glaze-n600"
          >
            {description}
          </span>
        )}
      </div>
      <BaseSelect.ItemIndicator
        data-slot="select-item-indicator"
        className="shrink-0 text-glaze-periwinkle-700"
      >
        <Check size={15} weight="bold" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  )
}

export function SelectGroup({ className, ...props }: React.ComponentProps<typeof BaseSelect.Group>) {
  return <BaseSelect.Group data-slot="select-group" className={className} {...props} />
}

export function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.GroupLabel>) {
  return (
    <BaseSelect.GroupLabel
      data-slot="select-label"
      className={cn(
        'px-3 py-1.5 text-[12px] font-semibold tracking-wide text-glaze-n600 uppercase',
        className,
      )}
      {...props}
    />
  )
}

export function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.Separator>) {
  return (
    <BaseSelect.Separator
      data-slot="select-separator"
      className={cn('my-1 h-px bg-glaze-n150', className)}
      {...props}
    />
  )
}
```

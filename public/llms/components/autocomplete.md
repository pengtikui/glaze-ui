# Autocomplete (自动补全)

> 输入时给出建议的输入框。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/autocomplete
```

- **Registry JSON**: `/r/autocomplete.json`
- **Import Path**: `@/components/ui/autocomplete`
- **Exports**: `Autocomplete`, `AutocompleteInput`, `AutocompleteClear`, `AutocompleteContent`, `AutocompleteList`, `AutocompleteEmpty`, `AutocompleteItem`, `AutocompleteGroup`, `AutocompleteLabel`, `AutocompleteSeparator`, `AutocompleteCollection`
- **Base UI Primitive**: `@base-ui/react/autocomplete` ([Base UI Docs](https://base-ui.com/react/components/autocomplete))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/input`, `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 搜索框、邮箱地址或自定义标签，允许用户保留自己输入的任意文本
- 下拉建议只是输入辅助，不强制限制在列表范围内

| Alternative | When to Choose It Instead |
| --- | --- |
| [Combobox (可搜索下拉)](/llms/components/combobox.md) | 必须从给定集合里选值，不允许任意文本 |
| [Select (下拉选择)](/llms/components/select.md) | 选项少且不需要键盘打字过滤 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | 在建议列表间移动 |
| `Enter` | 采纳建议填入输入框 |
| `Esc` | 收起建议列表 |

## API Reference

### Autocomplete

Inherits standard Base UI / HTML element props.

### AutocompleteInput

Extends: `Omit<React.ComponentProps<typeof BaseAutocomplete.Input>, 'className' | 'size'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | 加在输入框外壳上 |
| `surface?` | `InputSurface` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |
| `size?` | `InputSize` | `'md'` | 高度：sm 36px，md 44px |
| `showIcon?` | `boolean` | `true` | 左侧的搜索图标 |
| `showClear?` | `boolean` | `false` | 有内容时右侧的清空按钮 |

### AutocompleteClear

Extends: `React.ComponentProps<typeof BaseAutocomplete.Clear>`

Inherits standard Base UI / HTML element props.

### AutocompleteContent

Extends: `React.ComponentProps<typeof BaseAutocomplete.Popup>, Pick<
      React.ComponentProps<typeof BaseAutocomplete.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor'
    >`

Inherits standard Base UI / HTML element props.

### AutocompleteList

Extends: `React.ComponentProps<typeof BaseAutocomplete.List>`

Inherits standard Base UI / HTML element props.

### AutocompleteEmpty

Extends: `React.ComponentProps<typeof BaseAutocomplete.Empty>`

Inherits standard Base UI / HTML element props.

### AutocompleteItem

Extends: `React.ComponentProps<typeof BaseAutocomplete.Item>`

Inherits standard Base UI / HTML element props.

### AutocompleteGroup

Extends: `React.ComponentProps<typeof BaseAutocomplete.Group>`

Inherits standard Base UI / HTML element props.

### AutocompleteLabel

Extends: `React.ComponentProps<typeof BaseAutocomplete.GroupLabel>`

Inherits standard Base UI / HTML element props.

### AutocompleteSeparator

Extends: `React.ComponentProps<typeof BaseAutocomplete.Separator>`

Inherits standard Base UI / HTML element props.

### AutocompleteCollection

Extends: `React.ComponentProps<typeof BaseAutocomplete.Collection>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | 建议列表展开态 |
| `data-highlighted` | 高亮建议项 |

### CSS Variables

- `--transform-origin`
- `--anchor-width`

## Source Code

```tsx
import * as React from 'react'
import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  type InputSize,
  type InputSurface,
} from '@/components/ui/input'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS } from '@/lib/motion'

export interface AutocompleteInputProps
  extends Omit<React.ComponentProps<typeof BaseAutocomplete.Input>, 'className' | 'size'> {
  /** 加在输入框外壳上 */
  className?: string
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: InputSurface
  /** 高度：sm 36px，md 44px */
  size?: InputSize
  /** 左侧的搜索图标 */
  showIcon?: boolean
  /** 有内容时右侧的清空按钮 */
  showClear?: boolean
}

/** 自动补全的根部件，不渲染 DOM。 */
export const Autocomplete = BaseAutocomplete.Root

/** 带搜索图标的输入框。`className` 落在外壳上，其余 props 落在 input 上。 */
export function AutocompleteInput({
  className,
  surface = 'soft',
  size = 'md',
  showIcon = true,
  showClear = false,
  children,
  disabled,
  ...props
}: AutocompleteInputProps) {
  return (
    <BaseAutocomplete.InputGroup
      render={
        <InputGroup
          data-slot="autocomplete-input"
          surface={surface}
          size={size}
          className={className}
        />
      }
    >
      {showIcon && (
        <InputGroupAddon>
          <MagnifyingGlass size={15} />
        </InputGroupAddon>
      )}
      <BaseAutocomplete.Input render={<InputGroupInput />} disabled={disabled} {...props} />
      {showClear && (
        <InputGroupAddon align="inline-end">
          <AutocompleteClear disabled={disabled} />
        </InputGroupAddon>
      )}
      {children}
    </BaseAutocomplete.InputGroup>
  )
}

export function AutocompleteClear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.Clear>) {
  return (
    <BaseAutocomplete.Clear
      data-slot="autocomplete-clear"
      aria-label="清空"
      className={cn(
        'inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-n100 hover:text-glaze-n900 disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...props}
    >
      {children ?? <X size={14} weight="bold" />}
    </BaseAutocomplete.Clear>
  )
}

export interface AutocompleteContentProps
  extends React.ComponentProps<typeof BaseAutocomplete.Popup>,
    Pick<
      React.ComponentProps<typeof BaseAutocomplete.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor'
    > {}

/** 建议面板。`className` 落在面板上。 */
export function AutocompleteContent({
  side,
  sideOffset = 8,
  align,
  alignOffset,
  anchor,
  className,
  ...props
}: AutocompleteContentProps) {
  return (
    <BaseAutocomplete.Portal>
      <BaseAutocomplete.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-50"
      >
        <BaseAutocomplete.Popup
          data-slot="autocomplete-content"
          className={cn(
            POPUP_SURFACE,
            POPUP_TRANSITION_CLASS,
            'w-(--anchor-width) overflow-hidden p-1.5',
            className,
          )}
          {...props}
        />
      </BaseAutocomplete.Positioner>
    </BaseAutocomplete.Portal>
  )
}

export function AutocompleteList({
  className,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.List>) {
  return (
    <BaseAutocomplete.List
      data-slot="autocomplete-list"
      className={cn('max-h-55 overflow-y-auto', className)}
      {...props}
    />
  )
}

export function AutocompleteEmpty({
  className,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.Empty>) {
  return (
    <BaseAutocomplete.Empty
      data-slot="autocomplete-empty"
      className={cn('px-3 py-4 text-center text-[14px] text-glaze-n500 empty:hidden', className)}
      {...props}
    />
  )
}

export function AutocompleteItem({
  className,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.Item>) {
  return (
    <BaseAutocomplete.Item
      data-slot="autocomplete-item"
      className={cn(
        'cursor-pointer rounded-item px-3 py-2 text-[14px] text-glaze-n900 select-none outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-highlighted:bg-glaze-n50 data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    />
  )
}

export function AutocompleteGroup({
  className,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.Group>) {
  return <BaseAutocomplete.Group data-slot="autocomplete-group" className={className} {...props} />
}

export function AutocompleteLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.GroupLabel>) {
  return (
    <BaseAutocomplete.GroupLabel
      data-slot="autocomplete-label"
      className={cn(
        'px-3 py-1.5 text-[12px] font-semibold tracking-wide text-glaze-n600 uppercase',
        className,
      )}
      {...props}
    />
  )
}

export function AutocompleteSeparator({
  className,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.Separator>) {
  return (
    <BaseAutocomplete.Separator
      data-slot="autocomplete-separator"
      className={cn('my-1 h-px bg-glaze-n150', className)}
      {...props}
    />
  )
}

export function AutocompleteCollection(
  props: React.ComponentProps<typeof BaseAutocomplete.Collection>,
) {
  return <BaseAutocomplete.Collection {...props} />
}
```

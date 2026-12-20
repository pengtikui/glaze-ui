# Combobox (可搜索下拉)

> 可以输入搜索的下拉选择，支持多选。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/combobox
```

- **Registry JSON**: `/r/combobox.json`
- **Import Path**: `@/components/ui/combobox`
- **Exports**: `Combobox`, `ComboboxInput`, `ComboboxTrigger`, `ComboboxClear`, `ComboboxContent`, `ComboboxList`, `ComboboxEmpty`, `ComboboxItem`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxSeparator`, `ComboboxCollection`, `ComboboxValue`, `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxTagInput`, `useComboboxAnchor`
- **Base UI Primitive**: `@base-ui/react/combobox` ([Base UI Docs](https://base-ui.com/react/components/combobox))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/input`, `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 选项数量多（> 15）需要边输入边筛选，但结果仍受限于候选项
- 需要芯片式多选标签输入（ComboboxTagInput）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select (下拉选择)](/llms/components/select.md) | 选项很少（≤ 10）且无需搜索过滤 |
| [Autocomplete (自动补全)](/llms/components/autocomplete.md) | 允许自由文本输入，候选仅作补全提示 |
| [Command (命令面板)](/llms/components/command.md) | 全局快捷跳转或混合执行命令（⌘K 面板） |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | 在过滤结果中移动高亮项 |
| `Enter` | 选中高亮项（多选模式追加标签） |
| `Backspace` | 输入为空时删除最后一个已选标签 |
| `Esc` | 关闭下拉列表 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Combobox

Inherits standard Base UI / HTML element props.

### ComboboxInput

Extends: `Omit<React.ComponentProps<typeof BaseCombobox.Input>, 'className' | 'size'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | 加在输入框外壳上 |
| `surface?` | `InputSurface` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |
| `size?` | `InputSize` | `'md'` | 高度：sm 36px，md 44px |
| `showIcon?` | `boolean` | `true` | 左侧的搜索图标 |
| `showTrigger?` | `boolean` | `true` | 右侧的展开按钮 |
| `showClear?` | `boolean` | `true` | 有值时右侧的清空按钮 |

### ComboboxTrigger

Extends: `React.ComponentProps<typeof BaseCombobox.Trigger>`

Inherits standard Base UI / HTML element props.

### ComboboxClear

Extends: `React.ComponentProps<typeof BaseCombobox.Clear>`

Inherits standard Base UI / HTML element props.

### ComboboxContent

Extends: `React.ComponentProps<typeof BaseCombobox.Popup>, Pick<
      React.ComponentProps<typeof BaseCombobox.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor'
    >`

Inherits standard Base UI / HTML element props.

### ComboboxList

Extends: `React.ComponentProps<typeof BaseCombobox.List>`

Inherits standard Base UI / HTML element props.

### ComboboxEmpty

Extends: `React.ComponentProps<typeof BaseCombobox.Empty>`

Inherits standard Base UI / HTML element props.

### ComboboxItem

Extends: `React.ComponentProps<typeof BaseCombobox.Item>`

Inherits standard Base UI / HTML element props.

### ComboboxGroup

Extends: `React.ComponentProps<typeof BaseCombobox.Group>`

Inherits standard Base UI / HTML element props.

### ComboboxLabel

Extends: `React.ComponentProps<typeof BaseCombobox.GroupLabel>`

Inherits standard Base UI / HTML element props.

### ComboboxSeparator

Extends: `React.ComponentProps<typeof BaseCombobox.Separator>`

Inherits standard Base UI / HTML element props.

### ComboboxCollection

Extends: `React.ComponentProps<typeof BaseCombobox.Collection>`

Inherits standard Base UI / HTML element props.

### ComboboxValue

Extends: `React.ComponentProps<typeof BaseCombobox.Value>`

Inherits standard Base UI / HTML element props.

### ComboboxChips

Extends: `React.ComponentProps<typeof BaseCombobox.Chips>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `InputSurface` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |

### ComboboxChip

Extends: `React.ComponentProps<typeof BaseCombobox.Chip>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showRemove?` | `boolean` | `true` | 标签右侧的移除按钮 |

### ComboboxChipsInput

Extends: `React.ComponentProps<typeof BaseCombobox.Input>`

Inherits standard Base UI / HTML element props.

### ComboboxTagInput

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string[]` | — | 已输入的标签列表（受控） |
| `defaultValue?` | `string[]` | `[]` | 默认标签列表（非受控） |
| `onValueChange?` | `(tags: string[]) => void` | — | 标签变更回调 |
| `surface?` | `InputSurface` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |
| `placeholder?` | `string` | `'输入后按回车添加…'` | 输入占位提示 |
| `delimiters?` | `RegExp` | `/[,，;\n]+/` | 分隔符，粘贴或键入时自动拆分；默认逗号、分号与换行 |
| `validate?` | `(tag: string) => boolean` | — | 自定义校验函数，返回 false 时忽略该项 |
| `maxTags?` | `number` | — | 最大标签数量 |
| `allowDuplicates?` | `boolean` | `false` | 允许重复值 |
| `disabled?` | `boolean` | `false` | — |

### useComboboxAnchor

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | 选项面板展开态 |
| `data-highlighted` | 高亮选项 |
| `data-selected` | 已选选项 |

### CSS Variables

- `--transform-origin`
- `--anchor-width`

## Source Code

```tsx
import * as React from 'react'
import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { CaretDown, Check, MagnifyingGlass, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  type InputSize,
  type InputSurface,
} from '@/components/ui/input'
import { CONTROL_SOFT, CONTROL_WHITE, POPUP_SURFACE, POPUP_TRANSITION_CLASS } from '@/lib/motion'

export interface ComboboxInputProps
  extends Omit<React.ComponentProps<typeof BaseCombobox.Input>, 'className' | 'size'> {
  /** 加在输入框外壳上 */
  className?: string
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: InputSurface
  /** 高度：sm 36px，md 44px */
  size?: InputSize
  /** 左侧的搜索图标 */
  showIcon?: boolean
  /** 右侧的展开按钮 */
  showTrigger?: boolean
  /** 有值时右侧的清空按钮 */
  showClear?: boolean
}

/** 可搜索下拉的根部件，不渲染 DOM。 */
export const Combobox = BaseCombobox.Root

/** 带搜索图标、清空和展开按钮的输入框。`className` 落在外壳上，其余 props 落在 input 上。 */
export function ComboboxInput({
  className,
  surface = 'soft',
  size = 'md',
  showIcon = true,
  showTrigger = true,
  showClear = true,
  children,
  disabled,
  ...props
}: ComboboxInputProps) {
  return (
    <BaseCombobox.InputGroup
      render={
        <InputGroup
          data-slot="combobox-input"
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
      <BaseCombobox.Input render={<InputGroupInput />} disabled={disabled} {...props} />
      {(showClear || showTrigger) && (
        <InputGroupAddon align="inline-end">
          {showClear && <ComboboxClear disabled={disabled} />}
          {showTrigger && <ComboboxTrigger disabled={disabled} />}
        </InputGroupAddon>
      )}
      {children}
    </BaseCombobox.InputGroup>
  )
}

const ICON_BUTTON =
  'inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:text-glaze-n900 disabled:pointer-events-none disabled:opacity-50'

export function ComboboxTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCombobox.Trigger>) {
  return (
    <BaseCombobox.Trigger
      data-slot="combobox-trigger"
      aria-label="展开列表"
      className={cn(ICON_BUTTON, className)}
      {...props}
    >
      {children ?? <CaretDown size={14} weight="bold" />}
    </BaseCombobox.Trigger>
  )
}

export function ComboboxClear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCombobox.Clear>) {
  return (
    <BaseCombobox.Clear
      data-slot="combobox-clear"
      aria-label="清空"
      className={cn(ICON_BUTTON, 'hover:bg-glaze-n100', className)}
      {...props}
    >
      {children ?? <X size={14} weight="bold" />}
    </BaseCombobox.Clear>
  )
}

export interface ComboboxContentProps
  extends React.ComponentProps<typeof BaseCombobox.Popup>,
    Pick<
      React.ComponentProps<typeof BaseCombobox.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor'
    > {}

/** 下拉面板。`className` 落在面板上。 */
export function ComboboxContent({
  side,
  sideOffset = 8,
  align,
  alignOffset,
  anchor,
  className,
  ...props
}: ComboboxContentProps) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-50"
      >
        <BaseCombobox.Popup
          data-slot="combobox-content"
          className={cn(
            POPUP_SURFACE,
            POPUP_TRANSITION_CLASS,
            'w-(--anchor-width) overflow-hidden p-1.5',
            className,
          )}
          {...props}
        />
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  )
}

export function ComboboxList({
  className,
  ...props
}: React.ComponentProps<typeof BaseCombobox.List>) {
  return (
    <BaseCombobox.List
      data-slot="combobox-list"
      className={cn('max-h-60 overflow-y-auto', className)}
      {...props}
    />
  )
}

export function ComboboxEmpty({
  className,
  ...props
}: React.ComponentProps<typeof BaseCombobox.Empty>) {
  return (
    <BaseCombobox.Empty
      data-slot="combobox-empty"
      className={cn('px-3 py-5 text-center text-[14px] text-glaze-n500 empty:hidden', className)}
      {...props}
    />
  )
}

export function ComboboxItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCombobox.Item>) {
  return (
    <BaseCombobox.Item
      data-slot="combobox-item"
      className={cn(
        'flex cursor-pointer items-center justify-between gap-2 rounded-item px-3 py-2 text-[14px] text-glaze-n900 select-none outline-none',
        'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'data-highlighted:bg-glaze-n50',
        'data-selected:bg-glaze-periwinkle-100/70 data-selected:font-semibold data-selected:text-glaze-periwinkle-900',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">{children}</div>
      <BaseCombobox.ItemIndicator
        data-slot="combobox-item-indicator"
        className="shrink-0 text-glaze-periwinkle-700"
      >
        <Check size={15} weight="bold" />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  )
}

export function ComboboxGroup({
  className,
  ...props
}: React.ComponentProps<typeof BaseCombobox.Group>) {
  return <BaseCombobox.Group data-slot="combobox-group" className={className} {...props} />
}

export function ComboboxLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseCombobox.GroupLabel>) {
  return (
    <BaseCombobox.GroupLabel
      data-slot="combobox-label"
      className={cn(
        'px-3 py-1.5 text-[12px] font-semibold tracking-wide text-glaze-n600 uppercase',
        className,
      )}
      {...props}
    />
  )
}

export function ComboboxSeparator({
  className,
  ...props
}: React.ComponentProps<typeof BaseCombobox.Separator>) {
  return (
    <BaseCombobox.Separator
      data-slot="combobox-separator"
      className={cn('my-1 h-px bg-glaze-n150', className)}
      {...props}
    />
  )
}

export function ComboboxCollection(props: React.ComponentProps<typeof BaseCombobox.Collection>) {
  return <BaseCombobox.Collection {...props} />
}

export function ComboboxValue(props: React.ComponentProps<typeof BaseCombobox.Value>) {
  return <BaseCombobox.Value {...props} />
}

export interface ComboboxChipsProps extends React.ComponentProps<typeof BaseCombobox.Chips> {
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: InputSurface
}

/** 多选时放已选标签和输入框的外壳；把 useComboboxAnchor() 的 ref 传给它，再传给 ComboboxContent 的 anchor。 */
export function ComboboxChips({ surface = 'soft', className, ...props }: ComboboxChipsProps) {
  return (
    <BaseCombobox.Chips
      data-slot="combobox-chips"
      className={cn(
        'flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-[22px] border-0 px-3 py-1.5 outline-none transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        className,
      )}
      {...props}
    />
  )
}

export interface ComboboxChipProps extends React.ComponentProps<typeof BaseCombobox.Chip> {
  /** 标签右侧的移除按钮 */
  showRemove?: boolean
}

export function ComboboxChip({
  showRemove = true,
  className,
  children,
  ...props
}: ComboboxChipProps) {
  return (
    <BaseCombobox.Chip
      data-slot="combobox-chip"
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-glaze-periwinkle-100 py-1 pr-1.5 pl-2.5 text-[12px] font-semibold text-glaze-periwinkle-900',
        className,
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <BaseCombobox.ChipRemove
          data-slot="combobox-chip-remove"
          aria-label="移除"
          className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-periwinkle-300/60"
        >
          <X size={14} weight="bold" />
        </BaseCombobox.ChipRemove>
      )}
    </BaseCombobox.Chip>
  )
}

export function ComboboxChipsInput({
  className,
  ...props
}: React.ComponentProps<typeof BaseCombobox.Input>) {
  return (
    <BaseCombobox.Input
      data-slot="combobox-chips-input"
      className={cn(
        'min-w-20 flex-1 bg-transparent px-1 text-[14px] text-glaze-n900 outline-none placeholder:text-glaze-n500',
        className,
      )}
      {...props}
    />
  )
}

export interface ComboboxTagInputProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** 已输入的标签列表（受控） */
  value?: string[]
  /** 默认标签列表（非受控） */
  defaultValue?: string[]
  /** 标签变更回调 */
  onValueChange?: (tags: string[]) => void
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: InputSurface
  /** 输入占位提示 */
  placeholder?: string
  /** 分隔符，粘贴或键入时自动拆分；默认逗号、分号与换行 */
  delimiters?: RegExp
  /** 自定义校验函数，返回 false 时忽略该项 */
  validate?: (tag: string) => boolean
  /** 最大标签数量 */
  maxTags?: number
  /** 允许重复值 */
  allowDuplicates?: boolean
  disabled?: boolean
}

/** 自由标签/邮箱芯片输入，沿用 ComboboxChips 外观，支持回车创建、批量粘贴拆分与两次 Backspace 删除。 */
export function ComboboxTagInput({
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  surface = 'soft',
  placeholder = '输入后按回车添加…',
  delimiters = /[,，;\n]+/,
  validate,
  maxTags,
  allowDuplicates = false,
  disabled = false,
  className,
  ...props
}: ComboboxTagInputProps) {
  const [uncontrolled, setUncontrolled] = React.useState<string[]>(defaultValue)
  const [draft, setDraft] = React.useState('')
  const [pendingDelete, setPendingDelete] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const tags = controlledValue ?? uncontrolled

  const commitTags = React.useCallback(
    (next: string[]) => {
      if (controlledValue === undefined) setUncontrolled(next)
      onValueChange?.(next)
    },
    [controlledValue, onValueChange],
  )

  const addRaw = React.useCallback(
    (raw: string) => {
      const parts = raw
        .split(delimiters)
        .map((s) => s.trim())
        .filter(Boolean)
      if (parts.length === 0) return

      const next = [...tags]
      for (const item of parts) {
        if (maxTags !== undefined && next.length >= maxTags) break
        if (!allowDuplicates && next.includes(item)) continue
        if (validate && !validate(item)) continue
        next.push(item)
      }
      if (next.length !== tags.length) {
        commitTags(next)
      }
      setDraft('')
      setPendingDelete(false)
    },
    [delimiters, tags, maxTags, allowDuplicates, validate, commitTags],
  )

  const removeAt = (index: number) => {
    if (disabled) return
    commitTags(tags.filter((_, i) => i !== index))
    setPendingDelete(false)
  }

  return (
    <div
      data-slot="combobox-tag-input"
      data-disabled={disabled ? '' : undefined}
      onClick={() => inputRef.current?.focus()}
      className={cn(
        'flex min-h-11 w-full cursor-text flex-wrap items-center gap-1.5 rounded-[22px] border-0 px-3 py-1.5 outline-none transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      {...props}
    >
      {tags.map((tag, index) => {
        const isArmed = pendingDelete && index === tags.length - 1
        return (
          <span
            key={`${tag}-${index}`}
            data-slot="combobox-chip"
            data-armed={isArmed ? '' : undefined}
            className={cn(
              'inline-flex items-center gap-1 rounded-full py-1 pr-1.5 pl-2.5 text-[12px] font-semibold transition-colors',
              isArmed
                ? 'bg-glaze-coral-100 text-glaze-coral-900'
                : 'bg-glaze-periwinkle-100 text-glaze-periwinkle-900',
            )}
          >
            <span>{tag}</span>
            <button
              type="button"
              aria-label={`移除 ${tag}`}
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation()
                removeAt(index)
              }}
              className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-n900/10"
            >
              <X size={13} weight="bold" />
            </button>
          </span>
        )
      })}
      <input
        ref={inputRef}
        type="text"
        value={draft}
        disabled={disabled || (maxTags !== undefined && tags.length >= maxTags)}
        placeholder={tags.length === 0 ? placeholder : undefined}
        onChange={(e) => {
          const val = e.target.value
          setPendingDelete(false)
          if (delimiters.test(val)) {
            addRaw(val)
          } else {
            setDraft(val)
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            if (draft.trim()) {
              e.preventDefault()
              addRaw(draft)
            }
          } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
            e.preventDefault()
            if (pendingDelete) {
              removeAt(tags.length - 1)
            } else {
              setPendingDelete(true)
            }
          } else {
            setPendingDelete(false)
          }
        }}
        onPaste={(e) => {
          const pasted = e.clipboardData.getData('text')
          if (delimiters.test(pasted)) {
            e.preventDefault()
            addRaw(pasted)
          }
        }}
        onBlur={() => {
          setPendingDelete(false)
          if (draft.trim()) addRaw(draft)
        }}
        className="min-w-20 flex-1 bg-transparent px-1 text-[14px] text-glaze-n900 outline-none placeholder:text-glaze-n500"
      />
    </div>
  )
}

/** 多选标签外壳的 ref，传给 ComboboxChips 和 ComboboxContent 的 anchor。 */
export function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}
```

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

/** 多选标签外壳的 ref，传给 ComboboxChips 和 ComboboxContent 的 anchor。 */
export function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}

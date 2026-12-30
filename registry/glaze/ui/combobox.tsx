import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { mergeProps } from '@base-ui/react/merge-props'
import { CaretDownIcon, CheckIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  type InputSize,
  type InputSurface,
} from '@/components/ui/input'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { CONTROL_SOFT, CONTROL_WHITE, POPUP_SURFACE, POPUP_TRANSITION_CLASS } from '@/lib/motion'

export interface ComboboxInputProps
  extends Omit<React.ComponentProps<typeof BaseCombobox.Input>, 'className' | 'size'> {
  /** Goes on the input shell */
  className?: string
  /** Background: soft on white cards, white on the page background */
  surface?: InputSurface
  /** Height: sm 32px, md 40px */
  size?: InputSize
  /** Search icon on the left */
  showIcon?: boolean
  /** Expand button on the right */
  showTrigger?: boolean
  /** Clear button on the right when there is a value */
  showClear?: boolean
}

/** Searchable select root; renders no DOM. */
export const Combobox = BaseCombobox.Root

/** Input with search icon, clear and expand buttons. `className` goes on the shell, other props go on the input. */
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
          <MagnifyingGlassIcon size={15} />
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
  'glaze-hit-area [--glaze-hit-size:32px] inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:text-glaze-n900 disabled:pointer-events-none disabled:opacity-50'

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
      {children ?? <CaretDownIcon size={14} weight="bold" />}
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
      {children ?? <XIcon size={14} weight="bold" />}
    </BaseCombobox.Clear>
  )
}

export interface ComboboxContentProps
  extends React.ComponentProps<typeof BaseCombobox.Popup>,
    Pick<
      React.ComponentProps<typeof BaseCombobox.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor'
    > {}

/** Dropdown panel. `className` goes on the panel. */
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
    <BaseCombobox.Portal dir={useDirection()}>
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
      className={cn('px-3 py-5 text-center text-sm text-glaze-n600 empty:hidden', className)}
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
        'flex cursor-pointer items-center justify-between gap-2 rounded-inner px-3 py-2 text-sm text-glaze-n900 select-none outline-none',
        'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'data-highlighted:bg-glaze-n50',
        'data-selected:bg-glaze-accent-100/70 data-selected:font-semibold data-selected:text-glaze-accent-900',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">{children}</div>
      <BaseCombobox.ItemIndicator
        data-slot="combobox-item-indicator"
        className="shrink-0 text-glaze-accent-700"
      >
        <CheckIcon size={15} weight="bold" />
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
        'px-3 py-1.5 text-xs font-medium tracking-wide text-glaze-n600 uppercase',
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
  /** Background: soft on white cards, white on the page background */
  surface?: InputSurface
}

/** Shell holding selected chips and the input in multi-select; pass it the ref from useComboboxAnchor(), and pass the same ref to ComboboxContent's anchor. */
export function ComboboxChips({ surface = 'soft', className, ...props }: ComboboxChipsProps) {
  return (
    <BaseCombobox.Chips
      data-slot="combobox-chips"
      className={cn(
        'flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-[20px] border-0 px-3 py-1.5 outline-none transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        className,
      )}
      {...props}
    />
  )
}

export interface ComboboxChipProps extends React.ComponentProps<typeof BaseCombobox.Chip> {
  /** Remove button on the right of a chip */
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
        'inline-flex items-center gap-1 rounded-full bg-glaze-accent-100 py-1 pe-1.5 ps-2.5 text-xs font-medium text-glaze-accent-900',
        className,
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <BaseCombobox.ChipRemove
          data-slot="combobox-chip-remove"
          aria-label="移除"
          className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-accent-300/60"
        >
          <XIcon size={14} weight="bold" />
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
        'min-w-20 flex-1 bg-transparent px-1 text-sm text-glaze-n900 outline-none placeholder:text-glaze-n600',
        className,
      )}
      {...props}
    />
  )
}

export type TagRejectReason = 'invalid' | 'duplicate' | 'max-tags'

export interface TagRejection {
  value: string
  reason: TagRejectReason
}

/** `input-change` when a separator is typed */
export type ComboboxTagInputChangeEventDetails = ChangeEventDetails<
  'keyboard' | 'input-change' | 'input-paste' | 'input-blur' | 'chip-remove-press'
>

export interface ComboboxTagInputProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** Entered chips (controlled) */
  value?: string[]
  /** Default chips (uncontrolled) */
  defaultValue?: string[]
  /** Chips change callback */
  onValueChange?: (tags: string[], eventDetails: ComboboxTagInputChangeEventDetails) => void
  /** Background: soft on white cards, white on the page background */
  surface?: InputSurface
  /** Input placeholder */
  placeholder?: string
  /** Separators that split input on paste or typing; defaults to comma, semicolon and newline */
  delimiters?: RegExp
  /** Custom validator; items returning false stay in the input, marked invalid */
  validate?: (tag: string) => boolean
  /** Called with the items that were not added, and why */
  onReject?: (rejections: TagRejection[]) => void
  /** Max number of chips */
  maxTags?: number
  /** Allows duplicate values */
  allowDuplicates?: boolean
  /** Identifies the field when a form is submitted; every chip is a value of its own */
  name?: string
  /** Blocks typing, adding and removing chips */
  disabled?: boolean
}

/** Free-form tag / email chip input with the ComboboxChips look; Enter creates a chip, pasted lists are split, Backspace twice removes one. Text that can't be added stays in the input. */
export function ComboboxTagInput({
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  surface = 'soft',
  placeholder = '输入后按回车添加…',
  'aria-label': ariaLabel = '标签',
  'aria-labelledby': labelledBy,
  delimiters = /[,，;\n]+/,
  validate,
  onReject,
  maxTags,
  allowDuplicates = false,
  name,
  disabled = false,
  className,
  ...props
}: ComboboxTagInputProps) {
  const [tags, setTags] = useControllableState(controlledValue, defaultValue, onValueChange)
  const [draft, setDraft] = React.useState('')
  const [invalid, setInvalid] = React.useState(false)
  const [pendingDelete, setPendingDelete] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const addRaw = React.useCallback(
    (raw: string, eventDetails: ComboboxTagInputChangeEventDetails) => {
      const parts = raw
        .split(delimiters)
        .map((s) => s.trim())
        .filter(Boolean)
      if (parts.length === 0) return

      const next = [...tags]
      const rejections: TagRejection[] = []
      for (const item of parts) {
        if (!allowDuplicates && next.includes(item)) {
          rejections.push({ value: item, reason: 'duplicate' })
        } else if (validate && !validate(item)) {
          rejections.push({ value: item, reason: 'invalid' })
        } else if (maxTags !== undefined && next.length >= maxTags) {
          rejections.push({ value: item, reason: 'max-tags' })
        } else {
          next.push(item)
        }
      }
      // Canceled: the text stays in the input
      if (next.length !== tags.length && !setTags(next, eventDetails)) return
      // Keep what failed validation so it can be corrected instead of retyped.
      const failed = rejections.filter((r) => r.reason === 'invalid').map((r) => r.value)
      const separator = [',', ';', ' '].find((s) => delimiters.test(s)) ?? ','
      setDraft(failed.join(separator === ' ' ? ' ' : `${separator} `))
      setInvalid(failed.length > 0)
      setPendingDelete(false)
      if (rejections.length > 0) onReject?.(rejections)
    },
    [delimiters, tags, maxTags, allowDuplicates, validate, onReject, setTags],
  )

  const removeAt = (index: number, eventDetails: ComboboxTagInputChangeEventDetails) => {
    if (disabled) return
    setTags(
      tags.filter((_, i) => i !== index),
      eventDetails,
    )
    setPendingDelete(false)
  }

  return (
    <div
      data-slot="combobox-tag-input"
      data-disabled={disabled ? '' : undefined}
      data-invalid={invalid ? '' : undefined}
      className={cn(
        'flex min-h-10 w-full cursor-text flex-wrap items-center gap-1.5 rounded-[20px] border-0 px-3 py-1.5 outline-none transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        invalid &&
          'ring-2 ring-glaze-coral-500 ring-inset focus-within:ring-glaze-coral-500',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      {...mergeProps<'div'>({ onClick: () => inputRef.current?.focus() }, props)}
    >
      {name &&
        tags.map((tag, index) => (
          <input key={`${tag}-${index}`} type="hidden" name={name} value={tag} disabled={disabled} />
        ))}
      {tags.map((tag, index) => {
        const isArmed = pendingDelete && index === tags.length - 1
        return (
          <span
            key={`${tag}-${index}`}
            data-slot="combobox-chip"
            data-armed={isArmed ? '' : undefined}
            className={cn(
              'inline-flex items-center gap-1 rounded-full py-1 pe-1.5 ps-2.5 text-xs font-medium transition-colors',
              isArmed
                ? 'bg-glaze-coral-100 text-glaze-coral-900'
                : 'bg-glaze-accent-100 text-glaze-accent-900',
            )}
          >
            <span>{tag}</span>
            <button
              type="button"
              aria-label={`移除 ${tag}`}
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation()
                removeAt(index, createChangeEventDetails('chip-remove-press', e))
              }}
              className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-n900/10"
            >
              <XIcon size={13} weight="bold" />
            </button>
          </span>
        )
      })}
      <input
        ref={inputRef}
        type="text"
        value={draft}
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
        aria-invalid={invalid || undefined}
        disabled={disabled || (maxTags !== undefined && tags.length >= maxTags)}
        placeholder={tags.length === 0 ? placeholder : undefined}
        onChange={(e) => {
          const val = e.target.value
          // Split only when a separator is typed: text kept after a failed paste may already contain some.
          const typed = (e.nativeEvent as InputEvent).data
          setPendingDelete(false)
          setInvalid(false)
          if (typed && delimiters.test(typed)) {
            addRaw(val, createChangeEventDetails('input-change', e))
          } else {
            setDraft(val)
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            if (draft.trim()) {
              e.preventDefault()
              addRaw(draft, createChangeEventDetails('keyboard', e))
            }
          } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
            e.preventDefault()
            if (pendingDelete) {
              removeAt(tags.length - 1, createChangeEventDetails('keyboard', e))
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
            const { selectionStart, selectionEnd } = e.currentTarget
            addRaw(
              draft.slice(0, selectionStart ?? draft.length) +
                pasted +
                draft.slice(selectionEnd ?? draft.length),
              createChangeEventDetails('input-paste', e),
            )
          }
        }}
        onBlur={(e) => {
          setPendingDelete(false)
          if (draft.trim()) addRaw(draft, createChangeEventDetails('input-blur', e))
        }}
        className="min-w-20 flex-1 bg-transparent px-1 text-sm text-glaze-n900 outline-none placeholder:text-glaze-n600"
      />
    </div>
  )
}

/** Ref for the multi-select chip shell; pass it to ComboboxChips and to ComboboxContent's anchor. */
export function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null)
}

# InlineEdit

> Click or press Enter to edit text in place without layout shift.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/inline-edit
```

- **Registry JSON**: `/r/inline-edit.json`
- **Import Path**: `@/components/ui/inline-edit`
- **Exports**: `InlineEdit`, `InlineEditPreview`, `InlineEditInput`, `InlineEditControls`, `InlineEditSubmit`, `InlineEditCancel`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Titles, labels, or notes that are primarily read and edited in place occasionally

| Alternative | When to Choose It Instead |
| --- | --- |
| [Input](/llms/components/input.md) | Always-editable form fields where an input box should stay visible |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter` | Start editing or commit changes |
| `Esc` | Discard changes and restore the previous value |

## API Reference

### InlineEdit

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Current text value (controlled) |
| `defaultValue?` | `string` | `''` | Initial text value (uncontrolled) |
| `onValueCommitted?` | `(value: string, eventDetails: InlineEditCommitEventDetails) => void` | — | Called with the new text when it is saved |
| `editing?` | `boolean` | — | Whether it is in edit mode (controlled) |
| `defaultEditing?` | `boolean` | `false` | Whether it starts in edit mode (uncontrolled) |
| `onEditingChange?` | `(editing: boolean, eventDetails: InlineEditEditingChangeEventDetails) => void` | — | Called when editing starts or ends |
| `placeholder?` | `string` | `'点击编辑…'` | Placeholder text when empty |
| `submitOnBlur?` | `boolean` | `true` | Saves on blur; otherwise reverts |
| `disabled?` | `boolean` | `false` | — |

### InlineEditPreview

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showIcon?` | `boolean` | `true` | Shows an edit icon on hover |

### InlineEditInput

Extends: `Omit<React.ComponentProps<'input'>, 'value' | 'onChange'>`

Inherits standard Base UI / HTML element props.

### InlineEditControls

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### InlineEditSubmit

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### InlineEditCancel

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `InlineEditContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `string` | Yes |
| `draft` | `string` | Yes |
| `setDraft` | `(next: string) => void` | Yes |
| `editing` | `boolean` | Yes |
| `disabled` | `boolean` | Yes |
| `placeholder` | `string` | Yes |
| `startEditing` | `(event: React.SyntheticEvent) => void` | Yes |
| `commit` | `(reason: CommitReason, event: React.SyntheticEvent) => void` | Yes |
| `cancel` | `(reason: 'escape-key' \| 'input-blur' \| 'close-press', event: React.SyntheticEvent) => void` | Yes |
| `submitOnBlur` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-editing` | Present while in edit mode |
| `data-disabled` | Present when disabled |

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { Check, PencilSimple, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  createChangeEventDetails,
  createCommitEventDetails,
  useControllableState,
  useMergedRefs,
  type ChangeEventDetails,
  type CommitEventDetails,
} from '@/lib/controllable'
import { PRESS_CLASS } from '@/lib/motion'

type CommitReason = 'keyboard' | 'input-blur' | 'trigger-press'
export type InlineEditCommitEventDetails = CommitEventDetails<CommitReason>
/** `trigger-press` from the preview and the save button, `close-press` from the cancel button */
export type InlineEditEditingChangeEventDetails = ChangeEventDetails<CommitReason | 'close-press' | 'escape-key'>

export interface InlineEditProps extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** Current text value (controlled) */
  value?: string
  /** Initial text value (uncontrolled) */
  defaultValue?: string
  /** Called with the new text when it is saved */
  onValueCommitted?: (value: string, eventDetails: InlineEditCommitEventDetails) => void
  /** Whether it is in edit mode (controlled) */
  editing?: boolean
  /** Whether it starts in edit mode (uncontrolled) */
  defaultEditing?: boolean
  /** Called when editing starts or ends */
  onEditingChange?: (editing: boolean, eventDetails: InlineEditEditingChangeEventDetails) => void
  /** Placeholder text when empty */
  placeholder?: string
  /** Saves on blur; otherwise reverts */
  submitOnBlur?: boolean
  disabled?: boolean
}

interface InlineEditContextValue {
  value: string
  draft: string
  setDraft: (next: string) => void
  editing: boolean
  disabled: boolean
  placeholder: string
  startEditing: (event: React.SyntheticEvent) => void
  commit: (reason: CommitReason, event: React.SyntheticEvent) => void
  cancel: (reason: 'escape-key' | 'input-blur' | 'close-press', event: React.SyntheticEvent) => void
  submitOnBlur: boolean
}

const InlineEditContext = React.createContext<InlineEditContextValue | null>(null)

function useInlineEditContext() {
  const ctx = React.useContext(InlineEditContext)
  if (!ctx) throw new Error('InlineEdit parts must be used inside <InlineEdit>.')
  return ctx
}

export function InlineEdit({
  value: controlledValue,
  defaultValue = '',
  onValueCommitted,
  editing: controlledEditing,
  defaultEditing = false,
  onEditingChange,
  placeholder = '点击编辑…',
  submitOnBlur = true,
  disabled = false,
  className,
  ...props
}: InlineEditProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const [editing, setEditing] = useControllableState(controlledEditing, defaultEditing, onEditingChange)
  const value = controlledValue !== undefined ? controlledValue : uncontrolledValue
  const [draft, setDraft] = React.useState(value)

  React.useEffect(() => {
    if (!editing) setDraft(value)
  }, [value, editing])

  const startEditing = React.useCallback<InlineEditContextValue['startEditing']>(
    (event) => {
      if (disabled) return
      setDraft(value)
      setEditing(true, createChangeEventDetails('trigger-press', event))
    },
    [disabled, value, setEditing],
  )

  const commit = React.useCallback<InlineEditContextValue['commit']>(
    (reason, event) => {
      const next = draft.trim() || value
      setUncontrolledValue(next)
      if (next !== value) onValueCommitted?.(next, createCommitEventDetails(reason, event))
      setEditing(false, createChangeEventDetails(reason, event))
    },
    [draft, value, onValueCommitted, setEditing],
  )

  const cancel = React.useCallback<InlineEditContextValue['cancel']>(
    (reason, event) => {
      if (setEditing(false, createChangeEventDetails(reason, event))) setDraft(value)
    },
    [value, setEditing],
  )

  const ctx = React.useMemo(
    () => ({
      value,
      draft,
      setDraft,
      editing,
      disabled,
      placeholder,
      startEditing,
      commit,
      cancel,
      submitOnBlur,
    }),
    [value, draft, editing, disabled, placeholder, startEditing, commit, cancel, submitOnBlur],
  )

  return (
    <InlineEditContext.Provider value={ctx}>
      <div
        data-slot="inline-edit"
        data-editing={editing ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        className={cn('inline-flex max-w-full items-center gap-1.5', className)}
        {...props}
      />
    </InlineEditContext.Provider>
  )
}

export interface InlineEditPreviewProps extends React.ComponentProps<'button'> {
  /** Shows an edit icon on hover */
  showIcon?: boolean
}

export function InlineEditPreview({
  showIcon = true,
  className,
  children,
  ...props
}: InlineEditPreviewProps) {
  const { value, editing, disabled, placeholder, startEditing } = useInlineEditContext()
  if (editing) return null

  return (
    <button
      type="button"
      data-slot="inline-edit-preview"
      disabled={disabled}
      className={cn(
        'group inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-item px-2 py-1 text-left transition-colors outline-none hover:bg-glaze-n50 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...mergeProps<'button'>({ onClick: startEditing }, props)}
    >
      <span className={cn('truncate', !value && 'text-glaze-n500')}>
        {children ?? (value || placeholder)}
      </span>
      {showIcon && (
        <PencilSimple
          size={14}
          weight="bold"
          className="shrink-0 text-glaze-n500 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}
    </button>
  )
}

export function InlineEditInput({
  className,
  ref,
  ...props
}: Omit<React.ComponentProps<'input'>, 'value' | 'onChange'>) {
  const { draft, setDraft, editing, placeholder, commit, cancel, submitOnBlur } =
    useInlineEditContext()
  const inputRef = React.useRef<HTMLInputElement>(null)
  const mergedRef = useMergedRefs(inputRef, ref)

  React.useEffect(() => {
    if (editing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  if (!editing) return null

  return (
    <input
      ref={mergedRef}
      type="text"
      data-slot="inline-edit-input"
      value={draft}
      placeholder={placeholder}
      onChange={(e) => setDraft(e.target.value)}
      className={cn(
        'min-w-28 rounded-item bg-glaze-n0 px-2 py-1 text-inherit font-inherit ring-2 ring-inset ring-glaze-accent-500 outline-none',
        className,
      )}
      {...mergeProps<'input'>(
        {
          onKeyDown(event) {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
              event.preventDefault()
              commit('keyboard', event)
            } else if (event.key === 'Escape') {
              event.preventDefault()
              cancel('escape-key', event)
            }
          },
          onBlur(event) {
            if (event.relatedTarget?.closest('[data-slot="inline-edit-controls"]')) return
            if (submitOnBlur) commit('input-blur', event)
            else cancel('input-blur', event)
          },
        },
        props,
      )}
    />
  )
}

/** Buttons shown while editing. Holds save and cancel when children is omitted. */
export function InlineEditControls({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { editing } = useInlineEditContext()
  if (!editing) return null

  return (
    <div
      data-slot="inline-edit-controls"
      className={cn('inline-flex shrink-0 items-center gap-1', className)}
      {...props}
    >
      {children ?? (
        <>
          <InlineEditSubmit />
          <InlineEditCancel />
        </>
      )}
    </div>
  )
}

const CONTROL_CLASS = cn(
  'glaze-hit-area [--glaze-hit-size:32px] inline-flex size-7 cursor-pointer items-center justify-center rounded-full glaze-focus',
  PRESS_CLASS,
)

/** Keeps focus in the input, so a press does not save on blur first. */
const keepFocus = (event: React.MouseEvent) => event.preventDefault()

/** Saves the text. */
export function InlineEditSubmit({ className, children, ...props }: React.ComponentProps<'button'>) {
  const { commit } = useInlineEditContext()
  return (
    <button
      type="button"
      data-slot="inline-edit-submit"
      aria-label="保存"
      className={cn(
        CONTROL_CLASS,
        'bg-glaze-inverse text-glaze-on-inverse hover:bg-glaze-inverse-hover',
        className,
      )}
      {...mergeProps<'button'>(
        { onMouseDown: keepFocus, onClick: (event) => commit('trigger-press', event) },
        props,
      )}
    >
      {children ?? <Check size={13} weight="bold" />}
    </button>
  )
}

/** Puts the old text back. */
export function InlineEditCancel({ className, children, ...props }: React.ComponentProps<'button'>) {
  const { cancel } = useInlineEditContext()
  return (
    <button
      type="button"
      data-slot="inline-edit-cancel"
      aria-label="取消"
      className={cn(CONTROL_CLASS, 'bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100', className)}
      {...mergeProps<'button'>(
        { onMouseDown: keepFocus, onClick: (event) => cancel('close-press', event) },
        props,
      )}
    >
      {children ?? <X size={13} weight="bold" />}
    </button>
  )
}
```

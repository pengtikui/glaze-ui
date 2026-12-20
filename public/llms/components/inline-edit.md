# InlineEdit (行内编辑)

> 点击或回车原地编辑文本，保存不引起布局跳动。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/inline-edit
```

- **Registry JSON**: `/r/inline-edit.json`
- **Import Path**: `@/components/ui/inline-edit`
- **Exports**: `InlineEdit`, `InlineEditPreview`, `InlineEditInput`, `InlineEditControls`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 标题、标签、备注等以阅读为主、偶尔就地修改的字段

| Alternative | When to Choose It Instead |
| --- | --- |
| [Input (输入框)](/llms/components/input.md) | 始终处于表单填写态，直接展示输入框 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter` | 进入编辑或提交当前修改 |
| `Esc` | 放弃修改并恢复原值 |

## API Reference

### InlineEdit

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | 当前文本值（受控） |
| `defaultValue?` | `string` | `''` | 初始文本值（非受控） |
| `onValueCommit?` | `(value: string) => void` | — | 确认保存后回调 |
| `editing?` | `boolean` | — | 是否处于编辑态（受控） |
| `onEditingChange?` | `(editing: boolean) => void` | — | — |
| `placeholder?` | `string` | `'点击编辑…'` | 文本为空时的占位文案 |
| `submitOnBlur?` | `boolean` | `true` | 失焦时自动保存，否则还原 |
| `disabled?` | `boolean` | `false` | — |

### InlineEditPreview

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showIcon?` | `boolean` | `true` | 悬停时显示编辑图标 |

### InlineEditInput

Extends: `Omit<React.ComponentProps<'input'>, 'value' | 'onChange'>`

Inherits standard Base UI / HTML element props.

### InlineEditControls

Extends: `React.ComponentProps<'div'>`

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
| `startEditing` | `() => void` | Yes |
| `commit` | `() => void` | Yes |
| `cancel` | `() => void` | Yes |
| `submitOnBlur` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-editing` | 处于编辑态 |
| `data-disabled` | 禁用状态 |

## Source Code

```tsx
import * as React from 'react'
import { Check, PencilSimple, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export interface InlineEditProps extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** 当前文本值（受控） */
  value?: string
  /** 初始文本值（非受控） */
  defaultValue?: string
  /** 确认保存后回调 */
  onValueCommit?: (value: string) => void
  /** 是否处于编辑态（受控） */
  editing?: boolean
  onEditingChange?: (editing: boolean) => void
  /** 文本为空时的占位文案 */
  placeholder?: string
  /** 失焦时自动保存，否则还原 */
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
  startEditing: () => void
  commit: () => void
  cancel: () => void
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
  onValueCommit,
  editing: controlledEditing,
  onEditingChange,
  placeholder = '点击编辑…',
  submitOnBlur = true,
  disabled = false,
  className,
  ...props
}: InlineEditProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const [uncontrolledEditing, setUncontrolledEditing] = React.useState(false)
  const value = controlledValue !== undefined ? controlledValue : uncontrolledValue
  const editing = controlledEditing !== undefined ? controlledEditing : uncontrolledEditing
  const [draft, setDraft] = React.useState(value)

  React.useEffect(() => {
    if (!editing) setDraft(value)
  }, [value, editing])

  const setEditing = React.useCallback(
    (next: boolean) => {
      if (controlledEditing === undefined) setUncontrolledEditing(next)
      onEditingChange?.(next)
    },
    [controlledEditing, onEditingChange],
  )

  const startEditing = React.useCallback(() => {
    if (disabled) return
    setDraft(value)
    setEditing(true)
  }, [disabled, value, setEditing])

  const commit = React.useCallback(() => {
    const trimmed = draft.trim()
    const next = trimmed || value
    if (controlledValue === undefined) setUncontrolledValue(next)
    if (next !== value) onValueCommit?.(next)
    setEditing(false)
  }, [draft, value, controlledValue, onValueCommit, setEditing])

  const cancel = React.useCallback(() => {
    setDraft(value)
    setEditing(false)
  }, [value, setEditing])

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
  /** 悬停时显示编辑图标 */
  showIcon?: boolean
}

export function InlineEditPreview({
  showIcon = true,
  className,
  children,
  onClick,
  ...props
}: InlineEditPreviewProps) {
  const { value, editing, disabled, placeholder, startEditing } = useInlineEditContext()
  if (editing) return null

  return (
    <button
      type="button"
      data-slot="inline-edit-preview"
      disabled={disabled}
      onClick={(e) => {
        startEditing()
        onClick?.(e)
      }}
      className={cn(
        'group inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-item px-2 py-1 text-left transition-colors outline-none hover:bg-glaze-n50 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...props}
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
  onKeyDown,
  onBlur,
  ...props
}: Omit<React.ComponentProps<'input'>, 'value' | 'onChange'>) {
  const { draft, setDraft, editing, placeholder, commit, cancel, submitOnBlur } =
    useInlineEditContext()
  const ref = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (editing) {
      ref.current?.focus()
      ref.current?.select()
    }
  }, [editing])

  if (!editing) return null

  return (
    <input
      ref={ref}
      type="text"
      data-slot="inline-edit-input"
      value={draft}
      placeholder={placeholder}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
          e.preventDefault()
          commit()
        } else if (e.key === 'Escape') {
          e.preventDefault()
          cancel()
        }
        onKeyDown?.(e)
      }}
      onBlur={(e) => {
        const next = e.relatedTarget as HTMLElement | null
        if (!next?.closest('[data-slot="inline-edit-controls"]')) {
          if (submitOnBlur) commit()
          else cancel()
        }
        onBlur?.(e)
      }}
      className={cn(
        'min-w-28 rounded-item bg-glaze-n0 px-2 py-1 text-inherit font-inherit ring-2 ring-inset ring-glaze-periwinkle-500 outline-none',
        className,
      )}
      {...props}
    />
  )
}

export function InlineEditControls({ className, ...props }: React.ComponentProps<'div'>) {
  const { editing, commit, cancel } = useInlineEditContext()
  if (!editing) return null

  return (
    <div
      data-slot="inline-edit-controls"
      className={cn('inline-flex shrink-0 items-center gap-1', className)}
      {...props}
    >
      <button
        type="button"
        aria-label="保存"
        onMouseDown={(e) => e.preventDefault()}
        onClick={commit}
        className={cn(
          'inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-glaze-inverse text-glaze-on-inverse outline-none hover:bg-glaze-inverse-hover',
          PRESS_CLASS,
        )}
      >
        <Check size={13} weight="bold" />
      </button>
      <button
        type="button"
        aria-label="取消"
        onMouseDown={(e) => e.preventDefault()}
        onClick={cancel}
        className={cn(
          'inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-glaze-n50 text-glaze-n700 outline-none hover:bg-glaze-n100',
          PRESS_CLASS,
        )}
      >
        <X size={13} weight="bold" />
      </button>
    </div>
  )
}
```

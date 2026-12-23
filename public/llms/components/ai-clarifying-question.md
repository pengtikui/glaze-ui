# AiClarifyingQuestion

> Follow-up prompt with quick options and custom input that collapses to a summary after answering.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-clarifying-question
```

- **Registry JSON**: `/r/ai-clarifying-question.json`
- **Import Path**: `@/components/ui/ai-clarifying-question`
- **Exports**: `AiClarifyingQuestion`, `AiClarifyingQuestionHeader`, `AiClarifyingQuestionOptions`, `AiClarifyingQuestionOption`, `AiClarifyingQuestionInput`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/input`, `@glaze/kbd`, `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Structured single-select, multi-select, or free-text follow-up card when the agent needs clarification before acting

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiConfirmation](/llms/components/ai-confirmation.md) | The action is already defined and only needs approve or reject |
| [AiSuggestions](/llms/components/ai-suggestions.md) | Non-blocking quick follow-up chips sent immediately on click |
| [Questionnaire](/llms/components/questionnaire.md) | Asking several questions in a row and submitting the answers together |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Choose the focused option |
| `1 / 2 / 3` | Press the key set by shortcut to choose an option. Focus must be inside the expanded question and outside text fields |
| `Enter` | Submit a nonempty answer from the text field |

## API Reference

### AiClarifyingQuestion

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Selected or typed answer (controlled) |
| `defaultValue?` | `string` | — | — |
| `onValueChange?` | `(answer: string) => void` | — | — |
| `collapsible?` | `boolean` | `true` | Collapses to a summary after the answer is submitted |

### AiClarifyingQuestionHeader

Extends: `Omit<React.ComponentProps<'div'>, 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | — |
| `description?` | `React.ReactNode` | — | — |

### AiClarifyingQuestionOptions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiClarifyingQuestionOption

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Option value (submitted as the answer) |
| `shortcut?` | `string` | — | Number key for this option, active when focus is inside the expanded question but outside text fields |
| `description?` | `React.ReactNode` | — | — |

### AiClarifyingQuestionInput

Extends: `Omit<React.ComponentProps<'form'>, 'onSubmit'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `string` | `'输入其他要求…'` | — |
| `submitLabel?` | `string` | `'确认'` | — |

### Supporting Types

#### `ClarifyingContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `string` | No |
| `answered` | `boolean` | Yes |
| `select` | `(answer: string) => void` | Yes |
| `reopen` | `() => void` | Yes |
| `registerShortcut` | `(key: string, fn: () => void) => () => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-answered` | Present when answered and collapsed |
| `data-selected` | Present on the selected option |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { CheckCircle, PencilSimple, Question } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import { PRESS_CLASS } from '@/lib/motion'

export interface AiClarifyingQuestionProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** Selected or typed answer (controlled) */
  value?: string
  defaultValue?: string
  onValueChange?: (answer: string) => void
  /** Collapses to a summary after the answer is submitted */
  collapsible?: boolean
}

interface ClarifyingContextValue {
  value?: string
  answered: boolean
  select: (answer: string) => void
  reopen: () => void
  registerShortcut: (key: string, fn: () => void) => () => void
}

const ClarifyingContext = React.createContext<ClarifyingContextValue>({
  answered: false,
  select: () => {},
  reopen: () => {},
  registerShortcut: () => () => {},
})

export function AiClarifyingQuestion({
  value: controlledValue,
  defaultValue,
  onValueChange,
  collapsible = true,
  className,
  ...props
}: AiClarifyingQuestionProps) {
  const [uncontrolled, setUncontrolled] = React.useState<string | undefined>(defaultValue)
  const [editing, setEditing] = React.useState(!defaultValue && !controlledValue)
  const shortcutsRef = React.useRef<Map<string, () => void>>(new Map())

  const value = controlledValue !== undefined ? controlledValue : uncontrolled
  const answered = Boolean(value) && collapsible && !editing

  const select = React.useCallback(
    (answer: string) => {
      if (controlledValue === undefined) setUncontrolled(answer)
      onValueChange?.(answer)
      setEditing(false)
    },
    [controlledValue, onValueChange],
  )

  const reopen = React.useCallback(() => setEditing(true), [])

  const registerShortcut = React.useCallback((key: string, fn: () => void) => {
    shortcutsRef.current.set(key, fn)
    return () => {
      shortcutsRef.current.delete(key)
    }
  }, [])

  const ctx = React.useMemo(
    () => ({ value, answered, select, reopen, registerShortcut }),
    [value, answered, select, reopen, registerShortcut],
  )

  return (
    <ClarifyingContext.Provider value={ctx}>
      <div
        data-slot="ai-clarifying-question"
        data-answered={answered ? '' : undefined}
        onKeyDown={(e) => {
          if (answered) return
          const target = e.target as HTMLElement
          if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return
          const handler = shortcutsRef.current.get(e.key)
          if (handler) {
            e.preventDefault()
            handler()
          }
        }}
        className={cn(
          'flex w-full flex-col gap-3 rounded-inner p-4 transition-colors',
          answered ? 'bg-glaze-mint-50 text-glaze-mint-900' : 'bg-glaze-accent-50 text-glaze-accent-900',
          className,
        )}
        {...props}
      />
    </ClarifyingContext.Provider>
  )
}

export interface AiClarifyingQuestionHeaderProps
  extends Omit<React.ComponentProps<'div'>, 'title'> {
  title: React.ReactNode
  description?: React.ReactNode
}

export function AiClarifyingQuestionHeader({
  title,
  description,
  className,
  ...props
}: AiClarifyingQuestionHeaderProps) {
  const { answered, value, reopen } = React.useContext(ClarifyingContext)

  return (
    <div
      data-slot="ai-clarifying-question-header"
      className={cn('flex items-start justify-between gap-3', className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span
          className={cn(
            'mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full',
            answered
              ? 'bg-glaze-mint-100 text-glaze-mint-700'
              : 'bg-glaze-accent-100 text-glaze-accent-700',
          )}
        >
          {answered ? <CheckCircle size={16} weight="fill" /> : <Question size={16} weight="duotone" />}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="font-glaze-display text-sm font-semibold">{title}</span>
          {answered ? (
            <span className="text-sm font-medium text-glaze-mint-700">{value}</span>
          ) : (
            description && (
              <span className="text-xs leading-relaxed text-glaze-accent-700">
                {description}
              </span>
            )
          )}
        </div>
      </div>

      {answered && (
        <button
          type="button"
          onClick={reopen}
          className={cn(
            'inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-glaze-mint-100 px-2.5 text-xs font-medium text-glaze-mint-900 outline-none hover:brightness-95',
            PRESS_CLASS,
          )}
        >
          <PencilSimple size={13} weight="bold" />
          <span>修改</span>
        </button>
      )}
    </div>
  )
}

export function AiClarifyingQuestionOptions({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const { answered } = React.useContext(ClarifyingContext)
  if (answered) return null

  return (
    <div
      data-slot="ai-clarifying-question-options"
      className={cn('flex flex-col gap-1.5', className)}
      {...props}
    />
  )
}

export interface AiClarifyingQuestionOptionProps
  extends Omit<React.ComponentProps<'button'>, 'value'> {
  /** Option value (submitted as the answer) */
  value: string
  /** Number key for this option, active when focus is inside the expanded question but outside text fields */
  shortcut?: string
  description?: React.ReactNode
}

export function AiClarifyingQuestionOption({
  value,
  shortcut,
  description,
  className,
  children,
  onClick,
  ...props
}: AiClarifyingQuestionOptionProps) {
  const { value: selectedValue, select, registerShortcut } = React.useContext(ClarifyingContext)
  const selected = selectedValue === value

  React.useEffect(() => {
    if (!shortcut) return
    return registerShortcut(shortcut, () => select(value))
  }, [shortcut, value, select, registerShortcut])

  return (
    <button
      type="button"
      data-slot="ai-clarifying-question-option"
      data-selected={selected ? '' : undefined}
      onClick={(e) => {
        select(value)
        onClick?.(e)
      }}
      className={cn(
        'flex w-full cursor-pointer items-center justify-between gap-3 rounded-control bg-glaze-n0 px-3.5 py-2.5 text-left text-sm transition-colors outline-none',
        PRESS_CLASS,
        'hover:bg-glaze-accent-100/70 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        selected && 'ring-2 ring-inset ring-glaze-accent-500',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="font-semibold text-glaze-n900">{children ?? value}</span>
        {description && <span className="text-xs text-glaze-n600">{description}</span>}
      </div>
      {shortcut && <Kbd>{shortcut}</Kbd>}
    </button>
  )
}

export interface AiClarifyingQuestionInputProps
  extends Omit<React.ComponentProps<'form'>, 'onSubmit'> {
  placeholder?: string
  submitLabel?: string
}

export function AiClarifyingQuestionInput({
  placeholder = '输入其他要求…',
  submitLabel = '确认',
  className,
  ...props
}: AiClarifyingQuestionInputProps) {
  const { answered, select } = React.useContext(ClarifyingContext)
  const [text, setText] = React.useState('')

  if (answered) return null

  return (
    <form
      data-slot="ai-clarifying-question-input"
      onSubmit={(e) => {
        e.preventDefault()
        const trimmed = text.trim()
        if (!trimmed) return
        select(trimmed)
        setText('')
      }}
      className={cn('flex items-center gap-2', className)}
      {...props}
    >
      <Input
        surface="white"
        size="sm"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
      />
      <Button type="submit" size="sm" disabled={!text.trim()}>
        {submitLabel}
      </Button>
    </form>
  )
}
```

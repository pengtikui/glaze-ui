# AiClarifyingQuestion (AI 澄清提问)

> AI 追问时提供快捷选项与自定义输入，答完折叠为摘要。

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

- Agent 执行前需求不明确时，在对话中给出结构化单选/多选/补充输入卡片让用户澄清

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiConfirmation (操作确认)](/llms/components/ai-confirmation.md) | 方案已确定，只需用户点击批准或拒绝 |
| [AiSuggestions (建议与任务队列)](/llms/components/ai-suggestions.md) | 非阻塞的快捷追问气泡，点一下直接发消息 |

## API Reference

### AiClarifyingQuestion

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | 已选或已输入的答案（受控） |
| `defaultValue?` | `string` | — | — |
| `onValueChange?` | `(answer: string) => void` | — | — |
| `collapsible?` | `boolean` | `true` | 提交回答后自动折叠为摘要 |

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
| `value` | `string` | — | 选项值（提交时作为回答） |
| `shortcut?` | `string` | — | 快捷数字键，如 `1`、`2`、`3`、`4` |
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
| `data-answered` | 已完成作答并折叠 |
| `data-selected` | 当前选中选项 |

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
  /** 已选或已输入的答案（受控） */
  value?: string
  defaultValue?: string
  onValueChange?: (answer: string) => void
  /** 提交回答后自动折叠为摘要 */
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
          answered ? 'bg-glaze-mint-50 text-glaze-mint-900' : 'bg-glaze-periwinkle-50 text-glaze-periwinkle-900',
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
              : 'bg-glaze-periwinkle-100 text-glaze-periwinkle-700',
          )}
        >
          {answered ? <CheckCircle size={16} weight="fill" /> : <Question size={16} weight="duotone" />}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="font-glaze-display text-[14px] font-semibold">{title}</span>
          {answered ? (
            <span className="text-[13px] font-medium text-glaze-mint-700">{value}</span>
          ) : (
            description && (
              <span className="text-[12px] leading-relaxed text-glaze-periwinkle-700">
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
            'inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-glaze-mint-100 px-2.5 text-[12px] font-semibold text-glaze-mint-900 outline-none hover:brightness-95',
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
  /** 选项值（提交时作为回答） */
  value: string
  /** 快捷数字键，如 `1`、`2`、`3`、`4` */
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
        'flex w-full cursor-pointer items-center justify-between gap-3 rounded-control bg-glaze-n0 px-3.5 py-2.5 text-left text-[13px] transition-colors outline-none',
        PRESS_CLASS,
        'hover:bg-glaze-periwinkle-100/70 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        selected && 'ring-2 ring-inset ring-glaze-periwinkle-500',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="font-semibold text-glaze-n900">{children ?? value}</span>
        {description && <span className="text-[12px] text-glaze-n600">{description}</span>}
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

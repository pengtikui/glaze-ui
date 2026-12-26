import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { CheckCircleIcon, PencilSimpleIcon, QuestionIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'
import { Input, type InputProps } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { PRESS_CLASS } from '@/lib/motion'

/** `keyboard` when an option was picked with its number key */
export type AiClarifyingQuestionChangeEventDetails = ChangeEventDetails<
  'item-press' | 'keyboard' | 'form-submit'
>

export interface AiClarifyingQuestionProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** Selected or typed answer (controlled) */
  value?: string
  /** Initial answer when uncontrolled; a collapsible question starts collapsed */
  defaultValue?: string
  /** Called with the answer; cancel it to keep asking */
  onValueChange?: (answer: string, eventDetails: AiClarifyingQuestionChangeEventDetails) => void
  /** Collapses to a summary after the answer is submitted */
  collapsible?: boolean
}

interface ClarifyingContextValue {
  value?: string
  answered: boolean
  /** Returns false when the answer was canceled */
  select: (answer: string, eventDetails: AiClarifyingQuestionChangeEventDetails) => boolean
  reopen: () => void
  registerShortcut: (key: string, fn: (event: React.KeyboardEvent) => void) => () => void
}

const ClarifyingContext = React.createContext<ClarifyingContextValue>({
  answered: false,
  select: () => false,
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
  const [value, setValue] = useControllableState(
    controlledValue,
    defaultValue,
    onValueChange as (
      answer: string | undefined,
      eventDetails: AiClarifyingQuestionChangeEventDetails,
    ) => void,
  )
  const [editing, setEditing] = React.useState(!defaultValue && !controlledValue)
  const shortcutsRef = React.useRef<Map<string, (event: React.KeyboardEvent) => void>>(new Map())

  const answered = Boolean(value) && collapsible && !editing

  const select = React.useCallback<ClarifyingContextValue['select']>(
    (answer, eventDetails) => {
      const accepted = setValue(answer, eventDetails)
      if (accepted) setEditing(false)
      return accepted
    },
    [setValue],
  )

  const reopen = React.useCallback(() => setEditing(true), [])

  const registerShortcut = React.useCallback<ClarifyingContextValue['registerShortcut']>((key, fn) => {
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
        className={cn(
          'flex w-full flex-col gap-3 rounded-inner p-4 transition-colors',
          answered ? 'bg-glaze-mint-50 text-glaze-mint-900' : 'bg-glaze-accent-50 text-glaze-accent-900',
          className,
        )}
        {...mergeProps<'div'>(
          {
            onKeyDown(event) {
              if (answered) return
              const target = event.target as HTMLElement
              if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return
              const handler = shortcutsRef.current.get(event.key)
              if (!handler) return
              event.preventDefault()
              handler(event)
            },
          },
          props,
        )}
      />
    </ClarifyingContext.Provider>
  )
}

/** Icon with the title, the description and, once answered, the answer beside it. */
export function AiClarifyingQuestionHeader({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { answered } = React.useContext(ClarifyingContext)

  return (
    <div
      data-slot="ai-clarifying-question-header"
      className={cn(
        'grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-2.5 gap-y-0.5 *:col-start-2',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'col-start-1! row-span-3 mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full',
          answered
            ? 'bg-glaze-mint-100 text-glaze-mint-700'
            : 'bg-glaze-accent-100 text-glaze-accent-700',
        )}
      >
        {answered ? <CheckCircleIcon size={16} weight="fill" /> : <QuestionIcon size={16} weight="duotone" />}
      </span>
      {children}
    </div>
  )
}

export function AiClarifyingQuestionTitle({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="ai-clarifying-question-title"
      className={cn('font-glaze-display text-sm font-semibold', className)}
      {...props}
    />
  )
}

/** Shown until the question is answered. */
export function AiClarifyingQuestionDescription({ className, ...props }: React.ComponentProps<'span'>) {
  const { answered } = React.useContext(ClarifyingContext)
  if (answered) return null
  return (
    <span
      data-slot="ai-clarifying-question-description"
      className={cn('text-xs leading-relaxed text-glaze-accent-700', className)}
      {...props}
    />
  )
}

/** The answer, shown once there is one; children replace its text. */
export function AiClarifyingQuestionAnswer({
  className,
  children,
  ...props
}: React.ComponentProps<'span'>) {
  const { answered, value } = React.useContext(ClarifyingContext)
  if (!answered) return null
  return (
    <span
      data-slot="ai-clarifying-question-answer"
      className={cn('text-sm font-medium text-glaze-mint-700', className)}
      {...props}
    >
      {children ?? value}
    </span>
  )
}

/** Opens the question again; shown once it is answered. */
export function AiClarifyingQuestionEdit({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { answered, reopen } = React.useContext(ClarifyingContext)
  if (!answered) return null
  return (
    <button
      type="button"
      data-slot="ai-clarifying-question-edit"
      className={cn(
        'glaze-focus glaze-hit-area col-start-3! row-span-2 row-start-1 inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-glaze-mint-100 px-2.5 text-xs font-medium text-glaze-mint-900 hover:brightness-95',
        PRESS_CLASS,
        className,
      )}
      {...mergeProps<'button'>({ onClick: reopen }, props)}
    >
      {children ?? (
        <>
          <PencilSimpleIcon size={13} weight="bold" />
          修改
        </>
      )}
    </button>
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
  /** Secondary text under the option */
  description?: React.ReactNode
}

export function AiClarifyingQuestionOption({
  value,
  shortcut,
  description,
  className,
  children,
  ...props
}: AiClarifyingQuestionOptionProps) {
  const { value: selectedValue, select, registerShortcut } = React.useContext(ClarifyingContext)
  const selected = selectedValue === value

  React.useEffect(() => {
    if (!shortcut) return
    return registerShortcut(shortcut, (event) =>
      select(value, createChangeEventDetails('keyboard', event)),
    )
  }, [shortcut, value, select, registerShortcut])

  return (
    <button
      type="button"
      data-slot="ai-clarifying-question-option"
      data-selected={selected ? '' : undefined}
      className={cn(
        'flex w-full cursor-pointer items-center justify-between gap-3 rounded-control bg-glaze-n0 px-3.5 py-2.5 text-start text-sm transition-colors outline-none',
        PRESS_CLASS,
        'hover:bg-glaze-accent-100/70 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        selected && 'ring-2 ring-inset ring-glaze-accent-500',
        className,
      )}
      {...mergeProps<'button'>(
        { onClick: (event) => select(value, createChangeEventDetails('item-press', event)) },
        props,
      )}
    >
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="font-semibold text-glaze-n900">{children ?? value}</span>
        {description && <span className="text-xs text-glaze-n600">{description}</span>}
      </div>
      {shortcut && <Kbd>{shortcut}</Kbd>}
    </button>
  )
}

const ClarifyingDraftContext = React.createContext<{ text: string; setText: (text: string) => void }>({
  text: '',
  setText: () => {},
})

/** Row for typing another answer. Shows the input and the submit button when children is omitted. */
export function AiClarifyingQuestionForm({
  className,
  children,
  ...props
}: React.ComponentProps<'form'>) {
  const { answered, select } = React.useContext(ClarifyingContext)
  const [text, setText] = React.useState('')
  const draft = React.useMemo(() => ({ text, setText }), [text])

  if (answered) return null

  return (
    <ClarifyingDraftContext.Provider value={draft}>
      <form
        data-slot="ai-clarifying-question-form"
        className={cn('flex items-center gap-2', className)}
        {...mergeProps<'form'>(
          {
            onSubmit(event) {
              event.preventDefault()
              const answer = text.trim()
              if (answer && select(answer, createChangeEventDetails('form-submit', event))) setText('')
            },
          },
          props,
        )}
      >
        {children ?? (
          <>
            <AiClarifyingQuestionInput />
            <AiClarifyingQuestionSubmit />
          </>
        )}
      </form>
    </ClarifyingDraftContext.Provider>
  )
}

/** Text field for another answer. */
export function AiClarifyingQuestionInput(props: Omit<InputProps, 'value' | 'defaultValue'>) {
  const { text, setText } = React.useContext(ClarifyingDraftContext)
  return (
    <Input
      data-slot="ai-clarifying-question-input"
      surface="white"
      size="sm"
      aria-label="其他要求"
      placeholder="输入其他要求…"
      {...mergeProps<typeof Input>({ onValueChange: setText }, props)}
      value={text}
    />
  )
}

/** Sends the typed answer; disabled while the field is empty. */
export function AiClarifyingQuestionSubmit({ children = '确认', disabled, ...props }: ButtonProps) {
  const { text } = React.useContext(ClarifyingDraftContext)
  return (
    <Button
      data-slot="ai-clarifying-question-submit"
      type="submit"
      size="sm"
      disabled={disabled || !text.trim()}
      {...props}
    >
      {children}
    </Button>
  )
}

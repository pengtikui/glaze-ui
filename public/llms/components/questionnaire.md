# Questionnaire

> Form that asks one question at a time, with single choice, multiple choice, and free text answers.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/questionnaire
```

- **Registry JSON**: `/r/questionnaire.json`
- **Import Path**: `@/components/ui/questionnaire`
- **Exports**: `Questionnaire`, `QuestionnaireProgress`, `QuestionnaireItem`, `QuestionnaireTitle`, `QuestionnaireDescription`, `QuestionnaireChoices`, `QuestionnaireChoice`, `QuestionnaireChoiceDescription`, `QuestionnaireInput`, `QuestionnaireError`, `QuestionnaireActions`, `QuestionnairePrevious`, `QuestionnaireSkip`, `QuestionnaireNext`, `QuestionnaireSubmit`
- **NPM Dependencies**: `@phosphor-icons/react`, `@shadcn/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/input`, `@glaze/kbd`, `@glaze/style`

## When to Use & Alternatives

- Onboarding, requirement gathering, and satisfaction surveys that ask one question at a time
- Mixes single choice, multiple choice, and free text; optional questions can be skipped, and all answers are submitted together

| Alternative | When to Choose It Instead |
| --- | --- |
| [Form](/llms/components/form.md) | All fields should be visible at once, or each field needs async validation |
| [RadioGroup](/llms/components/radio-group.md) | A single one-choice question |
| [Stepper](/llms/components/stepper.md) | Only showing which step a flow has reached, without collecting answers |
| [AiClarifyingQuestion](/llms/components/ai-clarifying-question.md) | One follow-up question in an AI chat that collapses to a line once answered |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move to the previous or next answer; single choice questions also select it |
| `Space` | Select a radio or toggle a checkbox |
| `Enter` | On a selected answer or a filled input, go to the next question, or submit on the last one |
| `⌘Enter / Ctrl+Enter` | Go to the next question from anywhere, or submit on the last one |
| `← / →` | Outside radios and text inputs, go back one question, or forward once it is answered |
| `A–Z / 1–9` | With shortcuts set, pick the matching answer; ignored while typing in an input |

- **Reduced Motion**: The progress bar jumps to its new width when reduced motion is on

## API Reference

### Questionnaire

Extends: `React.ComponentProps<typeof QuestionnairePrimitive.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `item?` | `string` | — | Name of the current question (controlled) |
| `defaultItem?` | `string` | — | Name of the first question to show (uncontrolled); the first enabled one when omitted |
| `onItemChange?` | `(item: string) => void` | — | Called with the question's name when the current question changes |
| `items?` | `readonly QuestionnaireItemDefinition[]` | — | Questions in order, matching the rendered ones; lets the server render progress, buttons and shortcut keys |
| `shortcuts?` | `QuestionnaireShortcutMode` | — | Letter or number keys that pick an answer; the key shows on each choice |
| `surface?` | `QuestionnaireSurface` | `'soft'` | Background of choices and inputs: soft on white cards, white on the page background |

### QuestionnaireProgress

Extends: `Omit<React.ComponentProps<typeof QuestionnairePrimitive.Progress>, 'children' | 'render'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode \| ((state: QuestionnaireProgressState) => React.ReactNode)` | — | Replaces the bar and the count; a function receives the current position |

### QuestionnaireItem

Extends: `React.ComponentProps<typeof QuestionnairePrimitive.Item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Unique name of the question; answers are submitted under it |
| `required?` | `boolean` | `false` | Must be answered; hides the Skip button |
| `multiple?` | `boolean` | — | Allows several choices, shown as checkboxes |
| `invalid?` | `boolean` | — | Shows the error and blocks moving on, for your own validation |
| `disabled?` | `boolean` | — | Leaves the question out of the order and the count, such as when an earlier answer rules it out |
| `onStatusChange?` | `(status: QuestionnaireItemStatus) => void` | — | Called when the question becomes answered, skipped or unanswered |

### QuestionnaireTitle

Extends: `React.ComponentProps<typeof QuestionnairePrimitive.Title>`

Inherits standard Base UI / HTML element props.

### QuestionnaireDescription

Extends: `React.ComponentProps<typeof QuestionnairePrimitive.Description>`

Inherits standard Base UI / HTML element props.

### QuestionnaireChoices

Extends: `React.ComponentProps<typeof QuestionnairePrimitive.Choices>`

Inherits standard Base UI / HTML element props.

### QuestionnaireChoice

Extends: `React.ComponentProps<typeof QuestionnairePrimitive.Choice>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Submitted when this choice is selected |
| `checked?` | `boolean` | — | Selected state (controlled) |
| `defaultChecked?` | `boolean` | — | Selected at first, and again after a form reset (uncontrolled) |
| `onChange?` | `React.ChangeEventHandler<HTMLInputElement>` | — | Called when this choice is selected or cleared |

### QuestionnaireChoiceDescription

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### QuestionnaireInput

Extends: `React.ComponentProps<typeof QuestionnairePrimitive.Input>`

Inherits standard Base UI / HTML element props.

### QuestionnaireError

Extends: `React.ComponentProps<typeof QuestionnairePrimitive.Error>`

Inherits standard Base UI / HTML element props.

### QuestionnaireActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### QuestionnairePrevious

Inherits standard Base UI / HTML element props.

### QuestionnaireSkip

Inherits standard Base UI / HTML element props.

### QuestionnaireNext

Inherits standard Base UI / HTML element props.

### QuestionnaireSubmit

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `QuestionnaireProgressState`

| Property | Type | Required |
| --- | --- | --- |
| `current` | `number` | Yes |
| `total` | `number` | Yes |
| `first` | `boolean` | Yes |
| `last` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-active` | Present on the current question |
| `data-status` | Question status (unanswered | answered | skipped) |
| `data-type` | Choice type (radio | checkbox) |
| `data-checked` | Present on selected choices |
| `data-shortcut` | Key assigned to a choice or button |
| `data-filled` | Present when the input has text |
| `data-invalid` | Present after moving on without an answer, or when validation fails |
| `data-disabled` | Present when disabled |

### CSS Variables

- `--tile-accent`
- `--tile-track`

## Source Code

```tsx
import * as React from 'react'
import {
  Questionnaire as QuestionnairePrimitive,
  type QuestionnaireItemDefinition,
  type QuestionnaireItemStatus,
  type QuestionnaireShortcutMode,
} from '@shadcn/react/questionnaire'
import { Check } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'

export type { QuestionnaireItemDefinition, QuestionnaireItemStatus, QuestionnaireShortcutMode }

export type QuestionnaireSurface = 'soft' | 'white'

export interface QuestionnaireProps
  extends React.ComponentProps<typeof QuestionnairePrimitive.Root> {
  /** Name of the current question (controlled) */
  item?: string
  /** Name of the first question to show (uncontrolled); the first enabled one when omitted */
  defaultItem?: string
  /** Called with the question's name when the current question changes */
  onItemChange?: (item: string) => void
  /** Questions in order, matching the rendered ones; lets the server render progress, buttons and shortcut keys */
  items?: readonly QuestionnaireItemDefinition[]
  /** Letter or number keys that pick an answer; the key shows on each choice */
  shortcuts?: QuestionnaireShortcutMode
  /** Background of choices and inputs: soft on white cards, white on the page background */
  surface?: QuestionnaireSurface
}

const QuestionnaireContext = React.createContext<QuestionnaireSurface>('soft')
const QuestionnaireItemContext = React.createContext({ required: false })

/**
 * A form that asks one question at a time. Answers are submitted under each question's `name`:
 * read them in `onSubmit` with `new FormData(event.currentTarget)`.
 */
export function Questionnaire({
  surface = 'soft',
  className,
  onSubmit,
  ...props
}: QuestionnaireProps) {
  return (
    <QuestionnaireContext.Provider value={surface}>
      <QuestionnairePrimitive.Root
        data-slot="questionnaire"
        className={cn('flex w-full min-w-0 flex-col gap-5', className)}
        onSubmit={(event) => {
          // Enter submits from the answers too, so a disabled or loading button has to block it here
          if (event.currentTarget.querySelector('[data-slot=questionnaire-submit][data-disabled]')) {
            event.preventDefault()
            return
          }
          onSubmit?.(event)
        }}
        {...props}
      />
    </QuestionnaireContext.Provider>
  )
}

export interface QuestionnaireProgressState {
  /** Position of the current question, starting at 1 */
  current: number
  /** Number of enabled questions */
  total: number
  first: boolean
  last: boolean
}

export interface QuestionnaireProgressProps
  extends Omit<React.ComponentProps<typeof QuestionnairePrimitive.Progress>, 'children' | 'render'> {
  /** Replaces the bar and the count; a function receives the current position */
  children?: React.ReactNode | ((state: QuestionnaireProgressState) => React.ReactNode)
}

export function QuestionnaireProgress({
  className,
  children,
  'aria-valuetext': valueText,
  ...props
}: QuestionnaireProgressProps) {
  return (
    <QuestionnairePrimitive.Progress
      data-slot="questionnaire-progress"
      aria-label="问卷进度"
      className={cn('flex min-h-4 w-full items-center gap-3', className)}
      {...props}
      render={(progressProps, state) => (
        <div
          {...progressProps}
          aria-valuetext={
            valueText ?? (state.total ? `第 ${state.current} 题，共 ${state.total} 题` : undefined)
          }
        >
          {typeof children === 'function'
            ? children(state)
            : (children ?? <QuestionnaireProgressBar {...state} />)}
        </div>
      )}
    />
  )
}

function QuestionnaireProgressBar({ current, total }: QuestionnaireProgressState) {
  return (
    <>
      <span
        data-slot="questionnaire-progress-track"
        className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[color:var(--tile-track,var(--glaze-track))]"
      >
        <span
          data-slot="questionnaire-progress-indicator"
          className="block h-full rounded-full bg-[color:var(--tile-accent,var(--glaze-accent-500))] transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ width: `${total ? (current / total) * 100 : 0}%` }}
        />
      </span>
      {total > 0 && (
        <span
          data-slot="questionnaire-progress-value"
          className="shrink-0 text-xs font-medium text-glaze-n600"
        >
          {current} / {total}
        </span>
      )}
    </>
  )
}

export interface QuestionnaireItemProps
  extends React.ComponentProps<typeof QuestionnairePrimitive.Item> {
  /** Unique name of the question; answers are submitted under it */
  name: string
  /** Must be answered; hides the Skip button */
  required?: boolean
  /** Allows several choices, shown as checkboxes */
  multiple?: boolean
  /** Shows the error and blocks moving on, for your own validation */
  invalid?: boolean
  /** Leaves the question out of the order and the count, such as when an earlier answer rules it out */
  disabled?: boolean
  /** Called when the question becomes answered, skipped or unanswered */
  onStatusChange?: (status: QuestionnaireItemStatus) => void
}

/** One question. Only the current one is visible; the others keep their answers. */
export function QuestionnaireItem({
  required = false,
  className,
  ...props
}: QuestionnaireItemProps) {
  const ctx = React.useMemo(() => ({ required }), [required])
  return (
    <QuestionnaireItemContext.Provider value={ctx}>
      <QuestionnairePrimitive.Item
        data-slot="questionnaire-item"
        required={required}
        className={cn('m-0 flex min-w-0 flex-col gap-4 border-0 p-0 outline-none', className)}
        {...props}
      />
    </QuestionnaireItemContext.Provider>
  )
}

/** The question, read out as the name of the group. */
export function QuestionnaireTitle({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Title>) {
  return (
    <QuestionnairePrimitive.Title
      data-slot="questionnaire-title"
      className={cn(
        // Browsers lay out a legend outside the fieldset's flex box, where `gap` has no effect, unless it floats
        'float-left w-full p-0 text-base font-semibold text-pretty text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

export function QuestionnaireDescription({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Description>) {
  return (
    <QuestionnairePrimitive.Description
      data-slot="questionnaire-description"
      className={cn('m-0 -mt-3 text-sm text-pretty text-glaze-n600', className)}
      {...props}
    />
  )
}

/** Stacks the choices; use `sm:grid-cols-2` in `className` to put short ones side by side. */
export function QuestionnaireChoices({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choices>) {
  return (
    <QuestionnairePrimitive.Choices
      data-slot="questionnaire-choices"
      className={cn('grid min-w-0 gap-2', className)}
      {...props}
    />
  )
}

export interface QuestionnaireChoiceProps
  extends React.ComponentProps<typeof QuestionnairePrimitive.Choice> {
  /** Submitted when this choice is selected */
  value: string
  /** Selected state (controlled) */
  checked?: boolean
  /** Selected at first, and again after a form reset (uncontrolled) */
  defaultChecked?: boolean
  /** Called when this choice is selected or cleared */
  onChange?: React.ChangeEventHandler<HTMLInputElement>
}

const CHOICE_SURFACE_CLASS: Record<QuestionnaireSurface, string> = {
  soft: 'bg-glaze-n25 hover:bg-glaze-n150',
  white: 'bg-glaze-n0 hover:bg-glaze-n25',
}

/** One answer: a radio, or a checkbox when the question is `multiple`. */
export function QuestionnaireChoice({ className, children, ...props }: QuestionnaireChoiceProps) {
  const surface = React.useContext(QuestionnaireContext)
  return (
    <QuestionnairePrimitive.Choice
      data-slot="questionnaire-choice"
      className={cn(
        'group/questionnaire-choice relative flex min-w-0 cursor-pointer items-start gap-2.5 rounded-inner px-4 py-3 text-sm text-glaze-n900 select-none',
        'transition-[background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        CHOICE_SURFACE_CLASS[surface],
        'data-checked:bg-glaze-accent-100',
        'has-[>input:focus-visible]:ring-2 has-[>input:focus-visible]:ring-glaze-accent-500 has-[>input:focus-visible]:ring-inset',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      {/* Invisible but full size, so screen readers and browser validation messages find the whole choice */}
      <QuestionnairePrimitive.ChoiceInput
        data-slot="questionnaire-choice-input"
        className="pointer-events-none absolute inset-0 m-0 size-full opacity-0"
      />
      <span
        data-slot="questionnaire-choice-indicator"
        aria-hidden="true"
        className={cn(
          'inline-flex size-5 shrink-0 items-center justify-center rounded-md border-[1.5px] border-glaze-n400 bg-glaze-n0 text-glaze-on-inverse',
          'transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
          'group-data-[type=radio]/questionnaire-choice:rounded-full',
          'group-data-invalid/questionnaire-choice:border-glaze-coral-500',
          'group-data-checked/questionnaire-choice:border-glaze-n900 group-data-checked/questionnaire-choice:bg-glaze-inverse',
        )}
      >
        <Check
          size={12}
          weight="bold"
          className="opacity-0 transition-opacity duration-150 group-data-checked/questionnaire-choice:opacity-100 group-data-[type=radio]/questionnaire-choice:hidden"
        />
        <span className="size-2 rounded-full bg-current opacity-0 transition-opacity duration-150 group-data-checked/questionnaire-choice:opacity-100 group-data-[type=checkbox]/questionnaire-choice:hidden" />
      </span>
      <QuestionnairePrimitive.ChoiceLabel
        data-slot="questionnaire-choice-label"
        className="flex min-w-0 flex-1 flex-col gap-0.5 font-medium"
      >
        {children}
      </QuestionnairePrimitive.ChoiceLabel>
      <QuestionnairePrimitive.ChoiceShortcut
        data-slot="questionnaire-choice-shortcut"
        render={<Kbd variant={surface === 'white' ? 'soft' : 'raised'} />}
      />
    </QuestionnairePrimitive.Choice>
  )
}

/** Second line inside a QuestionnaireChoice. */
export function QuestionnaireChoiceDescription({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn('text-sm font-normal text-glaze-n600', className)}
      {...props}
    />
  )
}

/**
 * Free text answer, alone or below the choices; name it with `aria-label` or a label.
 * Renders an Input; pass `render={<Textarea />}` for longer answers, where Enter starts a new line.
 */
export function QuestionnaireInput({
  render,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Input>) {
  const surface = React.useContext(QuestionnaireContext)
  return (
    <QuestionnairePrimitive.Input
      data-slot="questionnaire-input"
      render={render ?? <Input surface={surface} />}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        // Plain Enter goes to the next question; in a textarea it should only break the line
        const multiline = (event.target as HTMLElement).tagName === 'TEXTAREA'
        if (multiline && event.key === 'Enter' && !event.metaKey && !event.ctrlKey) {
          event.stopPropagation()
        }
      }}
      {...props}
    />
  )
}

/** Shown when moving on without an answer, or while the question is `invalid`. */
export function QuestionnaireError({
  className,
  children,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Error>) {
  const { required } = React.useContext(QuestionnaireItemContext)
  return (
    <QuestionnairePrimitive.Error
      data-slot="questionnaire-error"
      className={cn('m-0 text-xs font-medium text-glaze-coral-700', className)}
      {...props}
    >
      {children ?? (required ? '请先回答这一题' : '请先回答，或跳过这一题')}
    </QuestionnairePrimitive.Error>
  )
}

/** Button row: Previous on one side, the rest on the other. */
export function QuestionnaireActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn('flex min-h-10 flex-wrap items-center justify-end gap-2', className)}
      {...props}
    />
  )
}

/** Goes back one question; hidden on the first. */
export function QuestionnairePrevious({
  variant = 'secondary',
  disabled,
  className,
  children = '上一题',
  ...props
}: ButtonProps) {
  return (
    <QuestionnairePrimitive.Previous
      data-slot="questionnaire-previous"
      disabled={disabled}
      render={<Button variant={variant} className={cn('me-auto', className)} {...props} />}
    >
      {children}
    </QuestionnairePrimitive.Previous>
  )
}

/** Clears the answer and moves on; hidden when the question is `required`. On the last question it submits. */
export function QuestionnaireSkip({
  variant = 'ghost',
  disabled,
  children = '跳过',
  ...props
}: ButtonProps) {
  return (
    <QuestionnairePrimitive.Skip
      data-slot="questionnaire-skip"
      disabled={disabled}
      render={<Button variant={variant} {...props} />}
    >
      {children}
    </QuestionnairePrimitive.Skip>
  )
}

/** Goes to the next question once this one is answered; hidden on the last. */
export function QuestionnaireNext({ disabled, children = '下一题', ...props }: ButtonProps) {
  return (
    <QuestionnairePrimitive.Next
      data-slot="questionnaire-next"
      disabled={disabled}
      render={<Button {...props} />}
    >
      {children}
    </QuestionnairePrimitive.Next>
  )
}

/** Submits all answers; shown only on the last question. */
export function QuestionnaireSubmit({ disabled, children = '提交', ...props }: ButtonProps) {
  return (
    <QuestionnairePrimitive.Submit
      data-slot="questionnaire-submit"
      disabled={disabled}
      render={<Button {...props} />}
    >
      {children}
    </QuestionnairePrimitive.Submit>
  )
}
```

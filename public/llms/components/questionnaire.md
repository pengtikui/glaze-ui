# Questionnaire

> Form that asks one question at a time, with single choice, multiple choice, and free text answers.

- Install: `npx shadcn@latest add @glaze/questionnaire`
- Import from: `@/components/ui/questionnaire`
- Exports: `Questionnaire`, `QuestionnaireProgress`, `QuestionnaireItem`, `QuestionnaireTitle`, `QuestionnaireDescription`, `QuestionnaireChoices`, `QuestionnaireChoice`, `QuestionnaireChoiceDescription`, `QuestionnaireInput`, `QuestionnaireError`, `QuestionnaireActions`, `QuestionnairePrevious`, `QuestionnaireSkip`, `QuestionnaireNext`, `QuestionnaireSubmit`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `@shadcn/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/input`, `@glaze/kbd`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/questionnaire.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/questionnaire-demo.json

## Usage

```tsx
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const questions = [
  {
    name: 'role',
    title: 'What kind of work do you do?',
    required: true,
    choices: [
      { value: 'product', label: 'Product and design' },
      { value: 'engineering', label: 'Engineering and QA' },
      { value: 'marketing', label: 'Marketing and operations' },
    ],
  },
  {
    name: 'goals',
    title: 'What would you like to start with?',
    description: 'Pick as many as you like',
    multiple: true,
    choices: [
      { value: 'planning', label: 'Planning and progress' },
      { value: 'review', label: 'Requirement reviews' },
      { value: 'bugs', label: 'Bug tracking' },
    ],
  },
]

export function Example() {
  return (
    <Questionnaire
      items={questions}
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        console.log(data.get('role'), data.getAll('goals'))
      }}
    >
      <QuestionnaireProgress />
      {questions.map((question) => (
        <QuestionnaireItem
          key={question.name}
          name={question.name}
          required={question.required}
          multiple={question.multiple}
        >
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          {question.description && (
            <QuestionnaireDescription>{question.description}</QuestionnaireDescription>
          )}
          <QuestionnaireChoices>
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {choice.label}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

## Examples

### Shortcut keys

Set shortcuts to letters or numbers; the keys work while focus is inside the questionnaire.

```tsx
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const items = [
  { name: 'environment', required: true, choices: [{ value: 'preview' }, { value: 'production' }] },
  { name: 'strategy', required: true, choices: [{ value: 'canary' }, { value: 'full' }] },
]

export function Example() {
  return (
    <Questionnaire items={items} shortcuts="letters">
      <QuestionnaireItem name="environment" required>
        <QuestionnaireTitle>Where should this release go?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="preview">
            Preview
            <QuestionnaireChoiceDescription>Only your team can open it</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="production">
            Production
            <QuestionnaireChoiceDescription>Everyone will see it</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="strategy" required>
        <QuestionnaireTitle>How should it roll out?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="canary">Start with 5% and watch for 30 minutes</QuestionnaireChoice>
          <QuestionnaireChoice value="full">Update everything at once</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Release</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

### Free text

For longer answers pass render={<Textarea />}: Enter breaks the line, ⌘Enter or Ctrl+Enter continues.

```tsx
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'
import { Textarea } from '@/components/ui/textarea'

const items = [
  { name: 'source', required: true, choices: [{ value: 'friend' }, { value: 'search' }] },
  { name: 'suggestion' },
]

export function Example() {
  return (
    <Questionnaire items={items}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="source" required>
        <QuestionnaireTitle>How did you hear about us?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="friend">A friend or colleague</QuestionnaireChoice>
          <QuestionnaireChoice value="search">Search engine</QuestionnaireChoice>
          <QuestionnaireInput aria-label="Somewhere else" placeholder="Somewhere else" />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="suggestion">
        <QuestionnaireTitle>Anything else you’d like to tell us?</QuestionnaireTitle>
        <QuestionnaireInput
          aria-label="Suggestions"
          placeholder="Feature ideas, problems you ran into"
          render={<Textarea />}
        />
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

### Questions that depend on answers

Disabled questions don’t appear and aren’t counted.

```tsx
import * as React from 'react'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

export function Example() {
  const [invoice, setInvoice] = React.useState('')
  const needsInvoice = invoice === 'company'

  return (
    <Questionnaire
      items={[
        { name: 'invoice', required: true, choices: [{ value: 'none' }, { value: 'company' }] },
        { name: 'company', required: true, disabled: !needsInvoice },
        { name: 'delivery', required: true, choices: [{ value: 'door' }, { value: 'locker' }] },
      ]}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="invoice" required>
        <QuestionnaireTitle>Do you need an invoice?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="none" onChange={() => setInvoice('none')}>
            No
          </QuestionnaireChoice>
          <QuestionnaireChoice value="company" onChange={() => setInvoice('company')}>
            Yes, for a company
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="company" required disabled={!needsInvoice}>
        <QuestionnaireTitle>Who should the invoice be made out to?</QuestionnaireTitle>
        <QuestionnaireInput aria-label="Company name" placeholder="Full company name" />
        <QuestionnaireError>Enter the full company name</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="delivery" required>
        <QuestionnaireTitle>How would you like to receive it?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="door">Deliver to my door</QuestionnaireChoice>
          <QuestionnaireChoice value="locker">Leave it in a parcel locker</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

### Custom validation

On submit, item jumps back to the question at fault and invalid shows its error.

```tsx
import * as React from 'react'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const items = [
  { name: 'email', required: true },
  { name: 'time', required: true, choices: [{ value: 'morning' }, { value: 'afternoon' }] },
]

export function Example() {
  const [item, setItem] = React.useState('email')
  const [emailError, setEmailError] = React.useState('')

  return (
    <Questionnaire
      items={items}
      item={item}
      onItemChange={setItem}
      onSubmit={(event) => {
        event.preventDefault()
        const email = String(new FormData(event.currentTarget).get('email'))
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          setEmailError('That email doesn’t look right. Try name@company.com')
          setItem('email')
        }
      }}
    >
      <QuestionnaireItem name="email" required invalid={emailError !== ''}>
        <QuestionnaireTitle>Where should we send the demo details?</QuestionnaireTitle>
        <QuestionnaireInput
          type="email"
          aria-label="Email"
          placeholder="name@company.com"
          onChange={() => setEmailError('')}
        />
        <QuestionnaireError>{emailError || 'Enter your email'}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="time" required>
        <QuestionnaireTitle>When would you like the demo?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="morning">Morning, 10:00–12:00</QuestionnaireChoice>
          <QuestionnaireChoice value="afternoon">Afternoon, 14:00–17:00</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Book</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

### Resuming, and submitting

defaultItem and defaultChecked restore the position and answers; pressing Enter while loading doesn’t submit twice.

```tsx
import * as React from 'react'
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const items = [
  { name: 'rating', required: true, choices: [{ value: 'good' }, { value: 'poor' }] },
  { name: 'topics', choices: [{ value: 'speed' }, { value: 'attitude' }] },
]

export function Example() {
  const [saving, setSaving] = React.useState(false)

  return (
    <Questionnaire
      items={items}
      defaultItem="topics"
      onSubmit={async (event) => {
        event.preventDefault()
        const body = new FormData(event.currentTarget)
        setSaving(true)
        await fetch('/api/reviews', { method: 'POST', body })
        setSaving(false)
      }}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="rating" required>
        <QuestionnaireTitle>How was our support?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="good" defaultChecked>
            Good
          </QuestionnaireChoice>
          <QuestionnaireChoice value="poor">Poor</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="topics" multiple>
        <QuestionnaireTitle>What went well?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="speed" defaultChecked>
            Fast replies
          </QuestionnaireChoice>
          <QuestionnaireChoice value="attitude">Friendly</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit loading={saving} />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

### On the page background, with custom progress

Use surface="white" directly on the page background; QuestionnaireProgress accepts a function as children.

```tsx
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from '@/components/ui/questionnaire'

const questions = [
  {
    name: 'season',
    title: 'When would you like to go?',
    choices: [
      { value: 'spring', label: 'Spring' },
      { value: 'summer', label: 'Summer' },
      { value: 'autumn', label: 'Autumn' },
      { value: 'winter', label: 'Winter' },
    ],
  },
  {
    name: 'with',
    title: 'Who’s coming along?',
    choices: [
      { value: 'alone', label: 'Just me' },
      { value: 'family', label: 'My family' },
    ],
  },
]

export function Example() {
  return (
    <Questionnaire items={questions} surface="white" shortcuts="numbers">
      <QuestionnaireProgress>
        {({ current, total }) => (
          <span className="flex gap-1.5">
            {Array.from({ length: total }, (_, index) => (
              <span
                key={index}
                className={
                  index + 1 === current
                    ? 'h-2 w-6 rounded-full bg-glaze-accent-500'
                    : 'h-2 w-2 rounded-full bg-glaze-n300'
                }
              />
            ))}
          </span>
        )}
      </QuestionnaireProgress>
      {questions.map((question) => (
        <QuestionnaireItem key={question.name} name={question.name}>
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          <QuestionnaireChoices className="sm:grid-cols-2">
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {choice.label}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious variant="ghost" />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Plan my trip</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

## When to Use & Alternatives

- Onboarding, requirement gathering, and satisfaction surveys that ask one question at a time
- Mixes single choice, multiple choice, and free text; optional questions can be skipped, and all answers are submitted together

| Alternative | When to Choose It Instead |
| --- | --- |
| [Form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md) | All fields should be visible at once, or each field needs async validation |
| [RadioGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md) | A single one-choice question |
| [Stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md) | Only showing which step a flow has reached, without collecting answers |
| [AiClarifyingQuestion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-clarifying-question.md) | One follow-up question in an AI chat that collapses to a line once answered |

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

Also takes the props of [shadcn primitives Questionnaire.Root](https://ui.shadcn.com/docs).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `item?` | `string` | — | Name of the current question (controlled) |
| `defaultItem?` | `string` | — | Name of the first question to show (uncontrolled); the first enabled one when omitted |
| `onItemChange?` | `(item: string) => void` | — | Called with the question's name when the current question changes |
| `items?` | `readonly QuestionnaireItemDefinition[]` | — | Questions in order, matching the rendered ones; lets the server render progress, buttons and shortcut keys |
| `shortcuts?` | `QuestionnaireShortcutMode` | — | Letter or number keys that pick an answer; the key shows on each choice |
| `surface?` | `QuestionnaireSurface` | `'soft'` | Background of choices and inputs: soft on white cards, white on the page background |

### QuestionnaireProgress

Also takes the props of [shadcn primitives Questionnaire.Progress](https://ui.shadcn.com/docs). Narrowed as `Omit<React.ComponentProps<typeof QuestionnairePrimitive.Progress>, 'children' \| 'render'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode \| ((state: QuestionnaireProgressState) => React.ReactNode)` | — | Replaces the bar and the count; a function receives the current position |

### QuestionnaireItem

Also takes the props of [shadcn primitives Questionnaire.Item](https://ui.shadcn.com/docs).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Unique name of the question; answers are submitted under it |
| `required?` | `boolean` | `false` | Must be answered; hides the Skip button |
| `multiple?` | `boolean` | — | Allows several choices, shown as checkboxes |
| `invalid?` | `boolean` | — | Shows the error and blocks moving on, for your own validation |
| `disabled?` | `boolean` | — | Leaves the question out of the order and the count, such as when an earlier answer rules it out |
| `onStatusChange?` | `(status: QuestionnaireItemStatus) => void` | — | Called when the question becomes answered, skipped or unanswered |

### QuestionnaireTitle

Also takes the props of [shadcn primitives Questionnaire.Title](https://ui.shadcn.com/docs).

### QuestionnaireDescription

Also takes the props of [shadcn primitives Questionnaire.Description](https://ui.shadcn.com/docs).

### QuestionnaireChoices

Also takes the props of [shadcn primitives Questionnaire.Choices](https://ui.shadcn.com/docs).

### QuestionnaireChoice

Also takes the props of [shadcn primitives Questionnaire.Choice](https://ui.shadcn.com/docs).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Submitted when this choice is selected |
| `checked?` | `boolean` | — | Selected state (controlled) |
| `defaultChecked?` | `boolean` | — | Selected at first, and again after a form reset (uncontrolled) |
| `onChange?` | `React.ChangeEventHandler<HTMLInputElement>` | — | Called when this choice is selected or cleared |

### QuestionnaireChoiceDescription

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### QuestionnaireInput

Also takes the props of [shadcn primitives Questionnaire.Input](https://ui.shadcn.com/docs).

### QuestionnaireError

Also takes the props of [shadcn primitives Questionnaire.Error](https://ui.shadcn.com/docs).

### QuestionnaireActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### QuestionnairePrevious

No props.

### QuestionnaireSkip

No props.

### QuestionnaireNext

No props.

### QuestionnaireSubmit

No props.

### Types

**`QuestionnaireProgressState`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `current` | `number` | Yes | Position of the current question, starting at 1 |
| `total` | `number` | Yes | Number of enabled questions |
| `first` | `boolean` | Yes | — |
| `last` | `boolean` | Yes | — |

- `QuestionnaireSurface` = `'soft' \| 'white'`

### Data Attributes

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

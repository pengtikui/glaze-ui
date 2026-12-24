# AiClarifyingQuestion

> Follow-up prompt with quick options and custom input that collapses to a summary after answering.

- Install: `npx shadcn@latest add @glaze/ai-clarifying-question`
- Import from: `@/components/ui/ai-clarifying-question`
- Exports: `AiClarifyingQuestion`, `AiClarifyingQuestionHeader`, `AiClarifyingQuestionTitle`, `AiClarifyingQuestionDescription`, `AiClarifyingQuestionAnswer`, `AiClarifyingQuestionEdit`, `AiClarifyingQuestionOptions`, `AiClarifyingQuestionOption`, `AiClarifyingQuestionForm`, `AiClarifyingQuestionInput`, `AiClarifyingQuestionSubmit`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/controllable`, `@glaze/input`, `@glaze/kbd`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-clarifying-question.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-clarifying-question-demo.json

## Usage

```tsx
import {
  AiClarifyingQuestion,
  AiClarifyingQuestionAnswer,
  AiClarifyingQuestionEdit,
  AiClarifyingQuestionForm,
  AiClarifyingQuestionHeader,
  AiClarifyingQuestionOption,
  AiClarifyingQuestionOptions,
  AiClarifyingQuestionTitle,
} from '@/components/ui/ai-clarifying-question'

export function Example() {
  return (
    <AiClarifyingQuestion>
      <AiClarifyingQuestionHeader>
        <AiClarifyingQuestionTitle>When should the index migration run?</AiClarifyingQuestionTitle>
        <AiClarifyingQuestionAnswer />
        <AiClarifyingQuestionEdit />
      </AiClarifyingQuestionHeader>
      <AiClarifyingQuestionOptions>
        <AiClarifyingQuestionOption value="Create online now" shortcut="1" />
        <AiClarifyingQuestionOption value="Run tonight at 02:00" shortcut="2" />
      </AiClarifyingQuestionOptions>
      <AiClarifyingQuestionForm />
    </AiClarifyingQuestion>
  )
}
```

## Examples

### Preset answers and always-expanded mode

defaultValue shows an answered summary at first; collapsible={false} keeps the options open after a choice; AiClarifyingQuestionForm holds the input and the submit button.

```tsx
import * as React from 'react'
import {
  AiClarifyingQuestion,
  AiClarifyingQuestionAnswer,
  AiClarifyingQuestionEdit,
  AiClarifyingQuestionForm,
  AiClarifyingQuestionHeader,
  AiClarifyingQuestionInput,
  AiClarifyingQuestionOption,
  AiClarifyingQuestionOptions,
  AiClarifyingQuestionSubmit,
  AiClarifyingQuestionTitle,
} from '@/components/ui/ai-clarifying-question'

export function Example() {
  const [answer, setAnswer] = React.useState<string | undefined>()
  return (
    <div className="flex flex-col gap-4">
      <AiClarifyingQuestion defaultValue="Tonight at 02:00 (off-peak)">
        <AiClarifyingQuestionHeader>
          <AiClarifyingQuestionTitle>Collapses once answered</AiClarifyingQuestionTitle>
          <AiClarifyingQuestionAnswer />
          <AiClarifyingQuestionEdit />
        </AiClarifyingQuestionHeader>
        <AiClarifyingQuestionOptions>
          <AiClarifyingQuestionOption value="Create online now" shortcut="1" />
          <AiClarifyingQuestionOption value="Tonight at 02:00 (off-peak)" shortcut="2" />
        </AiClarifyingQuestionOptions>
      </AiClarifyingQuestion>

      <AiClarifyingQuestion value={answer} onValueChange={setAnswer} collapsible={false}>
        <AiClarifyingQuestionHeader>
          <AiClarifyingQuestionTitle>Choose a canary rollout</AiClarifyingQuestionTitle>
          <AiClarifyingQuestionAnswer />
          <AiClarifyingQuestionEdit />
        </AiClarifyingQuestionHeader>
        <AiClarifyingQuestionOptions>
          <AiClarifyingQuestionOption value="canary-5" shortcut="1" description="Route 5% internal traffic first">
            5% internal canary
          </AiClarifyingQuestionOption>
          <AiClarifyingQuestionOption value="canary-20" shortcut="2" description="Roll out to 20% of us-east traffic">
            20% regional canary
          </AiClarifyingQuestionOption>
        </AiClarifyingQuestionOptions>
        <AiClarifyingQuestionForm>
          <AiClarifyingQuestionInput placeholder="Enter a custom percentage…" />
          <AiClarifyingQuestionSubmit>Apply</AiClarifyingQuestionSubmit>
        </AiClarifyingQuestionForm>
      </AiClarifyingQuestion>
    </div>
  )
}
```

## When to Use & Alternatives

- Structured single-select, multi-select, or free-text follow-up card when the agent needs clarification before acting

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiConfirmation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-confirmation.md) | The action is already defined and only needs approve or reject |
| [AiSuggestions](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-suggestions.md) | Non-blocking quick follow-up chips sent immediately on click |
| [Questionnaire](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/questionnaire.md) | Asking several questions in a row and submitting the answers together |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Choose the focused option |
| `1 / 2 / 3` | Press the key set by shortcut to choose an option. Focus must be inside the expanded question and outside text fields |
| `Enter` | Submit a nonempty answer from the text field |

## API Reference

### AiClarifyingQuestion

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Selected or typed answer (controlled) |
| `defaultValue?` | `string` | — | Initial answer when uncontrolled; a collapsible question starts collapsed |
| `onValueChange?` | `(answer: string, eventDetails: AiClarifyingQuestionChangeEventDetails) => void` | — | Called with the answer; cancel it to keep asking |
| `collapsible?` | `boolean` | `true` | Collapses to a summary after the answer is submitted |

### AiClarifyingQuestionHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiClarifyingQuestionTitle

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiClarifyingQuestionDescription

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiClarifyingQuestionAnswer

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiClarifyingQuestionEdit

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### AiClarifyingQuestionOptions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiClarifyingQuestionOption

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Option value (submitted as the answer) |
| `shortcut?` | `string` | — | Number key for this option, active when focus is inside the expanded question but outside text fields |
| `description?` | `React.ReactNode` | — | Secondary text under the option |

### AiClarifyingQuestionForm

Also takes the props of [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form).

### AiClarifyingQuestionInput

Also takes the props of [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md). Narrowed as `Omit<InputProps, 'value' \| 'defaultValue'>`.

### AiClarifyingQuestionSubmit

No props.

### Types

**`ClarifyingContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | No | — |
| `answered` | `boolean` | Yes | — |
| `select` | `(answer: string, eventDetails: AiClarifyingQuestionChangeEventDetails) => boolean` | Yes | Returns false when the answer was canceled |
| `reopen` | `() => void` | Yes | — |
| `registerShortcut` | `(key: string, fn: (event: React.KeyboardEvent) => void) => () => void` | Yes | — |

- `AiClarifyingQuestionChangeEventDetails` = `ChangeEventDetails< 'item-press' \| 'keyboard' \| 'form-submit' >` — `keyboard` when an option was picked with its number key

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-answered` | Present when answered and collapsed |
| `data-selected` | Present on the selected option |

### CSS Variables

- `--radius-inner`

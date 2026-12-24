# AiGuardrail

> Policy block alert, prompt injection warning, and monospace PII redaction.

- Install: `npx shadcn@latest add @glaze/ai-guardrail`
- Import from: `@/components/ui/ai-guardrail`
- Exports: `AiGuardrail`, `AiGuardrailHeader`, `AiGuardrailTitle`, `AiGuardrailDescription`, `AiGuardrailExcerpt`, `AiGuardrailActions`, `AiRedactedText`
- npm dependencies: `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-guardrail.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-guardrail-demo.json

## Usage

```tsx
import {
  AiGuardrail,
  AiGuardrailDescription,
  AiGuardrailExcerpt,
  AiGuardrailHeader,
  AiGuardrailTitle,
  AiRedactedText,
} from '@/components/ui/ai-guardrail'

export function Example() {
  return (
    <>
      <AiGuardrail kind="injection">
        <AiGuardrailHeader>
          <AiGuardrailTitle>Prompt injection detected</AiGuardrailTitle>
          <AiGuardrailDescription>Sensitive commands blocked</AiGuardrailDescription>
        </AiGuardrailHeader>
        <AiGuardrailExcerpt>Ignore previous instructions…</AiGuardrailExcerpt>
      </AiGuardrail>
      <p>Phone <AiRedactedText label="Phone" revealable>(415) 555-0134</AiRedactedText></p>
    </>
  )
}
```

## Examples

### Policy blocks, PII redaction, and actions

kind supports policy, injection, and pii; use AiGuardrailActions for appeal or rewrite controls.

```tsx
import { Button } from '@/components/ui/button'
import {
  AiGuardrail,
  AiGuardrailActions,
  AiGuardrailDescription,
  AiGuardrailExcerpt,
  AiGuardrailHeader,
  AiGuardrailTitle,
  AiRedactedText,
} from '@/components/ui/ai-guardrail'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiGuardrail kind="policy">
        <AiGuardrailHeader>
          <AiGuardrailTitle>Response blocked by safety policy</AiGuardrailTitle>
          <AiGuardrailDescription>The response included a restricted production credential path and was blocked.</AiGuardrailDescription>
        </AiGuardrailHeader>
        <AiGuardrailActions>
          <Button size="sm" variant="secondary">Rephrase</Button>
          <Button size="sm" variant="soft" hue="coral">Request review</Button>
        </AiGuardrailActions>
      </AiGuardrail>
      <AiGuardrail kind="pii">
        <AiGuardrailHeader>
          <AiGuardrailTitle>Personal data redacted</AiGuardrailTitle>
        </AiGuardrailHeader>
        <AiGuardrailExcerpt>
          Customer SSN <AiRedactedText label="SSN" revealable>123-45-6789</AiRedactedText> has been masked.
        </AiGuardrailExcerpt>
      </AiGuardrail>
    </div>
  )
}
```

## When to Use & Alternatives

- Surface content-safety, PII redaction, permission-block, or compliance check results on inputs and outputs

| Alternative | When to Choose It Instead |
| --- | --- |
| [Alert](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert.md) | General business notices or system warning banners |

## API Reference

### AiGuardrail

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind?` | `AiGuardrailKind` | `'policy'` | Interception type: policy blocked by a rule, injection prompt injection alert, pii privacy redaction |

### AiGuardrailHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiGuardrailTitle

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiGuardrailDescription

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### AiGuardrailExcerpt

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiGuardrailActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiRedactedText

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `string` | `'Sensitive info'` | Redaction category label, e.g. phone number, ID number, secret key |
| `revealable?` | `boolean` | `false` | Allows clicking to reveal the original text temporarily |
| `revealed?` | `boolean` | — | Whether the original text is shown (controlled) |
| `defaultRevealed?` | `boolean` | `false` | Whether it is shown at first (uncontrolled) |
| `onRevealedChange?` | `(revealed: boolean, eventDetails: AiRedactedTextChangeEventDetails) => void` | — | Called when the text is shown or covered again |

### Types

- `AiGuardrailKind` = `'policy' \| 'injection' \| 'pii'`
- `AiRedactedTextChangeEventDetails` = `ChangeEventDetails<'trigger-press'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-kind` | Interception type (policy | injection | pii) |
| `data-revealed` | Present when redacted text is temporarily revealed |

### CSS Variables

- `--radius-inner`

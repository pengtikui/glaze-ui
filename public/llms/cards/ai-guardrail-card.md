# AiGuardrailCard

> AI Guardrail (W47) — Matched policy type · redacted excerpt · allow/block controls

- Install: `npx shadcn@latest add @glaze/ai-guardrail-card`
- Import: `import { AiGuardrailCard } from '@/components/cards/ai-guardrail-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-guardrail-card.json

## Usage

```tsx
import { AiGuardrailCard } from '@/components/cards/ai-guardrail-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <AiGuardrailCard
      tone="white"
      kind="pii"
      title="Customer phone number detected"
      description="Masked before the support ticket was sent"
      ruleName="PII-US-PHONE"
      redactedLabel="Phone number"
      excerptBefore="Call the customer at "
      excerptSecret="(415) 555-0132"
      excerptAfter=" to confirm the invoice mailing address."
      onAllow={() => toast({ title: 'Allowed once', status: 'warning' })}
      onBlock={() => toast({ title: 'Kept masked', status: 'normal' })}
    />
  )
}
```

## Props

### AiGuardrailCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Blocked event title |
| `description` | `string` | — | Trigger reason or rule description |
| `kind?` | `AiGuardrailKind` | `'policy'` | Block type: policy (policy block), injection (injection alert), pii (PII redaction) |
| `ruleName?` | `string` | — | ID of the matched policy or rule |
| `redactedLabel?` | `string` | `'Sensitive data'` | Category label of the redacted field |
| `excerptBefore?` | `string` | — | Original text before the redacted span |
| `excerptSecret?` | `string` | — | Sensitive original text to mask |
| `excerptAfter?` | `string` | — | Original text after the redacted span |
| `onAllow?` | `() => void` | — | Called when Allow is clicked |
| `onBlock?` | `() => void` | — | Called when Keep blocked is clicked |

## Built from

- UI components: [ai-guardrail](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-guardrail.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

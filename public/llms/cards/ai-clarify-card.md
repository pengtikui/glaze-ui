# AiClarifyCard

> AI Clarify (W48) — Shortcut-enabled option picker · custom follow-up input

- Install: `npx shadcn@latest add @glaze/ai-clarify-card`
- Import: `import { AiClarifyCard } from '@/components/cards/ai-clarify-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-clarify-card.json

## Usage

```tsx
import { AiClarifyCard } from '@/components/cards/ai-clarify-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <AiClarifyCard
      tone="white"
      title="Which date should the order report use?"
      description="Totals differ slightly by date"
      options={[
        { value: 'Payment date', description: 'Matches finance receipts', shortcut: '1' },
        { value: 'Order date', description: 'Matches the conversion funnel', shortcut: '2' },
        { value: 'Delivery date', description: 'Excludes refunds', shortcut: '3' },
      ]}
      placeholder="Or describe your own…"
      onValueChange={(v) => toast({ title: 'Confirmed', description: v, status: 'info' })}
    />
  )
}
```

## Props

### AiClarifyCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Clarifying question title |
| `description?` | `string` | — | Extra context for the question |
| `options` | `AiClarifyOption[]` | — | Candidate answers |
| `allowCustomInput?` | `boolean` | `true` | Whether to show the custom answer input |
| `placeholder?` | `string` | — | Placeholder for the custom answer input |
| `value?` | `string` | — | Selected answer (controlled) |
| `defaultValue?` | `string` | — | Default answer (uncontrolled) |
| `onValueChange?` | `(value: string) => void` | — | Called when an answer is picked or submitted |

### Types

**`AiClarifyOption`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | Option value (submitted as the answer) |
| `description` | `string` | No | Extra description for the option |
| `shortcut` | `string` | No | Shortcut number key (e.g. 1, 2, 3) |

## Built from

- UI components: [ai-clarifying-question](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-clarifying-question.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- npm: `cn`

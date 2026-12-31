# AiApprovalCard

> Agent Approval (W26) — Risk level · command preview · approve/reject buttons

- Install: `npx shadcn@latest add @glaze/ai-approval-card`
- Import: `import { AiApprovalCard } from '@/components/cards/ai-approval-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-approval-card.json

## Usage

```tsx
import { AiApprovalCard } from '@/components/cards/ai-approval-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <AiApprovalCard
      title="Scale production gateway"
      description="inference-gateway replicas 6 → 10, +$420/month."
      command="kubectl scale deploy/inference-gateway --replicas=10 -n prod-ai"
      risk="high"
      onDecision={(d) =>
        toast({
          title: d === 'approved' ? 'Approved' : 'Rejected',
          status: d === 'approved' ? 'normal' : 'warning',
        })
      }
    />
  )
}
```

## Props

### AiApprovalCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Approval title |
| `description` | `string` | — | Description of what is being approved |
| `command?` | `string` | — | Preview of the command or code to run |
| `risk?` | `AiConfirmationRisk` | `'high'` | Risk level |
| `defaultState?` | `AiConfirmationState` | `'requested'` | Default approval state |
| `onDecision?` | `(decision: 'approved' \| 'rejected') => void` | — | Called with the approval decision |

## Built from

- UI components: [ai-confirmation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-confirmation.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`

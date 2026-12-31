# ApprovalRequestCard

> Approval Request (W54) — Requester avatar · summary · amount/scope · approve/reject actions

- Install: `npx shadcn@latest add @glaze/approval-request-card`
- Import: `import { ApprovalRequestCard } from '@/components/cards/approval-request-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/approval-request-card.json

## Usage

```tsx
import { ApprovalRequestCard } from '@/components/cards/approval-request-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ApprovalRequestCard
      tone="white"
      title="US East scale-out budget"
      category="Expense approval"
      requester={{
        name: 'Chloe Evans',
        role: 'Infra lead',
        initials: 'O',
        hue: 'lemon',
      }}
      summary="Add 16 compute nodes for the holiday sale, for about 14 days."
      amountOrMeta="$18,400"
      submittedAt="12 min ago"
      onDecision={(d) =>
        toast({
          title: d === 'approved' ? 'Request approved' : 'Request rejected',
          status: d === 'approved' ? 'normal' : 'warning',
        })
      }
    />
  )
}
```

## Props

### ApprovalRequestCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Approval item title |
| `category?` | `string` | — | Approval category tag (e.g. expense claim, release approval) |
| `requester` | `ApprovalRequester` | — | Requester info |
| `summary` | `string` | — | Approval summary |
| `amountOrMeta?` | `string` | — | Amount or key metadata (e.g. `¥12,800`) |
| `submittedAt?` | `string` | — | Submission time text |
| `state?` | `ApprovalState` | — | Approval state (controlled) |
| `defaultState?` | `ApprovalState` | `'pending'` | Default approval state (uncontrolled) |
| `onDecision?` | `(decision: 'approved' \| 'rejected') => void` | — | Called with the approve or reject decision |

### Types

**`ApprovalRequester`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Requester name |
| `role` | `string` | No | Title or department |
| `initials` | `string` | Yes | Avatar initials |
| `hue` | `Hue` | Yes | Avatar hue |
| `avatarSrc` | `string` | No | Optional avatar image URL |

- `ApprovalState` = `'pending' \| 'approved' \| 'rejected'`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

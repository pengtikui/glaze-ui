# AiConfirmation

> Human-in-the-loop approval prompt before an agent runs sensitive actions.

- Install: `npx shadcn@latest add @glaze/ai-confirmation`
- Import from: `@/components/ui/ai-confirmation`
- Exports: `AiConfirmation`, `AiConfirmationHeader`, `AiConfirmationTitle`, `AiConfirmationDescription`, `AiConfirmationCommand`, `AiConfirmationDetails`, `AiConfirmationDetail`, `AiConfirmationActions`, `AiConfirmationApprove`, `AiConfirmationApproveAlways`, `AiConfirmationReject`, `AiConfirmationResult`
- npm dependencies: `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-confirmation.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-confirmation-demo.json

## Usage

```tsx
import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationCommand,
  AiConfirmationDescription,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationTitle,
} from '@/components/ui/ai-confirmation'

export function Example() {
  return (
    <AiConfirmation state="requested" risk="high">
      <AiConfirmationHeader>
        <AiConfirmationTitle>Run database index migration</AiConfirmationTitle>
        <AiConfirmationDescription>Creates an index concurrently on the primary orders table.</AiConfirmationDescription>
      </AiConfirmationHeader>
      <AiConfirmationCommand>
        CREATE INDEX CONCURRENTLY idx_orders_tenant ON orders (tenant_id);
      </AiConfirmationCommand>
      <AiConfirmationActions>
        <AiConfirmationReject onClick={() => {}} />
        <AiConfirmationApprove onClick={() => {}} />
      </AiConfirmationActions>
    </AiConfirmation>
  )
}
```

## Examples

### Risk levels

risk accepts low, medium, or high.

```tsx
import {
  AiConfirmation,
  AiConfirmationDescription,
  AiConfirmationHeader,
  AiConfirmationTitle,
} from '@/components/ui/ai-confirmation'

export function Example() {
  return (
    <AiConfirmation risk="medium" state="requested">
      <AiConfirmationHeader>
        <AiConfirmationTitle>Update staging environment variables</AiConfirmationTitle>
        <AiConfirmationDescription>Adds FEATURE_AI_TRACE=true.</AiConfirmationDescription>
      </AiConfirmationHeader>
    </AiConfirmation>
  )
}
```

### Parameter details, always allow, and result

AiConfirmationApproveAlways hides automatically when risk="high"; AiConfirmationResult displays the outcome inline after approval or rejection.

```tsx
import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationApproveAlways,
  AiConfirmationDetail,
  AiConfirmationDetails,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationResult,
  AiConfirmationTitle,
} from '@/components/ui/ai-confirmation'

export function Example() {
  return (
    <AiConfirmation risk="low" state="requested" expiresIn="Expires in 4m 30s">
      <AiConfirmationHeader>
        <AiConfirmationTitle>Sync staging environment variables</AiConfirmationTitle>
      </AiConfirmationHeader>
      <AiConfirmationDetails>
        <AiConfirmationDetail label="Tool" mono>env.patch</AiConfirmationDetail>
        <AiConfirmationDetail label="Environment">Staging · us-east</AiConfirmationDetail>
      </AiConfirmationDetails>
      <AiConfirmationActions>
        <AiConfirmationReject />
        <AiConfirmationApproveAlways />
        <AiConfirmationApprove />
      </AiConfirmationActions>
      <AiConfirmationResult />
    </AiConfirmation>
  )
}
```

## When to Use & Alternatives

- Human-in-the-loop approval card inside chat for approving or rejecting writes, commands, or external actions

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiDiffReview](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-diff-review.md) | Code or file patches requiring line-level diff inspection and per-file accept/reject |
| [AiClarifyingQuestion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-clarifying-question.md) | Collecting missing choices or context rather than approve/reject |
| [AlertDialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert-dialog.md) | Standard page-level delete confirmation modal outside chat |

## API Reference

### AiConfirmation

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state?` | `AiConfirmationState` | `'requested'` | Approval status; sets the colors, status tag and which parts show |
| `risk?` | `AiConfirmationRisk` | `'medium'` | Risk level; high risk hides the always-allow button |
| `expiresIn?` | `string` | — | Approval expiry hint, e.g. `Times out in 5 min` |

### AiConfirmationHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `React.ReactNode` | — | Replaces the shield icon on the left |

### AiConfirmationTitle

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiConfirmationDescription

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### AiConfirmationCommand

Also takes the props of [`<pre>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/pre).

### AiConfirmationDetails

Also takes the props of [`<dl>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl).

### AiConfirmationDetail

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Name of the parameter, shown on the left |
| `mono?` | `boolean` | `false` | Shows the value in a monospace font |

### AiConfirmationActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiConfirmationApprove

No props.

### AiConfirmationApproveAlways

No props.

### AiConfirmationReject

No props.

### AiConfirmationResult

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

**`AiConfirmationContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `state` | `AiConfirmationState` | Yes |
| `risk` | `AiConfirmationRisk` | Yes |
| `hue` | `Hue` | Yes |
| `expiresIn` | `string` | No |

- `AiConfirmationState` = `'requested' \| 'approved' \| 'rejected'`
- `AiConfirmationRisk` = `'low' \| 'medium' \| 'high'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-state` | Approval state (requested | approved | rejected) |
| `data-risk` | Action risk level (low | medium | high) |

### CSS Variables

- `--radius-inner`

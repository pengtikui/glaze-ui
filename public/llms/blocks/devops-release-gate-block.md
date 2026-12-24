# DevOpsReleaseGateBlock

> DevOps Release Gate — DORA metrics, SLO error budget, canary rollout, hold-to-rollback, and webhook retries.

- SLO error budget monitoring with bullet charts
- Canary traffic ramp and HoldButton rollback safeguard
- Integrated Webhook exponential backoff retry card

- Install: `npx shadcn@latest add @glaze/devops-release-gate-block`
- Import: `import { DevOpsReleaseGateBlock } from '@/components/blocks/devops-release-gate-block'`
- Category: ops
- Preview route on the docs site: `/view/blocks/devops-release-gate-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/devops-release-gate-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { DevOpsReleaseGateBlock } from '@/components/blocks/devops-release-gate-block'

export function Example() {
  return <DevOpsReleaseGateBlock />
}
```

## Props

### DevOpsReleaseGateBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Block title (optional; shows a header bar when set) |
| `subtitle?` | `string` | — | Subtitle (release environment or window) |
| `releaseVersion?` | `string` | `'gateway-edge@v4.12.0'` | Current canary release version |
| `stableVersion?` | `string` | `'v4.11.4'` | Stable version to roll back to |
| `deployFrequency?` | `string \| number` | `14` | Average deploys per week |
| `sloBudgetRemaining?` | `string \| number` | `86.4` | Remaining SLO error budget percentage |
| `stages?` | `readonly number[]` | `DEFAULT_STAGES` | Canary rollout stage percentages |
| `stageIndex?` | `number` | — | Current canary stage index; pass it together with onStageIndexChange to control it |
| `defaultStageIndex?` | `number` | `1` | Canary stage index selected by default |
| `onStageIndexChange?` | `(stageIndex: number, eventDetails: DevOpsReleaseGateBlockChangeEventDetails) => void` | — | Called with the next stage index when the canary is promoted or restarted |
| `rolledBack?` | `boolean` | — | Rolled-back state; pass it together with onRolledBackChange to control it |
| `defaultRolledBack?` | `boolean` | `false` | Whether the block starts rolled back when it keeps that state itself |
| `onRolledBackChange?` | `(rolledBack: boolean, eventDetails: DevOpsReleaseGateBlockChangeEventDetails) => void` | — | Called with the next state when the release is rolled back or the canary restarts |
| `gateMetrics?` | `readonly BulletItem[]` | `DEFAULT_GATE_METRICS` | SLO gate bullet chart metrics |
| `webhook?` | `ReleaseWebhookConfig` | `DEFAULT_WEBHOOK` | Release hook delivery and retry config |
| `onPromote?` | `(trafficPct: number) => void` | — | Called with the new traffic percentage when the canary is promoted |
| `onRollback?` | `(stableVersion: string) => void` | — | Called with the stable version when rollback is confirmed with a long press |
| `onRestartRollout?` | `(trafficPct: number) => void` | — | Called with the first stage percentage when the canary restarts after a rollback |
| `onWebhookRetry?` | `() => void` | — | Called when the retry hook now button is clicked |

### Types

**`ReleaseWebhookConfig`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | Card title |
| `endpoint` | `string` | Yes | Callback URL |
| `errorMessage` | `string` | Yes | Most recent failure reason |
| `attempts` | `WebhookAttempt[]` | Yes | Retry queue records |

- `DevOpsReleaseGateBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [bullet-target-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bullet-target-card.md), [metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-card.md), [webhook-retry-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/webhook-retry-card.md)
- UI components: [bullet-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bullet-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hold-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hold-button.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`

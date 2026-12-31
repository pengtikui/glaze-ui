# WebhookRetryCard

> Webhook Retry (W43) — Endpoint URL · backoff retry timeline · error code and retry button

- Install: `npx shadcn@latest add @glaze/webhook-retry-card`
- Import: `import { WebhookRetryCard } from '@/components/cards/webhook-retry-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/webhook-retry-card.json

## Usage

```tsx
import { WebhookRetryCard } from '@/components/cards/webhook-retry-card'

export function Example() {
  return (
    <WebhookRetryCard
      endpoint="POST https://hooks.acme.dev/v1/orders"
      errorMessage="HTTP 503 Service Unavailable · Next retry in 15 min"
      attempts={[
        { delay: 'Now', state: 'failed', code: '503' },
        { delay: '1m', state: 'failed', code: '503' },
        { delay: '5m', state: 'failed', code: '503' },
        { delay: '15m', state: 'retrying' },
        { delay: '1h', state: 'pending' },
      ]}
    />
  )
}
```

## Props

### WebhookRetryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Webhook retries'` | Heading of the card |
| `endpoint` | `string` | — | Target callback URL |
| `errorMessage` | `string` | — | Last failure reason |
| `attempts` | `WebhookAttempt[]` | — | Delivery attempts, oldest first; read only on first render |
| `onRetry?` | `() => void` | — | Called when the retry button is pressed; the card then marks the last attempt succeeded |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`WebhookAttempt`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `delay` | `string` | Yes | Interval or sequence label, e.g. "1m", "5m", "15m" |
| `state` | `'failed' \| 'pending' \| 'retrying' \| 'succeeded'` | Yes | — |
| `code` | `string` | No | — |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

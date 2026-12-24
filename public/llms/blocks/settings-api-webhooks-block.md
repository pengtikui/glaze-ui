# SettingsApiWebhooksBlock

> Developer API Keys & Webhooks — API key reveal and rotation, key creation modal, backoff retry track, and delivery payloads.

- Issue scoped API keys from a creation dialog
- Reveal, copy, and rotate keys while invalidating old ones
- Webhook retry states synced with JSON delivery logs

- Install: `npx shadcn@latest add @glaze/settings-api-webhooks-block`
- Import: `import { SettingsApiWebhooksBlock } from '@/components/blocks/settings-api-webhooks-block'`
- Category: settings
- Preview route on the docs site: `/view/blocks/settings-api-webhooks-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/settings-api-webhooks-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SettingsApiWebhooksBlock } from '@/components/blocks/settings-api-webhooks-block'

export function Example() {
  return <SettingsApiWebhooksBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { SettingsApiWebhooksBlock, type ApiKeyRecord } from '@/components/blocks/settings-api-webhooks-block'

export function Example({ initialApiKeys }: { initialApiKeys: ApiKeyRecord[] }) {
  const [apiKeys, setApiKeys] = React.useState(initialApiKeys)
  return (
    <SettingsApiWebhooksBlock
      apiKeys={apiKeys}
      onApiKeysChange={setApiKeys}
    />
  )
}
```

## Props

### SettingsApiWebhooksBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'API keys and webhooks'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (data or status) |
| `apiKeys?` | `ApiKeyRecord[]` | — | API keys in the list; pass it together with onApiKeysChange to control the list |
| `defaultApiKeys?` | `ApiKeyRecord[]` | `DEFAULT_API_KEYS` | API keys the block starts with when it manages the list itself |
| `onApiKeysChange?` | `(apiKeys: ApiKeyRecord[], eventDetails: SettingsApiWebhooksBlockChangeEventDetails) => void` | — | Called with the next list when a key is created or rotated |
| `scopes?` | `ApiKeyScopeOption[]` | `AVAILABLE_SCOPES` | Permission scopes offered in the create dialog |
| `webhook?` | `WebhookRetryConfig` | `DEFAULT_WEBHOOK` | Webhook backoff retry status |
| `deliveries?` | `WebhookDeliveryRecord[]` | `DEFAULT_DELIVERIES` | Recent delivery records and payloads |
| `onCreateKey?` | `(key: ApiKeyRecord) => void` | — | Called when a new API key is created |
| `onRotateKey?` | `(keyId: string, nextSecret: string) => void` | — | Called when an API key is rotated |
| `onRetryWebhook?` | `(endpoint: string) => void` | — | Called when a webhook delivery is retried manually |

### Types

**`ApiKeyRecord`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique key ID |
| `name` | `string` | Yes | Key name |
| `keyPrefix` | `string` | Yes | Masked key prefix |
| `secretKey` | `string` | Yes | Full key |
| `scopes` | `string[]` | Yes | Scope tags |
| `lastUsed` | `string` | Yes | Last used time |
| `status` | `Status` | No | Key status |
| `statusLabel` | `string` | No | Status text |

**`ApiKeyScopeOption`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Scope value stored on the key |
| `label` | `string` | Yes | Scope name shown in the dialog |
| `desc` | `string` | Yes | What the scope allows |

**`WebhookRetryConfig`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | No | Card title |
| `endpoint` | `string` | Yes | Callback endpoint URL |
| `errorMessage` | `string` | Yes | Reason for the last failure |
| `attempts` | `WebhookAttempt[]` | Yes | Backoff attempts |

**`WebhookDeliveryRecord`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique delivery ID |
| `event` | `string` | Yes | Event type name |
| `statusCode` | `string` | Yes | HTTP status code text |
| `status` | `Status` | Yes | Delivery status |
| `timestamp` | `string` | Yes | Triggered at |
| `durationMs` | `number` | Yes | Response time (ms) |
| `payload` | `Record<string, unknown>` | Yes | Delivered JSON payload |

- `SettingsApiWebhooksBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [api-key-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/api-key-card.md), [json-inspector-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/json-inspector-card.md), [webhook-retry-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/webhook-retry-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

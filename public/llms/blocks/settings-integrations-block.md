# SettingsIntegrationsBlock

> Integrations Marketplace — Searchable third-party integrations directory with enable toggles and config modal.

- Live filtering by keyword and integration category
- One-click connect/disconnect switches with active count
- Modal dialog to configure Webhook URLs and event scopes

- Install: `npx shadcn@latest add @glaze/settings-integrations-block`
- Import: `import { SettingsIntegrationsBlock } from '@/components/blocks/settings-integrations-block'`
- Category: settings
- Preview route on the docs site: `/view/blocks/settings-integrations-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/settings-integrations-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SettingsIntegrationsBlock } from '@/components/blocks/settings-integrations-block'

export function Example() {
  return <SettingsIntegrationsBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { SettingsIntegrationsBlock, type IntegrationItem } from '@/components/blocks/settings-integrations-block'

export function Example({ initialIntegrations }: { initialIntegrations: IntegrationItem[] }) {
  const [integrations, setIntegrations] = React.useState(initialIntegrations)
  return (
    <SettingsIntegrationsBlock
      integrations={integrations}
      onIntegrationsChange={setIntegrations}
    />
  )
}
```

## Props

### SettingsIntegrationsBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Integrations'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (data or status) |
| `integrations?` | `IntegrationItem[]` | — | Third-party integrations; pass it together with onIntegrationsChange to control the list |
| `defaultIntegrations?` | `IntegrationItem[]` | `DEFAULT_INTEGRATIONS` | Third-party integrations the block starts with when it manages the list itself |
| `onIntegrationsChange?` | `( integrations: IntegrationItem[], eventDetails: SettingsIntegrationsBlockChangeEventDetails, ) => void` | — | Called with the next list when an integration is toggled or its settings are saved |
| `defaultCategory?` | `IntegrationCategory` | `'all'` | Initially selected category tab |
| `onToggleIntegration?` | `(id: string, enabled: boolean) => void` | — | Called when an integration is toggled |
| `onConfigure?` | `(id: string, config: IntegrationConfigValues) => void` | — | Called when integration settings are saved |

### Types

**`IntegrationConfigValues`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `endpoint` | `string` | Yes | Callback or workspace URL |
| `token` | `string` | Yes | Auth token or secret |
| `environment` | `'production' \| 'staging'` | Yes | Sync environment |
| `realtimeSync` | `boolean` | Yes | Whether real-time event sync is on |

**`IntegrationItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique integration ID |
| `name` | `string` | Yes | Integration name |
| `category` | `Exclude<IntegrationCategory, 'all'>` | Yes | Category |
| `summary` | `string` | Yes | One-line use case |
| `hue` | `Hue` | Yes | Theme hue |
| `enabled` | `boolean` | Yes | Whether it is enabled |
| `lastSynced` | `string` | Yes | Last sync time |
| `platform` | `SocialPlatformId` | No | Optional social/dev platform brand badge ID |
| `icon` | `React.ReactNode` | No | Custom Glaze icon (used when platform is not set) |
| `config` | `IntegrationConfigValues` | Yes | Initial settings |

- `IntegrationCategory` = `'all' \| 'collaboration' \| 'engineering' \| 'data' \| 'payment'`
- `SettingsIntegrationsBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>` — `item-press` from the switches, `none` when the settings form is submitted

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [password-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/password-field.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`

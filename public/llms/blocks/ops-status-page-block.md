# OpsStatusPageBlock

> Status Page — Public uptime and incident updates.

- Overall status derived from the services
- Uptime history with one bar per day
- Incident timelines and email subscription

- Install: `npx shadcn@latest add @glaze/ops-status-page-block`
- Import: `import { OpsStatusPageBlock } from '@/components/blocks/ops-status-page-block'`
- Category: ops
- Preview route on the docs site: `/view/blocks/ops-status-page-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ops-status-page-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { OpsStatusPageBlock } from '@/components/blocks/ops-status-page-block'

export function Example() {
  return <OpsStatusPageBlock />
}
```

## Props

### OpsStatusPageBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Overall status line; written from the services when omitted |
| `services?` | `StatusPageService[]` | `DEFAULT_SERVICES` | Services with their current status and daily history |
| `incidents?` | `StatusPageIncident[]` | `DEFAULT_INCIDENTS` | Recent incidents with their updates, newest first |
| `onSubscribe?` | `(email: string) => void` | — | Called with the email address when the subscribe form is submitted |

### Types

**`StatusPageService`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `status` | `Status` | Yes | — |
| `statusLabel` | `string` | Yes | Text shown in the status pill |
| `uptime` | `number` | Yes | Uptime over the shown days, in percent |
| `days` | `StatusPageDay[]` | Yes | One entry per day, oldest first |

**`StatusPageDay`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `date` | `string` | Yes | Formatted date |
| `status` | `Status` | Yes | — |
| `note` | `string` | No | What happened that day |

**`StatusPageIncident`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `title` | `string` | Yes | — |
| `date` | `string` | Yes | Formatted date |
| `resolved` | `boolean` | Yes | — |
| `updates` | `{ status: Status; label: string; detail: string; time: string }[]` | Yes | Progress notes, newest first; `time` is unique within an incident |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [timeline](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/timeline.md), [tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

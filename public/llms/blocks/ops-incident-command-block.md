# OpsIncidentCommandBlock

> Incident Command & On-Call Hub — On-call paging, incident log, live filtered log stream, and SSL expiry monitoring.

- Primary/backup rotation countdown with one-click paging
- Dark live log stream with level filters and pause toggle
- Instant incident acknowledge and resolve state sync

- Install: `npx shadcn@latest add @glaze/ops-incident-command-block`
- Import: `import { OpsIncidentCommandBlock } from '@/components/blocks/ops-incident-command-block'`
- Category: ops
- Preview route on the docs site: `/view/blocks/ops-incident-command-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ops-incident-command-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { OpsIncidentCommandBlock } from '@/components/blocks/ops-incident-command-block'

export function Example() {
  return <OpsIncidentCommandBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { OpsIncidentCommandBlock, type IncidentCommandItem } from '@/components/blocks/ops-incident-command-block'

type Props = React.ComponentProps<typeof OpsIncidentCommandBlock>

export function Example({ initialIncidents, initialLogs }: { initialIncidents: IncidentCommandItem[]; initialLogs: NonNullable<Props['logs']> }) {
  const [incidents, setIncidents] = React.useState(initialIncidents)
  const [logs, setLogs] = React.useState(initialLogs)
  return (
    <OpsIncidentCommandBlock
      incidents={incidents}
      onIncidentsChange={setIncidents}
      logs={logs}
      onLogsChange={setLogs}
    />
  )
}
```

## Props

### OpsIncidentCommandBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Incident command'` | Block title |
| `subtitle?` | `string` | — | Block subtitle, usually the current on-call or alert summary |
| `onCall?` | `IncidentOnCallConfig` | `DEFAULT_ON_CALL` | Current primary on-call info |
| `incidents?` | `IncidentCommandItem[]` | — | Incidents in the queue; pass it together with onIncidentsChange to control the list |
| `defaultIncidents?` | `IncidentCommandItem[]` | `DEFAULT_INCIDENTS` | Incidents the block starts with when it manages the list itself |
| `onIncidentsChange?` | `(incidents: IncidentCommandItem[], eventDetails: OpsIncidentCommandBlockChangeEventDetails) => void` | — | Called with the next list when an incident's severity or response stage changes |
| `logs?` | `LiveLogEntry[]` | — | Log entries in the stream; pass it together with onLogsChange to control the list |
| `defaultLogs?` | `LiveLogEntry[]` | `DEFAULT_LOGS` | Log entries the stream starts with when it manages the list itself |
| `onLogsChange?` | `(logs: LiveLogEntry[], eventDetails: OpsIncidentCommandBlockChangeEventDetails) => void` | — | Called with the next entries when the block adds a log line or the log is cleared |
| `sslCert?` | `SslCertSummary` | `DEFAULT_SSL_CERT` | SSL certificate expiry monitoring data |
| `onPageOnCall?` | `(engineerName: string) => void` | — | Called with the primary on-call's name when they are paged |
| `onAcknowledge?` | `(incidentId: string) => void` | — | Called with the incident id when it is acknowledged |
| `onResolve?` | `(incidentId: string) => void` | — | Called with the incident id when it is marked resolved |

### Types

**`IncidentOnCallConfig`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `team` | `string` | Yes | On-call team name |
| `scheduleName` | `string` | No | Schedule name |
| `primary` | `OnCallPrimary` | Yes | Primary on-call |
| `secondary` | `OnCallSecondary` | No | Secondary on-call |
| `handoffIn` | `string` | Yes | Time until the next handoff |

**`IncidentCommandItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Incident ID |
| `title` | `string` | Yes | Incident title |
| `service` | `string` | Yes | Affected service |
| `severity` | `IncidentSeverity` | Yes | Severity |
| `lifecycle` | `IncidentLifecycleState` | Yes | Response stage |
| `time` | `string` | Yes | When it started |
| `summary` | `string` | Yes | Incident summary |

**`SslCertSummary`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `domain` | `string` | Yes | Certificate domain |
| `issuer` | `string` | Yes | Issuer |
| `daysLeft` | `number` | Yes | Days remaining |
| `totalDays` | `number` | No | Total validity in days |
| `expiresAt` | `string` | Yes | Expiry date |
| `autoRenew` | `boolean` | No | Whether auto-renewal is on |

- `OpsIncidentCommandBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`
- `IncidentSeverity` = `'P0' \| 'P1' \| 'P2'`
- `IncidentLifecycleState` = `'triggered' \| 'acknowledged' \| 'resolved'`

## Built from

- Cards: [incident-log-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/incident-log-card.md), [live-log-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/live-log-card.md), [on-call-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/on-call-card.md), [ssl-cert-expiry-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ssl-cert-expiry-card.md), [status-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/status-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`

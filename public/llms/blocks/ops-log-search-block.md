# OpsLogSearchBlock

> Log Search — Log search with a volume histogram.

- Combine keyword, service, and level filters
- Stacked bars reveal the bad minutes
- Expand a row to see its fields

- Install: `npx shadcn@latest add @glaze/ops-log-search-block`
- Import: `import { OpsLogSearchBlock } from '@/components/blocks/ops-log-search-block'`
- Category: ops
- Preview route on the docs site: `/view/blocks/ops-log-search-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ops-log-search-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { OpsLogSearchBlock } from '@/components/blocks/ops-log-search-block'

export function Example() {
  return <OpsLogSearchBlock />
}
```

## Props

### OpsLogSearchBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Logs'` | Heading above the log list |
| `entries?` | `LogEntry[]` | `DEFAULT_ENTRIES` | Log lines in display order; the service filter is built from them |
| `histogram?` | `LogHistogramSlot[]` | `DEFAULT_HISTOGRAM` | Number of entries per time slot, shown above the list |
| `live?` | `boolean` | — | Whether live tail is on; pass it together with onLiveChange to control it |
| `defaultLive?` | `boolean` | `true` | Whether live tail starts on when the block manages the state itself |
| `onLiveChange?` | `(live: boolean, eventDetails: OpsLogSearchBlockChangeEventDetails) => void` | — | Called with the next state when live tail is turned on or off |

### Types

**`LogEntry`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique entry id |
| `time` | `string` | Yes | Formatted time with milliseconds |
| `level` | `LogSeverity` | Yes | Severity, matched against the level filter |
| `service` | `string` | Yes | Name of the service that wrote the line |
| `message` | `string` | Yes | Log line |
| `fields` | `Record<string, string>` | No | Fields shown when the row is expanded |

**`LogHistogramSlot`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string` | Yes | Label of the time slot on the axis |
| `info` | `number` | Yes | Number of info entries in the slot |
| `warn` | `number` | Yes | Number of warnings in the slot |
| `error` | `number` | Yes | Number of errors in the slot |

- `OpsLogSearchBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`
- `LogSeverity` = `'info' \| 'warn' \| 'error'`

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toggle-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`

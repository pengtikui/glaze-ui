# SegmentedControl

> Pill-shaped switcher for selecting one option from a small set.

- Install: `npx shadcn@latest add @glaze/segmented-control`
- Import from: `@/components/ui/segmented-control`
- Exports: `SegmentedControl`, `SegmentedControlItem`, `SegmentedControlBadge`
- Built on: `@base-ui/react/tabs` ([Base UI docs](https://base-ui.com/react/components/tabs.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/segmented-control.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/segmented-control-demo.json

## Usage

```tsx
import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [range, setRange] = React.useState<'day' | 'week' | 'month'>('week')
  return (
    <SegmentedControl
      value={range}
      onValueChange={setRange}
      options={[
        { value: 'day', label: 'Today' },
        { value: 'week', label: 'Last 7 days' },
        { value: 'month', label: 'This month' },
      ]}
    />
  )
}
```

## Examples

### Icons and badges

```tsx
import * as React from 'react'
import { ChartBarIcon, ListBulletsIcon, SquaresFourIcon } from '@phosphor-icons/react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [view, setView] = React.useState<'bento' | 'list' | 'chart'>('bento')
  return (
    <SegmentedControl
      value={view}
      onValueChange={setView}
      options={[
        { value: 'bento', label: 'Grid', icon: <SquaresFourIcon size={15} weight="bold" /> },
        { value: 'list', label: 'List', icon: <ListBulletsIcon size={15} weight="bold" />, badge: 12 },
        { value: 'chart', label: 'Trends', icon: <ChartBarIcon size={15} weight="bold" />, badge: 'New' },
      ]}
    />
  )
}
```

### Tile sizes

```tsx
import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [v, setV] = React.useState('all')
  const options = [
    { value: 'all', label: 'All nodes' },
    { value: 'online', label: 'Online' },
    { value: 'alert', label: 'Alerts' },
  ]
  return (
    <div className="flex flex-col gap-3">
      <SegmentedControl size="sm" value={v} onValueChange={setV} options={options} />
      <SegmentedControl size="md" value={v} onValueChange={setV} options={options} />
    </div>
  )
}
```

### Dark background

```tsx
import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [tab, setTab] = React.useState<'realtime' | 'history' | 'forecast'>('realtime')
  return (
    <SegmentedControl
      dark
      value={tab}
      onValueChange={setTab}
      options={[
        { value: 'realtime', label: 'Live traffic' },
        { value: 'history', label: 'Replay' },
        { value: 'forecast', label: 'Forecast', badge: 'AI' },
      ]}
    />
  )
}
```

### Composable API

Pass SegmentedControlItem as children; className styles the track and data-slot targets items.

```tsx
import * as React from 'react'
import {
  SegmentedControl,
  SegmentedControlBadge,
  SegmentedControlItem,
} from '@/components/ui/segmented-control'

export function Example() {
  const [status, setStatus] = React.useState('open')
  return (
    <SegmentedControl
      value={status}
      onValueChange={setStatus}
      aria-label="Ticket status"
      className="w-full max-w-96 [&_[data-slot=segmented-control-item]]:flex-1"
    >
      <SegmentedControlItem value="open">
        Open
        <SegmentedControlBadge>8</SegmentedControlBadge>
      </SegmentedControlItem>
      <SegmentedControlItem value="pending">Awaiting reply</SegmentedControlItem>
      <SegmentedControlItem value="closed">Closed</SegmentedControlItem>
    </SegmentedControl>
  )
}
```

### Uncontrolled and disabled items

Use defaultValue for uncontrolled state, and set disabled on individual SegmentedControlItem elements.

```tsx
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control'

export function Example() {
  return (
    <SegmentedControl defaultValue="standard" aria-label="Billing plan">
      <SegmentedControlItem value="standard">Standard</SegmentedControlItem>
      <SegmentedControlItem value="pro">Pro</SegmentedControlItem>
      <SegmentedControlItem value="dedicated" disabled>Dedicated</SegmentedControlItem>
    </SegmentedControl>
  )
}
```

## When to Use & Alternatives

- Instant switching between 2–5 mutually exclusive views, ranges, or filters (e.g. Day / Week / Month)
- Compact mode switcher for toolbars or card headers

| Alternative | When to Choose It Instead |
| --- | --- |
| [Tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md) | When each option owns a dedicated content panel (TabsContent) |
| [RadioGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md) | Form submission choices with multi-line descriptions |
| [Select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md) | More than 5 options or long labels that do not fit in a horizontal pill bar |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move focus to the adjacent segment without changing the selection |
| `Home / End` | Focus the first or last segment |
| `Enter / Space` | Select the focused segment |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### SegmentedControl

Also takes the props of [Base UI Tabs.List](https://base-ui.com/react/components/tabs.md). Narrowed as `Omit<React.ComponentProps<typeof BaseTabs.List>, 'defaultValue' \| 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options?` | `SegmentedOption<T>[]` | — | Option data; or write SegmentedControlItem directly as children |
| `value?` | `T` | — | Selected option (controlled) |
| `defaultValue?` | `T` | — | Initially selected option (uncontrolled) |
| `onValueChange?` | `(value: T, eventDetails: SegmentedControlChangeEventDetails) => void` | — | Called with the value of the option the user picks |
| `size?` | `'sm' \| 'md'` | `'md'` | Item height: sm 28px, md 32px |
| `dark?` | `boolean` | `false` | On a dark background |
| `className?` | `string` | — | Goes on the pill track; change width, background and corner radius here |

### SegmentedControlItem

Also takes the props of [Base UI Tabs.Tab](https://base-ui.com/react/components/tabs.md).

### SegmentedControlBadge

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### Types

**`SegmentedOption`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `T` | Yes |
| `label` | `React.ReactNode` | Yes |
| `icon` | `React.ReactNode` | No |
| `badge` | `React.ReactNode` | No |

- `SegmentedControlChangeEventDetails` = `BaseTabs.Root.ChangeEventDetails`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-active` | Present on the active segment item |
| `data-disabled` | Present when the segment item is disabled |

### CSS Variables

- `--active-tab-left`
- `--active-tab-width`

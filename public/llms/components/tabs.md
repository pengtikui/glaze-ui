# Tabs

> Tabbed interface for switching between content views.

- Install: `npx shadcn@latest add @glaze/tabs`
- Import from: `@/components/ui/tabs`
- Exports: `Tabs`, `TabsList`, `TabsIndicator`, `TabsTrigger`, `TabsContent`
- Built on: `@base-ui/react/tabs` ([Base UI docs](https://base-ui.com/react/components/tabs.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tabs.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tabs-demo.json

## Usage

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="metrics">Metrics</TabsTrigger>
        <TabsTrigger value="logs">Logs</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Overview content</TabsContent>
      <TabsContent value="metrics">Metrics content</TabsContent>
      <TabsContent value="logs">Logs content</TabsContent>
    </Tabs>
  )
}
```

## Examples

### Icons and badges

```tsx
import { ChartLineUpIcon, PulseIcon } from '@phosphor-icons/react'
import { CountBadge } from '@/components/ui/count-badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="activity">
      <TabsList>
        <TabsTrigger value="activity">
          <PulseIcon size={15} weight="bold" />
          <span>Live monitoring</span>
        </TabsTrigger>
        <TabsTrigger value="alerts">
          <ChartLineUpIcon size={15} weight="bold" />
          <span>Alerts</span>
          <CountBadge count={3} hue="coral" />
        </TabsTrigger>
      </TabsList>
      <TabsContent value="activity">Live monitoring panel</TabsContent>
      <TabsContent value="alerts">Alerts panel</TabsContent>
    </Tabs>
  )
}
```

### Controlled

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  const [tab, setTab] = React.useState('overview')
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" onClick={() => setTab('logs')}>View logs</Button>
      <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview panel</TabsContent>
        <TabsContent value="logs">Logs panel</TabsContent>
      </Tabs>
    </div>
  )
}
```

### Disabled tab

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="code">
      <TabsList>
        <TabsTrigger value="code">Code</TabsTrigger>
        <TabsTrigger value="docs">Docs</TabsTrigger>
        <TabsTrigger value="billing" disabled>Billing (no access)</TabsTrigger>
      </TabsList>
      <TabsContent value="code">Code content</TabsContent>
      <TabsContent value="docs">Docs content</TabsContent>
    </Tabs>
  )
}
```

### Vertical tabs and preserved state

Set orientation="vertical" for vertical tabs; add keepMounted to TabsContent to preserve input state when switching.

```tsx
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="general" orientation="vertical" className="flex-row gap-4">
      <TabsList className="flex-col items-stretch rounded-inner">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="network">Network</TabsTrigger>
      </TabsList>
      <div className="flex-1">
        <TabsContent value="general" keepMounted className="mt-0">
          <Input placeholder="Kept when you switch tabs" />
        </TabsContent>
        <TabsContent value="network" keepMounted className="mt-0">
          HTTP/3 enabled.
        </TabsContent>
      </div>
    </Tabs>
  )
}
```

## When to Use & Alternatives

- Switch between mutually exclusive content panels (TabsContent) within the same page

| Alternative | When to Choose It Instead |
| --- | --- |
| [SegmentedControl](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md) | Switching filters or chart timeframes without a TabsContent of their own |
| [Accordion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/accordion.md) | Vertically stacked sections that can be expanded together for comparison |
| [Sidebar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sidebar.md) | App-level multi-page route navigation |
| [Carousel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/carousel.md) | Swiping through a set of similar items |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move focus between horizontal tabs |
| `Home / End` | Jump to the first or last tab |
| `Enter / Space` | Activate the focused tab (in manual activation mode) |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Tabs

Also takes the props of [Base UI Tabs.Root](https://base-ui.com/react/components/tabs.md).

### TabsList

Also takes the props of [Base UI Tabs.List](https://base-ui.com/react/components/tabs.md).

### TabsIndicator

Also takes the props of [Base UI Tabs.Indicator](https://base-ui.com/react/components/tabs.md).

### TabsTrigger

Also takes the props of [Base UI Tabs.Tab](https://base-ui.com/react/components/tabs.md).

### TabsContent

Also takes the props of [Base UI Tabs.Panel](https://base-ui.com/react/components/tabs.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-active` | Present on the active tab trigger |
| `data-orientation` | Layout orientation (horizontal | vertical) |

### CSS Variables

- `--active-tab-left`
- `--active-tab-width`
- `--glaze-dur-base`

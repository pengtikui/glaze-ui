# TopologyGroup

> Grouping container for nodes such as VPCs, availability zones, and racks.

- Install: `npx shadcn@latest add @glaze/topology-group`
- Import from: `@/components/ui/topology-group`
- Exports: `TopologyGroupSurface`, `TopologyGroupHeader`, `TopologyGroupCollapseTrigger`, `TopologyGroupBadge`, `TopologyGroupTitle`, `TopologyGroupDescription`, `TopologyGroupSummary`, `TopologyGroupContent`, `TopologyGroup`
- npm dependencies: `@phosphor-icons/react`, `@xyflow/react`, `cn`
- Registry dependencies: `@glaze/hue-tag`, `@glaze/status-dot`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-group.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-group-demo.json

## Usage

```tsx
import {
  TopologyGroupBadge,
  TopologyGroupContent,
  TopologyGroupDescription,
  TopologyGroupHeader,
  TopologyGroupSummary,
  TopologyGroupSurface,
  TopologyGroupTitle,
} from '@/components/ui/topology-group'
import {
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'

export function Example() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <TopologyGroupSurface kind="az" hue="accent" className="min-h-[168px]">
        <TopologyGroupHeader>
          <TopologyGroupBadge>AZ-A</TopologyGroupBadge>
          <TopologyGroupTitle>Zone AZ-A · Core</TopologyGroupTitle>
          <TopologyGroupDescription>10.20.1.0/24</TopologyGroupDescription>
          <TopologyGroupSummary>4 nodes online</TopologyGroupSummary>
        </TopologyGroupHeader>
        <TopologyGroupContent>
          <TopologyNodeCard kind="service" hue="accent" density="compact" className="w-full">
            <TopologyNodeHeader>
              <TopologyNodeIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>Auth Service</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>k8s · 6 pods</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>
        </TopologyGroupContent>
      </TopologyGroupSurface>

      <TopologyGroupSurface kind="vlan" hue="peach" status="warning" className="min-h-[168px]">
        <TopologyGroupHeader>
          <TopologyGroupBadge>VLAN 20</TopologyGroupBadge>
          <TopologyGroupTitle>Server subnet</TopologyGroupTitle>
          <TopologyGroupDescription>192.168.20.0/24</TopologyGroupDescription>
          <TopologyGroupSummary>1 node alerting</TopologyGroupSummary>
        </TopologyGroupHeader>
        <TopologyGroupContent>
          <TopologyNodeCard kind="nas" hue="peach" status="warning" density="compact" className="w-full">
            <TopologyNodeHeader>
              <TopologyNodeIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>Primary storage NAS</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>192.168.20.20 · 49°C</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>
        </TopologyGroupContent>
      </TopologyGroupSurface>
    </div>
  )
}
```

## Examples

### Collapse

```tsx
import * as React from 'react'
import {
  TopologyGroupBadge,
  TopologyGroupCollapseTrigger,
  TopologyGroupContent,
  TopologyGroupDescription,
  TopologyGroupHeader,
  TopologyGroupSummary,
  TopologyGroupSurface,
  TopologyGroupTitle,
} from '@/components/ui/topology-group'
import {
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'
import type { TopologyNodeKind } from '@/lib/topology'

const items: { label: string; subtitle: string; kind: TopologyNodeKind }[] = [
  { label: 'Orders DB', subtitle: 'PostgreSQL 16', kind: 'database' },
  { label: 'Inventory cache', subtitle: 'Redis · 6 shards', kind: 'cache' },
  { label: 'Order events', subtitle: 'Kafka · 24 partitions', kind: 'queue' },
]

export function Example() {
  const [collapsed, setCollapsed] = React.useState(true)
  return (
    <TopologyGroupSurface kind="subnet" hue="peach" collapsed={collapsed} className="h-auto w-[264px]">
      <TopologyGroupHeader>
        <TopologyGroupCollapseTrigger onClick={() => setCollapsed((v) => !v)} />
        <TopologyGroupBadge />
        <TopologyGroupTitle>Data tier</TopologyGroupTitle>
        <TopologyGroupDescription>10.20.3.0/24</TopologyGroupDescription>
        <TopologyGroupSummary>3 nodes</TopologyGroupSummary>
      </TopologyGroupHeader>
      {!collapsed && (
        <TopologyGroupContent className="flex flex-col gap-2">
          {items.map((item) => (
            <TopologyNodeCard key={item.label} kind={item.kind} density="compact" className="w-full">
              <TopologyNodeHeader>
                <TopologyNodeIcon />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <TopologyNodeTitle>{item.label}</TopologyNodeTitle>
                    <TopologyNodeStatusDot />
                  </div>
                  <TopologyNodeDescription>{item.subtitle}</TopologyNodeDescription>
                </div>
              </TopologyNodeHeader>
            </TopologyNodeCard>
          ))}
        </TopologyGroupContent>
      )}
    </TopologyGroupSurface>
  )
}
```

### Faulted, selected, dimmed, and default summaries

TopologyGroupBadge and TopologyGroupSummary generate default labels from kind and status when children is omitted.

```tsx
import {
  TopologyGroupBadge,
  TopologyGroupHeader,
  TopologyGroupSummary,
  TopologyGroupSurface,
  TopologyGroupTitle,
} from '@/components/ui/topology-group'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <TopologyGroupSurface kind="cluster" status="error" selected className="min-h-32">
        <TopologyGroupHeader>
          <TopologyGroupBadge />
          <TopologyGroupTitle>US West inference cluster</TopologyGroupTitle>
          <TopologyGroupSummary />
        </TopologyGroupHeader>
      </TopologyGroupSurface>
      <TopologyGroupSurface kind="rack" hue="aqua" dimmed className="min-h-32">
        <TopologyGroupHeader>
          <TopologyGroupBadge />
          <TopologyGroupTitle>A03 spare rack</TopologyGroupTitle>
          <TopologyGroupSummary />
        </TopologyGroupHeader>
      </TopologyGroupSurface>
    </div>
  )
}
```

## API Reference

### TopologyGroupSurface

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind?` | `TopologyGroupKind` | `'zone'` | Group type; sets the default color and label |
| `hue?` | `Hue` | — | Color; defaults to the group type's color |
| `status?` | `Status` | `'normal'` | Aggregate status of the area; switches to orange or red when degraded or down |
| `selected?` | `boolean` | `false` | Selected |
| `dimmed?` | `boolean` | `false` | Dimmed during path tracing or filtering |
| `collapsed?` | `boolean` | `false` | Collapsed: only the header remains |

### TopologyGroupHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyGroupCollapseTrigger

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### TopologyGroupBadge

Also takes the props of [HueTag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md).

### TopologyGroupTitle

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### TopologyGroupDescription

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### TopologyGroupSummary

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyGroupContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyGroup

No props.

### Types

**`TopologyGroupContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | `TopologyGroupKind` | Yes | — |
| `hue` | `Hue` | Yes | Color already adjusted for status |
| `status` | `Status` | Yes | — |
| `collapsed` | `boolean` | Yes | — |

- `TopologyGroupProps` = `NodeProps<TopologyGroupItem>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-kind` | Group type (vpc | az | subnet | cluster | vlan | rack | zone) |
| `data-status` | Aggregated group health status |
| `data-collapsed` | Present when the group is collapsed |
| `data-selected` | Present when the group is selected |
| `data-dimmed` | Present when dimmed during path tracing or filtering |

### CSS Variables

- `--radius-tile`

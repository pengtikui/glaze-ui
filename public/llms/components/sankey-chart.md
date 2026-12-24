# SankeyChart

> Sankey diagram visualizing node flows and proportional band widths.

- Install: `npx shadcn@latest add @glaze/sankey-chart`
- Import from: `@/components/ui/sankey-chart`
- Exports: `SankeyChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sankey-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sankey-chart-demo.json

## Usage

```tsx
import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      nodes={[
        { name: 'Organic search' },
        { name: 'Community' },
        { name: 'Paid ads' },
        { name: 'Started trial' },
        { name: 'Bounced' },
        { name: 'Stayed free' },
        { name: 'Pro' },
        { name: 'Enterprise' },
      ]}
      links={[
        { source: 0, target: 3, value: 360 },
        { source: 0, target: 4, value: 160 },
        { source: 1, target: 3, value: 240 },
        { source: 1, target: 4, value: 80 },
        { source: 2, target: 3, value: 100 },
        { source: 2, target: 4, value: 60 },
        { source: 3, target: 5, value: 490 },
        { source: 3, target: 6, value: 150 },
        { source: 3, target: 7, value: 60 },
      ]}
      valueFormatter={(v) => `${v} users`}
    />
  )
}
```

## Examples

### Node sizing and budget flow

Control node width and spacing with nodeWidth and nodePadding; nodes without hue are colored automatically.

```tsx
import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      nodeWidth={16}
      nodePadding={28}
      valueFormatter={(v) => `$${v}K`}
      nodes={[
        { name: 'R&D budget' },
        { name: 'Infrastructure' },
        { name: 'Models' },
        { name: 'Product engineering' },
        { name: 'Compute' },
        { name: 'Storage & network' },
      ]}
      links={[
        { source: 0, target: 1, value: 420 },
        { source: 0, target: 2, value: 360 },
        { source: 0, target: 3, value: 220 },
        { source: 1, target: 4, value: 260 },
        { source: 1, target: 5, value: 160 },
        { source: 2, target: 4, value: 240 },
      ]}
    />
  )
}
```

### Dark background

```tsx
import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      tone="ink"
      valueFormatter={(v) => `${v} GB/s`}
      nodes={[
        { name: 'Public ingress' },
        { name: 'CDN hit' },
        { name: 'Origin gateway' },
      ]}
      links={[
        { source: 0, target: 1, value: 680 },
        { source: 0, target: 2, value: 320 },
      ]}
    />
  )
}
```

### Aligned by depth

align="left" keeps each node at its own depth instead of pushing it to the right.

```tsx
import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      align="left"
      linkCurvature={0.62}
      nodes={[
        { name: 'Home' },
        { name: 'Search' },
        { name: 'Product page' },
        { name: 'Exit', color: 'var(--glaze-n400)' },
        { name: 'Ordered', hue: 'mint' },
      ]}
      links={[
        { source: 0, target: 1, value: 420 },
        { source: 0, target: 3, value: 180 },
        { source: 1, target: 2, value: 320 },
        { source: 1, target: 3, value: 100 },
        { source: 2, target: 4, value: 210 },
      ]}
    />
  )
}
```

## When to Use & Alternatives

- Multi-stage, multi-branch traffic, funds, or energy flows where volume is conserved across nodes

| Alternative | When to Choose It Instead |
| --- | --- |
| [FunnelChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/funnel-chart.md) | Single linear conversion pipeline without branching |
| [TopologyCanvas](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-canvas.md) | Zoomable, draggable system architecture graph rather than proportional flows |

## Keyboard & Reduced Motion

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### SankeyChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `readonly SankeyNodeData[]` | — | Nodes of the diagram |
| `links` | `readonly SankeyLinkData[]` | — | Flows between nodes; source and target are indexes into nodes |
| `tone?` | `TileTone` | — | Card tone behind the chart, for matching text and grid colors |
| `nodeWidth?` | `number` | `12` | Width of each node in px |
| `nodePadding?` | `number` | `20` | Vertical gap between nodes of a column in px |
| `align?` | `'justify' \| 'left'` | `'justify'` | `justify` moves end nodes to the right edge, `left` keeps each node at its own depth |
| `sort?` | `boolean` | `true` | Sorts the nodes of a column to reduce crossings; false keeps the given order |
| `linkCurvature?` | `number` | `0.5` | Curvature of the links, from 0 (straight) to 1 |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `onNodeClick?` | `(node: SankeyNodeData, index: number) => void` | — | Called with the node when it is clicked |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats the values next to nodes and in the tooltip |

### Types

**`SankeyNodeData`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `hue` | `Hue` | No |
| `color` | `string` | No |

**`SankeyLinkData`**

| Field | Type | Required |
| --- | --- | --- |
| `source` | `number` | Yes |
| `target` | `number` | Yes |
| `value` | `number` | Yes |

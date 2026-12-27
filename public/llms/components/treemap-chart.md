# TreemapChart

> Proportional area treemap for cost, storage, and sector breakdown.

- Install: `npx shadcn@latest add @glaze/treemap-chart`
- Import from: `@/components/ui/treemap-chart`
- Exports: `TreemapChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/breadcrumb`, `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/treemap-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/treemap-chart-demo.json

## Usage

```tsx
import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      data={[
        { name: 'GPU inference', size: 420 },
        { name: 'Object storage', size: 260 },
        { name: 'Edge bandwidth', size: 190 },
      ]}
      valueFormatter={(v) => `$${v}`}
    />
  )
}
```

## Examples

### Nested groups and custom dataKey

Build hierarchical groups with children and specify the value field with dataKey; items without hue cycle through hues automatically.

```tsx
import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      dataKey="gb"
      valueFormatter={(v) => `${v} GB`}
      data={[
        {
          name: 'Databases',
          children: [
            { name: 'Orders primary', gb: 320 },
            { name: 'Analytics replica', gb: 210 },
          ],
        },
        {
          name: 'Object storage',
          children: [
            { name: 'Media', gb: 280 },
            { name: 'Cold backups', gb: 160 },
          ],
        },
      ]}
    />
  )
}
```

### Dark background and highlighted cells

Use tone="ink" on dark surfaces and pass color on individual items for solid-fill emphasis.

```tsx
import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      tone="ink"
      data={[
        { name: 'Inference compute', size: 480, color: 'var(--glaze-accent-500)' },
        { name: 'Vector search', size: 220 },
        { name: 'Bandwidth', size: 170 },
      ]}
      valueFormatter={(v) => `$${v}K`}
    />
  )
}
```

### Drill down

Click a group to open it; the breadcrumb leads back.

```tsx
import { TreemapChart, type TreemapNode } from '@/components/ui/treemap-chart'

const data: TreemapNode[] = [
  {
    name: 'Engineering',
    hue: 'accent',
    children: [
      { name: 'People', size: 420 },
      { name: 'Cloud', size: 180 },
      { name: 'Tools', size: 60 },
    ],
  },
  {
    name: 'Marketing',
    hue: 'aqua',
    children: [
      { name: 'Paid ads', size: 260 },
      { name: 'Events', size: 90 },
    ],
  },
  { name: 'Admin', hue: 'peach', children: [{ name: 'Rent', size: 150 }, { name: 'Travel', size: 50 }] },
]

export function Example() {
  return (
    <TreemapChart drilldown data={data} valueFormatter={(v) => `$${v}K`} />
  )
}
```

## When to Use & Alternatives

- Comparing proportional volume across many categories in a compact rectangle (disk usage, budget breakdown, category revenue)

| Alternative | When to Choose It Instead |
| --- | --- |
| [PieChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/pie-chart.md) | 6 or fewer categories where a donut chart is easier to scan |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Exact rankings and direct length comparisons |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | Focus a group or a clickable cell |
| `Enter / Space` | Open the group or activate the focused cell |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### TreemapChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly TreemapNode[]` | — | Top-level items; an item with children is a group |
| `dataKey?` | `string` | `'size'` | Value key, defaults to size |
| `tone?` | `TileTone` | — | Card tone that sets the gap color; follows the enclosing Tile when omitted |
| `drilldown?` | `boolean` | `false` | Shows one level at a time; clicking a group opens it, the breadcrumb leads back |
| `rootLabel?` | `string` | `'All'` | First breadcrumb, for the top level |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats values in the cells and tooltip |
| `onNodeClick?` | `(node: TreemapNode) => void` | — | Called with the item when a cell is clicked |
| `animate?` | `boolean` | `true` | Animates the cells; always off when the user prefers reduced motion |

### Types

**`TreemapNode`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `size` | `number` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |
| `children` | `TreemapNode[]` | No |

**`ResolvedNodeStyle`**

| Field | Type | Required |
| --- | --- | --- |
| `fill` | `string` | Yes |
| `titleColor` | `string` | Yes |
| `valueColor` | `string` | Yes |
| `dotColor` | `string` | Yes |

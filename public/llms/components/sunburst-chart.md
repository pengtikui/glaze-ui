# SunburstChart

> Rings of nested categories; each ring outward splits the segments of the ring before it.

- Install: `npx shadcn@latest add @glaze/sunburst-chart`
- Import from: `@/components/ui/sunburst-chart`
- Exports: `SunburstChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sunburst-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sunburst-chart-demo.json

## Usage

```tsx
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

const data: SunburstNode[] = [
  {
    name: 'Housing',
    children: [
      { name: 'Rent', value: 4200 },
      { name: 'Utilities', value: 460 },
      { name: 'Building fees', value: 320 },
    ],
  },
  {
    name: 'Food',
    children: [
      { name: 'Groceries', value: 1500 },
      { name: 'Takeout', value: 980 },
    ],
  },
  {
    name: 'Transport',
    children: [
      { name: 'Subway', value: 360 },
      { name: 'Taxi', value: 520 },
    ],
  },
  {
    name: 'Leisure',
    children: [
      { name: 'Movies', value: 240 },
      { name: 'Gym', value: 600 },
    ],
  },
]

export function Example() {
  return (
    <SunburstChart
      data={data}
      centerValue="¥9,180"
      centerLabel="Spent this month"
      valueFormatter={(v) => `¥${Number(v).toLocaleString('en-US')}`}
    />
  )
}
```

## Examples

### Three levels

Set hue on any level and the levels below keep its color family.

```tsx
import { SunburstChart } from '@/components/ui/sunburst-chart'

export function Example() {
  return (
    <SunburstChart
      className="h-88"
      innerRadius={34}
      data={[
        {
          name: 'East',
          hue: 'accent',
          children: [
            { name: 'Shanghai', children: [{ name: 'Xuhui', value: 42 }, { name: 'Pudong', value: 58 }] },
            { name: 'Hangzhou', children: [{ name: 'Xihu', value: 36 }, { name: 'Binjiang', value: 28 }] },
          ],
        },
        {
          name: 'South',
          hue: 'aqua',
          children: [
            { name: 'Shenzhen', children: [{ name: 'Nanshan', value: 46 }, { name: 'Futian', value: 30 }] },
            { name: 'Guangzhou', value: 40 },
          ],
        },
        { name: 'North', hue: 'peach', children: [{ name: 'Beijing', value: 62 }, { name: 'Tianjin', value: 24 }] },
      ]}
    />
  )
}
```

### Half circle

```tsx
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

const data: SunburstNode[] = [
  {
    name: 'Housing',
    children: [
      { name: 'Rent', value: 4200 },
      { name: 'Utilities', value: 460 },
      { name: 'Building fees', value: 320 },
    ],
  },
  {
    name: 'Food',
    children: [
      { name: 'Groceries', value: 1500 },
      { name: 'Takeout', value: 980 },
    ],
  },
  {
    name: 'Transport',
    children: [
      { name: 'Subway', value: 360 },
      { name: 'Taxi', value: 520 },
    ],
  },
  {
    name: 'Leisure',
    children: [
      { name: 'Movies', value: 240 },
      { name: 'Gym', value: 600 },
    ],
  },
]

export function Example() {
  return (
    <SunburstChart
      className="aspect-auto h-64 w-full"
      data={data}
      startAngle={0}
      endAngle={180}
    />
  )
}
```

### Dark background

```tsx
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

const data: SunburstNode[] = [
  {
    name: 'Housing',
    children: [
      { name: 'Rent', value: 4200 },
      { name: 'Utilities', value: 460 },
      { name: 'Building fees', value: 320 },
    ],
  },
  {
    name: 'Food',
    children: [
      { name: 'Groceries', value: 1500 },
      { name: 'Takeout', value: 980 },
    ],
  },
  {
    name: 'Transport',
    children: [
      { name: 'Subway', value: 360 },
      { name: 'Taxi', value: 520 },
    ],
  },
  {
    name: 'Leisure',
    children: [
      { name: 'Movies', value: 240 },
      { name: 'Gym', value: 600 },
    ],
  },
]

export function Example() {
  return (
    <SunburstChart tone="ink" data={data} centerLabel="Spending" />
  )
}
```

### Click to select

onNodeClick returns the clicked segment.

```tsx
import * as React from 'react'
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

const data: SunburstNode[] = [
  {
    name: 'Housing',
    children: [
      { name: 'Rent', value: 4200 },
      { name: 'Utilities', value: 460 },
      { name: 'Building fees', value: 320 },
    ],
  },
  {
    name: 'Food',
    children: [
      { name: 'Groceries', value: 1500 },
      { name: 'Takeout', value: 980 },
    ],
  },
  {
    name: 'Transport',
    children: [
      { name: 'Subway', value: 360 },
      { name: 'Taxi', value: 520 },
    ],
  },
  {
    name: 'Leisure',
    children: [
      { name: 'Movies', value: 240 },
      { name: 'Gym', value: 600 },
    ],
  },
]

const total = (node: SunburstNode): number =>
  node.children?.reduce((sum, child) => sum + total(child), 0) ?? node.value ?? 0

export function Example() {
  const [node, setNode] = React.useState<SunburstNode>(data[0]!)
  return (
    <SunburstChart
      data={data}
      centerValue={`¥${total(node).toLocaleString('en-US')}`}
      centerLabel={node.name}
      onNodeClick={setNode}
    />
  )
}
```

## When to Use & Alternatives

- Two or three levels of categories where the whole and each breakdown matter (expenses, organizations, product lines)

| Alternative | When to Choose It Instead |
| --- | --- |
| [PieChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/pie-chart.md) | A single level, or just an inner and an outer ring |
| [TreemapChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/treemap-chart.md) | Many categories, or a need to open the next level |

## API Reference

### SunburstChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly SunburstNode[]` | — | Items of the innermost ring; `children` form the next ring outward |
| `tone?` | `TileTone` | — | Tone of the card the chart sits on; picks matching axis, grid and text colors |
| `innerRadius?` | `number` | `44` | Radius of the hole in px |
| `startAngle?` | `number` | `90` | Where the first segment starts, in degrees; 90 is the top |
| `endAngle?` | `number` | `450` | Where the rings end, in degrees; `startAngle` plus 360 is a full circle |
| `centerValue?` | `React.ReactNode` | — | Main value in the center |
| `centerLabel?` | `React.ReactNode` | — | Caption below the center value |
| `showLabels?` | `boolean` | `true` | Names on the segments that have room for them |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats a value in the tooltip; receives the value and the item name |
| `onNodeClick?` | `(node: SunburstNode) => void` | — | Called with the item when a segment is clicked |

### Types

**`SunburstNode`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `value` | `number` | No | Value of a leaf; a node with children uses the sum of its children |
| `hue` | `Hue` | No | Color family of the node and everything below it |
| `children` | `SunburstNode[]` | No | — |

**`ResolvedNode`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `value` | `number` | Yes |
| `fill` | `string` | Yes |
| `ink` | `string` | Yes |
| `path` | `string[]` | Yes |
| `source` | `SunburstNode` | Yes |
| `children` | `ResolvedNode[]` | No |

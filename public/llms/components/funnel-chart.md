# FunnelChart

> Stage conversion funnel with step-to-step conversion rates.

- Install: `npx shadcn@latest add @glaze/funnel-chart`
- Import from: `@/components/ui/funnel-chart`
- Exports: `FunnelChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/funnel-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/funnel-chart-demo.json

## Usage

```tsx
import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      showConversion
      hue="accent"
      steps={[
        { label: 'Visited landing page', value: 12480 },
        { label: 'Started trial', value: 4860 },
        { label: 'First deploy', value: 2180 },
        { label: 'Subscribed', value: 740 },
      ]}
    />
  )
}
```

## Examples

### Centered layout

```tsx
import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      variant="centered"
      steps={[
        { label: 'Leads', value: 820 },
        { label: 'Demo', value: 490 },
        { label: 'Proposal', value: 240 },
        { label: 'Closed won', value: 128 },
      ]}
    />
  )
}
```

### Custom display text and dark background

Steps accept displayValue and explicit pct; use tone="ink" on dark tiles.

```tsx
import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      tone="ink"
      variant="centered"
      showConversion
      hue="accent"
      steps={[
        { label: 'Pipeline', displayValue: '$480K', pct: 100 },
        { label: 'In POC', displayValue: '$290K', pct: 60 },
        { label: 'Legal review', displayValue: '$165K', pct: 34 },
        { label: 'Paid', displayValue: '$128K', pct: 27 },
      ]}
    />
  )
}
```

### Trapezoid funnel

```tsx
import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      variant="trapezoid"
      steps={[
        { label: 'Viewed product', value: 12480, displayValue: '12,480' },
        { label: 'Added to cart', value: 5210, displayValue: '5,210' },
        { label: 'Placed order', value: 2860, displayValue: '2,860' },
        { label: 'Paid', value: 2390, displayValue: '2,390' },
      ]}
    />
  )
}
```

## When to Use & Alternatives

- Strictly monotonic stage conversion analysis (Visit → Sign up → Trial → Paid) with automatic step conversion rates

| Alternative | When to Choose It Instead |
| --- | --- |
| [SankeyChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sankey-chart.md) | Flows with branching, loops, or multiple converging sources |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Independent categories without sequential drop-off |

## Keyboard & Reduced Motion

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### FunnelChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `readonly FunnelStep[]` | — | Stages of the funnel, from first to last |
| `hue?` | `Hue` | — | Default single hue; falls back to the card's main color or the categorical palette when omitted |
| `variant?` | `'bars' \| 'centered' \| 'trapezoid'` | `'bars'` | `bars`: left-aligned progress bars; `centered`: centered bars; `trapezoid`: a classic funnel with sloped sides |
| `showConversion?` | `boolean` | `false` | Shows step-to-step conversion rates between steps |
| `tone?` | `TileTone` | — | Card tone behind the chart, for matching text and grid colors |
| `animate?` | `boolean` | `true` | Entrance animation of the `trapezoid` variant |

### Types

**`FunnelStep`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `value` | `number` | No | Raw value; pass this, pct, or both |
| `displayValue` | `React.ReactNode` | No | Custom display text (e.g. "12,480") |
| `pct` | `number` | No | Percentage 0..100; derived from the first step's value when omitted |
| `hue` | `Hue` | No | — |
| `color` | `string` | No | — |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-variant` | Layout style (bars | centered) |

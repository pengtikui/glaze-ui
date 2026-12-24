# BulletChart

> Bullet chart with three qualitative ranges and a target marker for SLOs and quotas.

- Install: `npx shadcn@latest add @glaze/bullet-chart`
- Import from: `@/components/ui/bullet-chart`
- Exports: `BulletChart`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/bullet-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/bullet-chart-demo.json

## Usage

```tsx
import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      items={[
        { label: 'API uptime', value: 99.94, target: 99.9, max: 100, unit: '%' },
        { label: 'Cache hit rate', value: 76, target: 80, max: 100, unit: '%' },
      ]}
    />
  )
}
```

## Examples

### Uniform hue, auto ranges, and over-target values

Set hue at the chart level for uniform bar colors; ranges and max are inferred when omitted, supporting over-target values and items without targets.

```tsx
import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      hue="sky"
      items={[
        { label: 'New bookings', value: 118, target: 100, unit: 'K' },
        { label: 'First-contact resolution', value: 84, target: 88, unit: '%' },
        { label: 'Monthly active teams', value: 640, max: 800, unit: '' },
      ]}
    />
  )
}
```

### Dark background

```tsx
import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      tone="ink"
      items={[
        { label: 'Edge node uptime', subtitle: 'SLA 99.9%', value: 99.95, target: 99.9, max: 100, unit: '%' },
        { label: 'Cache hit rate', subtitle: 'Static assets', value: 91, target: 95, max: 100, unit: '%' },
      ]}
    />
  )
}
```

## When to Use & Alternatives

- Compact single-row KPI tracking showing actual value, target benchmark line, and threshold bands together

| Alternative | When to Choose It Instead |
| --- | --- |
| [Meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md) | Simple single utilization bar without target markers or background bands |
| [RadialChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radial-chart.md) | Standalone large gauge visual occupying its own tile |

## Keyboard & Reduced Motion

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### BulletChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly BulletItem[]` | — | One row per metric, in display order |
| `hue?` | `Hue` | `'accent'` | Bar color for items without their own hue |
| `tone?` | `TileTone` | — | Card tone behind the chart, for matching text and grid colors |

### Types

**`BulletItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `value` | `number` | Yes | Current actual value |
| `target` | `number` | No | Target value (rendered as a vertical tick) |
| `max` | `number` | No | Scale maximum, defaults to max(ranges, value, target) |
| `ranges` | `readonly [number, number, number]` | No | Thresholds of the three background bands [low, mid, high], e.g. [60, 85, 100] |
| `unit` | `string` | No | Unit or suffix, e.g. "%" / "ms" |
| `hue` | `Hue` | No | — |
| `subtitle` | `string` | No | Subtitle or extra note |

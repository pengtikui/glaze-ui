# RadialChart

> Multi-ring radial progress chart and semi-circular gauge.

- Install: `npx shadcn@latest add @glaze/radial-chart`
- Import from: `@/components/ui/radial-chart`
- Exports: `RadialChart`, `GaugeChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radial-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radial-chart-demo.json

## Usage

```tsx
import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return <GaugeChart value={78} label="Bandwidth" />
}
```

## Examples

### Gauge variants

variant accepts semicircle or ring.

```tsx
import { GaugeChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <GaugeChart value={92} variant="ring" hue="mint" label="Health" unit="%" subLabel="Excellent" />
      <GaugeChart value={68} variant="ring" label="CPU load" unit="%" />
      <GaugeChart value={88} variant="semicircle" hue="coral" label="Storage" unit="%" />
    </div>
  )
}
```

### Dark background

```tsx
import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      tone="ink"
      centerValue="91%"
      centerLabel="Q4 OKRs"
      showLegend
      data={[
        { name: 'Revenue', value: 96 },
        { name: 'New customers', value: 92 },
      ]}
    />
  )
}
```

### Custom range, arc angles, and gauge tooltip

RadialChart supports startAngle, endAngle, max, and barSize; GaugeChart supports valueText, showTooltip, and dark tones.

```tsx
import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <RadialChart
        startAngle={225}
        endAngle={-45}
        max={500}
        barSize={10}
        centerValue="384 GB"
        centerLabel="Object storage"
        valueFormatter={(v) => `${v} / 500 GB`}
        data={[
          { name: 'US East', value: 410 },
          { name: 'US West', value: 360 },
        ]}
      />
      <GaugeChart
        value={742}
        max={850}
        valueText="742"
        subLabel="Excellent"
        label="Security score"
        barSize={14}
        showTooltip
      />
    </div>
  )
}
```

### Single stacked ring

```tsx
import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      stacked
      showLegend
      innerRadius="70%"
      barSize={18}
      centerValue="68%"
      centerLabel="Used"
      data={[
        { name: 'Photos', value: 34 },
        { name: 'Apps', value: 22, hue: 'aqua' },
        { name: 'System', value: 12, hue: 'peach' },
      ]}
    />
  )
}
```

### Names on the rings

```tsx
import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      className="h-64"
      showLabels
      barSize={20}
      startAngle={90}
      endAngle={-180}
      data={[
        { name: 'Stand', value: 62, hue: 'aqua' },
        { name: 'Exercise', value: 78, hue: 'mint' },
        { name: 'Events', value: 91, hue: 'coral' },
      ]}
    />
  )
}
```

## When to Use & Alternatives

- Circular goal-completion rings or semi-circular gauges (GaugeChart) for one or more targets

| Alternative | When to Choose It Instead |
| --- | --- |
| [PieChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/pie-chart.md) | Category shares summing to 100% |
| [Progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md) | Simple linear progress bar inside lists or forms |
| [BulletChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bullet-chart.md) | Compact single-row target marker with qualitative performance bands |

## Keyboard & Reduced Motion

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### RadialChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `RadialChartItem[]` | — | One ring per item, or one segment each when stacked |
| `max?` | `number` | `100` | Value of a full ring |
| `tone?` | `TileTone` | — | Card tone behind the chart, for matching text and grid colors |
| `startAngle?` | `number` | `90` | Start of the arc in degrees; 0 is at 3 o’clock, counterclockwise |
| `endAngle?` | `number` | `-270` | End of the arc in degrees; below startAngle it runs clockwise |
| `innerRadius?` | `number \| string` | `'36%'` | Inner radius in px or as a percentage string |
| `outerRadius?` | `number \| string` | `'92%'` | Outer radius in px or as a percentage string |
| `barSize?` | `number` | `12` | Thickness of each ring in px |
| `stacked?` | `boolean` | `false` | Joins all items into one ring instead of one ring per item |
| `showLabels?` | `boolean` | `false` | Shows the name at the start of each ring |
| `centerValue?` | `React.ReactNode` | — | Main value in the center |
| `centerLabel?` | `React.ReactNode` | — | Caption below the center value |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `showLegend?` | `boolean` | `false` | Shows the legend below the chart |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats the values in the tooltip |
| `animate?` | `boolean` | `true` | Plays the entrance animation |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. a custom ChartTooltip |

### GaugeChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children' \| 'color'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Current value, clamped between 0 and max |
| `max?` | `number` | `100` | Value that fills the gauge |
| `label?` | `string` | `'Value'` | Name of the gauge, used by screen readers and the tooltip |
| `valueText?` | `React.ReactNode` | — | Replaces the value text shown in the center |
| `unit?` | `string` | — | Unit after the center value; omit to show the value as a percentage of max |
| `subLabel?` | `React.ReactNode` | — | Caption below the value |
| `variant?` | `'semicircle' \| 'ring'` | `'semicircle'` | Semicircle gauge or full progress ring |
| `color?` | `string` | — | Progress color; takes precedence over hue |
| `hue?` | `Hue` | — | Progress color when color is not set |
| `trackColor?` | `string` | — | Track color |
| `tone?` | `TileTone` | — | Card tone behind the chart, for matching text and grid colors |
| `barSize?` | `number` | — | Ring thickness (px) |
| `showTooltip?` | `boolean` | `false` | Shows a tooltip on hover |
| `animate?` | `boolean` | `true` | Plays the entrance animation |

### Types

**`RadialChartItem`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `value` | `number` | Yes |
| `color` | `string` | No |
| `hue` | `Hue` | No |

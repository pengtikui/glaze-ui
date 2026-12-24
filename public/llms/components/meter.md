# Meter

> Usage and quota gauge that shifts color automatically at thresholds.

- Install: `npx shadcn@latest add @glaze/meter`
- Import from: `@/components/ui/meter`
- Exports: `Meter`, `MeterTrack`, `MeterIndicator`, `MeterLabel`, `MeterValue`
- Built on: `@base-ui/react/meter` ([Base UI docs](https://base-ui.com/react/components/meter.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/meter.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/meter-demo.json

## Usage

```tsx
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={42}>
        <MeterLabel>Normal load</MeterLabel>
        <MeterValue>42%</MeterValue>
      </Meter>
      <Meter value={78}>
        <MeterLabel>Warning level</MeterLabel>
        <MeterValue>78%</MeterValue>
      </Meter>
      <Meter value={94}>
        <MeterLabel>Critical</MeterLabel>
        <MeterValue>94%</MeterValue>
      </Meter>
    </div>
  )
}
```

## Examples

### Threshold colors

Defaults to hue="auto", shifting color based on the value.

```tsx
import * as React from 'react'
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [load, setLoad] = React.useState(62)
  return (
    <div className="flex flex-col gap-4">
      <Meter value={load}>
        <MeterLabel>Memory usage</MeterLabel>
        <MeterValue>{`${load}%`}</MeterValue>
      </Meter>
      <Slider value={load} onValueChange={(v) => setLoad(Number(v))}>
        <div className="flex items-center justify-between">
          <SliderLabel>Simulated load</SliderLabel>
          <SliderValue>{([value]) => `${value}%`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}
```

### Custom range and hue

```tsx
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={680} min={0} max={1024} hue="accent">
        <MeterLabel>Object storage quota</MeterLabel>
        <MeterValue>680 / 1,024 GB</MeterValue>
      </Meter>
      <Meter value={36} min={0} max={64} hue="aqua">
        <MeterLabel>Active threads</MeterLabel>
        <MeterValue>36 / 64</MeterValue>
      </Meter>
    </div>
  )
}
```

### Auto percentage and non-zero minimum

MeterValue formats percentages automatically when children is omitted or accepts a render function; min supports non-zero bounds.

```tsx
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={58}>
        <MeterLabel>Disk IOPS usage</MeterLabel>
        <MeterValue />
      </Meter>
      <Meter value={74} min={30} max={95}>
        <MeterLabel>GPU core temp</MeterLabel>
        <MeterValue>{(_formatted, v) => `${v}°C (30–95°C)`}</MeterValue>
      </Meter>
    </div>
  )
}
```

## When to Use & Alternatives

- Static utilization or gauge readings within a known range (storage, CPU level, token quota, risk score)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md) | Ongoing async tasks progressing toward completion |
| [BulletChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bullet-chart.md) | Comparing actuals against a target marker and qualitative range bands |
| [AiContextMeter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-context-meter.md) | AI chat context-window meter with model switching and token breakdown |

## API Reference

### Meter

Also takes the props of [Base UI Meter.Root](https://base-ui.com/react/components/meter.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'auto'` | `'auto'` | Color; auto changes with the ratio: mint below 65%, peach below 85%, coral above |

### MeterTrack

Also takes the props of [Base UI Meter.Track](https://base-ui.com/react/components/meter.md).

### MeterIndicator

Also takes the props of [Base UI Meter.Indicator](https://base-ui.com/react/components/meter.md).

### MeterLabel

Also takes the props of [Base UI Meter.Label](https://base-ui.com/react/components/meter.md).

### MeterValue

Also takes the props of [Base UI Meter.Value](https://base-ui.com/react/components/meter.md). Narrowed as `Omit<React.ComponentProps<typeof BaseMeter.Value>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode \| ((formattedValue: string, value: number) => React.ReactNode)` | — | Displayed text; shows the percentage when omitted |

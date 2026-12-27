# Progress

> Linear, circular, and segmented progress indicators.

- Install: `npx shadcn@latest add @glaze/progress`
- Import from: `@/components/ui/progress`
- Exports: `Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue`, `ProgressRing`, `SegmentedProgress`
- Built on: `@base-ui/react/progress` ([Base UI docs](https://base-ui.com/react/components/progress.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/progress.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/progress-demo.json

## Usage

```tsx
import { Progress, ProgressLabel, ProgressValue, SegmentedProgress } from '@/components/ui/progress'

export function Example() {
  return (
    <div className="flex flex-col gap-5">
      <Progress value={72}>
        <ProgressLabel>Mirror sync progress</ProgressLabel>
        <ProgressValue />
      </Progress>
      <SegmentedProgress
        segments={[
          { value: 42, color: 'var(--glaze-accent-700)', label: 'Compute' },
          { value: 26, color: 'var(--glaze-accent-500)', label: 'Storage' },
          { value: 18, color: 'var(--glaze-accent-300)', label: 'Cache' },
        ]}
      />
    </div>
  )
}
```

## Examples

### Progress ring

```tsx
import { ProgressRing } from '@/components/ui/progress'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ProgressRing aria-label="Completed" value={88} size={72} strokeWidth={7} showValue />
      <ProgressRing aria-label="Upload progress" value={64} size={72} strokeWidth={7} hue="mint" showValue />
      <ProgressRing aria-label="Storage used" value={95} size={72} strokeWidth={7} hue="coral" showValue />
    </div>
  )
}
```

### Indeterminate

Pass value={null} for an indeterminate progress state.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'

export function Example() {
  const [val, setVal] = React.useState(64)
  return (
    <div className="flex flex-col gap-4">
      <Progress value={val} size="lg">
        <ProgressLabel>Upload progress</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={null} size="sm">
        <ProgressLabel>Connecting to remote node…</ProgressLabel>
      </Progress>
      <Button size="sm" onClick={() => setVal((v) => Math.min(100, v + 15))}><bdi dir="ltr">+15%</bdi></Button>
    </div>
  )
}
```

### Custom center content and tile adaptation

ProgressRing supports custom children, max, and hue="ink"; inside dark or pastel tiles it inherits the tile palette when hue is omitted.

```tsx
import { Progress, ProgressLabel, ProgressRing, ProgressValue } from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Tile tone="white" className="flex-row items-center gap-4 p-5">
        <ProgressRing aria-label="Archive quota" value={360} max={500} size={88} strokeWidth={8} hue="ink">
          <div className="flex flex-col items-center leading-tight">
            <span className="font-glaze-display text-lg font-semibold">360</span>
            <span className="text-2xs text-glaze-n600">/ 500 GB</span>
          </div>
        </ProgressRing>
      </Tile>
      <Tile tone="ink" className="gap-3 p-5">
        <Progress value={84}>
          <ProgressLabel>Nightly backup</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={null} size="sm">
          <ProgressLabel>Verifying sync</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Tile>
    </div>
  )
}
```

## When to Use & Alternatives

- In-flight task progress with a clear start and end (upload, build, sync, export), including indeterminate mode

| Alternative | When to Choose It Instead |
| --- | --- |
| [Meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md) | Static quota, capacity usage, or health score rather than an active task |
| [RadialChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radial-chart.md) | Circular progress rings or gauge visuals |
| [Skeleton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/skeleton.md) | Initial page loading placeholders where percentages are not emphasized |

## Keyboard & Reduced Motion

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Progress

Also takes the props of [Base UI Progress.Root](https://base-ui.com/react/components/progress.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `ProgressHue` | — | Bar color; follows the enclosing card's main color when omitted |
| `size?` | `ProgressSize` | `'md'` | Thickness: sm 6px, md 10px, lg 14px |

### ProgressTrack

Also takes the props of [Base UI Progress.Track](https://base-ui.com/react/components/progress.md).

### ProgressIndicator

Also takes the props of [Base UI Progress.Indicator](https://base-ui.com/react/components/progress.md).

### ProgressLabel

Also takes the props of [Base UI Progress.Label](https://base-ui.com/react/components/progress.md).

### ProgressValue

Also takes the props of [Base UI Progress.Value](https://base-ui.com/react/components/progress.md). Narrowed as `Omit<React.ComponentProps<typeof BaseProgress.Value>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode \| ((formattedValue: string \| null, value: number \| null) => React.ReactNode)` | — | Displayed text; shows the percentage when omitted, and a Chinese "In progress" label when indeterminate |

### ProgressRing

Also takes the props of [Base UI Progress.Root](https://base-ui.com/react/components/progress.md). Narrowed as `Omit<React.ComponentProps<typeof BaseProgress.Root>, 'children' \| 'style'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | Inline styles of the ring, merged over its size variable |
| `hue?` | `ProgressHue` | — | Ring color; follows the enclosing card's main color when omitted |
| `size?` | `number` | `64` | Diameter (px) |
| `strokeWidth?` | `number` | `7` | Ring thickness (px) |
| `showValue?` | `boolean` | `false` | Shows the percentage in the center |
| `children?` | `React.ReactNode` | — | Center content; the percentage is hidden when passed |

### SegmentedProgress

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `segments` | `SegmentedProgressSegment[]` | — | Segments from left to right, sized by their share of the total |
| `size?` | `ProgressSize` | `'md'` | Thickness: sm 6px, md 10px, lg 14px |

### Types

**`SegmentedProgressSegment`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `number` | Yes | — |
| `color` | `string` | Yes | Color of this segment, a CSS color value |
| `label` | `string` | No | — |

- `ProgressHue` = `Hue \| 'ink'`
- `ProgressSize` = `'sm' \| 'md' \| 'lg'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-complete` | Present when progress reaches 100% |
| `data-indeterminate` | Present in indeterminate progress state |

### CSS Variables

- `--tile-track`
- `--tile-accent`

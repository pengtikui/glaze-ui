# Slider

> Single-value or range slider control.

- Install: `npx shadcn@latest add @glaze/slider`
- Import from: `@/components/ui/slider`
- Exports: `Slider`, `SliderLabel`, `SliderValue`, `SliderControl`, `SliderTrack`, `SliderIndicator`, `SliderThumb`, `SliderMarks`, `SliderMark`
- Built on: `@base-ui/react/slider` ([Base UI docs](https://base-ui.com/react/components/slider.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/slider.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/slider-demo.json

## Usage

```tsx
import * as React from 'react'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [val, setVal] = React.useState(68)
  const [range, setRange] = React.useState<[number, number]>([25, 78])
  return (
    <div className="flex flex-col gap-5">
      <Slider value={val} onValueChange={(v) => setVal(Number(v))}>
        <div className="flex items-center justify-between">
          <SliderLabel>Brightness</SliderLabel>
          <SliderValue>{([value]) => `${value}%`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
      <Slider value={range} onValueChange={(v) => Array.isArray(v) && setRange([v[0], v[1]])}>
        <div className="flex items-center justify-between">
          <SliderLabel>Alert threshold</SliderLabel>
          <SliderValue>{(values) => values.map((v) => `${v}%`).join(' – ')}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}
```

## Examples

### Live preview

```tsx
import * as React from 'react'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [radius, setRadius] = React.useState(24)
  return (
    <Slider
      value={radius}
      onValueChange={(v) => setRadius(Number(v))}
      min={4}
      max={36}
      step={2}
    >
      <div className="flex items-center justify-between">
        <SliderLabel>Radius</SliderLabel>
        <SliderValue>{([value]) => `${value}px`}</SliderValue>
      </div>
      <SliderControl />
    </Slider>
  )
}
```

### Hues and disabled

```tsx
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Slider defaultValue={82} hue="mint">
        <div className="flex items-center justify-between">
          <SliderLabel>Volume</SliderLabel>
          <SliderValue>{([value]) => `${value}%`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
      <Slider defaultValue={54} hue="coral">
        <SliderLabel>Contrast</SliderLabel>
        <SliderControl />
      </Slider>
      <Slider defaultValue={40} disabled>
        <SliderLabel>Quota limit</SliderLabel>
        <SliderControl />
      </Slider>
    </div>
  )
}
```

### Custom track and thumb

Pass children to SliderControl and style individual parts with className.

```tsx
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/components/ui/slider'

export function Example() {
  return (
    <Slider defaultValue={[20, 65]}>
      <div className="flex items-center justify-between">
        <SliderLabel>Price range</SliderLabel>
        <SliderValue>{(values) => values.map((v) => `¥${v}`).join(' – ')}</SliderValue>
      </div>
      <SliderControl className="h-8">
        <SliderTrack className="h-3">
          <SliderIndicator />
          <SliderThumb index={0} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
          <SliderThumb index={1} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}
```

### Discrete marks

Place SliderMarks and SliderMark beneath the track for clickable discrete stops.

```tsx
import * as React from 'react'
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderMark,
  SliderMarks,
  SliderThumb,
  SliderTrack,
} from '@/components/ui/slider'

const MARKS = ['Fast', 'Balanced', 'Deep', 'Max']

export function Example() {
  const [level, setLevel] = React.useState(1)
  return (
    <Slider value={level} onValueChange={(v) => setLevel(Number(v))} min={0} max={3} step={1}>
      <SliderLabel>Reasoning effort</SliderLabel>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
      <SliderMarks>
        {MARKS.map((label, i) => (
          <SliderMark key={label} active={level === i} onClick={() => setLevel(i)}>
            {label}
          </SliderMark>
        ))}
      </SliderMarks>
    </Slider>
  )
}
```

## When to Use & Alternatives

- Adjusting volume, budget, temperature, or thresholds along a continuous range or marked ticks (SliderMarks)
- Supports single-value and dual-thumb range selection

| Alternative | When to Choose It Instead |
| --- | --- |
| [NumberField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md) | Exact numeric entry or very wide numeric ranges |
| [ScrubSlider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scrub-slider.md) | Rows of values in a parameter panel, with the label and value inside the track |
| [Rating](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rating.md) | Discrete 1–5 star ratings |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / → / ↑ / ↓` | Adjust the value by one step |
| `PageUp / PageDown` | Adjust the value by the large step |
| `Home / End` | Move the thumb to its lowest or highest allowed value |

## API Reference

### Slider

Also takes the props of [Base UI Slider.Root](https://base-ui.com/react/components/slider.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'ink'` | `'accent'` | Color of the filled range |

### SliderLabel

Also takes the props of [Base UI Slider.Label](https://base-ui.com/react/components/slider.md).

### SliderValue

Also takes the props of [Base UI Slider.Value](https://base-ui.com/react/components/slider.md).

### SliderControl

Also takes the props of [Base UI Slider.Control](https://base-ui.com/react/components/slider.md).

### SliderTrack

Also takes the props of [Base UI Slider.Track](https://base-ui.com/react/components/slider.md).

### SliderIndicator

Also takes the props of [Base UI Slider.Indicator](https://base-ui.com/react/components/slider.md).

### SliderThumb

Also takes the props of [Base UI Slider.Thumb](https://base-ui.com/react/components/slider.md).

### SliderMarks

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### SliderMark

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | Whether this is the active tick |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-dragging` | Present while dragging the thumb |
| `data-disabled` | Present when disabled |

### CSS Variables

- `--slider-accent`

# ScrubSlider

> Row that is a slider end to end, with a number you can also type.

- Install: `npx shadcn@latest add @glaze/scrub-slider`
- Import from: `@/components/ui/scrub-slider`
- Exports: `ScrubSlider`, `ScrubSliderLabel`, `ScrubSliderValue`, `ScrubSliderInput`, `ScrubSliderTicks`, `ScrubSliderGroup`
- Built on: `@base-ui/react/slider` ([Base UI docs](https://base-ui.com/react/components/slider.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/scrub-slider.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/scrub-slider-demo.json

## Usage

```tsx
import {
  ScrubSlider,
  ScrubSliderGroup,
  ScrubSliderInput,
  ScrubSliderLabel,
} from '@/components/ui/scrub-slider'

export function Example() {
  return (
    <ScrubSliderGroup className="max-w-xs">
      <ScrubSlider defaultValue={0.7} min={0} max={2} step={0.1}>
        <ScrubSliderLabel>Temperature</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
      <ScrubSlider defaultValue={0.95} min={0} max={1} step={0.05} format={{ style: 'percent' }}>
        <ScrubSliderLabel>Top P</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
      <ScrubSlider defaultValue={2048} min={256} max={8192} step={256}>
        <ScrubSliderLabel>Max length</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
    </ScrubSliderGroup>
  )
}
```

## Examples

### Live preview

```tsx
import * as React from 'react'
import { CornersOutIcon, CubeIcon, DropIcon } from '@phosphor-icons/react'
import { ScrubSlider, ScrubSliderGroup, ScrubSliderInput, ScrubSliderLabel } from '@/components/ui/scrub-slider'

export function Example() {
  const [radius, setRadius] = React.useState(24)
  const [rotation, setRotation] = React.useState(-6)
  const [opacity, setOpacity] = React.useState(0.9)

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <div
        className="size-32 bg-glaze-aqua-300"
        style={{ borderRadius: radius, rotate: `${rotation}deg`, opacity }}
      />
      <ScrubSliderGroup hue="aqua" size="sm">
        <ScrubSlider value={radius} onValueChange={setRadius} min={0} max={64}>
          <ScrubSliderLabel>
            <CornersOutIcon size={14} />
            Radius
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <ScrubSlider
          value={rotation}
          onValueChange={setRotation}
          min={-45}
          max={45}
          format={{ style: 'unit', unit: 'degree' }}
        >
          <ScrubSliderLabel>
            <CubeIcon size={14} />
            Rotation
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <ScrubSlider value={opacity} onValueChange={setOpacity} min={0} max={1} step={0.01} format={{ style: 'percent' }}>
          <ScrubSliderLabel>
            <DropIcon size={14} />
            Opacity
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
      </ScrubSliderGroup>
    </div>
  )
}
```

### Ticks

ScrubSliderTicks draws even marks along the bottom, 15 minutes apart here; format sets the unit.

```tsx
import { ScrubSlider, ScrubSliderInput, ScrubSliderLabel, ScrubSliderTicks } from '@/components/ui/scrub-slider'

export function Example() {
  return (
    <ScrubSlider
      defaultValue={45}
      min={0}
      max={120}
      step={15}
      locale="en-US"
      format={{ style: 'unit', unit: 'minute', unitDisplay: 'long' }}
      className="max-w-xs"
    >
      <ScrubSliderLabel>Focus time</ScrubSliderLabel>
      <ScrubSliderInput />
      <ScrubSliderTicks count={8} />
    </ScrubSlider>
  )
}
```

### Disabled

```tsx
import { ScrubSlider, ScrubSliderLabel, ScrubSliderValue } from '@/components/ui/scrub-slider'

export function Example() {
  return (
    <ScrubSlider disabled defaultValue={60} className="max-w-xs">
      <ScrubSliderLabel>Volume</ScrubSliderLabel>
      <ScrubSliderValue />
    </ScrubSlider>
  )
}
```

## When to Use & Alternatives

- Rows of numbers in a settings panel, with the name, value, and slider on one line
- Values tuned by watching the result, with an exact number typed now and then

| Alternative | When to Choose It Instead |
| --- | --- |
| [Slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md) | You need tick labels, a two-ended range, or a label on its own line |
| [NumberField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md) | Exact numbers are typed most of the time |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Lower or raise the value by one step |
| `Shift + ← / →` | Move ten steps at a time |
| `Home / End` | Go to the lowest or highest value |
| `Enter` | Start typing in ScrubSliderInput; Enter again saves and Esc cancels |

- **Reduced Motion**: The row no longer stretches when dragged past its ends

## API Reference

### ScrubSlider

Also takes the props of [Base UI Slider.Root](https://base-ui.com/react/components/slider.md). Narrowed as `Omit< BaseSlider.Root.Props<number>, 'orientation' \| 'thumbAlignment' \| 'thumbCollisionBehavior' \| 'minStepsBetweenValues' \| 'className' \| 'style' >`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | — | Color of the fill and the handle |
| `size?` | `ScrubSliderSize` | — | Height: sm 32px, md 40px |
| `surface?` | `ScrubSliderSurface` | — | Background: soft on white cards, white on the page background |
| `className?` | `string` | — | Class names added to the root element |
| `style?` | `React.CSSProperties` | — | Inline styles merged into the root element |
| `ref?` | `React.Ref<HTMLDivElement>` | — | Ref to the root element |

### ScrubSliderLabel

Also takes the props of [Base UI Slider.Label](https://base-ui.com/react/components/slider.md).

### ScrubSliderValue

Also takes the props of [Base UI Slider.Value](https://base-ui.com/react/components/slider.md).

### ScrubSliderInput

Also takes the props of [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input). Narrowed as `Omit<React.ComponentProps<'input'>, 'value' \| 'defaultValue' \| 'onChange' \| 'name' \| 'type'>`.

### ScrubSliderTicks

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count?` | `number` | `10` | Number of equal parts the row is divided into |

### ScrubSliderGroup

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `ScrubSliderSize` | `'md'` | Height of every row inside: sm 32px, md 40px |
| `surface?` | `ScrubSliderSurface` | — | Background of every row inside |
| `hue?` | `Hue` | — | Color of every row inside |

### Types

**`ScrubSliderContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `size` | `ScrubSliderSize` | Yes | — |
| `format` | `Intl.NumberFormatOptions` | No | — |
| `locale` | `Intl.LocalesArgument` | No | — |
| `disabled` | `boolean` | Yes | — |
| `rangeRef` | `React.RefObject<HTMLInputElement \| null>` | Yes | The slider's own range input: it clamps, snaps to the step, and carries the form value |
| `textRef` | `React.RefObject<HTMLInputElement \| null>` | Yes | ScrubSliderInput, when there is one |

- `ScrubSliderSize` = `'sm' \| 'md'`
- `ScrubSliderSurface` = `'soft' \| 'white'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-dragging` | Present while dragging |
| `data-editing` | Present on ScrubSliderInput while the number is being typed |
| `data-disabled` | Present when disabled |

### CSS Variables

- `--scrub-fill`
- `--scrub-handle`

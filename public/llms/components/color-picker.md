# ColorPicker

> Picks any color by eye or by typing HEX, RGB, HSL, or OKLCH.

- Install: `npx shadcn@latest add @glaze/color-picker`
- Import from: `@/components/ui/color-picker`
- Exports: `ColorPicker`, `ColorPickerSwatch`, `ColorPickerValue`, `ColorPickerTrigger`, `ColorPickerContent`, `ColorPickerPanel`, `ColorPickerArea`, `ColorPickerHue`, `ColorPickerAlpha`, `ColorPickerInput`, `ColorPickerChannelInput`, `ColorPickerChannels`, `ColorPickerFormat`, `ColorPickerEyeDropper`, `ColorPickerSwatches`
- Built on: `@base-ui/react/slider` ([Base UI docs](https://base-ui.com/react/components/slider.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/color`, `@glaze/color-swatch`, `@glaze/controllable`, `@glaze/input`, `@glaze/motion`, `@glaze/popover`, `@glaze/select`, `@glaze/slider`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/color-picker.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/color-picker-demo.json

## Usage

```tsx
import * as React from 'react'
import { ColorPicker, ColorPickerPanel } from '@/components/ui/color-picker'

export function Example() {
  const [color, setColor] = React.useState('#7C80F8')

  return (
    <ColorPicker value={color} onValueChange={setColor}>
      <ColorPickerPanel className="w-72" />
    </ColorPicker>
  )
}
```

## Examples

### Open from a button

Use ColorPickerTrigger and ColorPickerContent to put the controls in a popup.

```tsx
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerHue,
  ColorPickerInput,
  ColorPickerSwatches,
  ColorPickerTrigger,
} from '@/components/ui/color-picker'
import { Field, FieldLabel } from '@/components/ui/field'

export function Example() {
  return (
    <Field className="max-w-44">
      <FieldLabel>Brand color</FieldLabel>
      <ColorPicker name="brand" defaultValue="#04A69D">
        <ColorPickerTrigger />
        <ColorPickerContent>
          <ColorPickerArea />
          <ColorPickerHue />
          <ColorPickerInput />
          <ColorPickerSwatches />
        </ColorPickerContent>
      </ColorPicker>
    </Field>
  )
}
```

### One field per number

ColorPickerChannels gives every number of the current notation its own field; defaultFormat sets the notation shown first.

```tsx
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerChannels,
  ColorPickerEyeDropper,
  ColorPickerFormat,
  ColorPickerHue,
  ColorPickerPanel,
  ColorPickerSwatch,
} from '@/components/ui/color-picker'

export function Example() {
  return (
    <ColorPicker defaultFormat="rgb" defaultValue="#45994C">
      <ColorPickerPanel className="w-72">
        <ColorPickerArea />
        <div className="flex items-center gap-3">
          <ColorPickerEyeDropper />
          <ColorPickerSwatch className="size-8" />
          <ColorPickerHue />
        </div>
        <div className="flex items-start gap-1.5">
          <ColorPickerFormat formats={['rgb', 'hsl', 'oklch', 'hex']} />
          <ColorPickerChannels />
        </div>
      </ColorPickerPanel>
    </ColorPicker>
  )
}
```

### Both kinds of field

ColorPickerInput takes the whole color; format pins ColorPickerChannels to one notation.

```tsx
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerChannels,
  ColorPickerHue,
  ColorPickerInput,
  ColorPickerPanel,
} from '@/components/ui/color-picker'

export function Example() {
  return (
    <ColorPicker defaultValue="#7C80F8">
      <ColorPickerPanel className="w-72">
        <ColorPickerArea />
        <ColorPickerHue />
        <ColorPickerInput />
        <ColorPickerChannels format="rgb" />
      </ColorPickerPanel>
    </ColorPicker>
  )
}
```

### Transparency

alpha allows see-through colors; valueFormat sets the notation of the value.

```tsx
import * as React from 'react'
import { ColorPicker, ColorPickerPanel } from '@/components/ui/color-picker'

export function Example() {
  const [color, setColor] = React.useState('rgb(212 113 82 / 0.6)')

  return (
    <div className="flex w-72 flex-col gap-3">
      <ColorPicker alpha valueFormat="rgb" value={color} onValueChange={setColor}>
        <ColorPickerPanel />
      </ColorPicker>
      <code dir="ltr" className="font-glaze-mono text-xs text-glaze-n600">{color}</code>
    </div>
  )
}
```

### Check contrast

getContrastRatio Measures text against its background; body text needs at least 4.5.

```tsx
import * as React from 'react'
import { ColorPicker, ColorPickerContent, ColorPickerTrigger } from '@/components/ui/color-picker'
import { StatusPill } from '@/components/ui/status-pill'
import { getContrastRatio } from '@/lib/color'

export function Example() {
  const [text, setText] = React.useState('#FFFFFF')
  const [background, setBackground] = React.useState('#4843B2')
  const ratio = getContrastRatio(text, background)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div
        className="flex w-full items-center justify-between rounded-inner px-5 py-4 text-base font-medium"
        style={{ color: text, backgroundColor: background }}
      >
        Book
        <StatusPill status={ratio >= 4.5 ? 'normal' : 'warning'} size="sm">
          {ratio.toFixed(1)}
        </StatusPill>
      </div>
      <div className="flex flex-wrap gap-2">
        <ColorPicker value={text} onValueChange={setText}>
          <ColorPickerTrigger aria-label="Text color" />
          <ColorPickerContent />
        </ColorPicker>
        <ColorPicker value={background} onValueChange={setBackground}>
          <ColorPickerTrigger aria-label="Background" />
          <ColorPickerContent align="end" />
        </ColorPicker>
      </div>
    </div>
  )
}
```

## When to Use & Alternatives

- Theme, brand, or annotation colors where any color is allowed
- Pasting a color value, typing RGB or other numbers one by one, or picking a color from the screen

| Alternative | When to Choose It Instead |
| --- | --- |
| [ColorSwatch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/color-swatch.md) | Only a few fixed colors are allowed |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Change saturation on the area, or hue and opacity on the sliders |
| `↑ / ↓` | Change brightness on the area, or step the number in a channel field |
| `Shift + ← → ↑ ↓` | Move ten steps at a time |
| `Enter` | Apply the typed color or number |
| `Esc` | Drop what is being typed |

## API Reference

### ColorPicker

Also takes the props of [Popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Color (controlled). Reads hex, `rgb()`, `hsl()` and `oklch()` |
| `defaultValue?` | `string` | `'#7C80F8'` | Initial color when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: ColorPickerChangeEventDetails) => void` | — | Called while the color changes |
| `onValueCommitted?` | `(value: string, eventDetails: ColorPickerCommitEventDetails) => void` | — | Called once a drag, key press or typed color is done |
| `valueFormat?` | `ColorFormat` | `'hex'` | Notation of the value handed to the callbacks and the form |
| `format?` | `ColorFormat` | — | Notation the fields show (controlled); ColorPickerFormat lets the person change it |
| `defaultFormat?` | `ColorFormat` | `valueFormat` | Notation the fields show at first when uncontrolled; `valueFormat` when omitted |
| `onFormatChange?` | `(format: ColorFormat, eventDetails: ColorPickerFormatChangeEventDetails) => void` | — | Called when the person picks another notation in ColorPickerFormat |
| `alpha?` | `boolean` | `false` | Allows see-through colors |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | `false` | Disables the trigger, the controls and the form field |

### ColorPickerSwatch

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### ColorPickerValue

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span). Narrowed as `Omit<React.ComponentProps<'span'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode \| ((value: string) => React.ReactNode)` | — | Replaces the text. A function gets the value |

### ColorPickerTrigger

Also takes the props of [PopoverTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md). Narrowed as `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `className?` | `string` | — | Class names added to the root element |

### ColorPickerContent

No props.

### ColorPickerPanel

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### ColorPickerArea

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### ColorPickerHue

No props.

### ColorPickerAlpha

No props.

### ColorPickerInput

Also takes the props of [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md). Narrowed as `Omit<InputProps, 'value' \| 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `format?` | `ColorFormat` | — | Notation the color is shown in; ColorPicker's `format` when omitted |

### ColorPickerChannelInput

Also takes the props of [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md). Narrowed as `Omit<InputProps, 'value' \| 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `channel` | `ColorChannel` | — | Number of the color this field edits |
| `format?` | `ColorFormat` | — | Notation the number is written in; that of the ColorPickerChannels around it, then ColorPicker's `format`, when omitted |

### ColorPickerChannels

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `format?` | `ColorFormat` | — | Notation the fields are for; ColorPicker's `format` when omitted |

### ColorPickerFormat

Also takes the props of [SelectTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `formats?` | `readonly ColorFormat[]` | `['hex', 'rgb', 'hsl', 'oklch']` | Notations to choose from |

### ColorPickerEyeDropper

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md).

### ColorPickerSwatches

Also takes the props of [ColorSwatchGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/color-swatch.md). Narrowed as `Omit<ColorSwatchGroupProps, 'value' \| 'defaultValue' \| 'onValueChange' \| 'hues'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `colors?` | `readonly string[]` | `DEFAULT_COLORS` | Colors to offer; the nine Glaze hues by default |

### Types

**`TypedChannels`**

| Field | Type | Required |
| --- | --- | --- |
| `format` | `ColorChannelSpec['format']` | Yes |
| `values` | `readonly number[]` | Yes |

**`ColorPickerContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `color` | `Hsva` | Yes | — |
| `css` | `string` | Yes | Full-strength CSS color for previews |
| `text` | `string` | Yes | — |
| `alpha` | `boolean` | Yes | — |
| `disabled` | `boolean` | Yes | — |
| `format` | `ColorFormat` | Yes | Notation shown in the fields |
| `setFormat` | `(format: ColorFormat, eventDetails: ColorPickerFormatChangeEventDetails) => boolean` | Yes | — |
| `channels` | `(format: ColorChannelSpec['format']) => readonly number[]` | Yes | The three numbers of the color in a notation: the typed ones while they still stand for it |
| `change` | `(color: Hsva, eventDetails: ColorPickerChangeEventDetails, typed?: TypedChannels) => boolean` | Yes | Returns false when the change was canceled. `typed` are the channel numbers behind the color |
| `commit` | `(color: Hsva, eventDetails: ColorPickerCommitEventDetails) => void` | Yes | — |
| `apply` | `(color: Hsva, reason: ColorChangeReason, event: Event \| React.SyntheticEvent, typed?: TypedChannels) => void` | Yes | Both at once, for changes made in one step |

**`EyeDropperWindow`**

| Field | Type | Required |
| --- | --- | --- |
| `EyeDropper` | `new () => { open: () => Promise<{ sRGBHex: string }> }` | No |

- `ColorPickerChangeEventDetails` = `ChangeEventDetails<ColorChangeReason>` — `item-press` from the swatches, `trigger-press` from the eyedropper
- `ColorPickerCommitEventDetails` = `CommitEventDetails<ColorChangeReason>`
- `ColorPickerFormatChangeEventDetails` = `BaseSelect.Root.ChangeEventDetails` — `item-press` when a notation is picked in ColorPickerFormat

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present while the popup is open |
| `data-invalid` | Present when the typed text is not a color or a number |
| `data-disabled` | Present when disabled |

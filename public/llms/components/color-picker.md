# ColorPicker

> Picks any color by eye or by typing HEX, RGB, HSL, or OKLCH.

- Install: `npx shadcn@latest add @glaze/color-picker`
- Import from: `@/components/ui/color-picker`
- Exports: `ColorPicker`, `ColorPickerSwatch`, `ColorPickerValue`, `ColorPickerTrigger`, `ColorPickerContent`, `ColorPickerPanel`, `ColorPickerArea`, `ColorPickerHue`, `ColorPickerAlpha`, `ColorPickerInput`, `ColorPickerFormat`, `ColorPickerEyeDropper`, `ColorPickerSwatches`
- Built on: `@base-ui/react/slider` ([Base UI docs](https://base-ui.com/react/components/slider.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/color`, `@glaze/color-swatch`, `@glaze/controllable`, `@glaze/input`, `@glaze/motion`, `@glaze/popover`, `@glaze/select`, `@glaze/slider`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/color-picker.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/color-picker-demo.json

## Usage

```tsx
import * as React from 'react'
import { ColorPicker, ColorPickerPanel } from '@/components/ui/color-picker'

export function Example() {
  const [color, setColor] = React.useState('#7E84EB')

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

### Transparency

alpha allows see-through colors; format sets the notation of the value.

```tsx
import * as React from 'react'
import { ColorPicker, ColorPickerPanel } from '@/components/ui/color-picker'

export function Example() {
  const [color, setColor] = React.useState('rgb(212 113 82 / 0.6)')

  return (
    <div className="flex w-72 flex-col gap-3">
      <ColorPicker alpha format="rgb" value={color} onValueChange={setColor}>
        <ColorPickerPanel />
      </ColorPicker>
      <code className="font-glaze-mono text-xs text-glaze-n600">{color}</code>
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
  const [background, setBackground] = React.useState('#4949A1')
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
      <div className="flex gap-2">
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
- Pasting a color value or picking one from the screen

| Alternative | When to Choose It Instead |
| --- | --- |
| [ColorSwatch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/color-swatch.md) | Only a few fixed colors are allowed |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Change saturation on the area, or hue and opacity on the sliders |
| `↑ / ↓` | Change brightness on the area |
| `Shift + ← → ↑ ↓` | Move ten steps at a time |
| `Enter` | Apply the typed color |

## API Reference

### ColorPicker

Also takes the props of [Popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Color (controlled). Reads hex, `rgb()`, `hsl()` and `oklch()` |
| `defaultValue?` | `string` | `'#7E84EB'` | Initial color when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: ColorPickerChangeEventDetails) => void` | — | Called while the color changes |
| `onValueCommitted?` | `(value: string, eventDetails: ColorPickerCommitEventDetails) => void` | — | Called once a drag, key press or typed color is done |
| `format?` | `ColorFormat` | `'hex'` | Notation of the value handed to the callbacks and the form |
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

**`ColorPickerContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `color` | `Hsva` | Yes | — |
| `css` | `string` | Yes | Full-strength CSS color for previews |
| `text` | `string` | Yes | — |
| `alpha` | `boolean` | Yes | — |
| `disabled` | `boolean` | Yes | — |
| `notation` | `ColorFormat` | Yes | Notation shown in the input |
| `setNotation` | `(notation: ColorFormat) => void` | Yes | — |
| `change` | `(color: Hsva, eventDetails: ColorPickerChangeEventDetails) => boolean` | Yes | Returns false when the change was canceled |
| `commit` | `(color: Hsva, eventDetails: ColorPickerCommitEventDetails) => void` | Yes | — |
| `apply` | `(color: Hsva, reason: ColorChangeReason, event: Event \| React.SyntheticEvent) => void` | Yes | Both at once, for changes made in one step |

**`EyeDropperWindow`**

| Field | Type | Required |
| --- | --- | --- |
| `EyeDropper` | `new () => { open: () => Promise<{ sRGBHex: string }> }` | No |

- `ColorPickerChangeEventDetails` = `ChangeEventDetails<ColorChangeReason>` — `item-press` from the swatches, `trigger-press` from the eyedropper
- `ColorPickerCommitEventDetails` = `CommitEventDetails<ColorChangeReason>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present while the popup is open |
| `data-invalid` | Present when the typed text is not a color |
| `data-disabled` | Present when disabled |

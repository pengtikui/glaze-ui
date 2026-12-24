# ColorSwatch

> Compact circular color picker preconfigured with 9 pastel hues.

- Install: `npx shadcn@latest add @glaze/color-swatch`
- Import from: `@/components/ui/color-swatch`
- Exports: `ColorSwatchGroup`, `ColorSwatch`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/color-swatch.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/color-swatch-demo.json

## Usage

```tsx
import * as React from 'react'
import { ColorSwatchGroup } from '@/components/ui/color-swatch'

export function Example() {
  const [hue, setHue] = React.useState('periwinkle')
  return <ColorSwatchGroup value={hue} onValueChange={setHue} />
}
```

## Examples

### Sizes and hue subset

size accepts sm, md, or lg; pass hues to restrict available hues and defaultValue for uncontrolled selection.

```tsx
import { ColorSwatchGroup } from '@/components/ui/color-swatch'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ColorSwatchGroup size="sm" defaultValue="sky" hues={['sky', 'mint', 'peach', 'coral']} />
      <ColorSwatchGroup size="md" defaultValue="mint" hues={['sky', 'mint', 'peach', 'coral']} />
      <ColorSwatchGroup size="lg" defaultValue="peach" hues={['sky', 'mint', 'peach', 'coral']} />
    </div>
  )
}
```

### Custom color values

Compose ColorSwatch items inside ColorSwatchGroup with any CSS color values.

```tsx
import * as React from 'react'
import { ColorSwatch, ColorSwatchGroup } from '@/components/ui/color-swatch'

const PRESETS = [
  { value: '#3B82F6', label: 'Brand blue' },
  { value: '#10B981', label: 'Emerald' },
  { value: '#F59E0B', label: 'Amber' },
  { value: '#EC4899', label: 'Rose' },
]

export function Example() {
  const [selected, setSelected] = React.useState('#3B82F6')
  return (
    <ColorSwatchGroup value={selected} onValueChange={setSelected} size="lg">
      {PRESETS.map((item) => (
        <ColorSwatch key={item.value} value={item.value} color={item.value} aria-label={item.label} />
      ))}
    </ColorSwatchGroup>
  )
}
```

## When to Use & Alternatives

- Pick a theme or tag color from a preset palette (default 9 Glaze hues or custom colors)

| Alternative | When to Choose It Instead |
| --- | --- |
| [ColorPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/color-picker.md) | Any color is allowed |
| [RadioGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md) | When options are text descriptions rather than visual color swatches |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | Move focus to the selected color |
| `← / → / ↑ / ↓` | Select the previous or next color |
| `Space` | Select the focused color |

## API Reference

### ColorSwatchGroup

Also takes the props of [Base UI RadioGroup](https://base-ui.com/react/components/radio-group.md). Narrowed as `Omit< React.ComponentProps<typeof BaseRadioGroup>, 'value' \| 'defaultValue' \| 'onValueChange' \| 'onChange' >`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Selected color value or hue name (controlled) |
| `defaultValue?` | `string` | — | Default selected value (uncontrolled) |
| `onValueChange?` | `(value: string, eventDetails: ColorSwatchChangeEventDetails) => void` | — | Change callback |
| `size?` | `ColorSwatchSize` | `'md'` | Swatch size |
| `hues?` | `readonly Hue[]` | `DEFAULT_HUES` | Renders the 9 Glaze preset pastel hues when children is omitted |

### ColorSwatch

Also takes the props of [Base UI Radio.Root](https://base-ui.com/react/components/radio-group.md). Narrowed as `Omit<React.ComponentProps<typeof BaseRadio.Root>, 'value' \| 'style'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | Inline styles, merged over the swatch background |
| `value` | `string` | — | Option value (e.g. a Hue name or CSS color) |
| `color?` | `string` | — | Swatch background; defaults to the Glaze 500 accent for value |

### Types

**`ColorSwatchContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `string` | No |
| `size` | `ColorSwatchSize` | Yes |

- `ColorSwatchSize` = `'sm' \| 'md' \| 'lg'`
- `ColorSwatchChangeEventDetails` = `BaseRadioGroup.ChangeEventDetails`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-checked` | Present on the selected swatch |

# SliderControlCard

> Slider Control (S19) — Live value · embedded Slider

- Install: `npx shadcn@latest add @glaze/slider-control-card`
- Import: `import { SliderControlCard } from '@/components/cards/slider-control-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/slider-control-card.json

## Usage

```tsx
import { SliderControlCard } from '@/components/cards/slider-control-card'

export function Example() {
  return <SliderControlCard tone="white" label="Ambient light" defaultValue={72} unit="%" hue="periwinkle" />
}
```

## Props

### SliderControlCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Control name |
| `value?` | `number` | — | Value (controlled) |
| `defaultValue?` | `number` | — | Value at first; the minimum when omitted |
| `min?` | `number` | `0` | Minimum value |
| `max?` | `number` | `100` | Maximum value |
| `step?` | `number` | `1` | Step |
| `onValueChange?` | `(value: number) => void` | — | Called when the value changes |
| `unit?` | `string` | `'%'` | Unit |
| `hue?` | `Hue` | `'accent'` | Slider hue |

## Built from

- UI components: [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`

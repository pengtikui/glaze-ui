# Rating

> Star rating control supporting full stars, half stars, read-only mode, and keyboard navigation.

- Install: `npx shadcn@latest add @glaze/rating`
- Import from: `@/components/ui/rating`
- Exports: `Rating`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/style`, `@glaze/tile`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/rating.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/rating-demo.json

## Usage

```tsx
import * as React from 'react'
import { Rating } from '@/components/ui/rating'

export function Example() {
  const [score, setScore] = React.useState(4.5)
  return <Rating value={score} onValueChange={setScore} allowHalf size="lg" />
}
```

## Examples

### Read-only and hues

```tsx
import { Rating } from '@/components/ui/rating'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Rating value={5} readOnly size="sm" hue="peach" />
      <Rating value={3.5} allowHalf readOnly size="md" hue="rose" />
      <Rating value={4} readOnly size="lg" hue="accent" />
    </div>
  )
}
```

### Custom max, disabled, and dark tile

Configure star count with max, use defaultValue for uncontrolled state, disable with disabled, and adapt automatically inside dark tiles.

```tsx
import { Rating } from '@/components/ui/rating'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Rating defaultValue={7} max={10} hue="accent" />
      <Rating defaultValue={3} disabled />
      <Tile tone="ink" className="flex-row items-center gap-3 px-5 py-3">
        <span>Customer satisfaction</span>
        <Rating defaultValue={4.5} allowHalf readOnly />
      </Tile>
    </div>
  )
}
```

## When to Use & Alternatives

- Reviews, satisfaction, or priority scoring with half-star and read-only support

| Alternative | When to Choose It Instead |
| --- | --- |
| [Slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md) | Continuous values or fine-grained scales (e.g. 0–100) |
| [RadioGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md) | When each level needs an explicit text label |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↓` | Decrease the rating |
| `→ / ↑` | Increase the rating |
| `Home / End` | Set the lowest or highest rating |

## API Reference

### Rating

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | Current score (controlled) |
| `defaultValue?` | `number` | `0` | Default score (uncontrolled) |
| `onValueChange?` | `(value: number, eventDetails: RatingChangeEventDetails) => void` | — | Called when the score changes |
| `max?` | `number` | `5` | Total number of stars |
| `allowHalf?` | `boolean` | `false` | Allows half stars (0.5 step) |
| `readOnly?` | `boolean` | `false` | Read-only display mode |
| `disabled?` | `boolean` | `false` | Disables interaction |
| `name?` | `string` | — | Identifies the score when a form is submitted |
| `hue?` | `Hue` | `'lemon'` | Star color |
| `size?` | `RatingSize` | `'md'` | Star size: sm 15px, md 20px, lg 26px |

### Types

- `RatingSize` = `'sm' \| 'md' \| 'lg'`
- `RatingChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'keyboard'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-readonly` | Present in read-only display mode |
| `data-disabled` | Present when disabled |

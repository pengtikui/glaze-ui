# HueTag

> Compact tag in 9 pastel hues.

- Install: `npx shadcn@latest add @glaze/hue-tag`
- Import from: `@/components/ui/hue-tag`
- Exports: `HueTag`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/hue-tag.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/hue-tag-demo.json

## Usage

```tsx
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <HueTag hue="accent">New feature</HueTag>
      <HueTag hue="mint">Production</HueTag>
      <HueTag hue="coral">High priority</HueTag>
    </div>
  )
}
```

## Examples

### Fill tones

```tsx
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <HueTag hue="sky" tone="soft">In progress</HueTag>
      <HueTag hue="lilac" tone="solid">Recommended</HueTag>
      <HueTag tone="neutral">Draft</HueTag>
    </div>
  )
}
```

### Tile sizes

```tsx
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <HueTag size="xs">XS</HueTag>
      <HueTag size="sm">SM</HueTag>
      <HueTag size="md">MD</HueTag>
    </div>
  )
}
```

## When to Use & Alternatives

- Distinguish categories, departments, environments, or content labels across the 9 pastel hues
- Display read-only metadata without status semantics

| Alternative | When to Choose It Instead |
| --- | --- |
| [StatusPill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md) | Semantic states (normal, warning, error, info, inactive) |
| [Toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle.md) | Interactive filter chips that toggle selected state on click |
| [Combobox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/combobox.md) | Typing to add or remove multiple tags (ComboboxTagInput) |
| [OverflowList](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/overflow-list.md) | There are too many tags for one row |

## API Reference

### HueTag

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | Color of the tag, unused by the neutral tone |
| `tone?` | `'soft' \| 'solid' \| 'neutral'` | `'soft'` | soft light background with dark text, solid solid fill with white text, neutral gray background |
| `size?` | `'xs' \| 'sm' \| 'md'` | `'md'` | Padding and text size; md has larger text |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-hue` | Current hue |
| `data-tone` | Current surface style (soft | solid | neutral) |
